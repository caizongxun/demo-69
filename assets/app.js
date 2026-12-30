/* ==========================================================================
   WILLOW & HEARTH COUNSELING — Interactive Care Explorer & Fee Estimator
   Zero dependencies, offline file:// compatible. Non-clinical demo template.
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_THEME = 'wh_theme';
  var VALID_THEMES = ['linen', 'dusk', 'clay'];

  var MODALITIES = [
    {
      id: 'anxiety-act',
      focus: 'anxiety',
      focusLabel: 'Anxiety & Stress',
      title: 'Acceptance & Commitment (ACT)',
      lead: 'Elena Vance, LMFT (Fictional)',
      format: 'Individual · In-Person or Telehealth',
      duration: '50-minute reflective sessions',
      summary: 'Values-guided mindfulness and gentle cognitive defusion tools designed for ongoing worry, perfectionism, and nervous-system fatigue.'
    },
    {
      id: 'anxiety-somatic',
      focus: 'anxiety',
      focusLabel: 'Anxiety & Stress',
      title: 'Somatic Grounding & Breathwork',
      lead: 'Marcus Reid, LPC (Fictional)',
      format: 'Individual · Seattle Studio / Online',
      duration: '50-minute sessions',
      summary: 'Paced, body-aware counseling helping clients recognize tension patterns early and restore steadier everyday equilibrium.'
    },
    {
      id: 'transitions-narrative',
      focus: 'transitions',
      focusLabel: 'Life Transitions',
      title: 'Narrative & Career Transition Care',
      lead: 'Sora Hayashi, LCSW (Fictional)',
      format: 'Individual · Portland Studio / Online',
      duration: '50 or 80-minute sessions',
      summary: 'Collaborative space for navigating relocation, identity shifts, parenting milestones, and changing professional chapters.'
    },
    {
      id: 'relationships-eft',
      focus: 'relationships',
      focusLabel: 'Relationships',
      title: 'Emotionally Focused Couples (EFT)',
      lead: 'Claire & David Chen (Fictional)',
      format: 'Couples & Partners · Hybrid',
      duration: '80-minute extended sessions',
      summary: 'Structured dialogue supporting partners in softening recurring conflict cycles, repairing trust, and deepening emotional safety.'
    },
    {
      id: 'relationships-family',
      focus: 'relationships',
      focusLabel: 'Relationships',
      title: 'Family Systems Conversation',
      lead: 'Hannah Brooks, LMFT (Fictional)',
      format: 'Family (2–4 members) · In-Person',
      duration: '80-minute sessions',
      summary: 'Respectful, neutral facilitation for households working through boundaries, caregiving coordination, and generational differences.'
    },
    {
      id: 'grief-compassion',
      focus: 'grief',
      focusLabel: 'Grief & Burnout',
      title: 'Grief & Caregiver Burnout Support',
      lead: 'Nadia Okafor, LCSW (Fictional)',
      format: 'Individual · Quiet Room / Telehealth',
      duration: '50-minute unhurried sessions',
      summary: 'Compassionate, non-rushed accompaniment through loss, bereavement, and chronic emotional exhaustion.'
    }
  ];

  var estState = {
    format: 'individual',
    cadence: 'weekly',
    duration: '50',
    tier: 'standard'
  };

  var activeFocus = 'all';
  var selectedId = 'anxiety-act';

  function applyTheme(theme) {
    var t = VALID_THEMES.indexOf(theme) !== -1 ? theme : 'linen';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(STORAGE_THEME, t); } catch (e) {}
    document.querySelectorAll('[data-theme-pick]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-theme-pick') === t ? 'true' : 'false');
    });
  }

  function initTheme() {
    var saved = 'linen';
    try { saved = localStorage.getItem(STORAGE_THEME) || 'linen'; } catch (e) {}
    applyTheme(saved);
    document.querySelectorAll('[data-theme-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-theme-pick'));
      });
    });
  }

  function initMobileMenu() {
    var btn = document.getElementById('mobileMenuBtn');
    var drawer = document.getElementById('mobileDrawer');
    if (!btn || !drawer) return;
    btn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Menu';
      });
    });
  }

  function renderOverview(id) {
    var m = MODALITIES.find(function (x) { return x.id === id; }) || MODALITIES[0];
    selectedId = m.id;
    var el = document.getElementById('overviewPanel');
    if (!el) return;
    el.innerHTML =
      '<div class="eyebrow" style="margin-bottom:6px;">' + m.focusLabel + '</div>' +
      '<h3>' + m.title + '</h3>' +
      '<div class="overview-meta">' + m.lead + '</div>' +
      '<p>' + m.summary + '</p>' +
      '<ul class="overview-list">' +
        '<li><span>Session Format</span><strong>' + m.format + '</strong></li>' +
        '<li><span>Typical Length</span><strong>' + m.duration + '</strong></li>' +
        '<li><span>Clinical Scope</span><strong>Illustrative Demo Profile</strong></li>' +
      '</ul>' +
      '<a href="#estimator" class="btn btn-secondary" style="width:100%">Estimate Session Plan</a>';
  }

  function renderCareGrid() {
    var grid = document.getElementById('careGrid');
    var countEl = document.getElementById('careCount');
    if (!grid) return;
    var list = MODALITIES.filter(function (m) {
      return activeFocus === 'all' || m.focus === activeFocus;
    });
    if (countEl) {
      countEl.textContent = 'Showing ' + list.length + ' of ' + MODALITIES.length + ' approaches';
    }
    grid.innerHTML = list.map(function (m) {
      var sel = m.id === selectedId;
      return (
        '<article class="care-card' + (sel ? ' is-selected' : '') + '">' +
          '<span class="care-kicker">' + m.focusLabel + '</span>' +
          '<h3>' + m.title + '</h3>' +
          '<p>' + m.summary + '</p>' +
          '<button type="button" class="select-btn" data-care-id="' + m.id + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
            (sel ? 'Viewing Details' : 'View Approach Details') +
          '</button>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-care-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderOverview(btn.getAttribute('data-care-id'));
        renderCareGrid();
      });
    });
  }

  function initCareExplorer() {
    document.querySelectorAll('[data-focus-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFocus = btn.getAttribute('data-focus-filter');
        document.querySelectorAll('[data-focus-filter]').forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        var first = MODALITIES.find(function (m) {
          return activeFocus === 'all' || m.focus === activeFocus;
        });
        if (first) renderOverview(first.id);
        renderCareGrid();
      });
    });
    renderOverview(selectedId);
    renderCareGrid();
  }

  function computeFees() {
    var basePerSession = { individual: 145, couples: 190, family: 215 };
    var perSession = basePerSession[estState.format] || 145;
    if (estState.duration === '80') perSession += 55;
    if (estState.tier === 'sliding') perSession = Math.round(perSession * 0.65);

    var sessionsPerMonth = estState.cadence === 'weekly' ? 4 : 2;
    var monthly = perSession * sessionsPerMonth;
    var eightWeekCount = sessionsPerMonth * 2;
    var fmtLabel = estState.format.charAt(0).toUpperCase() + estState.format.slice(1);
    var tierLabel = estState.tier === 'sliding' ? 'Sliding Scale (est.)' : 'Standard Rate (est.)';

    return {
      monthly: '$' + monthly + ' / mo (illustrative)',
      perSession: '$' + perSession + ' per ' + estState.duration + '-min session (' + tierLabel + ')',
      windowText: eightWeekCount + ' sessions across an initial 8-week reflection window',
      summary: fmtLabel + ' | ' + estState.cadence + ' (' + estState.duration + ' min) | Est. $' + monthly + '/mo (illustrative, non-binding)'
    };
  }

  function renderEstimator() {
    var r = computeFees();
    var mEl = document.getElementById('estMonthly');
    var pEl = document.getElementById('estPerSession');
    var wEl = document.getElementById('estWindow');
    if (mEl) mEl.textContent = r.monthly;
    if (pEl) pEl.textContent = r.perSession;
    if (wEl) wEl.textContent = r.windowText;
  }

  function initEstimator() {
    document.querySelectorAll('[data-est-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-est-key');
        var v = btn.getAttribute('data-est-val');
        estState[k] = v;
        document.querySelectorAll('[data-est-key="' + k + '"]').forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderEstimator();
      });
    });

    var carryBtn = document.getElementById('carryCareBtn');
    if (carryBtn) {
      carryBtn.addEventListener('click', function () {
        var r = computeFees();
        var box = document.getElementById('carriedCareText');
        var notes = document.getElementById('intakeNotes');
        if (box) box.textContent = r.summary;
        if (notes) notes.value = 'Illustrative Session Plan: ' + r.summary;
        var target = document.getElementById('intake');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    }
    renderEstimator();
  }

  function initIntake() {
    var boxes = document.querySelectorAll('[data-visit-check]');
    var textEl = document.getElementById('visitCountText');
    var barEl = document.getElementById('visitProgressBar');
    function updatePrep() {
      var n = 0;
      boxes.forEach(function (cb) { if (cb.checked) n += 1; });
      if (textEl) textEl.textContent = n + ' of ' + boxes.length + ' comfort notes reviewed';
      if (barEl) barEl.style.width = Math.round((n / boxes.length) * 100) + '%';
    }
    boxes.forEach(function (cb) { cb.addEventListener('change', updatePrep); });
    updatePrep();

    var form = document.getElementById('intakeForm');
    var statusEl = document.getElementById('intakeStatus');
    if (!form || !statusEl) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('clientName').value || '').trim();
      var email = (document.getElementById('clientEmail').value || '').trim();
      var pref = (document.getElementById('visitFormat').value || '').trim();
      if (!name || !email || email.indexOf('@') === -1) {
        statusEl.className = 'form-status is-visible is-error';
        statusEl.textContent = 'Please enter a preferred name and a valid email address.';
        return;
      }
      var ref = 'WH-' + String(1000 + ((name.length * 293 + email.length * 67) % 8999));
      statusEl.className = 'form-status is-visible';
      statusEl.innerHTML =
        '<strong>Inquiry Ref: ' + ref + '</strong> &mdash; Initial consultation request noted for <strong>' +
        name.replace(/</g, '&lt;') + '</strong> (' + pref.replace(/</g, '&lt;') +
        '). This is a front-end template demonstration; no clinical record was created and no payment occurred.';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initMobileMenu();
    initCareExplorer();
    initEstimator();
    initIntake();
  });
})();
