/* ==========================================================================
   Site interactions (pure vanilla JS — no jQuery dependency)
   ========================================================================== */

(function () {
  'use strict';

  function init() {
    // ----------------------------------------------------------------------
    // Dark mode toggle
    // ----------------------------------------------------------------------
    var themeToggle = document.querySelector('.theme-toggle');
    function updateToggleIcon(theme) {
      if (!themeToggle) return;
      var icon = themeToggle.querySelector('i');
      if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
      var metaTheme = document.getElementById('theme-color-meta');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#0d1117' : '#ffffff');
      }
    }

    if (themeToggle) {
      var currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      updateToggleIcon(currentTheme);

      themeToggle.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('theme', next);
        } catch (e) {}
        updateToggleIcon(next);
      });
    }

    // ----------------------------------------------------------------------
    // Back to top button
    // ----------------------------------------------------------------------
    var backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
      var updateBackToTop = function () {
        if (window.scrollY > 300) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      };
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      updateBackToTop();

      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ----------------------------------------------------------------------
    // Scroll reveal animation
    // ----------------------------------------------------------------------
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      var reveals = document.querySelectorAll('.page__content > h1, .paper-box');
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: '80px 0px' }
      );

      reveals.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        el.classList.add('reveal');
        if (rect.top < window.innerHeight + 60) {
          el.classList.add('visible');
        } else {
          revealObserver.observe(el);
        }
      });
    }

    // ----------------------------------------------------------------------
    // Active navigation highlighting (scroll-spy)
    // ----------------------------------------------------------------------
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll('.greedy-nav .visible-links a[href*="#"]')
    );
    var navList = document.querySelector('.greedy-nav .visible-links');
    var masthead = document.querySelector('.masthead');

    if (navLinks.length > 0) {
      var targets = navLinks
        .map(function (link) {
          var href = link.getAttribute('href') || '';
          var hashIdx = href.indexOf('#');
          var id = hashIdx !== -1 ? href.slice(hashIdx + 1) : '';
          var el = id ? document.getElementById(id) : null;
          return el ? { id: id, el: el, link: link } : null;
        })
        .filter(Boolean);

      var scrollSpyPaused = false;
      var pauseTimer = null;
      var ticking = false;

      function setActiveLink(activeLink, centerInMobileNav) {
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link === activeLink);
        });
        if (centerInMobileNav && activeLink && navList && navList.scrollWidth > navList.clientWidth + 4) {
          var linkRect = activeLink.getBoundingClientRect();
          var listRect = navList.getBoundingClientRect();
          if (linkRect.left < listRect.left || linkRect.right > listRect.right) {
            activeLink.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        }
      }

      function updateActiveNav() {
        ticking = false;
        if (scrollSpyPaused || targets.length === 0) return;

        var headerHeight = masthead ? masthead.getBoundingClientRect().height : 60;
        var offset = headerHeight + 36;

        if (window.scrollY < 80) {
          setActiveLink(targets[0].link, false);
          return;
        }

        var nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveLink(targets[targets.length - 1].link, false);
          return;
        }

        var current = targets[0];
        for (var i = 0; i < targets.length; i++) {
          if (targets[i].el.getBoundingClientRect().top <= offset) {
            current = targets[i];
          }
        }
        setActiveLink(current.link, false);
      }

      window.addEventListener(
        'scroll',
        function () {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateActiveNav);
          }
        },
        { passive: true }
      );

      navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          scrollSpyPaused = true;
          clearTimeout(pauseTimer);
          setActiveLink(link, true);
          pauseTimer = setTimeout(function () {
            scrollSpyPaused = false;
          }, 700);
        });
      });

      updateActiveNav();
    }

    // ----------------------------------------------------------------------
    // Publication live search filter
    // ----------------------------------------------------------------------
    var pubSearch = document.getElementById('pub-search');
    if (pubSearch) {
      var pubItems = Array.prototype.slice.call(
        document.querySelectorAll('.paper-box, .pub-list li')
      );
      var countEl = document.querySelector('.pub-search-count');
      var clearBtn = document.querySelector('.pub-search-clear');

      function applyFilter() {
        var query = pubSearch.value.toLowerCase().trim();
        var visible = 0;
        pubItems.forEach(function (item) {
          var text = item.textContent.toLowerCase();
          var match = !query || text.indexOf(query) !== -1;
          item.style.display = match ? '' : 'none';
          if (match) {
            visible++;
            if (item.classList.contains('reveal')) {
              item.classList.add('visible');
            }
          }
        });
        if (countEl) {
          countEl.textContent = query ? visible + ' / ' + pubItems.length : '';
        }
        if (clearBtn) {
          clearBtn.classList.toggle('visible', query.length > 0);
        }
      }

      pubSearch.addEventListener('input', applyFilter);

      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          pubSearch.value = '';
          applyFilter();
          pubSearch.focus();
        });
      }
    }

    // ----------------------------------------------------------------------
    // Native image zoom lightbox for publication figures
    // ----------------------------------------------------------------------
    var zoomLinks = Array.prototype.slice.call(document.querySelectorAll('a.paper-zoom'));
    if (zoomLinks.length > 0) {
      var lightbox = document.createElement('div');
      lightbox.className = 'img-lightbox';
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-label', 'Figure preview');
      lightbox.innerHTML =
        '<button type="button" class="img-lightbox__close" aria-label="Close preview">&times;</button>' +
        '<img src="" alt="">';
      document.body.appendChild(lightbox);

      var lbImg = lightbox.querySelector('img');
      var lbClose = lightbox.querySelector('.img-lightbox__close');

      function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
      }

      zoomLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          var thumb = link.querySelector('img');
          lbImg.src = link.getAttribute('href');
          lbImg.alt = (thumb && thumb.getAttribute('alt')) || link.getAttribute('title') || '';
          lightbox.classList.add('open');
          document.body.style.overflow = 'hidden';
        });
      });

      lightbox.addEventListener('click', closeLightbox);

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
          closeLightbox();
        }
      });
    }

    // ----------------------------------------------------------------------
    // External links open in new tab
    // ----------------------------------------------------------------------
    var links = document.querySelectorAll('a[href]');
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href && href.indexOf('http') === 0 && link.hostname !== window.location.hostname) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
