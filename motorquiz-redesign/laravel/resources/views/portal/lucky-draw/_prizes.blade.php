@if ($prizes->isNotEmpty())
    @php
        $grand = $prizes->first();
        $label = fn ($prize) => $prize->position === 1
            ? __('portal.lucky_draw.prize_grand')
            : __('portal.lucky_draw.prize_nth', ['n' => $prize->position]);
        $count = fn ($prize) => trans_choice('portal.lucky_draw.winners_count', $prize->winners_count, ['count' => $prize->winners_count]);
    @endphp
    <div class="ld-annot">
    <section class="card-simple ld-card mq-grand-big">
        <div class="ld-sec-head">
            <span class="ld-sec-ico" data-ld-icon="gift"></span>
            <div><h3 class="section-title">{{ __('portal.lucky_draw.prizes_title') }}</h3><div class="ld-sec-sub">{{ __('portal.lucky_draw.prizes_sub', ['count' => $grand->winners_count, 'name' => $grand->name]) }}</div></div>
        </div>
        <div class="ld-prize-grand">
            <span class="ld-spark g1">{!! $spark !!}</span><span class="ld-spark g2">{!! $spark !!}</span>
            {{-- Redesign: the same fixed prize art as Home (motorbike on a podium with gifts) instead of the CMS
                 picture, so both pages show one motorbike; the CMS name and winner count stay below. --}}
            <span class="ld-prize-ico lg photo"><img class="ld-ill" src="{{ asset('img/motorquiz/home-motorbike.webp') }}" alt="{{ $grand->name }}"></span>
            <div>
                <span class="ld-prize-tag">{{ $label($grand) }}</span>
                <div class="ld-prize-name">{{ $grand->name }}</div>
                <div class="ld-prize-qty">{{ $count($grand) }}</div>
            </div>
        </div>
        @if ($prizes->count() > 1)
            <div class="ld-prize-grid">
                @foreach ($prizes->slice(1) as $prize)
                    <div class="ld-prize">
                        @if ($prize->image)
                            <span class="ld-prize-photo"><img src="{{ asset('storage/' . $prize->image) }}" alt="{{ $prize->name }}"></span>
                        @else
                            <span class="ld-prize-ico" data-ld-icon="gift"></span>
                        @endif
                        <div>
                            <div class="ld-prize-name">{{ $prize->name }}</div>
                            <div class="ld-prize-rank">{{ $label($prize) }} · {{ $count($prize) }}</div>
                        </div>
                    </div>
                @endforeach
            </div>
        @endif
    </section>
    </div>
@endif
