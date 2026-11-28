const pages={
'index.html':{label:'RESEARCH / OVERVIEW',title:'Modeling a more\n<span>knowable</span> future.',desc:'Research across applied mathematics, machine learning, and climate science. Building tools to understand complex systems and the futures they make possible.',body:`<div class="hero"><div class="eyebrow">INDEPENDENT RESEARCHER · India</div><h1>Working towards <br><span>sustenance</span>.</h1><p class="hero-desc">Research across applied mathematics, machine learning, and climate science. Building tools to understand complex systems and the futures they make possible.</p><div class="orb" aria-hidden="true"><div class="orb-core"></div><span class="orbit-label">EARTH SYSTEM / 01</span></div><div class="hero-foot"><span class="micro">CURRENT FOCUS — [RESEARCH QUESTION]</span><div class="actions"><a class="button primary" href="projects.html">EXPLORE PROJECTS ↗</a><a class="button" href="about.html">ABOUT THE RESEARCHER</a></div></div></div><section class="section"><div class="section-head"><h2>Research vectors</h2><span class="micro">01 — 03 / ACTIVE DOMAINS</span></div><div class="grid"><article class="card"><span class="micro">01 / MATHEMATICS</span><svg class="card-visual phase-visual" viewBox="0 0 280 92" aria-hidden="true"><path class="plot-axis" d="M18 12v65h244M18 77h244"/><path class="phase-path" d="M28 64C52 12 93 12 119 43s61 48 92 15 40-43 50-31"/><path class="phase-path secondary" d="M28 26c34 8 38 50 78 44s45-50 81-38 40 30 74 12"/><circle class="diagram-node" cx="119" cy="43" r="3"/><circle class="diagram-node moving" cx="211" cy="58" r="3"/><text x="18" y="10">dX / dt</text><text x="240" y="89">STATE</text></svg><h3>Structure in complexity</h3><p>[Placeholder] Dynamical systems, optimization, and the mathematical language of change.</p><div class="mathline">∂u/∂t = D∇²u + f(u)</div></article><article class="card"><span class="micro">02 / MACHINE LEARNING</span><svg class="card-visual network-visual" viewBox="0 0 280 92" aria-hidden="true"><g class="network-edges"><path d="M36 46 97 20M36 46 97 46M36 46 97 72M97 20 163 33M97 20 163 61M97 46 163 33M97 46 163 61M97 72 163 33M97 72 163 61M163 33 239 46M163 61 239 46"/></g><g class="network-nodes"><circle cx="36" cy="46" r="5"/><circle cx="97" cy="20" r="4"/><circle cx="97" cy="46" r="4"/><circle cx="97" cy="72" r="4"/><circle cx="163" cy="33" r="4"/><circle cx="163" cy="61" r="4"/><circle cx="239" cy="46" r="5"/></g><text x="20" y="88">INPUT</text><text x="214" y="88">OUTPUT</text></svg><h3>Learning the latent</h3><p>[Placeholder] Interpretable models that learn from sparse, noisy, real-world observations.</p><div class="mathline">θ* = arg min L(θ; D)</div></article><article class="card"><span class="micro">03 / CLIMATE SCIENCE</span><svg class="card-visual climate-visual" viewBox="0 0 280 92" aria-hidden="true"><path class="contour" d="M-5 61C31 54 18 29 59 28s39 25 75 18 45-30 78-14 34 13 75-1"/><path class="contour" d="M-8 76c37-7 25-32 66-33s39 25 75 18 45-30 78-14 34 13 75-1"/><path class="contour" d="M-8 45c37-7 25-32 66-33s39 25 75 18 45-30 78-14 34 13 75-1"/><path class="thermal-line" d="M12 69c40-29 65-21 96-27s61-22 91-8 46 16 72-4"/><circle class="diagram-node moving" cx="199" cy="34" r="3"/><text x="14" y="13">ΔT / 100 YR</text><text x="220" y="87">37° N</text></svg><h3>Signals from a changing Earth</h3><p>[Placeholder] Data-driven insight into climate risk, feedback, and resilience.</p><div class="mathline">ΔT → impacts → adaptation</div></article></div></section><section class="observatory" aria-labelledby="observatory-title"><header class="observatory-head"><div><div class="eyebrow">OBSERVATORY / INTERACTIVE STUDY</div><h2 id="observatory-title">Explore the field.</h2><p>Switch between mathematical flow, a learning graph, and synthetic climate contours. These are generative illustrations, not observational data.</p></div><div class="observatory-controls" role="group" aria-label="Choose an observatory visualization"><button class="active" type="button" data-observatory-mode="phase" aria-pressed="true">01 / PHASE SPACE</button><button type="button" data-observatory-mode="network" aria-pressed="false">02 / MODEL GRAPH</button><button type="button" data-observatory-mode="climate" aria-pressed="false">03 / CLIMATE FIELD</button></div></header><figure class="observatory-figure"><div class="observatory-stage"><canvas id="observatory-canvas" role="img" aria-label="Interactive illustration of a damped phase-space flow. Move the pointer across the field to perturb the visualization.">A generative scientific illustration. Use the visualization buttons to switch between phase space, a model graph, and a synthetic climate field.</canvas><div class="observatory-readout"><span id="observatory-mode-label">PHASE SPACE / DAMPED FLOW</span><span>SIMULATION / NO OBSERVATIONAL DATA</span></div><span class="observatory-cross" aria-hidden="true">＋</span></div><figcaption><span>POINTER INPUT / GENTLE FIELD PERTURBATION</span><span>GENERATIVE STUDY / 001</span></figcaption></figure></section><section class="section"><div class="section-head"><h2>At a glance</h2><span class="micro">LIVE INDEX / PLACEHOLDERS</span></div><div class="metrics"><div class="metric"><strong data-count="04">00</strong><span>ACTIVE PROJECTS</span></div><div class="metric"><strong data-count="12">00</strong><span>PUBLICATIONS & OUTPUTS</span></div><div class="metric"><strong data-count="03">00</strong><span>RESEARCH DOMAINS</span></div></div></section>`},
'about.html':{label:'PROFILE / ABOUT',title:'A researcher at the<br><span>intersection.</span>',desc:'About the person, questions, and principles behind the work.',body:`<div class="about-grid"><div class="copy"><p class="lead">I’m [Your Name], a [researcher / scientist / practitioner] working where mathematical thinking meets machine intelligence and Earth systems.</p><p>[Placeholder biography: Describe your path into research, the questions you keep returning to, and why these fields belong in conversation. Keep the tone personal and specific.]</p><h2>Research interests</h2><div class="chips"><span>COMPLEX SYSTEMS</span><span>CLIMATE MODELING</span><span>SCIENTIFIC ML</span><span>UNCERTAINTY</span><span>[YOUR TOPIC]</span></div><h2>Working principle</h2><p>“[A short sentence about how you believe research should be done.]”</p></div><aside class="sidebox"><div class="micro">RESEARCH SIGNATURE</div><p class="equation">f : (data, theory)<br>　 → insight<br>　 → possible futures</p><div class="micro">CURRENTLY BASED IN<br>[CITY / COUNTRY]</div></aside></div>`},
'projects.html':{label:'PORTFOLIO / PROJECTS',title:'Work in<br><span>progress.</span>',desc:'Selected investigations, prototypes, and collaborations. All project descriptions are placeholders.',body:`<div class="filterbar"><button class="active" data-filter="all">ALL</button><button data-filter="math">MATHEMATICS</button><button data-filter="ml">AI / ML</button><button data-filter="climate">CLIMATE</button></div><div class="rows"><article class="row" data-category="climate ml"><span class="row-date">2025—NOW<br>01 / ACTIVE</span><div><span class="tag">CLIMATE × ML</span><h2>[Learning climate extremes from sparse observations]</h2><p>A project description: question, methods, collaborators, and current status.</p></div><span>↗</span></article><article class="row" data-category="math ml"><span class="row-date">2024—25<br>02 / COMPLETE</span><div><span class="tag">MATHEMATICS × ML</span><h2>[Structure-preserving learning for dynamical systems]</h2><p>Placeholder summary. Add outcomes, links, and a visual when ready.</p></div><span>↗</span></article><article class="row" data-category="climate"><span class="row-date">2024—NOW<br>03 / ACTIVE</span><div><span class="tag">CLIMATE SCIENCE</span><h2>[Mapping compound risk in a warming world]</h2><p>Placeholder summary of the research question and its real-world relevance.</p></div><span>↗</span></article></div>`},
'publications.html':{label:'ARCHIVE / PUBLICATIONS',title:'Research, in<br><span>the record.</span>',desc:'Papers, preprints, talks, and other research outputs. Replace sample entries with your own.',body:`<div class="filterbar"><button class="active" data-filter="all">ALL OUTPUTS</button><button data-filter="paper">PAPERS</button><button data-filter="talk">TALKS</button><button data-filter="preprint">PREPRINTS</button></div><div class="rows"><article class="row" data-category="paper"><span class="row-date">2025<br>JOURNAL ARTICLE</span><div><span class="tag">MACHINE LEARNING · CLIMATE</span><h2>“[A paper title about robust climate emulation]”</h2><p>[Your Name], [Co-author]. Journal Name, vol. 00. DOI: [placeholder]</p></div><span>↗</span></article><article class="row" data-category="talk"><span class="row-date">2024<br>INVITED TALK</span><div><span class="tag">MATHEMATICS</span><h2>“[Talk title: symmetry, scale, and learning]”</h2><p>[Conference / institution] · [City or online]</p></div><span>↗</span></article><article class="row" data-category="preprint"><span class="row-date">2024<br>PREPRINT</span><div><span class="tag">EARTH SYSTEMS</span><h2>“[Working paper title]”</h2><p>Preprint server · [Identifier]</p></div><span>↗</span></article></div>`},
'blog.html':{label:'FIELDNOTES / BLOG',title:'Signals &<br><span>side-notes.</span>',desc:'Ideas in development: research notes, reading trails, and observations from the field.',body:`<div class="rows"><article class="row"><span class="row-date">11.2025<br>6 MIN · NOTE 014</span><div><span class="tag">CLIMATE / METHODS</span><h2>[What counts as a useful climate prediction?]</h2><p>A short preview introducing an idea, question, or argument from the post.</p><a class="read" href="#">READ NOTE ↗</a></div><span>↗</span></article><article class="row"><span class="row-date">08.2025<br>4 MIN · NOTE 013</span><div><span class="tag">MATHEMATICS / MARGINALIA</span><h2>[The elegance of a good constraint]</h2><p>A note on structure, inductive bias, and why limitations can help models learn.</p><a class="read" href="#">READ NOTE ↗</a></div><span>↗</span></article><article class="row"><span class="row-date">02.2025<br>3 MIN · NOTE 012</span><div><span class="tag">READING / AI</span><h2>[A paper that changed how I frame uncertainty]</h2><p>Reading notes and questions to revisit.</p><a class="read" href="#">READ NOTE ↗</a></div><span>↗</span></article></div>`},
'experience.html':{label:'TRAJECTORY / EXPERIENCE',title:'A path through<br><span>disciplines.</span>',desc:'Selected roles, education, and collaborations. Details shown are placeholders.',body:`<div class="timeline"><article class="row"><span class="row-date">20XX—NOW</span><div><span class="tag">RESEARCH</span><h2>[Current research role]</h2><p>[Lab / institution] · [Location]. One sentence about your focus and contribution.</p></div></article><article class="row"><span class="row-date">20XX—20XX</span><div><span class="tag">INDUSTRY / ACADEMIA</span><h2>[Previous role or fellowship]</h2><p>[Organization]. Briefly describe the work, methods, or outcomes.</p></div></article><article class="row"><span class="row-date">20XX—20XX</span><div><span class="tag">EDUCATION</span><h2>[PhD / MSc / degree]</h2><p>[University] · [Field]. Thesis: “[Placeholder title].”</p></div></article><article class="row"><span class="row-date">20XX</span><div><span class="tag">EDUCATION</span><h2>[Additional training or qualification]</h2><p>[Institution / program]</p></div></article></div>`},
'contact.html':{label:'CONNECT / CONTACT',title:'Ideas travel<br><span>further together.</span>',desc:'For research collaborations, speaking, or questions about the work.',body:`<div class="about-grid"><div class="copy"><p class="lead">Have a question, a dataset, or a problem that could use another perspective?</p><p>Write to <a class="read" href="mailto:you@example.com">you@example.com ↗</a></p><p>[Replace with your preferred contact note and email address.]</p></div><aside class="sidebox"><div class="micro">NETWORK NODES</div><p><a href="https://github.com/yourusername">GitHub ↗</a></p><p><a href="https://orcid.org/">ORCID ↗</a></p><p><a href="https://scholar.google.com/">Google Scholar ↗</a></p><p><a href="https://www.linkedin.com/">LinkedIn ↗</a></p></aside></div>`}
};
const file = location.pathname.split('/').filter(Boolean).pop() || 'index.html';
const page = pages[file] || pages['index.html'];
const content = document.querySelector('#content');
const nav = document.querySelector('#nav');
const toggle = document.querySelector('.nav-toggle');

