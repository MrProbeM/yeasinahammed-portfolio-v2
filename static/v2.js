/* ==========================================================================
   Yeasin Ahammed — Portfolio v2.5 Interactive Layer
   Zero opacity:0 traps · Zero broken count-ups · Crisp Drawer & Lightbox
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

  /* ---------- Scroll Progress, Sticky Nav & Active Scroll Spy ---------- */
  var progressBar = document.getElementById('scrollProgress');
  var nav = document.querySelector('header.nav');
  var toTop = document.getElementById('toTop');
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var spyTargets = spyLinks.map(function (a) {
    var id = a.getAttribute('href').slice(1);
    return { link: a, el: document.getElementById(id) };
  }).filter(function (x) { return !!x.el; });

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (toTop) toTop.classList.toggle('show', y > 640);
    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }
    if (spyTargets.length) {
      var active = null;
      for (var i = 0; i < spyTargets.length; i++) {
        var r = spyTargets[i].el.getBoundingClientRect();
        if (r.top <= 160) active = spyTargets[i].link;
      }
      spyTargets.forEach(function (x) {
        x.link.classList.toggle('active', x.link === active);
      });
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
          showToast('Copied ' + email);
        }).catch(function () { showToast('Email: ' + email); });
      } else {
        showToast('Email: ' + email);
      }
    });
  });

  /* ---------- Case Study Slide-Over Drawer ---------- */
  var drawer = document.getElementById('caseDrawer');
  var caseData = {
    bayna: {
      org: 'Truck Lagbe · Payments & Marketplace',
      title: 'Bayna Security Deposit, Wallet & Bangla QR',
      kpis: [
        { val: '+1.25%', lbl: 'Marketplace revenue lift' },
        { val: '+5%', lbl: 'Trip completion success' },
        { val: '0-to-1', lbl: 'Wallet & Bangla QR shipped' },
        { val: '500k+', lbl: 'Truck owners & drivers served' }
      ],
      problem: 'At truck stands, cancellations and payment disputes broke trust on both sides when a high-value load was on the line. Truck owners and shippers needed a frictionless, trusted security deposit and digital settlement rail.',
      field: 'Visited Tejgaon and regional truck stands to observe how cash deposits, trip commitments, and settlements actually work on the ground rather than designing from assumptions.',
      shipped: 'Led Bayna end to end — including legal & regulatory review and the bKash B2B partnership. Simultaneously built the marketplace wallet from scratch and rolled out Bangla QR payment acceptance.',
      outcome: 'Lifted marketplace revenue by 1.25% and trip success rate by 5%, while establishing Truck Lagbe’s foundational digital wallet and QR payment infrastructure.'
    },
    apon: {
      org: 'Apon Bazaar · RMG Fintech & Financial Inclusion',
      title: 'Bank-Approved Credit Scoring for Undocumented Workers',
      kpis: [
        { val: '−67%', lbl: 'Loan processing time' },
        { val: '+27%', lbl: 'Customer satisfaction (CSAT)' },
        { val: '78%', lbl: 'Garment demand captured' },
        { val: '~৳40B', lbl: 'Addressable opportunity' }
      ],
      problem: 'Ready-made garment (RMG) workers lacked formal payslips and credit bureau history, locking millions of salaried factory workers out of fair formal credit.',
      field: 'Visited garment factories face-to-face and ran the RMG Worker Fintech Engagement Program with MicroSave Consulting (MSC) to understand real income cycles, grocery credit needs, and trust barriers.',
      shipped: 'Designed an alternative credit scoring model jointly with partner banks and guided it through formal bank approval, alongside launching Apon’s digital wallet, installment credit product, and UNCDF/a2i KPI reporting.',
      outcome: 'Cut loan processing time by 67% for undocumented workers, lifted CSAT by 27%, and shaped an installment product capturing 78% of RMG demand.'
    },
    tally: {
      org: 'Tally Khata · MSME Digital Finance',
      title: 'TallyPay & TallyCredit for 5M+ Small Shops',
      kpis: [
        { val: '+70%', lbl: 'TallyPay / IDTP adoption' },
        { val: '−30%', lbl: 'TallyCredit risk score' },
        { val: '+27%', lbl: 'UX satisfaction lift' },
        { val: '5M+', lbl: 'Small businesses on platform' }
      ],
      problem: 'Neighbourhood dokan owners managed ledgers, baki (informal credit), and supplier payments on paper — digital payments and nano-credit failed whenever flows felt too complex or untrustworthy.',
      field: 'Ran ethnographic field visits, surveys, and focus groups directly inside neighbourhood shops to design flows in the everyday language and habits of Bangladeshi merchants.',
      shipped: 'Owned the full product lifecycle for TallyPay and TallyCredit — authored payment integration PRDs, IDTP workflows, and refined credit scoring criteria for thin-file merchants.',
      outcome: 'Increased TallyPay/IDTP adoption by 70%, cut TallyCredit risk score by 30%, and improved merchant UX satisfaction by 27%.'
    },
    credit: {
      org: 'Truck Lagbe · Credit Operations & Retention',
      title: 'Marketplace Credit Automation & Rating Retention Engine',
      kpis: [
        { val: '−33–48%', lbl: 'Credit processing time cut' },
        { val: '76%', lbl: 'Rating system adoption' },
        { val: '+16%', lbl: 'Trip completion lift' },
        { val: 'BRTC', lbl: 'Category & Promo Control shipped' }
      ],
      problem: 'Marketplace credit reconciliation across challans, QuickBooks accounting, and wallet rules was slow and manual, while trip quality signals lacked a structured feedback loop.',
      field: 'Mapped operational bottlenecks with finance, ops, and fleet teams to eliminate handoff friction across challan verification and post-trip feedback.',
      shipped: 'Authored PRDs, user stories, and acceptance criteria for Challan Management, QuickBooks integration, wallet rules, BRTC category, Promo Controlled, and the trip rating & retention model — owning UAT through rollout.',
      outcome: 'Cut Marketplace Credit processing time by 33–48%, reached 76% rating adoption, and lifted completion rate by 16%.'
    }
  };

  if (drawer) {
    var dOrg = document.getElementById('dOrg');
    var dTitle = document.getElementById('dTitle');
    var dKpis = document.getElementById('dKpis');
    var dProblem = document.getElementById('dProblem');
    var dField = document.getElementById('dField');
    var dShipped = document.getElementById('dShipped');
    var dOutcome = document.getElementById('dOutcome');
    var dClose = document.getElementById('drawerClose');

    function openCase(key) {
      var c = caseData[key];
      if (!c) return;
      dOrg.textContent = c.org;
      dTitle.textContent = c.title;
      dKpis.innerHTML = c.kpis.map(function (k) {
        return '<div class="drawer-kpi"><b>' + k.val + '</b><span>' + k.lbl + '</span></div>';
      }).join('');
      dProblem.textContent = c.problem;
      dField.textContent = c.field;
      dShipped.textContent = c.shipped;
      dOutcome.textContent = c.outcome;
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (dClose) dClose.focus();
    }
    function closeCase() {
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    }
    document.querySelectorAll('[data-case]').forEach(function (el) {
      el.addEventListener('click', function () { openCase(el.getAttribute('data-case')); });
    });
    if (dClose) dClose.addEventListener('click', closeCase);
    drawer.addEventListener('click', function (e) { if (e.target === drawer) closeCase(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeCase();
    });
  }

  /* ---------- Prototype Index Filter ---------- */
  var protoRows = document.querySelectorAll('#protoList .proto-row');
  document.querySelectorAll('[data-proto-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-proto-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var f = btn.getAttribute('data-proto-filter');
      protoRows.forEach(function (row) {
        var cats = (row.getAttribute('data-cat') || '').split(' ');
        row.style.display = (f === 'all' || cats.indexOf(f) > -1) ? '' : 'none';
      });
    });
  });

  /* ---------- Gallery Tabs, Horizontal Arrows & Lightbox ---------- */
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

  document.querySelectorAll('[data-strip-prev]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var strip = document.getElementById(btn.getAttribute('data-strip-prev'));
      if (strip) strip.scrollBy({ left: -400, behavior: reduced ? 'auto' : 'smooth' });
    });
  });
  document.querySelectorAll('[data-strip-next]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var strip = document.getElementById(btn.getAttribute('data-strip-next'));
      if (strip) strip.scrollBy({ left: 400, behavior: reduced ? 'auto' : 'smooth' });
    });
  });

  var lb = document.getElementById('yaLightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbTitle = lb.querySelector('.lightbox-cap strong');
    var lbText = lb.querySelector('.lightbox-cap span');
    var lbClose = lb.querySelector('.lightbox-close');
    document.querySelectorAll('.photo-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var img = card.querySelector('img');
        if (!img) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbTitle.textContent = card.querySelector('h3') ? card.querySelector('h3').textContent : '';
        lbText.textContent = card.querySelector('p') ? card.querySelector('p').textContent : '';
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
