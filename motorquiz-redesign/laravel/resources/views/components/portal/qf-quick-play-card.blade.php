@props(['allowance' => null, 'grandPrize' => null])
{{-- Home Play Now card: the MotorQuiz banner, the "Win 1 Motorbike every week" line, the weekly leaderboard prize strip
     and the Play button. $allowance is PlayAllowance::overview() for a member (null for a guest).
     A member with plays left gets a form: the Play button posts straight to quiz.quick, which picks a random quiz
     and level (no level picker). Otherwise the card is a plain box and its button is a link: to the Subscribe page
     for a member with no plan or no plays left ("Subscribe to continue playing"), to login for a guest, because
     Quick Play needs an account. The card itself is not a link, so the prize strip link is never nested in another. --}}
@php
    $member = auth()->check();
    $plan = $allowance['plan'] ?? null;
    $left = (int) ($allowance['left'] ?? 0);
    $canPlay = $member && $left > 0;
    // A member whose plan has nothing left.
    $allPlayed = $member && $plan && ! $canPlay;
    // Button label states of the design: Play Now (a member with plays left, and a guest, whose button links to
    // login), Subscribe to continue playing, Subscribe Now (member without a plan). There is no free Trial.
    $btnLabel = match (true) {
        $canPlay => __('portal.home.play_now'),
        $allPlayed => __('portal.home.all_played'),
        $member => __('portal.mq.subscribe_now_btn'),
        default => __('portal.home.play_now'),
    };
@endphp
@if ($canPlay)
<form method="POST" action="{{ route('quiz.quick') }}" class="comp-card mq-hero" id="quickPlay">
    @csrf
@else
<div class="comp-card mq-hero" id="quickPlay">
@endif
    <span class="comp-shell" aria-hidden="true"></span>
    {{-- Redesign: the three-line headline sits above the prize art (styles in motorquiz-home.css). --}}
    <span class="comp-title mq-headline">
        <span class="mq-hl-1">{{ __('portal.home.hero_play_quiz') }}</span>
        <span class="mq-hl-2"><span>{{ __('portal.home.hero_win_motorbike') }}</span></span>
        <span class="mq-hl-3">{{ __('portal.home.hero_every_week') }}</span>
        <span class="mq-hl-burst" aria-hidden="true"><i></i><i></i><i></i></span>
    </span>
    {{-- Redesign: fixed prize art (motorbike on a podium with gifts) instead of the CMS grand prize picture;
         the grand prize name is still its alt text. The glint and sparkles are decoration only. --}}
    <span class="mq-banner mq-prize-stage">
        <span class="mq-prize-stage-halo" aria-hidden="true"></span>
        <span class="mq-prize-stage-bike">
            <img src="{{ asset('img/motorquiz/home-motorbike.webp') }}" alt="{{ $grandPrize['name'] ?? __('portal.home.hero_win_motorbike') }}" width="1100" height="553">
            <span class="mq-prize-stage-glint" aria-hidden="true"></span>
            <span class="mq-sparkle s1" aria-hidden="true"></span><span class="mq-sparkle s2" aria-hidden="true"></span><span class="mq-sparkle s3" aria-hidden="true"></span><span class="mq-sparkle s4" aria-hidden="true"></span><span class="mq-sparkle s5" aria-hidden="true"></span>
        </span>
    </span>
    {{-- Redesign: the top 3 of the weekly leaderboard (read-only, WeeklyStandings as on the Prize tab), with a link
         to the Prize page: it opens on the grand prize (the motorbike), then the weekly leaderboard, for guests too. --}}
    @php
        $top3 = \App\Support\Leaderboard\WeeklyStandings::top(3);
        $myId = auth()->id() ? (int) auth()->id() : null;
        // One laurel branch (stem and leaves), drawn in currentColor; mirrored for the other side.
        $branch = '<path d="M17 42C7 36 3 22 9 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><g fill="currentColor"><path d="M15 38c-5 1-8-1-9-4 4-1 7 1 9 4z"/><path d="M10 31c-5 0-7-3-7-6 4 0 6 2 7 6z"/><path d="M7.5 23c-4-1-6-4-5-7 3 1 5 4 5 7z"/><path d="M7.5 15c-3-2-4-5-2-8 2 2 3 5 2 8z"/><path d="M12 35c1-4 4-6 7-6 0 3-3 6-7 6z"/><path d="M9 27c0-4 2-6 5-7 1 3-1 6-5 7z"/><path d="M8 19c-1-4 1-6 4-8 1 3 0 6-4 8z"/></g>';
        $wreath = '<svg viewBox="0 0 40 40" aria-hidden="true"><g transform="translate(1 3) scale(.8)">' . $branch . '</g><g transform="translate(39 3) scale(-.8 .8)">' . $branch . '</g></svg>';
    @endphp
    <section class="mq-home-lb">
        <div class="mq-home-lb-head">
            <span class="mq-home-lb-ico" aria-hidden="true"><svg class="mq-laurel" viewBox="0 0 24 44">{!! $branch !!}</svg><svg class="mq-trophy" viewBox="0 0 32 32"><defs><linearGradient id="mqTrophyGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#E39A1C"/></linearGradient></defs><path d="M8 6H4.5v2.5A5 5 0 0 0 10 13.4M24 6h3.5v2.5a5 5 0 0 1-5.5 4.9" fill="none" stroke="#E3A02A" stroke-width="2.2" stroke-linecap="round"/><path d="M8 3h16v8a8 8 0 0 1-16 0z" fill="url(#mqTrophyGold)"/><path d="M16 5.5l1.2 2.5 2.7.3-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.3z" fill="#fff" opacity=".85"/><rect x="14.3" y="18" width="3.4" height="4.5" fill="#E3A02A"/><rect x="9.5" y="22.5" width="13" height="5.5" rx="1.6" fill="#C98516"/></svg></span>
            <b>{{ __('portal.mq.weekly_leaderboard') }}</b>
            <a href="{{ route('lucky-draw.index') }}">{{ __('portal.home.view_full_leaderboard') }} <span aria-hidden="true">&rarr;</span></a>
        </div>
        {{-- Always three rows: a place nobody holds yet shows as an empty row. --}}
        <ol class="mq-home-lb-rows">
            @foreach ([1, 2, 3] as $position)
                @php $player = $top3->firstWhere('position', $position); @endphp
                @if (! $player)
                    <li class="r{{ $position }} is-empty">
                        <span class="mq-medal">{!! $wreath !!}<b>{{ $position }}</b></span>
                        <span class="mq-home-lb-ava"><span class="qf-icon-profile"></span></span>
                        <span class="mq-home-lb-name">&mdash;</span>
                        <span class="mq-home-lb-pts">&mdash;</span>
                    </li>
                    @continue
                @endif
                <li class="r{{ $position }}{{ $player['user_id'] === $myId ? ' is-me' : '' }}">
                    <span class="mq-medal">{!! $wreath !!}<b>{{ $position }}</b></span>
                    <span class="mq-home-lb-ava">@if ($player['avatar'])<img src="{{ $player['avatar'] }}" alt="">@else<span class="qf-icon-profile"></span>@endif</span>
                    <span class="mq-home-lb-name">{{ $player['name'] }}</span>
                    <span class="mq-home-lb-pts">{{ number_format($player['points']) }}</span>
                </li>
            @endforeach
        </ol>
    </section>
