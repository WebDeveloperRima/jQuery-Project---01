$(document).ready(function() {
    const hamburger = $(".hamburger");
    const navlink = $(".nav-link");
    const layerWindow =$(".layer-window");

    hamburger.on("click", function() {
    hamburger.toggleClass("active");
    if (hamburger.hasClass("active")) {
        layerWindow.css("display", "block");
        navlink.css("height", navlink.prop("scrollHeight") + "px");
    } else {
        layerWindow.css("display", "none");
        navlink.css("height", "0px");
    }
    });

    layerWindow.on("click", function() {
    hamburger.removeClass("active");
    layerWindow.css("display", "none");
    navlink.css("height", "0px");
    });
});


    $(document).ready(function() {
      $("#testimonial-slider").owlCarousel({
        items: 1,
        itemsDesktop: [1000, 1],
        itemsDesktopSmall: [979, 1],
        itemsTablet: [768, 1],
        pagination: true,
        navigation: false,
        navigationText: ["", ""],
        slideSpeed: 1000,
        singleItem: true,
        autoPlay: true

        });
    });

