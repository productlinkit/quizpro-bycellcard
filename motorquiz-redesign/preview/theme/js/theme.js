/* Theme and sound settings, stored in the browser only. */
(function () {
    function raw(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function setRaw(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

    // Six themes. The default (Sunset Glow) shows the Home artwork (soft clouds) over the top part, fading into white.
    // Mint has its own light pattern at the top (ribbons) over a soft tint, fading into white the same way, and waves
    // at the bottom. Garden is a flat sage page with hanging vines at the top and rounded bushes with flowers at the
    // bottom, both repeated across the width. Three are calm illustrated scenes: a sky that lightens
    // downwards, a small picture in the top corners and a low landscape just above the bottom nav, with the middle
    // left empty so the scene never competes with the content.
    //   base: page colour   deep: stronger colour for popup headers   tint: CSS filter on the clouds
    //   top/decor: a colour theme's tint at the top and its pattern (SVG)
    //   ground/fill: the landscape at the bottom (colour and scene themes) and its lowest colour, which fills the
    //   screen below it
    //   sky/scene: a scene theme's sky colour and top picture (SVG, so it stays sharp)
    //   tile: the top and bottom pictures repeat across the width instead of stretching (keeps round shapes round)
    //   pano: the bottom picture is a panorama that repeats across, centred (its left and right edges meet)
    var COVER = '/img/motorquiz/home-bg.webp', COVER_WIDE = '/img/motorquiz/home-bg-wide.webp', DIR = '/theme/images/themes/';
    var THEMES = [
        { id: 'orange', name: 'Sunset Glow', base: '#FBF6F3', deep: '#FEF2E8', tint: 'none' },
        { id: 'garden', name: 'Garden', base: '#EAE6C3', deep: '#6F8A4F', sky: '#EAE6C3', scene: 'garden-top.svg', ground: 'garden-ground.svg', fill: '#6F8A4F', tile: true },
        { id: 'mint', name: 'Mint', base: '#FFFFFF', deep: '#2FA06B', top: '#DDF6EA', decor: 'decor-mint.svg', ground: 'decor-mint-ground.svg', fill: '#A8E5C8' },
        { id: 'desert', name: 'Desert', base: '#FBF6EE', deep: '#C98A4B', sky: '#C3E2F5', scene: 'scene-desert-top.svg', ground: 'scene-desert-ground.svg', fill: '#EDD3A6', pano: true },
        { id: 'beach', name: 'Beach', base: '#F4FAFD', deep: '#2E8FA8', sky: '#C2E3F6', scene: 'scene-beach-top.svg', ground: 'scene-beach-ground.svg', fill: '#F1DDB8', pano: true },
        { id: 'mountain', name: 'Mountain', base: '#F5FBF6', deep: '#4F8F5A', sky: '#CBE9F6', scene: 'scene-mountain-top.svg', ground: 'scene-mountain-ground.svg', fill: '#C5E5A8', pano: true }
    ];
    var INK = '#141A3A';

    // Text that sits straight on the page background: dark on every theme (all page colours are light)
    var ON_BG = '.page-header,.page-header-back,.mq-on-bg,.mq-lead,.mq-section-label,.mq-legal,.mq-prize-section,.mq-page-title,.mq-hl-1,.mq-hl-3,.intro,.note,.faq';

    // Clouds: a layer over the top of the page fading out towards the white below, with a soft peach sky under the
    // artwork so the top reads as coloured (the tint turns both into the theme's colour)
    var FADE_DOWN = '-webkit-mask-image:linear-gradient(to bottom,#000 55%,transparent);mask-image:linear-gradient(to bottom,#000 55%,transparent)';
    var SKY = 'linear-gradient(180deg,#FFD7B5 0,#FFE9D8 45%,rgba(255,244,236,0) 100%)';
    function clouds(t, cover) {
        return 'background:url(' + cover + ') center top/cover no-repeat,' + SKY + ';filter:' + t.tint + ';' + FADE_DOWN;
    }

    // The layers sit at z-index -1: behind every page's content, above only the page colour.
    var css = THEMES.map(function (t) {
        var d = '[data-theme="' + t.id + '"]', p = '.theme-prev[data-prev="' + t.id + '"]';
        var out = 'html' + d + '{background:' + t.base + ';--qp-bg:' + t.base + ';--qp-top:' + t.deep + '}' +
            'html' + d + ' body,html' + d + ' body.mq-home{background:transparent}' +
            p + '{background:' + t.base + '}';
        if (t.decor) {
            // a soft tint at the top with the theme's pattern over it, both fading into white
            out += 'html' + d + ' body::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:58vh;z-index:-1;pointer-events:none;background:url(' + DIR + t.decor + ') center top/max(100%,460px) auto no-repeat,linear-gradient(180deg,' + t.top + ',rgba(255,255,255,0));filter:none;' + FADE_DOWN + '}' +
                p + '::before{content:"";position:absolute;left:0;right:0;top:0;height:70%;background:url(' + DIR + t.decor + ') center top/100% auto no-repeat,linear-gradient(180deg,' + t.top + ',rgba(255,255,255,0));' + FADE_DOWN + '}';
        } else if (t.scene) {
            // the sky fills the page and lightens downwards; the top picture sits at the top
            out += 'html' + d + '{background:linear-gradient(180deg,' + t.sky + ' 0,' + t.base + ' 75vh) ' + t.base + ' no-repeat fixed}' +
                'html' + d + ' body::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:60vw;max-height:300px;z-index:-1;pointer-events:none;background:url(' + DIR + t.scene + ') ' + (t.tile ? 'left top/400px auto repeat-x' : 'center top/min(100%,500px) auto no-repeat') + ';-webkit-mask-image:none;mask-image:none;filter:none}' +
                p + '{background:linear-gradient(180deg,' + t.sky + ' 0,' + t.base + ' 100%)}' +
                p + '::before{content:"";position:absolute;left:0;right:0;top:0;height:50%;background:url(' + DIR + t.scene + ') ' + (t.tile ? 'left top/180% auto repeat-x' : 'center top/100% auto no-repeat') + '}';
        } else {
            out += 'html' + d + ' body::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:64vh;z-index:-1;pointer-events:none;' + clouds(t, COVER) + '}' +
                '@media (min-aspect-ratio:1/1){html' + d + ' body::before{background-image:url(' + COVER_WIDE + '),' + SKY + '}}' +
                p + '::before{content:"";position:absolute;left:0;right:0;top:0;height:70%;' + clouds(t, COVER) + '}';
        }
        if (t.ground) {
            // the landscape sits a little above the bottom nav so it shows over it, and its lowest colour fills the
            // screen below it (no empty band)
            out += 'html' + d + ' body::after{content:"";position:fixed;left:0;right:0;bottom:0;height:calc(min(34vw,170px) + 96px);z-index:-1;pointer-events:none;background:url(' + DIR + t.ground + ') ' + (t.tile ? 'left top/auto min(34vw,170px) repeat-x' : t.pano ? 'center top/auto min(34vw,170px) repeat-x' : 'center top/100% min(34vw,170px) no-repeat') + ',linear-gradient(' + t.fill + ',' + t.fill + ') center bottom/100% 100px no-repeat}' +
                p + '::after{content:"";position:absolute;left:0;right:0;bottom:0;height:24%;background:url(' + DIR + t.ground + ') ' + (t.tile ? 'left bottom/auto 100% repeat-x' : t.pano ? 'center bottom/auto 100% repeat-x' : 'center bottom/100% 100% no-repeat') + '}';
        }
        if (t.id !== THEMES[0].id) {
            out += ON_BG.split(',').map(function (q) { return d + ' ' + q; }).join(',') + '{color:' + INK + ' !important}';
        }
        return out;
    }).join('') +
        // Wide screens stay minimal: the top and bottom pictures keep to a band around the app column and fade out
        // towards the sides instead of filling the whole width.
        '@media (min-width:768px){html[data-theme] body::before,html[data-theme] body::after{left:50%;right:auto;width:min(100vw,960px);transform:translateX(-50%)}' +
        'html[data-theme] body::after{-webkit-mask-image:linear-gradient(to right,transparent,#000 28%,#000 72%,transparent);mask-image:linear-gradient(to right,transparent,#000 28%,#000 72%,transparent)}' +
        'html[data-theme] body::before{-webkit-mask-image:linear-gradient(to bottom,#000 55%,transparent),linear-gradient(to right,transparent,#000 28%,#000 72%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(to bottom,#000 55%,transparent),linear-gradient(to right,transparent,#000 28%,#000 72%,transparent);mask-composite:intersect}}' +
        '.theme-prev>*{position:relative}.dot-theme.theme-prev::before{height:100%;-webkit-mask-image:none;mask-image:none}.dot-theme.theme-prev::after{display:none}';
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