const pageTitle = file === 'index.html' ? 'Research Office' : page.label.split('/').pop().trim();
const siteName = document.querySelector('.brand').getAttribute('aria-label').split(',')[0];
document.title = `${pageTitle} — ${siteName}`;
content.innerHTML = `<section class="page-head"><div class="eyebrow"><span>${page.label}</span><span>[ OPEN RESEARCH / 2025 ]</span></div><h1>${page.title.replace(/\n/g, ' ')}</h1><p>${page.desc}</p></section><section class="page-body">${page.body}</section>`;

document.querySelectorAll('#nav a').forEach(link => {
  if (link.getAttribute('href') === file) link.setAttribute('aria-current', 'page');
});
document.querySelector('#year').textContent = new Date().getFullYear();

function closeNavigation() {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelector('b').textContent = '＋';
  nav.classList.remove('open');
}

toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  toggle.querySelector('b').textContent = isOpen ? '＋' : '－';
  nav.classList.toggle('open', !isOpen);
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) closeNavigation();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeNavigation();
});

function tick() {
  const now = new Date();
  document.querySelector('#clock').textContent = `${now.toISOString().slice(11, 19)} UTC`;
}
tick();
window.setInterval(tick, 1000);

document.querySelectorAll('[data-count]').forEach(element => {
  const target = Number(element.dataset.count);
  let count = 0;
  const timer = window.setInterval(() => {
    count += 1;
    element.textContent = String(count).padStart(2, '0');
    if (count >= target) window.clearInterval(timer);
  }, 55);
});

document.querySelectorAll('.filterbar').forEach(filterbar => {
  const buttons = [...filterbar.querySelectorAll('[data-filter]')];
  const rows = [...document.querySelectorAll('[data-category]')];
  buttons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
    button.addEventListener('click', () => {
      buttons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      rows.forEach(row => {
        row.hidden = button.dataset.filter !== 'all' && !row.dataset.category.split(/\s+/).includes(button.dataset.filter);
      });
    });
  });
});
