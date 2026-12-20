/*!
* Kopi Senja - Agency Bootstrap
* Custom JavaScript + Google Sheets Integration
*/

window.addEventListener('DOMContentLoaded', function () {

    // =====================================
    // 1. PENGATURAN NAVBAR
    // =====================================

    const navbar = document.querySelector('#mainNav');

    function navbarShrink() {
        if (!navbar) return;

        if (window.scrollY === 0) {
            navbar.classList.remove('navbar-shrink');
        } else {
            navbar.classList.add('navbar-shrink');
        }
    }

    navbarShrink();
    document.addEventListener('scroll', navbarShrink);

    if (navbar && typeof bootstrap !== 'undefined') {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%'
        });
    }

    const navbarToggler = document.querySelector('.navbar-toggler');

    const navLinks = document.querySelectorAll(
        '#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item'
    );

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            const menu = document.querySelector('#navbarResponsive');

            if (
                menu &&
                navbarToggler &&
                menu.classList.contains('show') &&
                window.getComputedStyle(navbarToggler).display !== 'none'
            ) {
                navbarToggler.click();
            }
        });
    });


    // =====================================
    // 2. GOOGLE SHEETS
    // =====================================

    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz3NW8DLOwDrbtXgyj9U6lV3sv9GdccYDno_qymLIFZDtkTG5zR8R51ueKdKkzab_bT/exec';


    // =====================================
    // 3. FORM PEMESANAN ACARA
    // =====================================

    const formAcara = document.querySelector('#formAcara');

    if (formAcara) {
        formAcara.addEventListener('submit', async function (event) {
            event.preventDefault();

            const tombol = formAcara.querySelector('[type="submit"]');

            if (tombol) tombol.disabled = true;

            const data = new FormData(formAcara);

            data.append('jenis', 'acara');

            try {
                await fetch(SCRIPT_URL, {
                    method: 'POST',
                    body: new URLSearchParams(data),
                    mode: 'no-cors'
                });

                alert('Terima kasih! Permintaan pemesanan acara kamu telah dikirim.');

                formAcara.reset();

            } catch (error) {
                alert('Maaf, terjadi kesalahan. Silakan coba kembali.');
                console.error(error);

            } finally {
                if (tombol) tombol.disabled = false;
            }
        });
    }


    // =====================================
    // 4. FORM PEMESANAN ONLINE
    // =====================================

    const formOnline = document.querySelector('#formOnline');

    if (formOnline) {
        formOnline.addEventListener('submit', async function (event) {
            event.preventDefault();

            const tombol = formOnline.querySelector('[type="submit"]');

            if (tombol) tombol.disabled = true;

            const data = new FormData(formOnline);

            data.append('jenis', 'online');

            try {
                await fetch(SCRIPT_URL, {
                    method: 'POST',
                    body: new URLSearchParams(data),
                    mode: 'no-cors'
                });

                alert('Terima kasih! Pesanan online kamu telah dikirim.');

                formOnline.reset();

            } catch (error) {
                alert('Maaf, terjadi kesalahan. Silakan coba kembali.');
                console.error(error);

            } finally {
                if (tombol) tombol.disabled = false;
            }
        });
    }

});
