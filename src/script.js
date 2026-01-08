document.addEventListener('DOMContentLoaded', function () {
  console.log('Website Gilang Rafy Hidayat loaded successfully!');

  // ========== PRELOADER ==========
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // Hide preloader after page loads
    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
      }, 500);
    });

    // Safety timeout - hide after 3 seconds max
    setTimeout(function () {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 3000);
  }

  // ========== NAVBAR FIXED ==========
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('navbar-fixed');
      } else {
        header.classList.remove('navbar-fixed');
      }
    });
  }

  // ========== HAMBURGER MENU ==========
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('hamburger-active');
      navMenu.classList.toggle('hidden');
    });

    // Close menu when clicking on links
    document.querySelectorAll('#nav-menu a').forEach((link) => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('hamburger-active');
        navMenu.classList.add('hidden');
      });
    });
  }

  // ========== DARK MODE ==========
  const darkToggle = document.getElementById('dark-toggle');
  const html = document.documentElement;

  // Check for saved theme or prefer-color-scheme
  if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
  }

  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      html.classList.toggle('dark');
      localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
    });
  }

  // ========== BACK TO TOP ==========
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        backToTop.classList.remove('hidden', 'opacity-0');
        backToTop.classList.add('opacity-100');
      } else {
        backToTop.classList.add('hidden', 'opacity-0');
        backToTop.classList.remove('opacity-100');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== TYPING EFFECT ==========
  const typingText = document.getElementById('typingText');
  if (typingText) {
    const words = ['Mahasiswa Fasilkom UNSUB', 'Web Developer', 'Tech Enthusiast', 'Content Creator'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        // Deleting text
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        // Typing text
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      // If word is complete
      if (!isDeleting && charIndex === currentWord.length) {
        // Wait before deleting
        isDeleting = true;
        setTimeout(typeEffect, 1500);
      }
      // If word is deleted
      else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 500);
      }
      // Continue typing/deleting
      else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
      }
    }

    // Start typing effect
    setTimeout(typeEffect, 1000);
  }

  // ========== LIGHTBOX GALLERY ==========
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const galleryImages = document.querySelectorAll('.portfolio-img');

  let currentImageIndex = 0;

  if (lightbox && galleryImages.length > 0) {
    // Open lightbox when clicking on gallery images
    galleryImages.forEach((img, index) => {
      img.addEventListener('click', function () {
        currentImageIndex = index;
        lightboxImg.src = this.src;
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    });

    // Close lightbox
    if (lightboxClose) {
      lightboxClose.addEventListener('click', function () {
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
      });
    }

    // Close when clicking outside image
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('hidden')) {
        if (e.key === 'Escape') {
          lightbox.classList.add('hidden');
          document.body.style.overflow = '';
        }
        if (e.key === 'ArrowLeft') {
          navigateLightbox(-1);
        }
        if (e.key === 'ArrowRight') {
          navigateLightbox(1);
        }
      }
    });

    // Previous image
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', function () {
        navigateLightbox(-1);
      });
    }

    // Next image
    if (lightboxNext) {
      lightboxNext.addEventListener('click', function () {
        navigateLightbox(1);
      });
    }

    function navigateLightbox(direction) {
      currentImageIndex += direction;
      if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
      }
      if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
      }
      lightboxImg.src = galleryImages[currentImageIndex].src;
    }
  }

  // ========== CONTACT FORM ==========
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Show loading state
      if (formStatus) {
        formStatus.textContent = 'Mengirim pesan...';
        formStatus.className = 'text-emerald-500 text-center';
      }

      // Get form data
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject')?.value || 'Pesan dari Portfolio',
        message: document.getElementById('message').value,
      };

      // Simulate sending (in real app, use EmailJS or backend)
      setTimeout(function () {
        if (formStatus) {
          formStatus.textContent = 'Pesan berhasil dikirim! Terima kasih atas pesannya.';
          formStatus.className = 'text-green-500 text-center';
        }

        // Reset form
        contactForm.reset();

        // Clear status after 5 seconds
        setTimeout(function () {
          if (formStatus) {
            formStatus.textContent = '';
          }
        }, 5000);
      }, 1500);
    });
  }

  // ========== SMOOTH SCROLL ==========
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth',
        });
      }
    });
  });

  // ========== LOVE BUTTON ANIMATION ==========
  const loveBtn = document.getElementById('loveBtn');
  if (loveBtn) {
    loveBtn.addEventListener('click', function () {
      this.classList.add('scale-125');
      setTimeout(() => this.classList.remove('scale-125'), 300);

      // Create heart particles
      for (let i = 0; i < 10; i++) {
        createHeartParticle(this);
      }
    });
  }

  function createHeartParticle(element) {
    const heart = document.createElement('span');
    heart.innerHTML = '💚';
    heart.style.position = 'fixed';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';

    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    document.body.appendChild(heart);

    // Random direction
    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 50;
    const duration = 1000 + Math.random() * 500;

    const animation = heart.animate(
      [
        {
          transform: 'translate(0, 0) scale(1)',
          opacity: 1,
        },
        {
          transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
          opacity: 0,
        },
      ],
      {
        duration: duration,
        easing: 'ease-out',
      }
    );

    animation.onfinish = () => heart.remove();
  }

  // ========== INITIALIZE LUCIDE ICONS ==========
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

// EmailJS Configuration
if (typeof emailjs !== 'undefined') {
  emailjs.init('6ifwGgJ0t5RPXMMLt');
}
