$(document).ready(function () {
    // Слайдер раздела «Мои работы»
    const slides = $('#workStage .work-slide');
    let currentIndex = 0;
  
    function showSlide(index) {
      if (!slides.length) {
        return;
      }
  
      currentIndex = (index + slides.length) % slides.length;
      slides.removeClass('active').eq(currentIndex).addClass('active');
    }
  
    showSlide(0);
  
    $('#workNext').on('click', function () {
      showSlide(currentIndex + 1);
    });
  
    $('#workPrev').on('click', function () {
      showSlide(currentIndex - 1);
    });
  
    const stage = document.getElementById('workStage');
    if (stage) {
      let swipeStartX = 0;
  
      stage.addEventListener('touchstart', function (event) {
        swipeStartX = event.changedTouches[0].screenX;
      }, { passive: true });
  
      stage.addEventListener('touchend', function (event) {
        const swipeEndX = event.changedTouches[0].screenX;
        const diff = swipeEndX - swipeStartX;
  
        if (Math.abs(diff) > 45) {
          if (diff < 0) {
            showSlide(currentIndex + 1);
          } else {
            showSlide(currentIndex - 1);
          }
        }
      }, { passive: true });
    }
  
    // Бургер-меню
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
  
    if (burgerBtn && navMenu) {
      burgerBtn.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        burgerBtn.classList.toggle('open');
      });
  
      navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          navMenu.classList.remove('active');
          burgerBtn.classList.remove('open');
        });
      });
    }
  
    // Плавное появление элементов при прокрутке
    const revealElements = document.querySelectorAll('.reveal-item');
    if ('IntersectionObserver' in window && revealElements.length) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
  
      revealElements.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      revealElements.forEach(function (item) {
        item.classList.add('is-visible');
      });
    }
  
    // Обработка формы подписки без перезагрузки страницы
    const subscribeForm = document.getElementById('subscribe');
    const formResult = document.querySelector('.form-result');
  
    if (subscribeForm && formResult) {
      subscribeForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const emailInput = document.getElementById('email');
        const emailValue = emailInput ? emailInput.value.trim() : '';
  
        if (!emailValue) {
          formResult.textContent = 'Введите корректный email.';
          return;
        }
  
        formResult.textContent = 'Спасибо! Адрес ' + emailValue + ' добавлен в список рассылки.';
        subscribeForm.reset();
      });
    }
  });