@if ($canPlay)
    <button type="submit" class="comp-btn border-0"><span class="fa fa-play"></span> <span id="compBtn">{{ $btnLabel }}</span></button>
</form>
@else
    <a href="{{ $member ? route('subscribe.show') : route('login') }}" class="comp-btn"><span class="fa fa-play"></span> <span id="compBtn">{{ $btnLabel }}</span></a>
</div>
@endif

<script>
    // Play Now card: gentle tilt with the pointer, tap ripple.
    // Null-safe for every variant (member form, Subscribe link, login link).
    (function () {
        var card = document.getElementById('quickPlay');
        if (!card) return;
        var btn = card.querySelector('.comp-btn');
        // A double tap on Play Now must not start two runs: the first submit goes through, further ones are dropped.
        if (card.tagName === 'FORM') {
            card.addEventListener('submit', function (e) {
                if (card.getAttribute('data-submitted') === '1') { e.preventDefault(); return; }
                card.setAttribute('data-submitted', '1');
            });
            // Coming back through Back/forward cache: the page is usable again.
            window.addEventListener('pageshow', function (e) {
                if (e.persisted) { location.reload(); }
            });
        }
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        function follow(e) {
            var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
            card.style.setProperty('--px', x.toFixed(3));
            card.style.setProperty('--py', y.toFixed(3));
            card.classList.add('is-live');
        }
        function rest() {
            card.classList.remove('is-live');
            card.style.removeProperty('--px'); card.style.removeProperty('--py');
        }
        card.addEventListener('pointermove', follow);
        card.addEventListener('pointerdown', follow);
        card.addEventListener('pointerleave', rest);
        card.addEventListener('pointercancel', rest);
        if (btn) {
            btn.addEventListener('pointerdown', function (e) {
                var r = btn.getBoundingClientRect(), w = document.createElement('i');
                w.className = 'comp-ripple';
                w.style.left = (e.clientX - r.left) + 'px'; w.style.top = (e.clientY - r.top) + 'px';
                btn.appendChild(w);
                setTimeout(function () { w.remove(); }, 600);
            });
        }
    })();
</script>
