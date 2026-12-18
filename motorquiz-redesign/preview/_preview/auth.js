/* Preview only: a dummy login kept in this browser (localStorage), standing in for the app's session.
   Like the real app, any non-empty code passes and a new number gets the name "Player" + its last 4 digits;
   unlike a new account, the dummy member has a Daily Plan (7/10 plays left) so the Account page shows one. */
(function () {
    var KEY = 'mqPreviewUser', PENDING = 'mqPreviewPhone';
    function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
    function write(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    function digits(s) { return String(s || '').replace(/\D/g, ''); }
    // As the app shows a number: 012 345 678
    function local(d) { if (d.indexOf('855') === 0) d = '0' + d.slice(3); return (d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6)).trim(); }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    var user = read(KEY), page = document.body.getAttribute('data-preview');

    window.MQPreview = { user: user, logout: function () { write(KEY, null); location.href = '/'; } };

    if (page === 'login') {
        if (user) { location.replace('/'); return; }
        var form = document.querySelector('form');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var input = form.querySelector('[name="phone_number"]'), d = digits(input.value);
            if (d.length < 8) { input.classList.add('is-invalid'); input.focus(); return; }
            write(PENDING, d);
            location.href = '/login/verify/';
        });
    }

    if (page === 'otp') {
        var phone = read(PENDING);
        if (!phone) { location.replace('/login/'); return; }
        document.querySelectorAll('[data-preview-number]').forEach(function (el) { el.textContent = local(phone); });
        var otpForm = document.querySelector('form');
        otpForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var code = otpForm.querySelector('[name="otp"]');
            if (!code.value.trim()) { code.classList.add('is-invalid'); code.focus(); return; }
            write(KEY, { name: 'Player' + phone.slice(-4), phone: phone, points: 0 });
            write(PENDING, null);
            location.href = '/';
        });
    }

    if (page === 'home' && user) {
        // The member's card of Home: name and points (the guest card leads to login)
        var card = document.querySelector('.home-profile');
        if (card) {
            card.innerHTML = '<div class="row gx-0"><div class="col-7 text-start"><div class="d-flex align-items-center">' +
                '<a href="/profile/" class="avatar guest-avatar text-decoration-none"><span class="qf-icon-profile"></span></a>' +
                '<div class="flex-grow-1 ms-2 min-w-0"><div class="home-profile-name">' + esc(user.name) + '</div></div></div></div>' +
                '<div class="col-5 text-end"><div class="h-100 d-flex align-items-center justify-content-end"><div class="home-profile-points">' +
                '<span class="home-profile-points-badge"><span class="qf-icon-crown"></span></span> ' + Number(user.points || 0).toLocaleString('en') + '</div></div></div></div>';
        }
        // The dummy member has a Daily Plan with plays left (as the Account page shows), so the button stays
        // "Play Now"; the quiz itself needs the real app.
        var btn = document.querySelector('#quickPlay .comp-btn');
        if (btn) { btn.addEventListener('click', function (e) { e.preventDefault(); alert(window.MQLang ? MQLang.t('ការមើលជាមុន៖ កម្រងសំណួរដំណើរការតែនៅក្នុងកម្មវិធីពិតប៉ុណ្ណោះ។') : 'ការមើលជាមុន៖ កម្រងសំណួរដំណើរការតែនៅក្នុងកម្មវិធីពិតប៉ុណ្ណោះ។'); }); }
    }

    if (page === 'profile') {
        if (!user) { location.replace('/login/'); return; }
        document.querySelectorAll('[data-preview-name]').forEach(function (el) { el.textContent = user.name; });
        document.querySelectorAll('[data-preview-number]').forEach(function (el) { el.textContent = local(user.phone); });
    }
})();
