/* Theme and sound settings, stored in the browser only. */
(function () {
    function raw(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function setRaw(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

    // The first theme is the default (orange, Sunset Glow: a light #FEF2E8 page, top and bottom); the original blue theme stays as a choice
    var THEMES = [
        { id: 'orange', name: 'Sunset Glow', bg: '#FEF2E8', top: '#FEF2E8' },
        { id: 'blue', name: 'Ocean Breeze', bg: '#3EA9F5', top: '#1888D8' },
        { id: 'purple', name: 'Twilight Sky', bg: '#8E6CEF', top: '#6B46E0' },
        { id: 'green', name: 'Tropical Forest', bg: '#2DBE8C', top: '#169A6E' },
        { id: 'pink', name: 'Cherry Blossom', bg: '#EE6FA6', top: '#D24887' },
        { id: 'night', name: 'Midnight Sky', bg: '#1B2340', top: '#0E1428' }
    ];

    // Inject per-theme variable overrides for every theme, including the default one
    var css = THEMES.map(function (t) {
        return '[data-theme="' + t.id + '"]{--qp-bg:' + t.bg + ';--qp-top:' + t.top + '}' +
            '[data-theme="' + t.id + '"] body{background-color:' + t.bg + '}' +
            '[data-theme="' + t.id + '"] body::before{background:linear-gradient(180deg,' + t.top + ' 0%,transparent 100%)}';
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

    window.QP_SETTINGS = {
        THEMES: THEMES,
        getTheme: getTheme,
        setTheme: setTheme,
        isSoundOn: isSoundOn,
        setSound: setSound
    };
})();
