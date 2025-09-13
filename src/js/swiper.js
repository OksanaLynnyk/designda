import { Swiper } from 'swiper';
import 'swiper/css';
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';

document.querySelectorAll('.btn-prev, .btn-next').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.currentTarget.blur();
  });
});


let swiperReviewsInstance = null;

const initReviewsSwiper = () => {
  const container = document.querySelector('.swiper-reviews');
  if (!container) return;

  swiperReviewsInstance = new Swiper(container, {
    modules: [Navigation],
    navigation: {
      nextEl: '.btn-next-reviews',
      prevEl: '.btn-prev-reviews'
    },

    loop: true,
    spaceBetween: 16,
    speed: 800,
    slidesPerView: 'auto',

    breakpoints: {
      1442: {
        slidesPerView: 'auto',
        spaceBetween: 32,
      },
    }
  });
};

window.addEventListener('load', initReviewsSwiper);


let swiperBlogInstance = null;

const initBlogSwiper = () => {
  const container = document.querySelector('.swiper-blog');
  if (!container) return;

  const isMobile = window.innerWidth < 1442;

  if (isMobile && !swiperBlogInstance) {
    swiperBlogInstance = new Swiper(container, {
      modules: [Navigation],
      navigation: {
        nextEl: '.btn-next-blog',
        prevEl: '.btn-prev-blog'
      },

      loop: true,
      spaceBetween: 20,
      speed: 800,
      slidesPerView: 'auto',
    });
  } else if (!isMobile && swiperBlogInstance) {
    swiperBlogInstance.destroy(true, true);
    swiperBlogInstance = null;
  }
};

window.addEventListener('resize', () => {
  initBlogSwiper();
});

window.addEventListener('load', initBlogSwiper);



