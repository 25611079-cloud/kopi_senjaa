
/*!
* Kopi Senja - Agency Bootstrap
* Custom JavaScript
*/

window.addEventListener('DOMContentLoaded', function () {

    // Navbar shrink ketika halaman di-scroll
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

    // Bootstrap ScrollSpy
    if (navbar) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%'
        });
    }

    // Navbar mobile otomatis menutup setelah link dipilih
    const navbarToggler = document.querySelector('.navbar-toggler');

    const navLinks = document.querySelectorAll(
        '#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item'
    );

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            const menu = document.querySelector('#navbarResponsive');

            if (
                menu.classList.contains('show') &&
                window.getComputedStyle(navbarToggler).display !== 'none'
            ) {
                navbarToggler.click();
            }
        });
    });

});
