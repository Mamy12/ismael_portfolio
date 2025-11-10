$(document).ready(function () {

    // =========================
    // Navbar toggle
    // =========================
    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    // =========================
    // Scroll actions
    // =========================
    $(window).on('scroll load', function () {
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            $('#scroll-top').addClass('active');
        } else {
            $('#scroll-top').removeClass('active');
        }
    });

    // =========================
    // Vanilla Tilt initialization
    // =========================
    VanillaTilt.init(document.querySelectorAll(".tilt"), { max: 20 });

    // =========================
    // Change page title & favicon on visibility change
    // =========================
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === "visible") {
            document.title = "Projects | Portfolio Mamy Ismael";
            $("#favicon").attr("href", "../assets/images/favicon.png");
        } else {
            document.title = "Come Back To Portfolio";
            $("#favicon").attr("href", "../assets/images/favhand.png");
        }
    });

    // =========================
    // Disable right click & developer tools
    // =========================
    document.oncontextmenu = () => false;
    document.onkeydown = function (e) {
        if (e.keyCode === 123) return false; // F12
        if (e.ctrlKey && e.shiftKey && ['I', 'C', 'J'].includes(String.fromCharCode(e.keyCode))) return false;
        if (e.ctrlKey && e.keyCode === 'U'.charCodeAt(0)) return false;
    };

    // =========================
    // Simple project filtering
    // =========================
    $('.button-group').on('click', 'button', function () {
        // Update active button styling
        $('.button-group').find('.is-checked').removeClass('is-checked');
        $(this).addClass('is-checked');

        const filter = $(this).attr('data-filter'); // ex: ".webapp" ou "*"

        if (filter === '*' || filter.toLowerCase() === 'all') {
            // Show all projects
            $('.box-container .box').show().removeClass('isotope-hidden');
        } else {
            // Show only matching category
            $('.box-container .box').each(function () {
                const $box = $(this);
                if ($box.is(filter)) {
                    $box.show().removeClass('isotope-hidden');
                } else {
                    $box.hide().addClass('isotope-hidden');
                }
            });
        }
    });

});
