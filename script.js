// =============================
// FibreScience Enhanced JS
// =============================
document.addEventListener("DOMContentLoaded", () => {
  /* ========== NAVBAR SCROLL EFFECT ========== */
  const navbar = document.querySelector(".navbar");
  let lastScroll = 0;

  if (navbar) {
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      lastScroll = currentScroll;
    });
  }

  /* ========== HERO CAROUSEL ========== */
  const initCarousel = () => {
    const carousel = document.querySelector('.hero-carousel');
    if (!carousel) return;

    const slides = carousel.querySelectorAll('.carousel-slide');
    const indicators = carousel.querySelectorAll('.indicator');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');

    let currentSlide = 0;
    let autoSlideInterval;
    let isTransitioning = false;

    const goToSlide = (index) => {
      if (isTransitioning) return;
      isTransitioning = true;

      // Remove active class from all slides and indicators
      slides.forEach(slide => slide.classList.remove('active'));
      indicators.forEach(indicator => indicator.classList.remove('active'));

      // Add active class to current slide and indicator
      slides[index].classList.add('active');
      indicators[index].classList.add('active');
      currentSlide = index;

      setTimeout(() => {
        isTransitioning = false;
      }, 600);
    };

    const nextSlide = () => {
      const nextIndex = (currentSlide + 1) % slides.length;
      goToSlide(nextIndex);
    };

    const prevSlide = () => {
      const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
      goToSlide(prevIndex);
    };

    const startAutoSlide = () => {
      autoSlideInterval = setInterval(nextSlide, 4000);
    };

    const stopAutoSlide = () => {
      clearInterval(autoSlideInterval);
    };

    // Event listeners for buttons
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
      });
    }

    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        stopAutoSlide();
        goToSlide(index);
        startAutoSlide();
      });
    });

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });

    const handleSwipe = () => {
      if (touchEndX < touchStartX - 50) {
        // Swipe left
        stopAutoSlide();
        nextSlide();
        startAutoSlide();
      }
      if (touchEndX > touchStartX + 50) {
        // Swipe right
        stopAutoSlide();
        prevSlide();
        startAutoSlide();
      }
    };

    // Start auto sliding
    startAutoSlide();

    // Pause auto sliding on hover
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
  };

  /* ========== MOBILE NAV ========== */
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      
      // Animate icon
      const icon = menuToggle.querySelector("i");
      if (icon) {
        if (navMenu.classList.contains("open")) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-times");
        } else {
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
        }
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
        }
      });
    });

    // Close menu on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.remove("fa-times");
          icon.classList.add("fa-bars");
        }
      }
    });
  }

  /* ========== ACTIVE NAV BY URL ========== */
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  if (navLinks) {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;
      const target = href.split("/").pop();
      if (target === currentPath) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  /* ========== PRODUCT FILTERS (products.html) ========== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll("[data-concern]");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        
        // Update active state
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        // Filter products with animation
        productCards.forEach((card, index) => {
          const concern = card.dataset.concern || "";
          
          if (filter === "all" || concern === filter) {
            setTimeout(() => {
              card.style.display = "";
              card.classList.add("fade-section");
              // Trigger reflow
              void card.offsetWidth;
              card.classList.add("in-view");
            }, index * 50);
          } else {
            card.style.display = "none";
            card.classList.remove("in-view");
          }
        });
      });
    });
  }

  /* ========== SIMPLE PRODUCT MODAL (products.html) ========== */
  const modal = document.querySelector(".product-detail-modal");
  const modalTitle = document.querySelector(".modal-title");
  const modalBody = document.querySelector(".modal-body");
  const modalClose = document.querySelector(".close-modal");

  if (modal && modalTitle && modalBody && modalClose) {
    document.querySelectorAll("[data-modal-product]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.name || "Product detail";
        const details = btn.dataset.details || "";
        modalTitle.textContent = name;
        modalBody.textContent = details;
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    const closeModal = () => {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    };

    modalClose.addEventListener("click", closeModal);
    
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    // Close on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  /* ========== CONTACT FORM (with toast notification) ========== */
  const contactForm = document.getElementById("contact-form");
  const toast = document.getElementById("toast");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById("name")?.value;
      const email = document.getElementById("email")?.value;
      const message = document.getElementById("message")?.value;

      // In production, this would send to backend
      console.log("Form submission:", { name, email, message });

      // Show success toast
      if (toast) {
        toast.classList.add("show");
        
        setTimeout(() => {
          toast.classList.remove("show");
        }, 3000);
      }

      // Reset form
      contactForm.reset();

      // Optional: Show alert for demo
      setTimeout(() => {
        alert("Thank you for your enquiry! We'll get back to you within 24 hours.");
      }, 500);
    });
  }

  /* ========== SMOOTH SCROLL FOR ANCHOR LINKS ========== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 80;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  /* ========== BUTTON RIPPLE EFFECT ========== */
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Initialize carousel
  initCarousel();
});

/* ========== SCROLL REVEAL ANIMATIONS ========== */
(function () {
  const animatedSections = document.querySelectorAll(".fade-section");

  if ("IntersectionObserver" in window && animatedSections.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.1
      }
    );

    animatedSections.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything if IntersectionObserver is not supported
    animatedSections.forEach(function (el) {
      el.classList.add("in-view");
    });
  }
})();

/* ========== PAGE TRANSITION LOADER ========== */
(function () {
  const loader = document.getElementById("page-loader");
  if (!loader) return;

  // Hide loader on initial view once DOM is ready
  window.addEventListener("load", function () {
    setTimeout(() => {
      loader.classList.remove("visible");
    }, 300);
  });

  // Attach to internal links
  const links = document.querySelectorAll("a[href]");
  links.forEach(function (link) {
    const href = link.getAttribute("href");
    
    // Skip external links, anchors, special protocols, and links that open in new tab
    if (!href || 
        href.startsWith("#") || 
        href.startsWith("mailto:") || 
        href.startsWith("tel:") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        link.target === "_blank") {
      return;
    }

    link.addEventListener("click", function (e) {
      // Allow ctrl/cmd click to open in new tab normally
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      e.preventDefault();
      loader.classList.add("visible");

      // Small delay so the user sees the loader before navigation
      setTimeout(function () {
        window.location.href = href;
      }, 300);
    });
  });
})();

/* ========== FORM VALIDATION ENHANCEMENT ========== */
(function() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      // Add floating label effect
      input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', function() {
        if (!this.value) {
          this.parentElement.classList.remove('focused');
        }
      });

      // Real-time validation
      input.addEventListener('input', function() {
        if (this.checkValidity()) {
          this.style.borderColor = 'var(--primary)';
        } else if (this.value) {
          this.style.borderColor = 'var(--accent)';
        } else {
          this.style.borderColor = '';
        }
      });
    });
  });
})();

/* ========== PERFORMANCE: LAZY LOAD IMAGES ========== */
(function() {
  if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
})();
/* ========== BACK TO TOP BUTTON ========== */
(function() {
  const backToTopBtn = document.createElement('button');
  backToTopBtn.className = 'floating-back-to-top';
  backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  backToTopBtn.setAttribute('aria-label', 'Back to top');
  backToTopBtn.setAttribute('title', 'Back to top');
  
  // Add to page
  document.body.appendChild(backToTopBtn);
  
  // Show/hide based on scroll position
  function toggleBackToTop() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }
  
  // Scroll to top function
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  
  // Event listeners
  window.addEventListener('scroll', toggleBackToTop);
  backToTopBtn.addEventListener('click', scrollToTop);
  
  // Initial check
  toggleBackToTop();
})();