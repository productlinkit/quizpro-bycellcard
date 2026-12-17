@extends('portal.layouts.main')

{{-- Redesign: the Home look (background, headline, prize art, Play button) lives in motorquiz-home.css, scoped to body.mq-home. --}}
@section('body_class', 'mq-home')

@section('css')
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Poppins:ital,wght@0,500;0,700;0,800;1,800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="{{ asset('theme/css/motorquiz-home.css') }}?v={{ filemtime(public_path('theme/css/motorquiz-home.css')) }}" />
@endsection

{{-- The splash is a direct child of <body>, before .content-wrapper, as in the design. --}}
@section('before_wrapper')
    <x-portal.home-splash />
@endsection

@section('content')
    {{-- Redesign: a small logo and the profile card share one row, leaving the height to the prize art. --}}
    <div class="mq-home-top">
    <x-portal.qf-home-header />

    @php
        $player = auth()->user();
    @endphp

    <div class="home-profile">
        @guest
        {{-- Business feedback v3: no Login button; the whole card leads to login. --}}
        <a href="{{ route('login') }}" class="home-guest-link d-flex align-items-center text-reset text-decoration-none">
            <div class="avatar guest-avatar"><span class="qf-icon-profile"></span></div>
            <div class="flex-grow-1 ms-2 min-w-0">
                <div class="home-profile-name">{{ __('portal.home.guest_hi') }}</div>
                <div class="home-profile-status">{{ __('portal.home.guest_hint') }}</div>
            </div>
        </a>
        @else
        <div class="row gx-0">
            <div class="col-7 text-start">
                <div class="d-flex align-items-center">
                    <x-portal.avatar-upload :user="$player" link-class="avatar home-ava-edit" cam-class="home-ava-cam" />
                    {{-- Business feedback: no plan line under the member's name, only the name. --}}
                    <div class="flex-grow-1 ms-2">
                        <div class="home-profile-name">{{ $player?->username ?? __('portal.home.guest') }}</div>
                    </div>
                </div>
            </div>
            <div class="col-5 text-end">
                <div class="h-100 d-flex align-items-center justify-content-end">
                    <div class="home-profile-points">
                        <span class="home-profile-points-badge"><span class="qf-icon-crown"></span></span>
                        {{ number_format((int) ($player?->leaderboard?->total_point ?? 0)) }}
                    </div>
                </div>
            </div>
        </div>
        @endguest
    </div>
    </div>

    <x-portal.qf-quick-play-card :allowance="$allowance" :grand-prize="$grandPrize" />

    {{-- The category grid (#categories) is hidden: Play Now is the only way to play.
         $categories is still passed by HomeController so the grid can come back. --}}
@endsection

@section('js')

@if (session('failed'))
    <script>
        Swal.fire({
            icon: 'error',
            title: {{ Illuminate\Support\Js::from(__('portal.common.toast_failed')) }},
            text: {{ Illuminate\Support\Js::from(session('failed.error_message')) }}
        }).then((result) => {
            if (result.isConfirmed || result.isDismissed) {
                if ("{{ session('failed.error_type') }}" == 'auth') {
                    window.location.href = "{{ route('login') }}"
                } else if ("{{ session('failed.error_type') }}" == 'subscription') {
                    window.location.href = "{{ route('profile.index') }}"
                }
            }
        });
    </script>
@endif

@if (session('info'))
    <script>
        Swal.fire({
            icon: 'info',
            title: {{ Illuminate\Support\Js::from(__('portal.common.toast_info')) }},
            text: {{ Illuminate\Support\Js::from(session('info.error_message')) }}
        }).then((result) => {
            if (result.isConfirmed || result.isDismissed) {
                if ("{{ session('info.error_type') }}" == 'auth') {
                    window.location.href = "{{ route('login') }}"
                } else if ("{{ session('info.error_type') }}" == 'subscription') {
                    window.location.href = "{{ route('profile.index') }}"
                }
            }
        });
    </script>
@endif

<script>
    // Splash: it fades out after a moment and Home shows.
    (function () {
        var splash = document.getElementById('splash');
        if (!splash) return;
        setTimeout(function () {
            splash.classList.add('out');
            setTimeout(function () { splash.remove(); }, 350);
        }, 3000);   // logo spins, rushes forward, then settles in slow motion
    })();
</script>
@endsection
