// Mobile menu toggle
function initMobileMenu() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOpen = document.getElementById('menu-open');
  const menuClose = document.getElementById('menu-close');

  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      if (mobileMenu.classList.contains('hidden')) {
        menuOpen.style.display = 'inline';
        menuClose.style.display = 'none';
      } else {
        menuOpen.style.display = 'none';
        menuClose.style.display = 'inline';
      }
    });
  }

  document.querySelectorAll('#mobile-menu a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuOpen.style.display = 'inline';
    menuClose.style.display = 'none';
  }));
}

// Typing effect animation
function initTypingAnimation() {
  const text = "I design and build mobile and web apps — from idea to launch — using React Native, Firebase, and AI to create products that are fast, reliable, and easy to use.";
  const typingElement = document.getElementById("typing-text");
  if (!typingElement) return;

  let index = 0;
  let typingTimer = null;

  function typeEffect() {
    if (index <= text.length) {
      typingElement.innerText = text.slice(0, index);
      index++;
      if (index <= text.length) {
        typingTimer = setTimeout(typeEffect, 60);
      } else {
        setTimeout(() => {
          typingElement.classList.remove('typing');
        }, 500);
      }
    }
  }

  typingElement.classList.add('typing');
  typeEffect();
}

// Reveal animations on scroll
function initRevealAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const revealItems = entry.target.querySelectorAll('.reveal-up, .fade-in');
        revealItems.forEach((el, i) => setTimeout(() => el.classList.add('visible'), i * 80));
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
  });
}

// Page transitions and parallax
function initPageTransitions() {
  const overlay = document.getElementById('page-overlay');
  const splash = document.getElementById('splash');

  function showOverlay() {
    overlay.classList.add('active');
  }

  function hideOverlay() {
    overlay.classList.remove('active');
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      showOverlay();
      setTimeout(() => {
        if (target) {
          target.scrollIntoView({behavior:'smooth'});
          setTimeout(hideOverlay, 700);
        } else {
          window.location.hash = href;
          hideOverlay();
        }
      }, 160);
    });
  });
}

// Hero image parallax
function initHeroParallax() {
  const heroImg = document.querySelector('.hero-image');
  if (heroImg) {
    const parent = heroImg.parentElement;
    parent.addEventListener('mousemove', e => {
      const rect = parent.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroImg.style.transform = `translate(${x * 6}px, ${y * 6}px) scale(1.02)`;
    });
    parent.addEventListener('mouseleave', () => heroImg.style.transform = 'none');
  }
}

// Splash screen management
function initSplashScreen() {
  const splash = document.getElementById('splash');
  if (!splash) return;

  function hideSplash() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      splash.classList.add('splash-hidden');
      setTimeout(() => splash.remove(), 80);
      return;
    }
    splash.classList.add('splash-hidden');
    splash.addEventListener('transitionend', () => {
      try { splash.remove(); } catch (e) {}
    }, { once: true });
  }

  if (document.readyState === 'complete') {
    setTimeout(hideSplash, 240);
  } else {
    window.addEventListener('load', () => setTimeout(hideSplash, 240));
    setTimeout(hideSplash, 1200);
  }
}

// Contact form handling with validation
function initContactForm() {
  const form = document.getElementById("contact-form");
  const message = document.getElementById("form-message");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = form.user_name.value.trim();
    const email = form.user_email.value.trim();
    const msg = form.message.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      alert("Please enter your name");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (!msg) {
      alert("Please enter a message");
      return;
    }

    // Send to backend endpoint (update this URL when backend is set up)
    const endpoint = "/api/send-email"; // Update this with your backend URL

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_name: name, user_email: email, message: msg })
    })
    .then(response => {
      if (response.ok) {
        message.classList.remove("hidden");
        message.setAttribute("aria-live", "polite");
        form.reset();
        setTimeout(() => message.classList.add("hidden"), 4000);
      } else {
        alert("Failed to send message. Please try again later.");
      }
    })
    .catch(error => {
      alert("Error sending message. Please try again.");
      console.error("Error:", error);
    });
  });
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initTypingAnimation();
  initRevealAnimations();
  initPageTransitions();
  initHeroParallax();
  initContactForm();
});

// Splash screen can start before DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  initSplashScreen();
});
