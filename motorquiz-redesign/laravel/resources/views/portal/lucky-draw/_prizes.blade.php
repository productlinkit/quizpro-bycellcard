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
            {{-- Redesign: a slider of fixed prize banners instead of the CMS picture (the motorbike first, as on
                 Home, then the other prizes); the CMS name and winner count stay below. Styles in
                 motorquiz-prize.css; the script is just below. --}}
            @php
                $slides = [
                    ['img/motorquiz/prize-slide-1.webp', $grand->name],
                    ['img/motorquiz/prize-slide-2.webp', 'PlayStation 5'],
                    ['img/motorquiz/prize-slide-3.webp', 'Smart Band'],
                    ['img/motorquiz/prize-slide-4.webp', 'Redmi 5G'],
                ];
            @endphp
            <div class="ld-prize-ico lg photo mq-prize-slider" id="mqPrizeSlider" aria-roledescription="carousel">
                <div class="mq-prize-track">
                    @foreach ($slides as $i => [$src, $alt])
                        <img class="mq-prize-slide" src="{{ asset($src) }}" alt="{{ $alt }}" width="1200" height="757" @if ($i > 0) loading="lazy" @endif>
                    @endforeach
                </div>
                <div class="mq-prize-dots">
                    @foreach ($slides as $i => $slide)
                        <button type="button" aria-label="{{ $i + 1 }} / {{ count($slides) }}"{!! $i === 0 ? ' aria-current="true"' : '' !!}></button>
                    @endforeach
                </div>
            </div>
            <script>
                // Prize slider: swipe or tap a dot; it moves on by itself every 3.5 s, and waits while touched.
                (function () {
                    var box = document.getElementById('mqPrizeSlider');
                    if (!box) return;
                    var track = box.querySelector('.mq-prize-track'), dots = box.querySelectorAll('.mq-prize-dots button');
                    var count = dots.length, current = 0, timer = null;
                    function go(i) { track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); }
                    function mark() {
                        current = Math.round(track.scrollLeft / track.clientWidth);
                        dots.forEach(function (d, i) { d.toggleAttribute('aria-current', i === current); });
                    }
                    function start() {
                        if (timer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                        timer = setInterval(function () { go((current + 1) % count); }, 3500);
                    }
                    function stop() { clearInterval(timer); timer = null; }
                    track.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
                    dots.forEach(function (d, i) { d.addEventListener('click', function () { stop(); go(i); start(); }); });
                    box.addEventListener('pointerdown', stop);
                    box.addEventListener('pointerup', start);
                    box.addEventListener('pointerleave', start);
                    start();
                })();
            </script>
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
