/* ==========================================================================
   Interactive Script — Gartner Magic Quadrant: Decision Intelligence Platforms
   Inaugural January 2026 Report (Gartner Doc #7363830)
   ========================================================================== */

const VENDORS = [
  {
    id: 'fico',
    name: 'FICO',
    quadrant: 'leaders',
    label: 'Leader',
    product: 'FICO Platform (Decision Management Suite)',
    x: 478,
    y: 72,
    vision: 94,
    execution: 95,
    summary:
      'Recognized Leader combining real-time predictive analytics, mathematical optimization, and governed decision orchestration at global banking and enterprise scale.'
  },
  {
    id: 'sas',
    name: 'SAS',
    quadrant: 'leaders',
    label: 'Leader',
    product: 'SAS Viya & SAS Intelligent Decisioning',
    x: 458,
    y: 96,
    vision: 91,
    execution: 90,
    summary:
      'Unites deep data science, machine learning, and real-time decision flows with strong model risk governance for regulated financial, healthcare, and public-sector deployments.'
  },
  {
    id: 'ibm',
    name: 'IBM',
    quadrant: 'leaders',
    label: 'Leader',
    product: 'IBM Automation Decision Services & watsonx',
    x: 432,
    y: 118,
    vision: 86,
    execution: 87,
    summary:
      'Pairs mature enterprise business-rule automation with watsonx predictive/generative AI governance and hybrid-cloud scalability.'
  },
  {
    id: 'quantexa',
    name: 'Quantexa',
    quadrant: 'leaders',
    label: 'Leader',
    product: 'Quantexa Decision Intelligence Platform',
    x: 410,
    y: 142,
    vision: 84,
    execution: 80,
    summary:
      'Pioneered contextual entity resolution and graph-based data science to power high-stakes fraud, risk, and customer decision intelligence.'
  },
  {
    id: 'aera',
    name: 'Aera Technology',
    quadrant: 'leaders',
    label: 'Leader',
    product: 'Aera Decision Cloud',
    x: 382,
    y: 162,
    vision: 80,
    execution: 75,
    summary:
      'Delivers autonomous enterprise decision skills combining ML forecasting, real-time execution, and closed-loop learning across supply chain and commercial operations.'
  },
  {
    id: 'actico',
    name: 'ACTICO',
    quadrant: 'leaders',
    label: 'Leader',
    product: 'ACTICO Decision Management Platform',
    x: 344,
    y: 180,
    vision: 73,
    execution: 72,
    summary:
      'Named a Leader in the inaugural 2026 report for transparent, auditable decision modeling blending machine learning with strict compliance rules.'
  },
  {
    id: 'oracle',
    name: 'Oracle',
    quadrant: 'challengers',
    label: 'Challenger',
    product: 'Oracle Intelligent Advisor & Cloud AI',
    x: 238,
    y: 126,
    vision: 46,
    execution: 82,
    summary:
      'Massive enterprise reach and reliable cloud execution across ERP/CX ecosystems, with a narrower standalone decision-modeling vision than top Leaders.'
  },
  {
    id: 'pegasystems',
    name: 'Pegasystems',
    quadrant: 'challengers',
    label: 'Challenger',
    product: 'Pega Customer Decision Hub',
    x: 212,
    y: 160,
    vision: 42,
    execution: 74,
    summary:
      'Strong operational execution in real-time next-best-action customer decisioning and workflow automation, though concentrated in CRM/CX domains.'
  },
  {
    id: 'faculty',
    name: 'Faculty',
    quadrant: 'visionaries',
    label: 'Visionary',
    product: 'Faculty Frontier',
    x: 424,
    y: 236,
    vision: 84,
    execution: 52,
    summary:
      'Pioneering computational decision intelligence — connecting digital twins, causal data science, and simulation directly to executive operational decisions.'
  },
  {
    id: 'relationalai',
    name: 'RelationalAI',
    quadrant: 'visionaries',
    label: 'Visionary',
    product: 'RelationalAI Knowledge Graph & Coprocessor',
    x: 384,
    y: 270,
    vision: 78,
    execution: 44,
    summary:
      'Innovative relational knowledge-graph architecture fusing prescriptive optimization, graph analytics, and rule reasoning inside modern cloud data platforms.'
  },
  {
    id: 'rulex',
    name: 'Rulex',
    quadrant: 'visionaries',
    label: 'Visionary',
    product: 'Rulex Platform',
    x: 342,
    y: 300,
    vision: 71,
    execution: 39,
    summary:
      'Stands out for explainable AI (XAI) logic-learning machines that automatically generate human-readable decision rules from complex datasets.'
  },
  {
    id: 'o9',
    name: 'o9 Solutions',
    quadrant: 'niche',
    label: 'Niche Player',
    product: 'o9 Digital Brain Platform',
    x: 236,
    y: 242,
    vision: 48,
    execution: 54,
    summary:
      'Recognized Niche Player in the Jan 2026 report, excelling in enterprise knowledge graphs for cross-domain supply chain and commercial planning decisions.'
  },
  {
    id: 'decisions',
    name: 'Decisions',
    quadrant: 'niche',
    label: 'Niche Player',
    product: 'Decisions Rules & Process Engine',
    x: 196,
    y: 276,
    vision: 40,
    execution: 46,
    summary:
      'Accessible no-code/low-code rules engine and workflow platform tailored for mid-market organizations automating operational business decisions.'
  },
  {
    id: 'inrule',
    name: 'InRule Technology',
    quadrant: 'niche',
    label: 'Niche Player',
    product: 'InRule Intelligence Automation',
    x: 162,
    y: 304,
    vision: 35,
    execution: 39,
    summary:
      'Focused decision automation and explainable ML platform serving insurance, healthcare, and financial compliance workflows.'
  },
  {
    id: 'flexrule',
    name: 'FlexRule',
    quadrant: 'niche',
    label: 'Niche Player',
    product: 'FlexRule End-to-End Decision Platform',
    x: 136,
    y: 332,
    vision: 31,
    execution: 33,
    summary:
      'DMN-standards-aligned decision modeling and orchestration platform prized by specialized technical teams for transparent decision logic.'
  }
];

