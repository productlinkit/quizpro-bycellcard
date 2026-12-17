/*
 * Play screen: one question per page.
 * Tapping an option locks the options, sends the answer as JSON to the same
 * endpoint the plain form posts to, shows the verdict (right/wrong, the right
 * option, the points, the running score, the bike mascot popup and a sound), then moves on to
 * the next page. Also drives the timer disc (a draining fill), which runs per question: it starts from
 * the seconds the server says are left for THIS question. When it reaches 0 the page
 * reports the timeout (an answer POST without an answer_uuid); the server records a
 * miss and the verdict is shown in the amber time-up popup before moving to the next question.
 * The verdict popup lasts FEEDBACK_MS, fades out (.out) over FEEDBACK_OUT_MS and a tap on it
 * moves on sooner, as the design's play.js. The HUD row (questions left in the round and the
 * progress to the next bonus Lucky Draw entry) is rendered by the server; a right answer moves
 * the bonus bar and the streak, and the Nth right answer of a step says "Bonus entry!".
 * Without JavaScript the options are submit buttons of #form-quiz and the page
 * keeps working as a plain form.
 */
(function () {
    // 2880 ms + 120 ms fade = 3 seconds from the verdict to the next question (owner request).
    var FEEDBACK_MS = 2880, FEEDBACK_OUT_MS = 120, NEXT_DELAY = FEEDBACK_MS + FEEDBACK_OUT_MS;
    var END_TONE_DELAY = 450, RELOAD_DELAY = 1500, REQUEST_TIMEOUT = 15000;

    function $(id) { return document.getElementById(id); }

    var body = $('gp-body'), form = $('form-quiz'), optionsEl = $('gp-options');
    if (!body || !form || !optionsEl) return;

    var nextUrl = body.getAttribute('data-next-url');
    var T = {
        correct: body.getAttribute('data-t-correct') || '',
        wrong: body.getAttribute('data-t-wrong') || '',
        points: body.getAttribute('data-t-points') || '+:points',
        keepGoing: body.getAttribute('data-t-keep-going') || '',
        timeUp: body.getAttribute('data-t-time-up') || '',
        correctAnswer: body.getAttribute('data-t-correct-answer') || '',
        streak: body.getAttribute('data-t-streak') || '',
        bonus: body.getAttribute('data-t-bonus') || '',
        bonusSub: body.getAttribute('data-t-bonus-sub') || ''
    };
    function intAttr(name, fallback) {
        var n = parseInt(body.getAttribute(name), 10);
        return isNaN(n) ? fallback : n;
    }
    // Bonus progress: every BONUS_EVERY right answers of the run make one step (the active Lucky Draw
    // campaign's rule); BONUS_ENTRIES is 0 when no entry can be credited, then no "Bonus entry!".
    var BONUS_EVERY = Math.max(1, intAttr('data-bonus-every', 5));
    var BONUS_ENTRIES = Math.max(0, intAttr('data-bonus-entries', 0));
    var correctSoFar = Math.max(0, intAttr('data-correct-so-far', 0));
    var streak = Math.max(0, intAttr('data-streak', 0));
    // Bike mascot of the verdict popup; a timeout uses the sad one.
    var MASCOTS = { ok: body.getAttribute('data-mascot-ok'), bad: body.getAttribute('data-mascot-bad') };
    MASCOTS.time = MASCOTS.bad;

    // ---------- Sound (on unless turned off in Profile) ----------
    function soundOn() {
        try { return !!(window.QP_SETTINGS && window.QP_SETTINGS.isSoundOn()); } catch (e) { return false; }
    }
    var ctx = null;
    function audio() {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }
    function tone(freqs, dur, type) {
        if (!soundOn()) return;
        try {
            audio();
            freqs.forEach(function (f, i) {
                var o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + i * dur;
                o.type = type || 'sine'; o.frequency.value = f;
                g.gain.setValueAtTime(0.0001, t0);
                g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
                o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + dur);
            });
        } catch (e) {}
    }
    var sfx = {
        // business feedback v3: an "emoji" sound per verdict: a bright rising arpeggio, a falling "wah-wah"
        correct: function () { tone([523, 659, 784, 1047], 0.09, 'triangle'); },
        wrong: function () { tone([392, 370, 349, 294], 0.18, 'sawtooth'); },
        tick: function () { tone([1000], 0.05); },
        end: function () { tone([523, 659, 784], 0.14); }
    };
    // Browsers only let audio start after a gesture: prepare it on the first touch
    // so the countdown ticks can play even if no option was tapped yet.
    document.addEventListener('pointerdown', function () {
        if (soundOn()) { try { audio(); } catch (e) {} }
    }, { once: true });

    // ---------- State ----------
    var answeredAtLoad = body.getAttribute('data-answered') === '1';
    var locked = answeredAtLoad;  // the options no longer take taps
    var busy = false;      // an answer request is in flight
    var leaving = false;   // a navigation is already on its way
    var exiting = false;   // the exit form was submitted
    var ticker = null;     // the countdown interval (cleared once a verdict or a navigation takes over)
    var stopped = false;   // the clock is over for good: no tick, timer redraw, sound or report any more
    var reloadQueued = false; // a reload after a failed timeout report is already scheduled (once per page)
    var timeoutShown = false; // the "Time's up" popup and tone already played for this question
    var nextTimer = null;  // the popup's timeout before moving on (a tap on the popup moves on sooner)
    var nextUrlOf = null, nextIsLast = false; // where the verdict moves on to

    function stopTicker() { stopped = true; clearInterval(ticker); }
    // Once the page is on its way out the exit button goes away: a run whose last
    // answer is already stored must not be forfeited by a late tap on it.
    function hideExit() {
        var b = $('gp-exit');
        if (b) { b.disabled = true; b.style.display = 'none'; }
    }
    function go(url) {
        if (exiting) return;
        leaving = true;
        hideExit();
        stopTicker();
        location.href = url;
    }
    // Used when the page is only a stale view of an answered question: it should not stay in the history.
    function goReplace(url) {
        if (exiting) return;
        leaving = true;
        hideExit();
        stopTicker();
        location.replace(url);
    }

    function buttons() { return Array.prototype.slice.call(optionsEl.querySelectorAll('.play-opt')); }
    function lockButtons() {
        buttons().forEach(function (b) { b.disabled = true; });
        // A disabled option drops keyboard focus to the body: park it on the question instead.
        try {
            var q = $('gp-question');
            if (q && q.focus) q.focus({ preventScroll: true });
        } catch (e) {}
    }
    function retrigger(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

    // ---------- Timer disc ----------
    var timerEl = $('gp-timer'), fillEl = $('gp-timer-fill'), timeEl = $('gp-time');
    var endsAt = 0, left = 0, total = 1;

    function fmt(s) { return s >= 60 ? Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2) : String(s); }
    // The fill drains from full to empty; it turns red for the last 5 seconds (the ticks).
    function drawTimer() {
        timeEl.textContent = fmt(left);
        fillEl.style.transform = 'scaleY(' + (left / total) + ')';
        timerEl.classList.toggle('low', left <= 5);
    }
    function onTick() {
        // The visibilitychange listener outlives the interval, so it is checked here as well.
        if (stopped || leaving || exiting) return;
        // Derived from a fixed end time on every tick, so a throttled background tab cannot drift it.
        var now = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
        if (now === left) return;
        left = now;
        drawTimer();
        if (left <= 5 && left > 0) sfx.tick();
        if (left <= 0) timeUp();
    }
    // The question ran out of time. A tap already in flight or a verdict already shown
    // decides on its own (the server judges the tap); otherwise report the timeout.
    function timeUp() {
        stopTicker();
        if (leaving || busy || locked) return;
        sendTimeout();
    }
    // The timeout report is a normal answer POST without an answer_uuid: the server records
    // a miss, reveals the right option and answers like it does for a wrong tap.
    function sendTimeout() {
        timeoutShown = true;
        // The clock-over popup; the verdict replaces it once the server answers.
        showToast('time', 'fa-clock-o', T.timeUp, '', false);
        sfx.wrong();
        sendAnswer(null);
    }

    // Starts the countdown. Called last, once everything it may touch is defined.
    function startTimer() {
        if (!(timerEl && fillEl && timeEl)) return;
        var initial = parseInt(timerEl.getAttribute('data-seconds-remaining'), 10);
        var totalSeconds = parseInt(timerEl.getAttribute('data-total-seconds'), 10);
        if (isNaN(initial)) return;
        left = Math.max(0, initial);
        total = Math.max(1, isNaN(totalSeconds) ? left : totalSeconds, left);
        endsAt = Date.now() + left * 1000;
        drawTimer();
        // A page that is only a stale view of an answered question has no clock to run.
        if (answeredAtLoad) return;
        ticker = setInterval(onTick, 250);
        // A hidden tab throttles the interval: catch up the moment it is visible again.
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden && !stopped) onTick();
        });
        // Nothing left at load: the interval would never see a change, so report it here.
        if (left <= 0) timeUp();
    }

    // ---------- Verdict popup (mascot + text) ----------
    function el(tag, cls) { var n = document.createElement(tag); if (cls) n.className = cls; return n; }
    var fbText = null; // the .fb-text of the popup on screen
    // Adds the sub line to the popup on screen, without popping it in again (time-up -> answer line).
    function setSub(sub) {
        if (!fbText || !sub) return;
        var s = el('span', 'fb-sub');
        s.textContent = sub;
        fbText.appendChild(s);
    }

    // business feedback v3: a burst of emojis floating up from the verdict popup (🎉 right, 😢 wrong or time up).
    // Decorative only (aria-hidden), removed after the animation; skipped with reduced motion.
    function emojiBurst(kind) {
        try {
            if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            var set = kind === 'ok' ? ['🎉', '😄', '⭐', '🎉', '👏', '🎉'] : ['😢', '😥', '💔', '😢', '😞', '😢'];
            var box = el('div', 'fb-emoji');
            box.setAttribute('aria-hidden', 'true');
            set.forEach(function (e, i) {
                var s = el('span');
                s.textContent = e;
                s.style.cssText = '--x:' + (Math.round(Math.random() * 160) - 80) + 'px;--d:' + (i * 0.06).toFixed(2) + 's;left:' + (20 + i * 12) + '%';
                box.appendChild(s);
            });
            document.body.appendChild(box);
            setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 1600);
        } catch (e) {}
    }

    // kind: ok | bad | time. `icon` is no longer drawn (the mascot replaced it); it stays in
    // the signature so every call site reads the same as before.
    function showToast(kind, icon, title, sub, sparks) {
        var f = $('answerFb');
        if (!f) return;
        f.className = 'answer-fb ' + kind;
        emojiBurst(kind);
        f.textContent = '';
        if (sparks) {
            var sp = el('span', 'fb-sparks');
            sp.setAttribute('aria-hidden', 'true');
            for (var k = 0; k < 10; k++) {
                var a = Math.PI * k / 9, d = 44 + Math.random() * 26, p = document.createElement('i');
                p.style.cssText = '--x:' + Math.round(Math.cos(a) * d * 1.6) + 'px;--y:' + Math.round(Math.sin(a) * d * 0.5) + 'px;background:' + ['#FFCC5F', '#34d399', '#60a5fa', '#f472b6'][k % 4];
                sp.appendChild(p);
            }
            f.appendChild(sp);
        }
        var src = MASCOTS[kind] || MASCOTS.bad;
        if (src) {
            var mascot = el('img', 'fb-mascot');
            mascot.src = src;
            mascot.alt = '';
            f.appendChild(mascot);
        }
        var tx = el('span', 'fb-text');
        var b = el('b', 'fb-title');
        b.textContent = title;
        tx.appendChild(b);
        fbText = tx;
        setSub(sub);
        f.appendChild(tx);
        // Restart the pop-in when a popup replaces another one (time-up -> verdict).
        void f.offsetWidth; f.classList.add('show');
    }

    // ---------- Answering ----------
    function showVerdict(tapped, d) {
        var btns = buttons();
        var ci = typeof d.correct_index === 'number' ? d.correct_index : -1;
        var tappedIndex = btns.indexOf(tapped);
        // The tapped option is judged against the right option, not against d.correct: a repeat
        // answer (stale page, second tab) gets the ORIGINAL verdict back, which may belong to a
        // different option than the one just tapped.
        // A late answer (or a timeout report) is a missed question, whatever was tapped.
        var timedOut = d.timed_out === true;
        var right = timedOut ? false
            : (tapped && ci >= 0 ? tappedIndex === ci : d.correct === true);
        var points = typeof d.points === 'number' ? d.points : 0;
        var score = $('gp-score');
        var shownScore = parseInt(score.textContent, 10);
        // Only a score that went up on this very page is a gain.
        var gained = right && d.correct === true && points > 0 &&
            typeof d.score === 'number' && !isNaN(shownScore) && d.score > shownScore;
        // "Correct answer: <text of the right option>" for a miss; empty when the option is unknown.
        var rightLabel = ci >= 0 && btns[ci] ? btns[ci].querySelector('.play-opt-text') : null;
        var rightText = rightLabel ? String(rightLabel.textContent || '').trim() : '';
        var answerLine = rightText && T.correctAnswer ? T.correctAnswer.replace(':answer', function () { return rightText; }) : '';

        stopTicker();
        if (ci >= 0 && btns[ci]) btns[ci].classList.add('is-correct');
        if (!right && tapped && tappedIndex !== ci) tapped.classList.add('is-wrong');

        // The dot is the verdict the server recorded for this question.
        var dots = $('gp-dots'), now = dots && dots.querySelector('.now');
        if (now) now.className = d.correct === true ? 'ok' : 'bad';

        if (typeof d.score === 'number') {
            score.textContent = d.score;
            retrigger(score, 'pop');
        }
        var gain = $('gp-gain');
        if (gain && gained) {
            gain.textContent = '+' + points;
            retrigger(gain, 'show');
        }
        var me = $('gp-me');
        if (me) { me.classList.remove('flash-ok', 'flash-bad'); void me.offsetWidth; me.classList.add(right ? 'flash-ok' : 'flash-bad'); }

        // A right answer scored on this page counts towards the streak and the bonus step.
        var gotBonus = false;
        if (gained) {
            correctSoFar++;
            streak++;
            gotBonus = BONUS_ENTRIES > 0 && correctSoFar % BONUS_EVERY === 0;
        } else if (!right) {
            streak = 0;
        }

        if (timedOut) {
            // A miss: "Time's up!" in the amber time-up popup with the right answer. When the clock
            // already showed that popup the answer line is added to it; the tone already played
            // when the clock hit 0 (not for a tap the server judged late).
            if (timeoutShown && fbText) setSub(answerLine);
            else showToast('time', 'fa-clock-o', T.timeUp, answerLine, false);
            if (!timeoutShown) sfx.wrong();
        } else if (right) {
            var sub = '';
            if (gotBonus) sub = T.bonusSub.replace(':points', function () { return String(points); });
            else if (gained && streak >= 2 && T.streak) sub = T.streak.replace(':count', function () { return String(streak); }).replace(':points', function () { return String(points); });
            else if (gained) sub = T.points.replace(':points', function () { return String(points); });
            showToast('ok', 'fa-check', gotBonus && T.bonus ? T.bonus : T.correct, sub, true);
            sfx.correct();
        } else {
            showToast('bad', 'fa-times', T.wrong, answerLine || T.keepGoing, false);
            sfx.wrong();
        }

        leaving = true;
        hideExit();
        nextUrlOf = d.next_url;
        nextIsLast = !!d.is_last;
        nextTimer = setTimeout(advance, FEEDBACK_MS);
    }

    // Runs when the popup times out, or sooner if the player taps it: the popup fades out, then
    // the page moves on (after the end tone on the last question).
    function advance() {
        if (nextTimer === null || exiting) return;
        clearTimeout(nextTimer);
        nextTimer = null;
        var f = $('answerFb');
        if (f) { f.classList.remove('show'); f.classList.add('out'); }
        setTimeout(function () {
            if (nextIsLast) {
                sfx.end();
                // Leave the end tone a moment to play before the page goes away.
                setTimeout(function () { go(nextUrlOf); }, soundOn() ? END_TONE_DELAY : 0);
            } else {
                go(nextUrlOf);
            }
        }, FEEDBACK_OUT_MS);
    }
    var answerFb = $('answerFb');
    if (answerFb) answerFb.addEventListener('click', advance);

    // Network failure or anything unexpected: send the answer the plain way (the server redirects).
    function fallback(uuid) {
        if (exiting) return;
        leaving = true;
        hideExit();
        stopTicker();
        // A timeout report has no answer. A plain form without one would only be redirected
        // forward (the server records nothing before its grace is over), skipping the question
        // without a verdict. Load the page again instead: inside the grace the server serves the
        // question with 0 seconds left (the report is retried), after it the miss is recorded and
        // the page moves on. The short delay and the once-per-page flag keep this from spinning.
        if (!uuid) {
            if (!reloadQueued) {
                reloadQueued = true;
                setTimeout(function () { if (!exiting) location.reload(); }, RELOAD_DELAY);
            }
            return;
        }
        var input = form.querySelector('input[type="hidden"][name="answer_uuid"]');
        if (!input) {
            input = document.createElement('input');
            input.type = 'hidden';
            input.name = 'answer_uuid';
            form.appendChild(input);
        }
        input.value = uuid;
        form.submit();
    }

    function handle(res, tapped, uuid) {
        var d = res.data;
        if (res.status === 200 && d && typeof d.correct === 'boolean' && d.next_url) {
            showVerdict(tapped, d);
        } else if (res.status === 409 && d && d.next_url) {
            // The run is over (finished, expired or gone): go where the server says.
            go(d.next_url);
        } else if (res.status === 422) {
            // The question is not part of this run: say so in the popup, then load the page again.
            if (d && d.message) showToast('bad', 'fa-times', d.message, '', false);
            leaving = true;
            hideExit();
            stopTicker();
            setTimeout(function () { location.reload(); }, d && d.message ? RELOAD_DELAY : 0);
        } else {
            fallback(uuid);
        }
    }

    function pick(btn) {
        if (locked || leaving) return;
        sendAnswer(btn);
    }

    // Sends the answer of a tapped option, or (btn null) the timeout report: the same POST
    // without an answer_uuid. Either way the options lock and the first send wins.
    function sendAnswer(btn) {
        locked = true;
        busy = true;
        var uuid = btn ? btn.getAttribute('data-answer-uuid') : null;
        var timeout = null;

        // Anything unexpected here (no fetch / FormData in an old browser, ...): send the form the plain way.
        try {
            // FormData is read before the buttons are disabled; the answer goes in explicitly.
            var data = new FormData(form);
            if (uuid) data.set('answer_uuid', uuid);
            var tokenInput = form.querySelector('input[name="_token"]');
            var meta = document.querySelector('meta[name="csrf-token"]');
            var token = tokenInput ? tokenInput.value : (meta ? meta.getAttribute('content') : '');
            // Show the tap at once so a slow network does not look like a frozen page.
            if (btn) btn.classList.add('is-picked');
            lockButtons();

            var ctl = window.AbortController ? new AbortController() : null;
            timeout = ctl ? setTimeout(function () { ctl.abort(); }, REQUEST_TIMEOUT) : null;

            fetch(form.getAttribute('action'), {
                method: 'POST',
                body: data,
                credentials: 'same-origin',
                signal: ctl ? ctl.signal : undefined,
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': token
                }
            }).then(function (res) {
                return res.json().then(
                    function (json) { return { status: res.status, data: json }; },
                    function () { return { status: res.status, data: null }; }
                );
            }).then(function (res) {
                clearTimeout(timeout);
                busy = false;
                try { handle(res, btn, uuid); } catch (e) { fallback(uuid); }
            }, function () {
                clearTimeout(timeout);
                busy = false;
                fallback(uuid);
            });
        } catch (e) {
            clearTimeout(timeout);
            busy = false;
            fallback(uuid);
        }
    }

    optionsEl.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.play-opt') : null;
        if (!btn) return;
        // Take over from the plain form submit; the fallback path submits it itself.
        e.preventDefault();
        pick(btn);
    });

    // Exit: the confirm button submits the quiz.exit form; the round must not
    // navigate away on its own after that.
    var exitYes = $('gp-exit-yes');
    if (exitYes && exitYes.form) {
        exitYes.form.addEventListener('submit', function () {
            exiting = true;
            stopTicker();
        });
    }

    // Reloaded or revisited after the question was already answered: the server rendered the
    // stored verdict, so move on to the next question at once (no popup, so no 3 s pause).
    if (answeredAtLoad) {
        leaving = true;
        hideExit();
        setTimeout(function () { goReplace(nextUrl); }, 0);
    }

    // Restored from the back/forward cache: whatever this page was doing (an open modal, a
    // verdict, a time-up, a failed request) is stale, so load it again and let the server
    // render the answered state or redirect.
    window.addEventListener('pageshow', function (e) {
        if (e.persisted) { location.reload(); }
    });

    startTimer();
})();
