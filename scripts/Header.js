class Header {
  selectors = {
    root: '[data-js-header]',
    overlay: '[data-js-header-overlay]',
    burgerButton: '[data-js-header-burger-button]',
  };

  stateClass = {
    isActive: 'is-active',
    isLock: 'is-lock',
    isScrolled: 'header-scrolled',
  };

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    this.overlayElement = document.querySelector(this.selectors.overlay);
    this.burgerButtonElement = document.querySelector(this.selectors.burgerButton);

    // Инициализация только если шапка существует
    if (!this.rootElement) return;

    this.lastScrollY = window.scrollY;
    this.ticking = false;

    this.bindEvents();
    this.initScrollAnimation();
  }

  onBurgerButtonClick = () => {
    this.isMenuOpen = !this.isMenuOpen;
    
    this.burgerButtonElement.classList.toggle(this.stateClass.isActive);
    this.overlayElement.classList.toggle(this.stateClass.isActive);
    
    // Только для body, не для html
    document.body.classList.toggle(this.stateClass.isLock);
    
    // Для iOS Safari
    if (this.isMenuOpen) {
      // Сохраняем позицию скролла
      this.scrollPosition = window.pageYOffset;
      
      // Фиксируем body
      document.body.style.position = 'fixed';
      document.body.style.top = `-${this.scrollPosition}px`;
      document.body.style.width = '100%';
      
      // Убираем класс скролла шапки
      this.rootElement.classList.remove(this.stateClass.isScrolled);
    } else {
      // Восстанавливаем
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      
      // Возвращаем скролл
      window.scrollTo(0, this.scrollPosition);
      
      // Проверяем нужно ли добавить класс скролла
      if (window.scrollY > 50) {
        this.rootElement.classList.add(this.stateClass.isScrolled);
      }
    }
  };

  // Обновление состояния шапки при скролле
  updateHeader = () => {
    const currentScrollY = window.scrollY;

    // Порог активации — 50px
    if (currentScrollY > 50) {
      if (currentScrollY > this.lastScrollY) {
        // Прокрутка вниз → скрыть
        this.rootElement.classList.add(this.stateClass.isScrolled);
      } else {
        // Прокрутка вверх → показать
        //this.rootElement.classList.remove(this.stateClass.isScrolled);
      }
    } else {
      // В самом верху — всегда показываем
      this.rootElement.classList.remove(this.stateClass.isScrolled);
    }

    this.lastScrollY = currentScrollY;
    this.ticking = false;
  };

  // Оптимизированный обработчик скролла
  onScroll = () => {
    if (!this.ticking) {
      requestAnimationFrame(this.updateHeader);
      this.ticking = true;
    }
  };

  // Инициализация анимации прокрутки
  initScrollAnimation() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
  }

  bindEvents() {
    if (this.burgerButtonElement) {
      this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick);
    }
  }
}

export default Header;