const COLORS = {
  leaders: '#184e77',
  challengers: '#ae1e2c',
  visionaries: '#20ac6b',
  niche: '#cc9900'
};

document.addEventListener('DOMContentLoaded', () => {
  initProgress();
  initGMQ();
  initTabs();
  initAccordion();
  initActiveNav();
});

function initProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  });
}

function initGMQ() {
  const layer = document.getElementById('gmq-vendors-layer');
  if (!layer) return;
  const ns = 'http://www.w3.org/2000/svg';

  VENDORS.forEach((v) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'vendor-node');
    g.setAttribute('data-id', v.id);
    g.setAttribute('data-quadrant', v.quadrant);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${v.name} — ${v.label}`);

    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', v.x);
    dot.setAttribute('cy', v.y);
    dot.setAttribute('r', '6.5');
    dot.setAttribute('fill', COLORS[v.quadrant]);
    dot.setAttribute('stroke', '#ffffff');
    dot.setAttribute('stroke-width', '2');

    const text = document.createElementNS(ns, 'text');
    const alignLeft = v.x > 420 || (v.x < 260 && v.x > 170);
    text.setAttribute('x', alignLeft ? v.x - 11 : v.x + 11);
    text.setAttribute('y', v.y + 4);
    text.setAttribute('text-anchor', alignLeft ? 'end' : 'start');
    text.setAttribute('font-size', '11');
    text.setAttribute('font-family', 'Inter, sans-serif');
    text.setAttribute('font-weight', '700');
    text.setAttribute('fill', '#0f1419');
    text.textContent = v.name;

    g.appendChild(dot);
    g.appendChild(text);

    g.addEventListener('mouseenter', () => selectVendor(v.id));
    g.addEventListener('click', () => selectVendor(v.id));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectVendor(v.id);
      }
    });

    layer.appendChild(g);
  });

  function selectVendor(id) {
    const v = VENDORS.find((item) => item.id === id);
    if (!v) return;

    document.querySelectorAll('.vendor-node').forEach((n) => {
      n.classList.toggle('selected', n.getAttribute('data-id') === id);
    });

    const badge = document.getElementById('v-badge');
    badge.textContent = v.label;
    badge.className = `q-badge q-${v.quadrant}`;

    document.getElementById('v-name').textContent = v.name;
    document.getElementById('v-prod').textContent = v.product;
    document.getElementById('v-desc').textContent = v.summary;
    document.getElementById('v-vis-val').textContent = `${v.vision}/100`;
    document.getElementById('v-exe-val').textContent = `${v.execution}/100`;
    document.getElementById('v-vis-bar').style.width = `${v.vision}%`;
    document.getElementById('v-exe-bar').style.width = `${v.execution}%`;
  }

  function applyFilter(q) {
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-filter') === q);
    });
    document.querySelectorAll('.vendor-node').forEach((n) => {
      const ok = q === 'all' || n.getAttribute('data-quadrant') === q;
      n.classList.toggle('dimmed', !ok);
    });
    if (q !== 'all') {
      const first = VENDORS.find((v) => v.quadrant === q);
      if (first) selectVendor(first.id);
    }
  }

  document.querySelectorAll('.filter-btn').forEach((b) => {
    b.addEventListener('click', () => applyFilter(b.getAttribute('data-filter')));
  });

  document.querySelectorAll('.quad-card').forEach((c) => {
    c.addEventListener('click', () => {
      const q = c.getAttribute('data-quad');
      if (!q) return;
      applyFilter(q);
      document.getElementById('graphic')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  selectVendor('fico');
}

function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const btns = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-tab');
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel') === key));
      });
    });
  });
}

function initAccordion() {
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach((el) => el.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

function initActiveNav() {
  const secs = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-pill-group a');
  window.addEventListener('scroll', () => {
    let cur = '';
    secs.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 150) cur = s.getAttribute('id');
    });
    links.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${cur}`);
    });
  });
}
