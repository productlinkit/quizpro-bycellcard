/* Theme and sound settings, stored in the browser only. */
(function () {
    function raw(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function setRaw(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

    // The first theme is the default (Sunset Glow, a light #FEF2E8 page); the rest are tiled wallpapers
    var THEMES = [
        { id: 'orange', name: 'Sunset Glow', bg: '#FEF2E8', top: '#FEF2E8', base: '#FBF6F3', cover: '/img/motorquiz/home-bg.webp', coverWide: '/img/motorquiz/home-bg-wide.webp' },
        { id: 'squiggle-blue', name: 'Blue Squiggle', ink: '#141A3A', base: '#EEF4F7', bg: '#FFFFFF', top: '#1F5C7A', img: 'squiggle-blue.svg', tile: 480 },
        { id: 'squiggle-retro', name: 'Retro Squiggle', ink: '#141A3A', base: '#F7F4EC', bg: '#F5F3EA', top: '#C2662D', img: 'squiggle-retro.svg', tile: 560 },
        { id: 'green-wave', name: 'Green Wave', ink: '#141A3A', base: '#F7F1DE', bg: '#F3EBD3', top: '#3F8A3A', img: 'green-wave.svg', tile: 96 },
        { id: 'birds', name: 'Birds', ink: '#FFFFFF', base: '#F6E6DC', halo: '#6B2610', bg: '#BF5C34', top: '#A44A26', img: 'birds.svg', tile: 380 },
        { id: 'fish', name: 'Fish', ink: '#141A3A', base: '#FEF6D8', bg: '#FDF0BE', top: '#4A78B8', img: 'fish.svg', tile: 420 }
    ];

    // Wallpaper: colour plus an optional vector pattern tiled at `tile` px (scale shrinks it for the picker previews)
    function bgCss(t, scale) {
        if (t.cover) return 'background-color:' + t.bg + ';background-image:url(' + t.cover + ');background-size:cover;background-position:center top;background-repeat:no-repeat';
        return 'background-color:' + t.bg + (t.img ? ';background-image:url(/theme/images/themes/' + t.img + ');background-size:' + Math.round(t.tile * (scale || 1)) + 'px' : '');
    }

    // Text that sits straight on the wallpaper: one ink colour per theme (white on the dark Birds, navy on the light ones),
    // with a soft halo in the wallpaper colour so it stays readable on top of the pattern
    var ON_BG = '.page-header,.page-header-back,.mq-on-bg,.mq-lead,.mq-section-label,.mq-legal,.mq-prize-section,.mq-page-title,.mq-hl-1,.mq-hl-3,.intro,.note,.faq';

    // Inject per-theme variable overrides for every theme, including the default one
    var css = THEMES.map(function (t) {
        return '[data-theme="' + t.id + '"]{--qp-bg:' + t.bg + ';--qp-top:' + t.top + '}' +
            '[data-theme="' + t.id + '"] body{' + bgCss(t) + ';background-attachment:fixed}' +
            '[data-theme="' + t.id + '"] body::before{background:linear-gradient(180deg,' + t.top + ' 0%,transparent 100%)}' +
            '.theme-prev[data-prev="' + t.id + '"]{' + bgCss(t, 0.5) + '}' +
            (t.coverWide ? '@media (min-aspect-ratio:1/1){[data-theme="' + t.id + '"] body{background-image:url(' + t.coverWide + ')}}' : '') +
            (t.ink ? ON_BG.split(',').map(function (q) { return '[data-theme="' + t.id + '"] ' + q; }).join(',') + '{color:' + t.ink + ' !important;text-shadow:0 1px 2px ' + (t.halo || t.bg) + ',0 0 8px ' + (t.halo || t.bg) + ',0 0 3px ' + (t.halo || t.bg) + '}' : '') +
            // Home: the wallpaper only fills the top part of the screen and fades into a plain light page below
            '[data-theme="' + t.id + '"] body.mq-home{background:' + t.base + ';background-image:none}' +
            '[data-theme="' + t.id + '"] body.mq-home::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:64vh;z-index:0;pointer-events:none;' + bgCss(t) + ';-webkit-mask-image:linear-gradient(to bottom,#000 58%,transparent);mask-image:linear-gradient(to bottom,#000 58%,transparent)}' +
            (t.coverWide ? '@media (min-aspect-ratio:1/1){[data-theme="' + t.id + '"] body.mq-home::before{background-image:url(' + t.coverWide + ')}}' : '');
    }).join('');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    function isKnown(id) {
        return THEMES.some(function (t) { return t.id === id; });
    }
    function applyTheme(id) {
        document.documentElement.setAttribute('data-theme', isKnown(id) ? id : THEMES[0].id);
    }
    function getTheme() {
        var id = raw('qp_theme');
        return isKnown(id) ? id : THEMES[0].id;
    }
    function setTheme(id) {
        if (!isKnown(id)) id = THEMES[0].id;
        setRaw('qp_theme', id);
        applyTheme(id);
    }
    function isSoundOn() { return raw('qp_sound') !== 'off'; }
    function setSound(on) { setRaw('qp_sound', on ? 'on' : 'off'); }

    applyTheme(raw('qp_theme'));

    // Tap sound: a short soft tick on buttons and links while Sound is on
    var actx;
    function tick() {
        if (!isSoundOn()) return;
        try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            if (actx.state === 'suspended') actx.resume();
            var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
            o.type = 'sine'; o.frequency.setValueAtTime(760, t); o.frequency.exponentialRampToValueAtTime(520, t + 0.08);
            g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
            o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.11);
        } catch (e) {}
    }
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a,button') && !e.target.closest('.switch')) tick(); }, true);

    window.QP_SETTINGS = {
        THEMES: THEMES,
        getTheme: getTheme,
        setTheme: setTheme,
        isSoundOn: isSoundOn,
        setSound: setSound,
        tick: tick
    };
})();
