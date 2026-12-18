/* Theme and sound settings, stored in the browser only. */
(function () {
    function raw(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function setRaw(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

    // Six themes, one look: the Home artwork (soft clouds) on the top part of the page, fading into white below.
    // Each colour theme tints the same artwork with a hue turn, so no extra images are needed. The first theme is
    // the default (Sunset Glow, the artwork as it is).
    //   base: page colour below the clouds   deep: stronger colour for popup headers   tint: CSS filter on the clouds
    var COVER = '/img/motorquiz/home-bg.webp', COVER_WIDE = '/img/motorquiz/home-bg-wide.webp';
    var THEMES = [
        { id: 'orange', name: 'Sunset Glow', base: '#FBF6F3', deep: '#FEF2E8', tint: 'none' },
        { id: 'sky', name: 'Sky', base: '#FFFFFF', deep: '#3A8FD6', tint: 'hue-rotate(185deg) saturate(1.9)' },
        { id: 'mint', name: 'Mint', base: '#FFFFFF', deep: '#2FA06B', tint: 'hue-rotate(120deg) saturate(1.6)' },
        { id: 'lavender', name: 'Lavender', base: '#FFFFFF', deep: '#7A5BD0', tint: 'hue-rotate(240deg) saturate(1.7)' },
        { id: 'rose', name: 'Rose', base: '#FFFFFF', deep: '#D9588A', tint: 'hue-rotate(-35deg) saturate(1.8)' },
        { id: 'sand', name: 'Sand', base: '#FFFFFF', deep: '#B58A3C', tint: 'hue-rotate(15deg) saturate(1.1)' }
    ];
    var INK = '#141A3A';

    // Text that sits straight on the page background: dark on every theme (all page colours are light)
    var ON_BG = '.page-header,.page-header-back,.mq-on-bg,.mq-lead,.mq-section-label,.mq-legal,.mq-prize-section,.mq-page-title,.mq-hl-1,.mq-hl-3,.intro,.note,.faq';

    // The clouds: a fixed layer over the top of the page that fades out towards the white below
    var FADE = '-webkit-mask-image:linear-gradient(to bottom,#000 55%,transparent);mask-image:linear-gradient(to bottom,#000 55%,transparent)';
    // A soft peach sky under the artwork, so the top reads as coloured: the tint turns both into the theme's colour.
    var SKY = 'linear-gradient(180deg,#FFD7B5 0,#FFE9D8 45%,rgba(255,244,236,0) 100%)';
    function clouds(t, cover) {
        return 'background:url(' + cover + ') center top/cover no-repeat,' + SKY + ';filter:' + t.tint + ';' + FADE;
    }

    var css = THEMES.map(function (t) {
        var d = '[data-theme="' + t.id + '"]';
        var out = 'html' + d + '{background:' + t.base + ';--qp-bg:' + t.base + ';--qp-top:' + t.deep + '}' +
            'html' + d + ' body,html' + d + ' body.mq-home{background:transparent}' +
            'html' + d + ' body::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:64vh;z-index:0;pointer-events:none;' + clouds(t, COVER) + '}' +
            '@media (min-aspect-ratio:1/1){html' + d + ' body::before{background-image:url(' + COVER_WIDE + '),' + SKY + '}}' +
            // picker preview: a small page with the same clouds over white
            '.theme-prev[data-prev="' + t.id + '"]{background:' + t.base + '}' +
            '.theme-prev[data-prev="' + t.id + '"]::before{content:"";position:absolute;left:0;right:0;top:0;height:70%;' + clouds(t, COVER) + '}';
        if (t.id !== THEMES[0].id) {
            out += ON_BG.split(',').map(function (q) { return d + ' ' + q; }).join(',') + '{color:' + INK + ' !important}';
        }
        return out;
    }).join('') + '.theme-prev>*{position:relative}.dot-theme.theme-prev::before{height:100%;-webkit-mask-image:none;mask-image:none}';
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
