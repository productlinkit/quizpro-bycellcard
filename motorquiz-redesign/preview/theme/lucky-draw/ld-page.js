/* Lucky Draw page behaviour: icons, countdown, drawing animation and live draw reveal. */
(function () {
    var POLL_MS = 3000;       // how often the drawing page asks the server for the result
    var HOLD_MS = 1500;       // wheel keeps its speed for this long before slowing down
    var SLOW_MS = 3400;       // ease-out duration
    var REST_MS = 2500;       // how long the revealed winner stays before the results are swapped in
    var CONFETTI_COLORS = ['#FFCC5F', '#FF9E18', '#F4513B', '#3EA9F5', '#47C475', '#FFF1C9'];

    var timers = { poll: null, reel: null, frame: null, rest: null, countdown: null };
    var revealing = false;    // guards the reveal so it runs at most once

    // ---------- Static page parts ----------

    // Illustrated icons (see ld-icons.js).
    function injectIcons(root) {
        root.querySelectorAll('[data-ld-icon]').forEach(function (el) {
            el.innerHTML = window.LD_ICON(el.getAttribute('data-ld-icon'));
        });
        root.querySelectorAll('[data-ld-wheel]').forEach(function (el) {
            el.innerHTML = window.LD_WHEEL_SPIN;
        });
    }

    // The leaderboard sits above the draw, so the draw (or its results) is scrolled into view rather than the page top.
    function showDraw(el) {
        if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
    }

    // Countdown: data-target / data-now are server epoch seconds, so the
    // viewer's own clock never matters.
    function startCountdown() {
        var cd = document.getElementById('ld-countdown');
        if (!cd) return;
        var left = parseInt(cd.getAttribute('data-target'), 10) - parseInt(cd.getAttribute('data-now'), 10);
        var startedAt = Date.now();
        var tick = function () {
            var s = Math.max(0, left - Math.floor((Date.now() - startedAt) / 1000));
            var parts = [[Math.floor(s / 86400), 'd'], [Math.floor(s % 86400 / 3600), 'h'], [Math.floor(s % 3600 / 60), 'm'], [s % 60, 's']];
            cd.innerHTML = parts.map(function (p) {
                return '<div><b>' + String(p[0]).padStart(2, '0') + '</b><span>' + p[1] + '</span></div>';
            }).join('');
            if (s === 0 && !cd.hasAttribute('data-reloaded')) {
                cd.setAttribute('data-reloaded', '1');
                // A countdown to the draw plays the draw on the spot; a countdown to the start of a campaign
                // (no drawing template on the page) just reloads.
                if (document.getElementById('ld-drawing-template')) {
                    clearInterval(timers.countdown);
                    enterDrawing();
                } else {
                    setTimeout(function () { location.reload(); }, 1500);
                }
            }
        };
        tick();
        timers.countdown = setInterval(tick, 1000);
    }

    // ---------- Drawing state: reel flicker, polling, reveal ----------

    function startReelFlicker() {
        var reel = document.getElementById('ld-reel');
        if (!reel) return;
        timers.reel = setInterval(function () {
            reel.textContent = 'LD-' + String(Math.floor(Math.random() * 99999)).padStart(5, '0');
        }, 90);
    }

    // The countdown reached zero: swap the drawing hero (server-rendered into <template id="ld-drawing-template">)
    // in place of the countdown hero and run the draw, instead of reloading the page. The scheduler may or may not
    // have run the draw yet: either way the first poll decides, and "completed" starts the reveal.
    function enterDrawing() {
        var tpl = document.getElementById('ld-drawing-template');
        var old = document.querySelector('.ld-hero');
        var wrap = old && old.closest('.ld-annot');
        if (!tpl || !wrap || !wrap.parentNode || !tpl.content) { location.reload(); return; }
        wrap.parentNode.replaceChild(tpl.content.cloneNode(true), wrap);
        injectIcons(document);
        var hero = document.querySelector('.ld-hero-drawing[data-ld-poll]');
        if (!hero) { location.reload(); return; }
        showDraw(hero.closest('.ld-annot'));
        startWheel();
        startReelFlicker();
        startPolling(hero);
        pollOnce(hero);
    }

    function stopAllTimers() {
        clearInterval(timers.poll);
        clearInterval(timers.reel);
        clearTimeout(timers.rest);
        cancelAnimationFrame(timers.frame);
    }

    function pollOnce(hero) {
        fetch(hero.getAttribute('data-ld-poll'), { cache: 'no-store', credentials: 'same-origin', headers: { 'Accept': 'application/json' } })
            .then(function (res) { return res.json(); })
            .then(function (data) {
                if (data && data.state === 'completed' && !revealing) {
                    clearInterval(timers.poll);
                    onDrawCompleted(hero, data.winning_code);
                }
            })
            .catch(function () { /* network errors are ignored: the next poll retries */ });
    }

    function startPolling(hero) {
        timers.poll = setInterval(function () { pollOnce(hero); }, POLL_MS);
    }

    function onDrawCompleted(hero, winningCode) {
        if (revealing) return;
        revealing = true;
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // Hidden tabs pause requestAnimationFrame, so skip the animation there too.
        if (reduced || document.hidden) {
            swapResults();
            return;
        }
        spinDown(hero, function () {
            showWinner(hero, winningCode);
            timers.rest = setTimeout(swapResults, REST_MS);
        });
    }

    // The wheel spins from page load, driven here as in the design (ld.css sets .ld-wheel-disc{animation:none}):
    // one turn per 1.1 s, or per 6 s when the viewer asks for reduced motion.
    function startWheel() {
        var disc = document.querySelector('.ld-hero-drawing .ld-wheel-disc');
        if (!disc) return;
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var speed = 360 / (reduced ? 6000 : 1100);       // deg per ms
        var t0 = null;
        function frame(now) {
            if (t0 === null) t0 = now;
            disc.style.transform = 'rotate(' + ((now - t0) * speed % 360) + 'deg)';
            timers.frame = requestAnimationFrame(frame);
        }
        timers.frame = requestAnimationFrame(frame);
    }

    // Current rotation of the wheel disc in degrees (set by the spin loop above).
    function currentAngle(disc) {
        var m = /matrix\(([^)]+)\)/.exec(window.getComputedStyle(disc).transform || '');
        if (!m) return 0;
        var v = m[1].split(',');
        return Math.atan2(parseFloat(v[1]), parseFloat(v[0])) * 180 / Math.PI;
    }

    // Keep the current speed for HOLD_MS, then ease out (cubic) to a stop with a segment under the pointer.
    function spinDown(hero, done) {
        var disc = hero.querySelector('.ld-wheel-disc');
        if (!disc) { done(); return; }
        var SPEED = 360 / 1100;                          // deg per ms, same as the spin loop (1.1 s per turn)
        cancelAnimationFrame(timers.frame);              // stop the steady spin, the ease-out takes over
        var start = currentAngle(disc);
        disc.style.transform = 'rotate(' + start + 'deg)';
        var target = -(1 * 36 + 18);                     // segment 1 ends under the pointer
        var a1 = start + SPEED * HOLD_MS;
        var extra = SPEED * SLOW_MS / 3;
        var end = a1 + extra + ((((target - (a1 + extra)) % 360) + 360) % 360);
        var t0 = null;
        function frame(now) {
            if (t0 === null) t0 = now;
            var t = now - t0, angle;
            if (t < HOLD_MS) {
                angle = start + SPEED * t;
            } else if (t < HOLD_MS + SLOW_MS) {
                var k = (t - HOLD_MS) / SLOW_MS;
                angle = a1 + (end - a1) * (1 - Math.pow(1 - k, 3));
            } else {
                disc.style.transform = 'rotate(' + end + 'deg)';
                done();
                return;
            }
            disc.style.transform = 'rotate(' + angle + 'deg)';
            timers.frame = requestAnimationFrame(frame);
        }
        timers.frame = requestAnimationFrame(frame);
    }

    function setText(el, text) {
        if (el && text) el.textContent = text;
    }

    function showWinner(hero, winningCode) {
        clearInterval(timers.reel);
        var reel = document.getElementById('ld-reel');
        if (reel) {
            if (winningCode) {
                reel.textContent = winningCode;
                reel.parentNode.classList.add('won');
            } else {
                // No winner: never present the last flickering fake code as a result.
                reel.textContent = '';
                reel.parentNode.style.display = 'none';
            }
        }
        var stage = hero.querySelector('.ld-spin-stage');
        if (stage) stage.classList.add('stopped');
        var badge = hero.querySelector('.ld-hero-badge');
        if (badge) {
            badge.classList.add('done');
            setText(badge.lastElementChild, hero.getAttribute('data-ld-badge'));
        }
        setText(hero.querySelector('.ld-hero-title'), hero.getAttribute('data-ld-title'));
        setText(hero.querySelector('.ld-hero-sub'), hero.getAttribute('data-ld-sub'));
        completeSteps(hero);
        if (stage) burstConfetti(stage);
    }

    // The live step list: "Drawing winners" and "Winners announced" (steps 3 and 4) become done with a check icon.
    function completeSteps(hero) {
        var steps = hero.querySelectorAll('.ld-draw-steps li');
        [2, 3].forEach(function (i) {
            if (!steps[i]) return;
            steps[i].className = 'done';
            steps[i].firstElementChild.innerHTML = '<span class="fa fa-check"></span>';
        });
    }

    function burstConfetti(stage) {
        for (var i = 0; i < 28; i++) {
            var c = document.createElement('i');
            c.className = 'ld-confetti';
            c.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
            c.style.setProperty('--x', (Math.random() * 240 - 120) + 'px');
            c.style.setProperty('--y', (Math.random() * -160 - 40) + 'px');
            c.style.setProperty('--r', (Math.random() * 540 - 270) + 'deg');
            c.style.animationDelay = (Math.random() * 0.15) + 's';
            stage.appendChild(c);
        }
    }

    // ---------- Swap in the results ----------

    function swapResults() {
        stopAllTimers();
        fetch(location.href, { headers: { 'X-Requested-With': 'XMLHttpRequest' }, cache: 'no-store', credentials: 'same-origin' })
            .then(function (res) {
                if (!res.ok) throw new Error('bad status');
                return res.text();
            })
            .then(function (html) {
                var fresh = new DOMParser().parseFromString(html, 'text/html').getElementById('ld-root');
                var live = document.getElementById('ld-root');
                if (!fresh || !live) throw new Error('no ld-root');
                live.innerHTML = fresh.innerHTML;
                injectIcons(live);
                showDraw(live.querySelector('.ld-result') || document.getElementById('ld-winners'));
            })
            .catch(function () { location.reload(); });
    }

    // ---------- Init ----------

    injectIcons(document);
    startCountdown();

    var hero = document.querySelector('.ld-hero-drawing[data-ld-poll]');
    if (hero) {
        startWheel();
        startReelFlicker();
        startPolling(hero);
    }
})();
