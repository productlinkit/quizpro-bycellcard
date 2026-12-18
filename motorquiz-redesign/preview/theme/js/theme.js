/* Theme and sound settings, stored in the browser only. */
(function () {
    function raw(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function setRaw(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

    // Six themes. Three show the Home artwork (soft clouds) over the top part, tinted to the theme's colour and
    // fading into white. Two show a light, sparse pattern at the bottom (fading upwards) under a soft tint at the top.
    // One is a scene: a sky with the sun and clouds at the top and grass above the bottom nav. The first theme is the
    // default (Sunset Glow, the artwork as it is).
    //   base: page colour   deep: stronger colour for popup headers   tint: CSS filter on the clouds
    //   top: tint at the top of a pattern theme   img/tile: the pattern and its tile size (px)
    //   sky/scene/ground: a scene theme's sky colour, top picture and bottom picture
    var COVER = '/img/motorquiz/home-bg.webp', COVER_WIDE = '/img/motorquiz/home-bg-wide.webp';
    var THEMES = [
        { id: 'orange', name: 'Sunset Glow', base: '#FBF6F3', deep: '#FEF2E8', tint: 'none' },
        { id: 'sky', name: 'Sky', base: '#FFFFFF', deep: '#3A8FD6', tint: 'hue-rotate(185deg) saturate(1.9)' },
        { id: 'mint', name: 'Mint', base: '#FFFFFF', deep: '#2FA06B', tint: 'hue-rotate(120deg) saturate(1.6)' },
        { id: 'sunny', name: 'Sunny Day', base: '#EEF9FE', deep: '#3A8FD6', sky: '#CAF0FD', scene: 'scene-sunny-top.webp', ground: 'scene-sunny-grass.webp' },
        { id: 'squiggle-retro', name: 'Retro Squiggle', base: '#FFFFFF', deep: '#C2662D', top: '#FBEBDD', img: 'soft-squiggle-retro.svg', tile: 560 },
        { id: 'birds', name: 'Birds', base: '#FFFFFF', deep: '#A44A26', top: '#FCE8DC', img: 'soft-birds.svg', tile: 460 }
    ];
    var INK = '#141A3A';

    // Text that sits straight on the page background: dark on every theme (all page colours are light)
    var ON_BG = '.page-header,.page-header-back,.mq-on-bg,.mq-lead,.mq-section-label,.mq-legal,.mq-prize-section,.mq-page-title,.mq-hl-1,.mq-hl-3,.intro,.note,.faq';

    // Clouds: a layer over the top of the page fading out towards the white below, with a soft peach sky under the
    // artwork so the top reads as coloured (the tint turns both into the theme's colour)
    var FADE_DOWN = '-webkit-mask-image:linear-gradient(to bottom,#000 55%,transparent);mask-image:linear-gradient(to bottom,#000 55%,transparent)';
    var FADE_UP = '-webkit-mask-image:linear-gradient(to top,#000 20%,transparent);mask-image:linear-gradient(to top,#000 20%,transparent)';
    var SKY = 'linear-gradient(180deg,#FFD7B5 0,#FFE9D8 45%,rgba(255,244,236,0) 100%)';
    function clouds(t, cover) {
        return 'background:url(' + cover + ') center top/cover no-repeat,' + SKY + ';filter:' + t.tint + ';' + FADE_DOWN;
    }
    // Pattern: a faint strip at the bottom of the page, fading out upwards (scale shrinks it for the previews)
    function pattern(t, scale) {
        return 'background:url(/theme/images/themes/' + t.img + ') center bottom/' + Math.round(t.tile * scale) + 'px repeat;' + FADE_UP;
    }

    // The layers sit at z-index -1: behind every page's content, above only the page colour.
    var css = THEMES.map(function (t) {
        var d = '[data-theme="' + t.id + '"]', p = '.theme-prev[data-prev="' + t.id + '"]';
        var out = 'html' + d + '{background:' + t.base + ';--qp-bg:' + t.base + ';--qp-top:' + t.deep + '}' +
            'html' + d + ' body,html' + d + ' body.mq-home{background:transparent}' +
            p + '{background:' + t.base + '}';
        if (t.scene) {
            // the sky fills the page and lightens downwards; the sun and clouds sit at the top, the grass just above
            // the bottom nav (about 56px of it hides behind the nav)
            var dir = '/theme/images/themes/';
            out += 'html' + d + '{background:linear-gradient(180deg,' + t.sky + ' 0,' + t.sky + ' 35vh,' + t.base + ' 80vh) ' + t.base + ' no-repeat fixed}' +
                'html' + d + ' body::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:62vw;max-height:380px;z-index:-1;pointer-events:none;background:url(' + dir + t.scene + ') center top/min(100%,620px) auto no-repeat;-webkit-mask-image:none;mask-image:none;filter:none}' +
                'html' + d + ' body::after{content:"";position:fixed;left:0;right:0;bottom:56px;height:28vw;max-height:180px;z-index:-1;pointer-events:none;background:url(' + dir + t.ground + ') center bottom/max(100%,640px) auto no-repeat}' +
                p + '{background:linear-gradient(180deg,' + t.sky + ' 0,' + t.base + ' 100%)}' +
                p + '::before{content:"";position:absolute;left:0;right:0;top:0;height:50%;background:url(' + dir + t.scene + ') center top/100% auto no-repeat}' +
                p + '::after{content:"";position:absolute;left:0;right:0;bottom:0;height:22%;background:url(' + dir + t.ground + ') center bottom/100% auto no-repeat}';
        } else if (t.img) {
            out += 'html' + d + ' body::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:46vh;z-index:-1;pointer-events:none;background:linear-gradient(180deg,' + t.top + ',rgba(255,255,255,0));-webkit-mask-image:none;mask-image:none;filter:none}' +
                'html' + d + ' body::after{content:"";position:fixed;left:0;right:0;bottom:0;height:40vh;z-index:-1;pointer-events:none;' + pattern(t, 1) + '}' +
                p + '::before{content:"";position:absolute;left:0;right:0;top:0;height:60%;background:linear-gradient(180deg,' + t.top + ',rgba(255,255,255,0))}' +
                p + '::after{content:"";position:absolute;left:0;right:0;bottom:0;height:50%;' + pattern(t, .32) + '}';
        } else {
            out += 'html' + d + ' body::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:64vh;z-index:-1;pointer-events:none;' + clouds(t, COVER) + '}' +
                '@media (min-aspect-ratio:1/1){html' + d + ' body::before{background-image:url(' + COVER_WIDE + '),' + SKY + '}}' +
                p + '::before{content:"";position:absolute;left:0;right:0;top:0;height:70%;' + clouds(t, COVER) + '}';
        }
        if (t.id !== THEMES[0].id) {
            out += ON_BG.split(',').map(function (q) { return d + ' ' + q; }).join(',') + '{color:' + INK + ' !important}';
        }
        return out;
    }).join('') + '.theme-prev>*{position:relative}.dot-theme.theme-prev::before{height:100%;-webkit-mask-image:none;mask-image:none}.dot-theme.theme-prev::after{display:none}';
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
