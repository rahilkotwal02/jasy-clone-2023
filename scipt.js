

// Function to initialize Owl Carousel
function initOwlCarousel() {
    // Initialize Owl Carousel for #owl-demo1
    $('#owl-demo1').owlCarousel({
        items: 3,
        margin: 10,
        loop: true,
        itemsDesktop: [1199, 3],
        itemsDesktopSmall: [979, 2],
        itemsTablet: [768, 2],
        itemsTabletSmall: [767, 2],
        navigation: true,
        pagination: false,
        navigationText: ["", ""],
        autoPlay: false,
        dots: false,
    });

    // Initialize Owl Carousel for #owl-demo2
    $('#owl-demo2').owlCarousel({
        items: 5,
        margin: 10,
        loop: true,
        itemsDesktop: [1199, 3],
        itemsDesktopSmall: [979, 2],
        itemsTablet: [768, 2],
        itemsTabletSmall: [767, 2],
        navigation: true,
        pagination: false,
        navigationText: ["", ""],
        autoPlay: false,
        dots: false,
    });

    // Customize Owl Carousel navigation buttons
    $(".owl-prev").html('<i class="ri-arrow-left-s-line"></i>');
    $(".owl-next").html('<i class="ri-arrow-right-s-line"></i>');
}

// Function to handle window load event
function onLoad() {
    // Initialize Owl Carousel
    initOwlCarousel();
}

// Function to handle document ready event
function onReady() {
    // Initialize Owl Carousel
    initOwlCarousel();
}

// Add event listeners
window.addEventListener('load', onLoad);
document.addEventListener('DOMContentLoaded', onReady);