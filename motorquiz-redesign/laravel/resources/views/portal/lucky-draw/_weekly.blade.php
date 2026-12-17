{{-- Leaderboard card of the Prize tab. Read-only: fed only by WeeklyStandings (the weekly board, reset every
     Monday 00:00). Business feedback (8 Dec 2026): "Weekly" / "Top 3 players", no period pill, no names or points
     under the podium avatars (the podium chip shows the player's points instead of the cash prize), a Player / Points header over ranks 4-5 with the points in place of the cash chip, no gap line
     under Your rank and no link to the full leaderboard. --}}
@php
    $places = count(\App\Support\Leaderboard\WeeklyStandings::prizes());
    $top = \App\Support\Leaderboard\WeeklyStandings::top($places);
    $mine = \App\Support\Leaderboard\WeeklyStandings::forUser(auth()->id());
    $palette = ['#F4513B', '#8E6CEF', '#14b8a6', '#F59E0B', '#EC4899', '#22B573', '#1F6BFF'];
    $myId = auth()->id() ? (int) auth()->id() : null;

    // The avatar of a player: the picture when there is one, else a coloured circle (as in the design).
    $ava = function (string $class, ?string $picture, int $position) use ($palette) {
        $inner = $picture
            ? '<img src="' . e($picture) . '" alt="">'
            : '<span style="background:' . $palette[($position - 1) % count($palette)] . '"><span class="qf-icon-profile"></span></span>';

        return '<span class="' . $class . '">' . $inner . '</span>';
    };
    $pts = fn (int $points) => trans_choice('portal.mq.pts', $points, ['n' => number_format($points)]);

    // Podium order of the design: second place, the winner, third place. A place nobody holds yet stays on the
    // podium as an empty step (redesign: the podium always shows all three).
    $podium = collect([2, 1, 3])->map(fn ($rank) => $top->firstWhere('position', $rank) ?? ['position' => $rank, 'empty' => true]);
    $rows = $top->filter(fn ($player) => $player['position'] > 3);
@endphp
<section class="mq-lb-card">
    <div class="mq-lb-head">
        <div><b>{{ __('portal.mq.top_players', ['n' => min(3, $places)]) }}</b></div>
    </div>
    <div class="mq-stage mq-stage-in">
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
                        <span class="mq-pod-cash">&mdash;</span>
                        <span class="mq-pod-step"><b>{{ $player['position'] }}</b></span>
                    </div>
                    @continue
                @endif
                <div class="mq-pod r{{ $player['position'] }}{{ $player['user_id'] === $myId ? ' is-me' : '' }}">
                    @if ($player['position'] === 1)
                        <span class="mq-pod-crown qf-icon-crown" aria-hidden="true"></span>
                    @endif
                    {!! $ava('mq-pod-ava', $player['avatar'], $player['position']) !!}
                    <span class="mq-pod-cash">{{ $pts($player['points']) }}</span>
                    <span class="mq-pod-step"><b>{{ $player['position'] }}</b></span>
                </div>
            @endforeach
        </div>
    </div>
    @if ($top->isEmpty())
        <p class="text-center mt-3 mb-1" style="color:var(--mq-muted)">{{ __('portal.mq.no_players') }}</p>
    @endif
    @if ($rows->isNotEmpty())
        <ul class="mq-rows">
            <li class="mq-rows-head"><span class="flex-grow-1">{{ __('portal.mq.lb_player') }}</span><span>{{ __('portal.mq.lb_points') }}</span></li>
            @foreach ($rows as $player)
                <li class="{{ $player['user_id'] === $myId ? 'is-me' : '' }}">
                    <span class="mq-row-rank">{{ $player['position'] }}</span>
                    {!! $ava('mq-row-ava', $player['avatar'], $player['position']) !!}
                    <span class="mq-row-name">{{ $player['name'] }}@if ($player['user_id'] === $myId) <em class="mq-lb-you">{{ __('portal.mq.you') }}</em>@endif</span>
                    <span class="mq-row-cash">{{ $pts($player['points']) }}</span>
                </li>
            @endforeach
        </ul>
    @endif

    @if (! auth()->check())
        <a class="mq-me mq-me-guest" href="{{ route('login') }}"><b>{{ __('portal.mq.login_to_join') }}</b><span class="qf-icon-arrow-right"></span></a>
    @elseif ($mine)
        @php
            $inTop = $mine['position'] <= $places;
            $last = $top->last()['points'] ?? 0;
            $pct = $inTop || $last <= 0 ? 100 : max(6, (int) round($mine['points'] / $last * 100));
            $picture = auth()->user()->profile_picture;
        @endphp
        <div class="mq-me">
            {!! $ava('mq-row-ava', $picture ? asset('storage/' . $picture) : null, $mine['position']) !!}
            <div class="mq-me-main">
                <div class="mq-me-top"><b>{{ __('portal.mq.your_rank', ['n' => $mine['position']]) }}</b><span>{{ $pts($mine['points']) }}</span></div>
                <span class="mq-me-bar"><i style="width:{{ $pct }}%"></i></span>
            </div>
        </div>
    @else
        <a class="mq-me mq-me-guest" href="{{ route('home.index') }}"><b>{{ __('portal.mq.play_to_join') }}</b><span class="qf-icon-arrow-right"></span></a>
    @endif
</section>
