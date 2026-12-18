/* Theme and sound settings, stored in the browser only. */
(function () {
    function raw(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function setRaw(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

    // Calm themes: a soft page colour (with a tinted top) and, for some, one small image kept to the bottom or the side
    // so it never sits behind the content. The first theme is the default (Sunset Glow, the Home artwork).
    //   base: page colour   top: tint at the top   deep: stronger colour for popup headers
    //   img/bg/tile: the pattern and its colour (accent only)   edge: 'bottom' or 'side'
    var THEMES = [
        { id: 'orange', name: 'Sunset Glow', base: '#FBF6F3', bg: '#FEF2E8', top: '#FEF2E8', deep: '#FEF2E8', cover: '/img/motorquiz/home-bg.webp', coverWide: '/img/motorquiz/home-bg-wide.webp' },
        { id: 'sky', name: 'Sky', base: '#EEF5FB', top: '#BEDDF6', deep: '#3A8FD6' },
        { id: 'mint', name: 'Mint', base: '#EEF8F2', top: '#BFE9D3', deep: '#2FA06B' },
        { id: 'lavender', name: 'Lavender', base: '#F4F0FB', top: '#D9CEF5', deep: '#7A5BD0' },
        { id: 'rose', name: 'Rose', base: '#FDF0F4', top: '#F8CAD8', deep: '#D9588A' },
        { id: 'sand', name: 'Sand', base: '#F8F3E8', top: '#EBDDBA', deep: '#B58A3C' },
        { id: 'squiggle-blue', name: 'Blue Squiggle', base: '#EEF4F7', top: '#CFE3EE', deep: '#1F5C7A', bg: '#FFFFFF', img: 'squiggle-blue.svg', tile: 480, edge: 'bottom' },
        { id: 'squiggle-retro', name: 'Retro Squiggle', base: '#F7F4EC', top: '#F3DCC9', deep: '#C2662D', bg: '#F5F3EA', img: 'squiggle-retro.svg', tile: 560, edge: 'bottom' },
        { id: 'birds', name: 'Birds', base: '#F6E6DC', top: '#F3D3C3', deep: '#A44A26', bg: '#BF5C34', img: 'birds.svg', tile: 380, edge: 'bottom' },
        { id: 'green-wave', name: 'Green Wave', base: '#F7F1DE', top: '#DCEBCB', deep: '#3F8A3A', bg: '#F3EBD3', img: 'green-wave.svg', tile: 96, edge: 'side' },
        { id: 'fish', name: 'Fish', base: '#FEF6D8', top: '#FBE9A8', deep: '#4A78B8', bg: '#FDF0BE', img: 'fish.svg', tile: 420, edge: 'side' }
    ];
    var INK = '#141A3A';

    // Text that sits straight on the page background: dark on every theme (all page colours are light)
    var ON_BG = '.page-header,.page-header-back,.mq-on-bg,.mq-lead,.mq-section-label,.mq-legal,.mq-prize-section,.mq-page-title,.mq-hl-1,.mq-hl-3,.intro,.note,.faq';

    var MASK_BOTTOM = '-webkit-mask-image:linear-gradient(to top,#000 25%,transparent);mask-image:linear-gradient(to top,#000 25%,transparent)';
    var MASK_SIDE = '-webkit-mask-image:linear-gradient(to left,#000 30%,transparent);mask-image:linear-gradient(to left,#000 30%,transparent)';
    var MASK_SIDE_L = '-webkit-mask-image:linear-gradient(to right,#000 30%,transparent);mask-image:linear-gradient(to right,#000 30%,transparent)';
    // The accent image: a coloured strip with the pattern on it, fading out towards the content (scale shrinks it for the previews)
    function accent(t, sel, size, scale, left) {
        var img = 'background-color:' + t.bg + ';background-image:url(/theme/images/themes/' + t.img + ');background-size:' + Math.round(t.tile * (scale || 1)) + 'px;';
        var box = t.edge === 'bottom'
            ? 'left:0;right:0;bottom:0;height:' + size[0] + ';' + MASK_BOTTOM
            : (left ? 'top:0;bottom:0;left:0;width:' + size[1] + ';' + MASK_SIDE_L : 'top:0;bottom:0;right:0;width:' + size[1] + ';' + MASK_SIDE);
        return sel + '{content:"";position:absolute;pointer-events:none;' + box + ';' + img + '}';
    }

    var css = THEMES.map(function (t) {
        var d = '[data-theme="' + t.id + '"]', page = t.cover
            ? 'background:' + t.base + ' url(' + t.cover + ') center top/cover fixed no-repeat'
            : 'background:linear-gradient(180deg,' + t.top + ' 0,' + t.base + ' 42vh) ' + t.base + ' no-repeat fixed';
        var out = 'html' + d + '{' + page + ';--qp-bg:' + t.base + ';--qp-top:' + t.deep + '}' +
            'html' + d + ' body{background:transparent}' +
            d + ' body::before{background:none}' +
            (t.coverWide ? '@media (min-aspect-ratio:1/1){html' + d + '{background-image:url(' + t.coverWide + ')}}' : '') +
            // picker preview: a small page with the same colours and accent
            '.theme-prev[data-prev="' + t.id + '"]{background:' + (t.cover ? 'url(' + t.cover + ') center top/cover no-repeat ' + t.base : 'linear-gradient(180deg,' + t.top + ' 0,' + t.base + ' 70%) ' + t.base) + '}';
        if (t.img) {
            // the live page: a fixed strip behind the content (z-index -1, above only the page colour)
            out += 'html' + d + ' body::after{' + accent(t, '', ['26vh', 'min(14vw,72px)']).slice(1, -1).replace('position:absolute', 'position:fixed;z-index:-1') + '}';
            out += accent(t, '.theme-prev[data-prev="' + t.id + '"]::after', ['34%', '22%'], 0.5);
            // side images always come in a pair, left and right; only the bottom image may stand alone
            if (t.edge === 'side') {
                out += 'html' + d + ' body::before{' + accent(t, '', ['26vh', 'min(14vw,72px)'], 1, true).slice(1, -1).replace('position:absolute', 'position:fixed;z-index:-1') + '}';
                out += accent(t, '.theme-prev[data-prev="' + t.id + '"]::before', ['34%', '22%'], 0.5, true);
            }
        }
        if (t.id !== THEMES[0].id) {
            out += ON_BG.split(',').map(function (q) { return d + ' ' + q; }).join(',') + '{color:' + INK + ' !important}';
        }
        // Home: the default theme keeps the artwork on the top part only, fading into the plain page
        if (t.cover) {
            out += d + ' body.mq-home::before{content:"";position:fixed;left:0;right:0;top:0;bottom:auto;height:64vh;z-index:0;pointer-events:none;background:url(' + t.cover + ') center top/cover no-repeat;-webkit-mask-image:linear-gradient(to bottom,#000 58%,transparent);mask-image:linear-gradient(to bottom,#000 58%,transparent)}' +
                'html' + d + ' body.mq-home{background:transparent}' +
                'html' + d + '{background:' + t.base + '}' +
                '@media (min-aspect-ratio:1/1){' + d + ' body.mq-home::before{background-image:url(' + t.coverWide + ')}}';
        }
        return out;
    }).join('') + '.dot-theme.theme-prev::after{display:none}';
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
