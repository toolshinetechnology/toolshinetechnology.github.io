document.addEventListener('DOMContentLoaded', function () {

  /* Sticky header shadow on scroll */
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  /* Mobile nav toggle */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      mainNav.classList.toggle('open');
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        mainNav.classList.remove('open');
        mainNav.querySelectorAll('.has-dropdown.open').forEach(function (li) {
          li.classList.remove('open');
        });
      });
    });
  }

  /* Dropdown nav item (e.g. Products) — tap caret to expand on mobile, hover on desktop */
  document.querySelectorAll('.has-dropdown > a .caret').forEach(function (caret) {
    caret.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var parent = caret.closest('.has-dropdown');
      var wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.has-dropdown.open').forEach(function (li) {
        li.classList.remove('open');
      });
      if (!wasOpen) parent.classList.add('open');
    });
  });

  /* Footer year */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isActive = item.classList.contains('active');
      item.parentElement.querySelectorAll('.faq-item').forEach(function (other) {
        other.classList.remove('active');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        a.style.maxHeight = a.scrollHeight + 40 + 'px';
      }
    });
  });

  /* Product tabs (products.html) */
  var tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-tab');
        tabBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        document.querySelectorAll('.tab-panel').forEach(function (panel) {
          panel.classList.toggle('active', panel.id === target);
        });
      });
    });
  }

  /* Contact form — submits to Web3Forms so enquiries land in the ToolShine inbox */
  var form = document.getElementById('contact-form');
  if (form) {
    var submitBtn = document.getElementById('contact-submit');
    var successEl = document.getElementById('form-success');
    var errorEl = document.getElementById('form-error');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (successEl) successEl.classList.remove('show');
      if (errorEl) errorEl.classList.remove('show');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.originalText = submitBtn.dataset.originalText || submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
      }

      var formData = new FormData(form);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      })
        .then(function (response) { return response.json(); })
        .then(function (data) {
          if (data.success) {
            if (successEl) {
              successEl.classList.add('show');
              successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            form.reset();
          } else {
            if (errorEl) {
              errorEl.classList.add('show');
              errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
        })
        .catch(function () {
          if (errorEl) {
            errorEl.classList.add('show');
            errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = submitBtn.dataset.originalText;
          }
        });
    });
  }

});
