const MenuOpenButton = document.querySelector("#menu-open-button");
const MenuCloseButton = document.querySelector("#menu-close-button");

MenuOpenButton.addEventListener("click", ()=> {
    /* Toggle menu visibility*/
    document.body.classList.toggle("show-mobile-menu")
});

MenuCloseButton.addEventListener("click", ()=> MenuOpenButton.click());

/*initialize swiper*/
const swiper = new Swiper('.slider-wrapper', {
  // Optional parameters
  loop: true,
  spaceBetween:25,
  grabCursor: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',

    breakpoints: {
        0:{
            slidesPerView: 1
        },
        768:{
            slidesPerview: 2
        },
        1024:{
            slidesPerview: 3
        },
    }
  },
});