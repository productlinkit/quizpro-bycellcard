@extends('portal.layouts.main')

{{-- The design's page header, outside the container: back to the Prize tab, titled "Weekly Leaderboard". --}}
@section('before_container')
<div class="page-header">
    <div class="box-wrapper mx-auto text-center position-relative">
        <a href="{{ route('lucky-draw.index') }}" class="page-header-back" aria-label="{{ __('portal.mq.back_to_prize') }}"><span class="qf-icon-back"></span></a>
        {{ __('portal.mq.weekly_leaderboard') }}
    </div>
</div>
@endsection

@section('content')
@php
    // Read-only page: everything comes from WeeklyStandings through the controller
    // ($standings = top 10, $me = the viewer's own place or null, $endsAt = the week reset, Monday 00:00).
    $prizes = \App\Support\Leaderboard\WeeklyStandings::prizes();
    $places = count($prizes);
    $myId = auth()->id() ? (int) auth()->id() : null;
    $palette = ['#F4513B', '#8E6CEF', '#14b8a6', '#F59E0B', '#EC4899', '#22B573', '#1F6BFF'];

    // The avatar of a player: the picture when there is one, else a coloured circle (as in the design).
    $ava = function (string $class, ?string $picture, int $position) use ($palette) {
        $inner = $picture
            ? '<img src="' . e($picture) . '" alt="">'
            : '<span style="background:' . $palette[($position - 1) % count($palette)] . '"><span class="qf-icon-profile"></span></span>';

        return '<span class="' . $class . '">' . $inner . '</span>';
    };
    $pts = fn (int $points) => trans_choice('portal.mq.pts', $points, ['n' => number_format($points)]);

    // Podium order of the design: second place, the winner, third place. A place nobody holds yet stays on the
    // podium as an empty step with its cash prize (redesign: the podium always shows all three).
    $podium = collect([2, 1, 3])->map(fn ($rank) => $standings->firstWhere('position', $rank) ?? ['position' => $rank, 'empty' => true, 'prize' => $prizes[$rank - 1] ?? 0]);
    $rows = $standings->filter(fn ($player) => $player['position'] > 3);

    // First paint of the countdown (the script below keeps it ticking): days, hours and minutes, as in the design.
    $left = max(0, $endsAt->getTimestamp() - now()->getTimestamp());
    $tiles = [[intdiv($left, 86400), 'd'], [intdiv($left % 86400, 3600), 'h'], [intdiv($left % 3600, 60), 'm']];
    $ordinals = (array) __('portal.mq.ordinals');
@endphp
{{-- Prize pool, reset countdown and the cash of each place --}}
<section class="mq-pool" id="lbPool">
    <span class="mq-pool-deco" aria-hidden="true"></span><span class="mq-pool-shine" aria-hidden="true"></span>
    @foreach (['s1', 's2', 's3'] as $spark)
        <span class="mq-spark {{ $spark }}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg></span>
    @endforeach
    <div class="mq-pool-top">
        <div>
            <span class="mq-pool-label">{{ __('portal.mq.pool_label') }}</span>
            <b class="mq-pool-total">{{ \App\Support\Leaderboard\WeeklyStandings::money(\App\Support\Leaderboard\WeeklyStandings::prizePool()) }}</b>
        </div>
        <span class="mq-pool-trophy" id="lbTrophy" aria-hidden="true"></span>
    </div>
    <div class="mq-pool-count">
        <span>{{ __('portal.mq.resets_in') }}</span>
        {{-- data-target: the moment the week resets, ISO 8601 with offset (parsed by Date.parse in the script below).
             data-now: the server time (Unix seconds) at render, so the script can correct a wrong device clock. --}}
        <span class="mq-tiles" id="lbCount" data-target="{{ $endsAt->toIso8601String() }}" data-now="{{ now()->getTimestamp() }}">@foreach ($tiles as [$value, $unit])<span><b>{{ str_pad((string) $value, 2, '0', STR_PAD_LEFT) }}</b>{{ $unit }}</span>@endforeach</span>
    </div>
    <div class="mq-pool-prizes">
        @foreach ($prizes as $index => $prize)
            <div><small>{{ $ordinals[$index] ?? $index + 1 }}</small><b>{{ \App\Support\Leaderboard\WeeklyStandings::money($prize) }}</b></div>
        @endforeach
    </div>
</section>

{{-- Top 3 (always three places) --}}
<section class="mq-stage">
    <span class="mq-beam b1" aria-hidden="true"></span><span class="mq-beam b2" aria-hidden="true"></span><span class="mq-beam b3" aria-hidden="true"></span>
    <span class="mq-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    <div class="mq-podium">
        @foreach ($podium as $player)
            @if (! empty($player['empty']))
                <div class="mq-pod r{{ $player['position'] }} is-empty">
                    @if ($player['position'] === 1)
                        <span class="mq-pod-crown qf-icon-crown" aria-hidden="true"></span>
                    @endif
                    <span class="mq-pod-ava"><span><span class="qf-icon-profile"></span></span></span>
                    <span class="mq-pod-name">&mdash;</span>
                    <span class="mq-pod-pts">&nbsp;</span>
                    <span class="mq-pod-cash">{{ \App\Support\Leaderboard\WeeklyStandings::money($player['prize']) }}</span>
                    <span class="mq-pod-step"><b>{{ $player['position'] }}</b></span>
                </div>
                @continue
            @endif
            <div class="mq-pod r{{ $player['position'] }}{{ $player['user_id'] === $myId ? ' is-me' : '' }}">
                @if ($player['position'] === 1)
                    <span class="mq-pod-crown qf-icon-crown" aria-hidden="true"></span>
                @endif
                {!! $ava('mq-pod-ava', $player['avatar'], $player['position']) !!}
                <span class="mq-pod-name">{{ $player['name'] }}@if ($player['user_id'] === $myId) <em class="mq-lb-you">{{ __('portal.mq.you') }}</em>@endif</span>
                <span class="mq-pod-pts">{{ $pts($player['points']) }}</span>
                <span class="mq-pod-cash">{{ \App\Support\Leaderboard\WeeklyStandings::money($player['prize']) }}</span>
                <span class="mq-pod-step"><b>{{ $player['position'] }}</b></span>
            </div>
        @endforeach
    </div>
</section>
@if ($standings->isEmpty())
    <p class="text-center my-3" style="color:var(--mq-muted)">{{ __('portal.mq.no_players') }}</p>
@endif

{{-- Positions 4 to 10: the cash places first, then the divider, then the rest --}}
@if ($rows->isNotEmpty())
    <div class="card-simple-outer lb-list mq-full">
        <ul class="mq-rows">
            @foreach ($rows as $player)
                @php $isMe = $player['user_id'] === $myId; @endphp
                <li class="leaderboard-winner{{ $player['prize'] > 0 ? ' is-cash' : '' }}{{ $isMe ? ' is-me' : '' }}" style="--i:{{ $player['position'] - 4 }}">
                    <span class="mq-row-rank">{{ $player['position'] }}</span>
                    {!! $ava('mq-row-ava', $player['avatar'], $player['position']) !!}
                    <span class="mq-row-name"><span class="leaderboard-winner-info-name">{{ $player['name'] }}@if ($isMe) <em class="mq-lb-you">{{ __('portal.mq.you') }}</em>@endif</span><small>{{ $pts($player['points']) }}</small></span>
                    @if ($player['prize'] > 0)
                        <span class="mq-row-cash">{{ \App\Support\Leaderboard\WeeklyStandings::money($player['prize']) }}</span>
                    @elseif ($isMe && $me && $me['gap'] > 0)
                        <span class="mq-row-gap">{{ trans_choice('portal.mq.pts_to_top', $me['gap'], ['n' => $me['gap'], 'top' => $places]) }}</span>
                    @endif
                </li>
                @if ($player['position'] === $places)
                    <li class="mq-zone" aria-hidden="true"><span>{{ __('portal.mq.cash_zone') }}</span></li>
                @endif
            @endforeach
        </ul>
    </div>
@endif
@endsection

{{-- Your rank, always visible above the nav: outside the container, as in the design. --}}
@section('after_container')
<div class="mq-mybar" id="lbMe">
    <div class="box-wrapper mx-auto mq-mybar-in">
        @if ($me)
            @php
                $inCash = $me['position'] <= $places;
                $edge = $standings->firstWhere('position', $places)['points'] ?? 0;
                $pct = $inCash || $edge <= 0 ? 100 : max(6, min(100, (int) round($me['points'] / $edge * 100)));
                $picture = auth()->user()->profile_picture;
            @endphp
            {!! $ava('mq-row-ava', $picture ? asset('storage/' . $picture) : null, $me['position']) !!}
            <div class="mq-mybar-main">
                <b>#{{ $me['position'] }} · {{ $pts($me['points']) }}</b><small>{{ $inCash ? __('portal.mq.winning_keep', ['money' => \App\Support\Leaderboard\WeeklyStandings::money($me['prize'])]) : trans_choice('portal.mq.more_to_top', $me['gap'], ['n' => $me['gap'], 'top' => $places]) }}</small>
                <span class="mq-me-bar"><i style="width:{{ $pct }}%"></i></span>
            </div>
            <a href="{{ route('home.index') }}#quickPlay" class="btn button-primary mq-mybar-btn"><span class="fa fa-play"></span> {{ __('portal.mq.nav_play') }}</a>
        @elseif (auth()->check())
            {{-- A member without points yet: the guest bar's markup with a Play button instead of Login. --}}
            <div class="mq-mybar-main"><b>{{ __('portal.mq.play_to_join') }}</b></div>
            <a href="{{ route('home.index') }}#quickPlay" class="btn button-primary mq-mybar-btn"><span class="fa fa-play"></span> {{ __('portal.mq.nav_play') }}</a>
        @else
            <div class="mq-mybar-main"><b>{{ __('portal.mq.join_leaderboard') }}</b></div>
            <a href="{{ route('login') }}" class="btn button-primary mq-mybar-btn">{{ __('portal.mq.login') }}</a>
        @endif
    </div>
</div>
{{-- The design's 150px room under the list; the layout adds its own 65px spacer before the nav. --}}
<div class="bottom-spacer" style="height: 85px;"></div>
@endsection

@section('js')
<script src="{{ asset('theme/lucky-draw/ld-icons.js') }}"></script>
<script>
// Trophy of the pool card, and the live countdown to the weekly reset.
(function () {
    var trophy = document.getElementById('lbTrophy');
    if (trophy && window.LD_ICON) { trophy.innerHTML = window.LD_ICON('trophy'); }

    var box = document.getElementById('lbCount');
    if (!box) { return; }
    // data-target is ISO 8601 with a UTC offset; without a usable date the server-rendered tiles stay as they are.
    var target = Date.parse(box.getAttribute('data-target') || '');
    if (isNaN(target)) { return; }

    // Offset between the device clock and the server clock; 0 when the server time is missing.
    var skew = Date.now() - parseInt(box.getAttribute('data-now'), 10) * 1000;
    if (isNaN(skew)) { skew = 0; }

    var timer = null;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
        // Never below zero: at the reset the tiles stop on 00 and the timer is cleared.
        var s = Math.max(0, Math.floor((target - (Date.now() - skew)) / 1000));
        var parts = [[Math.floor(s / 86400), 'd'], [Math.floor(s % 86400 / 3600), 'h'], [Math.floor(s % 3600 / 60), 'm']];
        box.innerHTML = parts.map(function (p) { return '<span><b>' + pad(p[0]) + '</b>' + p[1] + '</span>'; }).join('');
        if (s <= 0 && timer !== null) { clearInterval(timer); timer = null; }
    }
    tick();
    // Minutes are the smallest tile, so the design refreshes every 30 s.
    if (target > Date.now() - skew) { timer = setInterval(tick, 30000); }
})();
</script>
@endsection
