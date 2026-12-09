/**
 * MSWDO Solo Parent DSS — Interactive Showcase Scripts
 * Handles navigation, scrollspy, tabs, diagram switcher, DSS simulator, gallery filters, and lightbox.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ── Sticky Header & Mobile Nav ───────────────────────────────────────────
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 18) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }, { passive: true });

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ── ScrollSpy ────────────────────────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 130;
    sections.forEach(sec => {
      const id = sec.getAttribute('id');
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { passive: true });

  // ── Objectives / Research Problem Tabs ───────────────────────────────────
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.toggle('active', p.id === `tab-${target}`);
      });
    });
  });

  // ── Architecture & Framework Diagram Switcher ────────────────────────────
  const diagramData = {
    arch: {
      src: 'assets/img/screenshots/architecture.jpg',
      alt: 'Implemented Hybrid Rule-Based and ML-Assisted System Architecture Diagram',
      label: 'Figure 3.0 — Implemented Three-Tier System Architecture',
      caption: '<strong>Figure 3.</strong> Three-tier service-oriented architecture connecting the Flask public DSS (:8787 / SQLite outbox), Laravel REST API &amp; MySQL authoritative database (18 tables), and React MSWDO administrative portal (:5173).'
    },
    concept: {
      src: 'assets/img/conceptual-framework.png',
      alt: 'Design Science-Based Human-Supervised Conceptual Framework',
      label: 'Figure 2.0 — Conceptual Framework (ADMAPS & Controlled Learning)',
      caption: '<strong>Figure 2.</strong> Parallel assessment pipeline pairing TF-IDF/LinearSVC, RA 11861 deterministic rules, case support, and Faster-Whisper intake under mandatory MSWDO human verification.'
    },
    theory: {
      src: 'assets/img/theoretical-framework.png',
      alt: 'Theoretical Framework: Design Science Research, ADMAPS, Human-Driven AI, and E-Gov IS Success',
      label: 'Figure 1.0 — Theoretical Framework Anchors',
      caption: '<strong>Figure 1.</strong> Grounded in Design Science Research, ADMAPS (Saxena et al., 2021), Human-Driven AI (Hu et al., 2025), and E-Government IS Success (Al-Rahmi et al., 2022).'
    }
  };

  const diagramImg = document.getElementById('diagramMainImg');
  const diagramLabel = document.getElementById('diagramFileLabel');
  const diagramCaption = document.getElementById('diagramCaption');

  document.querySelectorAll('.diagram-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.diagram;
      const item = diagramData[key];
      if (!item || !diagramImg) return;
      document.querySelectorAll('.diagram-tab').forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      diagramImg.src = item.src;
      diagramImg.alt = item.alt;
      if (diagramLabel) diagramLabel.textContent = item.label;
      if (diagramCaption) diagramCaption.innerHTML = item.caption;
    });
  });

  // ── Interactive RA 11861 DSS Simulator ───────────────────────────────────
  const scenarios = {
    widowed: {
      inputTag: 'Applicant Narrative (Taglish)',
      langBadge: 'Bilingual Intake',
      narrative: '"Namatay po ang asawa ko noong nakaraang taon dahil sa sakit. Ako na po ang mag-isang nagpapalaki at nagpapaaral sa dalawa naming anak na edad 8 at 12. Wala po akong permanenteng trabaho at kumikita lang ng mga PHP 7,500 kada buwan sa paglalabada."',
      facts: ['Income: PHP 7,500/mo', 'Dependents: 2 (Ages 8, 12)', 'Co-habitation: No', 'Sole Care: Yes'],
      statusClass: '',
      statusText: 'Eligible (Advisory)',
      priorityText: 'Priority · 60 / 100',
      categoryText: 'a2 — Widow / Widower',
      confText: '0.89 (Passed >= 0.60)',
      servicesLabel: 'Recommended Welfare Services & Trace',
      services: [
        'Solo Parent Identification Card (SPIC / SPID)',
        'Monthly Cash Subsidy (PHP 1,000 pre-screening: income <= PHP 14,634)',
        '10% Discount & VAT Exemption on baby/child necessities',
        'Educational Assistance & Scholarship Referral'
      ],
      disclaimer: 'Note: Simulated preview reflecting thesis rules. Official determinations require MSWDO document verification.'
    },
    abandoned: {
      inputTag: 'Applicant Narrative (Ambiguous Duration)',
      langBadge: 'Selective Abstention',
      narrative: '"Iniwan po kami ng kinakasama ko at hindi na nagbibigay ng sustento. Hindi ko po sigurado kung eksaktong anim na buwan na siyang hindi nagpapakita, pero may ilan pa pong pagkakataon na nagmensahe siya."',
      facts: ['Abandonment Duration: Unclear', 'Dependents: 1 (Age 4)', 'Co-habitation: No', 'Income: PHP 11,000/mo'],
      statusClass: 'status-review',
      statusText: 'Need Review (Deferred to MSWDO)',
      priorityText: 'Priority · 50 / 100',
      categoryText: 'a7 — Abandoned (Rule Flag)',
      confText: '0.54 (Below 0.60 Gate)',
      servicesLabel: 'Review Flags & Advisory Trace',
      services: [
        'Quality Hold: Statutory 6-month abandonment period requires barangay/sworn verification',
        'Selective Gate Triggered: Confidence (0.54) < 0.60 threshold',
        'Provisional Checklist: Sworn affidavit of abandonment & Barangay Certification',
        'Routed directly to MSWDO Officer Queue for human adjudication'
      ],
      disclaimer: 'Demonstrates selective prediction: uncertain facts never auto-approve or auto-reject.'
    },
    unmarried: {
      inputTag: 'Applicant Narrative (High Socioeconomic Need)',
      langBadge: 'Urgent Triage',
      narrative: '"Single mother po ako at hindi kami kasal ng ama ng mga anak ko. Tatlo po ang anak ko, isa ay may kapansanan (PWD), at nawalan po ako ng trabaho kaya wala kaming regular na kita ngayon."',
      facts: ['Unemployed: Yes (+15)', 'Income: PHP 0 (+40)', 'Dependents: 3 (+30)', 'PWD Dependent: Yes (+15)'],
      statusClass: '',
      statusText: 'Eligible (Advisory)',
      priorityText: 'Urgent · 100 / 100',
      categoryText: 'c — Unmarried Parent',
      confText: '0.94 (Passed >= 0.60)',
      servicesLabel: 'Priority Triage & Recommended Services',
      services: [
        'Urgent Case Queue (100/100 capped score: Low Income + Unemployed + 3 Dependents + PWD)',
        'Solo Parent ID (SPIC) & Monthly Cash Subsidy (PHP 1,000 pre-qualified)',
        'Priority Medical & Dental Assistance + PWD Dependent Support Coordination',
        'Priority in Low-Cost / Socialized Housing & Educational Scholarship Referral'
      ],
      disclaimer: 'Priority score (0–100) organizes early MSWDO caseworker attention; it is not a statutory requirement under RA 11861.'
    },
    ineligible: {
      inputTag: 'Applicant Narrative (Statutory Disqualification)',
      langBadge: 'Deterministic Rule Gate',
      narrative: '"Mag-isa po akong naghahanapbuhay sa probinsya pero nakatira pa rin po kami ng asawa ko sa iisang bahay at pareho po kaming nag-aalaga sa anak namin kapag weekends."',
      facts: ['Current Co-habitation: Yes', 'Shared Parental Care: Yes', 'Income: PHP 18,000/mo', 'Dependents: 1'],
      statusClass: 'status-ineligible',
      statusText: 'Likely Not Eligible (Advisory)',
      priorityText: 'Not Prioritized · Rule Unmet',
      categoryText: 'Deterministic Statutory Override',
      confText: 'Rules Lead ML Output',
      servicesLabel: 'Unmet Statutory Conditions',
      services: [
        'Failed Condition: Applicant is currently living with a spouse/partner',
        'Failed Condition: Does not hold sole parental care and support',
        'Governance Guardrail: Even if narrative text resembles a category, statutory facts prevail',
        'Applicant receives clear explanation and option to clarify facts at MSWDO'
      ],
      disclaimer: 'Deterministic RA 11861 rule checks remain authoritative over probabilistic text classification.'
    },
    bm25: {
      inputTag: 'Legal Question Query (Okapi BM25 Retriever)',
      langBadge: 'k1=1.5 · b=0.75',
      narrative: '"Kwalipikado ba ang single father at ano ang mga kailangang dokumento para makakuha ng Solo Parent ID at buwanang cash subsidy sa Pagsanjan?"',
      facts: ['KB Size: 43 IRR Passages', 'Cutoff: >= 1.25 Score', 'Synonym Map: EN/FIL/Taglish', 'Telemetry: PII-Redacted'],
      statusClass: '',
      statusText: 'Grounded Answer Retrieved',
      priorityText: 'Top-1 Match · Score 8.42',
      categoryText: 'RA 11861 Sec. 4 & Sec. 15',
      confText: 'Abstention Safe (< 1.25)',
      servicesLabel: 'Retrieved Statutory Summary',
      services: [
        'Yes — RA 11861 covers any qualified solo parent regardless of gender, including single fathers with sole care',
        'Core Requirements: Barangay Certificate of Residency, Birth Certificates of children, Proof of solo-parent circumstance, and Income/Affidavit',
        'Monthly Cash Subsidy (PHP 1,000): Subject to income threshold screening and LGU budget validation',
        'Out-of-scope queries (< 1.25 BM25 score) trigger safe abstention without LLM hallucination'
      ],
      disclaimer: 'Legal Q&A stays strictly grounded in the local 43-passage RA 11861 & Revised IRR knowledge base.'
    }
  };

  const simEls = {
    inputTag: document.getElementById('simInputTag'),
    langBadge: document.getElementById('simLangBadge'),
    narrative: document.getElementById('simNarrative'),
    facts: document.getElementById('simFacts'),
    banner: document.getElementById('simResultBanner'),
    status: document.getElementById('simStatus'),
    priority: document.getElementById('simPriority'),
    category: document.getElementById('simCategory'),
    confidence: document.getElementById('simConfidence'),
    servicesLabel: document.getElementById('simServicesLabel'),
    servicesList: document.getElementById('simServicesList'),
    disclaimer: document.getElementById('simDisclaimer')
  };

  document.querySelectorAll('.sim-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = scenarios[btn.dataset.case];
      if (!data) return;

      document.querySelectorAll('.sim-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      simEls.inputTag.textContent = data.inputTag;
      simEls.langBadge.textContent = data.langBadge;
      simEls.narrative.textContent = data.narrative;
      simEls.facts.innerHTML = data.facts.map(f => `<span class="fact-chip">${f}</span>`).join('');
      simEls.banner.className = `sim-result-banner ${data.statusClass}`.trim();
      simEls.status.textContent = data.statusText;
      simEls.priority.textContent = data.priorityText;
      simEls.category.textContent = data.categoryText;
      simEls.confidence.textContent = data.confText;
      simEls.servicesLabel.textContent = data.servicesLabel;
      simEls.servicesList.innerHTML = data.services.map(s => `<li>${s}</li>`).join('');
      simEls.disclaimer.textContent = data.disclaimer;
    });
  });

  // ── Screenshot Gallery Filters ───────────────────────────────────────────
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('#featuresGallery .feature-card').forEach(card => {
        const match = filter === 'all' || card.dataset.group === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // ── Lightbox Modal ───────────────────────────────────────────────────────
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = lightbox ? lightbox.querySelector('.lightbox-backdrop') : null;

  const openLightbox = (src, alt, caption) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Preview';
    lightboxCaption.textContent = caption || alt || '';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-lightbox-target]').forEach(el => {
    el.addEventListener('click', () => {
      const img = el.querySelector('img');
      if (!img) return;
      const card = el.closest('.feature-card, .diagram-frame');
      const cap = card?.querySelector('h3, .diagram-caption')?.textContent?.trim() || img.alt;
      openLightbox(img.src, img.alt, cap);
    });
  });

  const diagramZoomBtn = document.getElementById('diagramZoomBtn');
  if (diagramZoomBtn && diagramImg) {
    diagramZoomBtn.addEventListener('click', () => {
      openLightbox(diagramImg.src, diagramImg.alt, diagramCaption?.textContent?.trim() || diagramImg.alt);
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox?.classList.contains('active')) closeLightbox();
  });
});
