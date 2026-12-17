@extends('portal.layouts.main')

{{-- The design's <body class="ld-page">: its "page rhythm" rules in ld.css (gutter and card spacing; the header is the shared logo header of the main pages). --}}
@section('body_class', 'ld-page')

{{-- Redesign: the Grand Prize banner slider (_prizes.blade.php). --}}
@section('css')
    <link rel="stylesheet" href="{{ asset('theme/css/motorquiz-prize.css') }}?v={{ filemtime(public_path('theme/css/motorquiz-prize.css')) }}" />
@endsection

@section('content')
    {{-- Home's header, rendered where Home renders it (inside the container, before the page body): its white strip is
         100vw wide, so it needs no slot outside the container, and the logo and top spacing match Home exactly. --}}
    <x-portal.qf-home-header />

    @php
        $spark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>';
        // Two date styles of the design: shortDate ("17 Nov") and LD.fmtDate ("23 Nov 2026", with the time "24 Nov 2026, 15:00").
        $fmt = fn ($date) => $date->translatedFormat('j M');
        $fmtYear = fn ($date) => $date->translatedFormat('j M Y');
        $fmtYearTime = fn ($date) => $date->translatedFormat('j M Y, H:i');
    @endphp

    <div id="ld-root">
    <h1 class="mq-page-title">{{ __('portal.lucky_draw.title') }}</h1>

    {{-- Owner correction (17 Dec 2026): 1. the grand prize, 2. the weekly leaderboard rewards (Home links to
         #mq-lb-prizes), 3. the weekly lucky draw: its state card and the top 10 entries in one section. --}}
    @if ($campaign)
        @include('portal.lucky-draw._prizes')
    @endif

    <section id="mq-lb-prizes">
        <h2 class="mq-prize-section">{{ __('portal.mq.weekly_rewards') }}</h2>
        @include('portal.lucky-draw._weekly')
    </section>

    <section id="mq-weekly-draw">
    <h2 class="mq-prize-section">{{ __('portal.mq.weekly_draw') }}</h2>
    @if (! $campaign)
        <section class="card-simple ld-card text-center">
            <span data-ld-icon="gift"></span>
            <h3 class="section-title mt-2">{{ __('portal.lucky_draw.none_title') }}</h3>
            <p class="mb-0">{{ __('portal.lucky_draw.none_text') }}</p>
        </section>
    @elseif ($state === 'drawing')
        @include('portal.lucky-draw._drawing')
        @include('portal.lucky-draw._period')
    @elseif ($state === 'completed')
        @include('portal.lucky-draw._winners')
    @else
        @include('portal.lucky-draw._hero')
    @endif

    {{-- The running campaign's card (_hero) holds the top 10 entries itself; the drawing and winners views
         replace that card, so the list follows them as a card of its own. --}}
    @if ($campaign && in_array($state, ['drawing', 'completed'], true))
        @include('portal.lucky-draw._entries-top10')
    @endif
    </section>
    </div>
@endsection

@section('js')
    <script>window.LD_BASE = @json(rtrim(asset(''), '/') . '/');</script>
    <script src="{{ asset('theme/lucky-draw/ld-icons.js') }}"></script>
    <script src="{{ asset('theme/lucky-draw/ld-page.js') }}"></script>
@endsection
