document.addEventListener('DOMContentLoaded', function () {
  const phoneInput = document.getElementById('phoneInput');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  // Form
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      this.value = this.value.replace(/\D/g, '');
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Hide form and show temporary message for 3 seconds
      contactForm.style.display = 'none';
      formStatus.style.display = 'flex';
      formStatus.textContent = 'Sending...';

      fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm)
      })
        .then(function (response) {
          if (response.ok) {
            formStatus.textContent = "Thank you for dropping by! I'll get in touch soon.";
            contactForm.reset();
          } else {
            formStatus.textContent = 'oops your message didnt make it through. Mind trying again?';
          }
        })
        .catch(function () {
          formStatus.textContent = 'oops your message didnt make it through. Mind trying again?';
        })
        .finally(function () {
          setTimeout(function () {
            formStatus.style.display = 'none';
            contactForm.style.display = 'flex';
          }, 3000);
        });
    });
  }
});

// Sketchbook
function openImg(src) {
  document.getElementById("full-img").src = src;
  document.getElementById("popup").style.display = "flex";
}

// Girl Moving
document.addEventListener('DOMContentLoaded', function () {
  if (sessionStorage.getItem('slideInFromRight') === 'true') {
    sessionStorage.removeItem('slideInFromRight');
    document.body.classList.add('page-slide-in-right');
  }

  if (sessionStorage.getItem('slideFromLeft') === 'true') {
    sessionStorage.removeItem('slideFromLeft');
    document.body.classList.add('page-slide-in-left');
  }

  var girlLink = document.getElementById('girlLink');
  if (girlLink) {
    girlLink.addEventListener('click', function (e) {
      var targetUrl = girlLink.getAttribute('href');
      if (!targetUrl || targetUrl === '#' || targetUrl === 'YOUR_ABOUT_PAGE.html') {
        return;
      }

      e.preventDefault();
      sessionStorage.setItem('slideInFromRight', 'true');
      document.body.classList.add('page-slide-out-left');

      setTimeout(function () {
        window.location.href = targetUrl;
      }, 720);
    });
  }
});

function easeInPage() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.28s ease-out';

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.body.style.opacity = '1';
    });
  });
}

function easeOutAndNavigate(callbackOrUrl) {
  document.body.style.transition = 'opacity 0.22s ease-in-out';
  document.body.style.opacity = '0';

  setTimeout(function () {
    if (typeof callbackOrUrl === 'function') {
      callbackOrUrl();
    } else {
      window.location.href = callbackOrUrl;
    }
  }, 220);
}

// Smooth ease on initial arrival and when returning via back/bfcache
document.addEventListener('DOMContentLoaded', easeInPage);

window.addEventListener('pageshow', function () {
  easeInPage();
});

// Smooth ease when clicking links/buttons
document.addEventListener('click', function (e) {
  const link = e.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href) return;

  if (
    link.id === 'girlLink' ||
    link.target === '_blank' ||
    href.startsWith('#') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('javascript:')
  ) {
    return;
  }

  // If clicking a navbar/section link pointing to another page (e.g. Portfolio.html#service),
  // clear saved scroll for that page so it jumps straight to the section
  const hashIndex = href.indexOf('#');
  if (hashIndex !== -1) {
    const targetPath = href.slice(0, hashIndex);
    if (targetPath) {
      sessionStorage.removeItem('scrollPos_' + targetPath);
    }
  }

  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }

  e.preventDefault();
  easeOutAndNavigate(href);
});

// Back Button
// Preserve and restore exact scroll position when navigating back,
// except when jumping to a specific #section (such as via the navbar)
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'auto';
}

window.addEventListener('beforeunload', function () {
  sessionStorage.setItem('scrollPos_' + window.location.pathname, window.scrollY);
});

window.addEventListener('load', function () {
  document.body.style.opacity = '1';

  // Let #home, #work, #service, #contact jump naturally instead of restoring old scroll
  if (window.location.hash && window.location.hash.length > 1) {
    return;
  }

  const savedPos = sessionStorage.getItem('scrollPos_' + window.location.pathname);
  if (savedPos !== null) {
    window.scrollTo(0, parseInt(savedPos, 10));
  }
});

// Back button function with smooth ease-out
function goBackExact() {
  sessionStorage.setItem('scrollPos_' + window.location.pathname, window.scrollY);

  easeOutAndNavigate(function () {
    if (window.history.length > 1) {
      history.back();
    } else {
      window.location.href = 'Work.html';
    }
  });
}

// HAMBURGER NAVMENU
  document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu.querySelectorAll('a');

    // Toggle mobile menu
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('active');
      hamburgerBtn.classList.toggle('active', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is selected
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu if user taps outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });
