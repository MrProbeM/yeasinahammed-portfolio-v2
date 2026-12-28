/* ==========================================================================
   Yeasin Ahammed — Portfolio v2 Interactive Layer
   ========================================================================== */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme Switcher ---------- */
  var themeBtns = document.querySelectorAll('[data-theme-toggle]');
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('ya-theme', t); } catch (e) {}
    themeBtns.forEach(function (b) {
      b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('title', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }
  themeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  });

  /* ---------- Mobile Menu ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    function setMenu(open) {
      navLinks.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    menuBtn.addEventListener('click', function () {
      setMenu(!navLinks.classList.contains('open'));
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (!navLinks.classList.contains('open')) return;
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) setMenu(false);
    });
  }

  /* ---------- Scroll Progress, Sticky Nav Shadow & Back to Top ---------- */
  var progressBar = document.getElementById('scrollProgress');
  var nav = document.querySelector('header.nav');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 12);
    if (toTop) toTop.classList.toggle('show', y > 520);
    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Toast & Copy Email ---------- */
  var toast = document.getElementById('yaToast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'yaToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2400);
  }
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email') || 'pm@yeasinahammed.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          showToast('Copied ' + email + ' to clipboard');
        }).catch(function () {
          showToast('Email: ' + email);
        });
      } else {
        showToast('Email: ' + email);
      }
    });
  });

  /* ---------- Scroll Reveal ---------- */
  var revealTargets = document.querySelectorAll(
    '.section-head, .stat-tile, .impact-card, .lab-card, .field-card, .cert, .tl-item, .teach-main, .community-card, .earlier, .achievement, .work-list li, .xcard, .insight-mini, .moments-card, .project'
  );
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window && !reduced) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          rio.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(function (el) { rio.observe(el); });
    setTimeout(function () {
      revealTargets.forEach(function (el) { el.classList.add('in'); });
    }, 2200);
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Count-up Numbers ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-target'));
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (isNaN(target)) return;
    if (reduced) { el.textContent = target.toFixed(dec); return; }
    var dur = 1200, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('.count[data-target]');
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          animateCount(en.target);
          cio.unobserve(en.target);
        }
      });
    }, { threshold: 0.35 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Impact Cards: Expand + Filter ---------- */
  var impactCards = document.querySelectorAll('#impactGrid .impact-card');
  impactCards.forEach(function (card) {
    var tog = card.querySelector('.story-toggle');
    if (!tog) return;
    function toggle(force) {
      var open = typeof force === 'boolean' ? force : !card.classList.contains('open');
      card.classList.toggle('open', open);
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
      tog.querySelector('.lbl').textContent = open ? 'Hide the story' : 'Read the story';
    }
    tog.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    card.addEventListener('click', function () { toggle(); });
  });
  document.querySelectorAll('[data-impact-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-impact-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var f = btn.getAttribute('data-impact-filter');
      impactCards.forEach(function (card) {
        var cats = (card.getAttribute('data-cat') || '').split(' ');
        var show = f === 'all' || cats.indexOf(f) > -1;
        card.style.display = show ? '' : 'none';
        if (show) card.classList.add('in');
      });
    });
  });

  /* ---------- AI & Product Lab Filter ---------- */
  var labCards = document.querySelectorAll('#labGrid .lab-card');
  document.querySelectorAll('[data-lab-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-lab-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var f = btn.getAttribute('data-lab-filter');
      labCards.forEach(function (card) {
        var cats = (card.getAttribute('data-cat') || '').split(' ');
        var show = f === 'all' || cats.indexOf(f) > -1;
        card.style.display = show ? '' : 'none';
        if (show) card.classList.add('in');
      });
    });
  });

  /* ---------- Expandable Beyond / Community Cards ---------- */
  document.querySelectorAll('.xcard').forEach(function (card) {
    var tog = card.querySelector('.story-toggle');
    if (!tog) return;
    var lbl = tog.querySelector('.lbl');
    var closedText = lbl.textContent;
    function toggle(force) {
      var open = typeof force === 'boolean' ? force : !card.classList.contains('open');
      card.classList.toggle('open', open);
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
      lbl.textContent = open ? 'Hide details' : closedText;
    }
    tog.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
    card.addEventListener('click', function () { toggle(); });
  });

  var communityCard = document.getElementById('communityCard');
  if (communityCard) {
    var cTog = document.getElementById('communityToggle');
    function cToggle(force) {
      var open = typeof force === 'boolean' ? force : !communityCard.classList.contains('open');
      communityCard.classList.toggle('open', open);
      cTog.setAttribute('aria-expanded', open ? 'true' : 'false');
      cTog.querySelector('.lbl').textContent = open ? 'Hide the post' : 'Read the full post';
    }
    cTog.addEventListener('click', function (e) { e.stopPropagation(); cToggle(); });
    communityCard.addEventListener('click', function () { cToggle(); });
  }

  /* ---------- Experience Timeline Expand / Collapse ---------- */
  document.querySelectorAll('.tl-item').forEach(function (item, idx) {
    var body = item.querySelector('.tl-body');
    var tog = item.querySelector('.tl-toggle');
    if (!body || !tog) return;
    function set(open) {
      body.style.maxHeight = open ? body.scrollHeight + 40 + 'px' : '0px';
      item.classList.toggle('collapsed', !open);
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
      tog.firstChild.textContent = open ? 'Hide details ' : 'Show details ';
    }
    set(idx === 0);
    tog.addEventListener('click', function () { set(item.classList.contains('collapsed')); });
    item._tlSet = set;
  });
  window.addEventListener('resize', function () {
    document.querySelectorAll('.tl-item').forEach(function (item) {
      if (!item.classList.contains('collapsed') && item._tlSet) item._tlSet(true);
    });
  });

  /* ---------- Certification Marquee (fixed bohubrihi typo!) ---------- */
  var marquee = document.getElementById('certMarquee');
  var mTrack = document.getElementById('marqueeTrack');
  if (marquee && mTrack) {
    var clone = mTrack.children[0].cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('button').forEach(function (b) { b.tabIndex = -1; });
    mTrack.appendChild(clone);
    marquee.classList.add('live');
  }
  var certData = {
    cspo: { name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Master of Project Academy', year: '2026' },
    michigan: { name: 'The Future of Payment Technologies', issuer: 'University of Michigan', year: '' },
    darden: { name: 'Digital Product Management: Modern Fundamentals', issuer: 'University of Virginia — Darden School of Business', year: '' },
    bohubrihi: { name: 'Digital Product Management', issuer: 'Bohubrihi', year: 'Nov 2023' },
    udemy: { name: 'Top Startup Business Model', issuer: 'Udemy', year: '' },
    googlepm: { name: 'Google Project Management Certificate', issuer: 'Google', year: 'Mar 2024' },
    reforge: { name: 'Reforge', issuer: 'Reforge', year: 'Oct 2023' },
    productschool: { name: 'Product Strategy & Roadmap', issuer: 'Product School', year: 'Oct 2023' }
  };
  var detail = document.getElementById('certDetail');
  var dName = document.getElementById('certDetailName');
  var dMeta = document.getElementById('certDetailMeta');
  function closeDetail() {
    if (!detail) return;
    detail.classList.remove('show');
    document.querySelectorAll('.cert-badge').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
  }
  if (detail && mTrack) {
    mTrack.addEventListener('click', function (e) {
      var badge = e.target.closest ? e.target.closest('[data-cert]') : null;
      if (!badge) return;
      var key = badge.getAttribute('data-cert');
      var d = certData[key];
      if (!d) return;
      var wasActive = badge.getAttribute('aria-pressed') === 'true' && detail.classList.contains('show');
      document.querySelectorAll('.cert-badge').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-cert') === key ? 'true' : 'false');
      });
      if (wasActive) { closeDetail(); return; }
      dName.textContent = d.name;
      dMeta.innerHTML = 'Issued by <strong></strong>' + (d.year ? ' · Completed <strong></strong>' : '');
      var strongs = dMeta.querySelectorAll('strong');
      strongs[0].textContent = d.issuer;
      if (d.year && strongs[1]) strongs[1].textContent = d.year;
      detail.classList.add('show');
    });
    var closeBtn = document.getElementById('certDetailClose');
    if (closeBtn) closeBtn.addEventListener('click', closeDetail);
  }

  /* ---------- Gallery Tabs + Scroll-Snap Sliders + Lightbox ---------- */
  document.querySelectorAll('[data-gallery-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-gallery-tab');
      document.querySelectorAll('[data-gallery-tab]').forEach(function (t) {
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      document.querySelectorAll('[data-gallery-panel]').forEach(function (p) {
        p.hidden = p.getAttribute('data-gallery-panel') !== target;
      });
    });
  });

  function initSlider(prefix) {
    var vp = document.getElementById(prefix + 'Viewport');
    var track = document.getElementById(prefix + 'Track');
    if (!vp || !track) return;
    var slides = Array.prototype.slice.call(track.querySelectorAll('.moment-slide'));
    var dotsBox = document.getElementById(prefix + 'Dots');
    var count = document.getElementById(prefix + 'Count');
    var prev = document.getElementById(prefix + 'Prev');
    var next = document.getElementById(prefix + 'Next');
    var pauseBtn = document.getElementById(prefix + 'Pause');
    var idx = 0, timer = null, userPaused = reduced, hovering = false, focused = false;

    var dots = slides.map(function (_, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'moment-dot';
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', function () { resetTimer(); goTo(i); });
      dotsBox.appendChild(d);
      return d;
    });

    function slideLeft(i) { return slides[i].offsetLeft - track.offsetLeft - 18; }
    function goTo(i) {
      idx = Math.max(0, Math.min(slides.length - 1, i));
      vp.scrollTo({ left: slideLeft(idx), behavior: reduced ? 'auto' : 'smooth' });
      render();
    }
    function render() {
      dots.forEach(function (d, i) { d.setAttribute('aria-current', i === idx ? 'true' : 'false'); });
      if (count) count.textContent = (idx + 1) + ' / ' + slides.length;
      if (prev) prev.disabled = idx === 0;
      if (next) next.disabled = idx === slides.length - 1;
      if (pauseBtn) {
        pauseBtn.textContent = userPaused ? '▶' : '❚❚';
        pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      }
    }
    var ticking = false;
    vp.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var best = 0, bd = 1e12;
        slides.forEach(function (sl, i) {
          var d = Math.abs(slideLeft(i) - vp.scrollLeft);
          if (d < bd) { bd = d; best = i; }
        });
        if (best !== idx) { idx = best; render(); }
      });
    }, { passive: true });
    function start() {
      if (timer || reduced) return;
      timer = setInterval(function () {
        if (document.hidden || userPaused || hovering || focused) return;
        goTo(idx >= slides.length - 1 ? 0 : idx + 1);
      }, 6000);
    }
    function resetTimer() { if (timer) { clearInterval(timer); timer = null; start(); } }
    if (prev) prev.addEventListener('click', function () { resetTimer(); goTo(idx - 1); });
    if (next) next.addEventListener('click', function () { resetTimer(); goTo(idx + 1); });
    if (pauseBtn) pauseBtn.addEventListener('click', function () { userPaused = !userPaused; render(); });
    vp.addEventListener('mouseenter', function () { hovering = true; });
    vp.addEventListener('mouseleave', function () { hovering = false; });
    vp.addEventListener('focusin', function () { focused = true; });
    vp.addEventListener('focusout', function () { focused = false; });
    vp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); resetTimer(); goTo(idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); resetTimer(); goTo(idx - 1); }
    });
    render();
    start();
  }
  initSlider('moments');
  initSlider('origins');

  /* Lightbox for Moment Photos */
  var lb = document.getElementById('yaLightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbTitle = lb.querySelector('.lightbox-cap strong');
    var lbText = lb.querySelector('.lightbox-cap span');
    var lbClose = lb.querySelector('.lightbox-close');
    document.querySelectorAll('.moment-media-wrap').forEach(function (wrap) {
      wrap.addEventListener('click', function () {
        var img = wrap.querySelector('img');
        var fig = wrap.closest('figure');
        if (!img) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbTitle.textContent = fig && fig.querySelector('h3') ? fig.querySelector('h3').textContent : '';
        lbText.textContent = fig && fig.querySelector('p') ? fig.querySelector('p').textContent : '';
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    function closeLb() {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }
    if (lbClose) lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('open')) closeLb();
    });
  }

  /* ---------- Insights Index Live Filter + Search ---------- */
  var insightsSearch = document.getElementById('insightsSearch');
  var insightCards = document.querySelectorAll('#insightsGrid .insight-card');
  var activeTopic = 'all';
  function filterInsights() {
    var q = insightsSearch ? insightsSearch.value.trim().toLowerCase() : '';
    insightCards.forEach(function (card) {
      var topic = (card.getAttribute('data-topic') || '').toLowerCase();
      var text = card.textContent.toLowerCase();
      var matchTopic = activeTopic === 'all' || topic === activeTopic;
      var matchQ = !q || text.indexOf(q) > -1;
      card.style.display = matchTopic && matchQ ? '' : 'none';
    });
  }
  document.querySelectorAll('[data-topic-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-topic-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      activeTopic = btn.getAttribute('data-topic-filter').toLowerCase();
      filterInsights();
    });
  });
  if (insightsSearch) insightsSearch.addEventListener('input', filterInsights);
})();
