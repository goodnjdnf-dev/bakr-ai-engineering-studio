window.INITIAL_MODEL = {
  name: 'Villa Al-Nakheel',
  designer: 'Eng. Bakr Ali Al-Saghir',
  code: 'SBC',
  elements: [
    { id: 'r1', type: 'room', label: 'Master Suite', x: 60, y: 60, w: 260, h: 220, area: 34.96 },
    { id: 'r2', type: 'room', label: 'Living Room', x: 320, y: 60, w: 220, h: 220, area: 18.86 },
    { id: 'w1', type: 'wall', label: 'جدار شمالي', x1: 60, y1: 60, x2: 540, y2: 60, t: 10 },
    { id: 'w2', type: 'wall', label: 'جدار جنوبي', x1: 60, y1: 280, x2: 540, y2: 280, t: 10 },
    { id: 'w3', type: 'wall', label: 'جدار غربي', x1: 60, y1: 60, x2: 60, y2: 280, t: 10 },
    { id: 'w4', type: 'wall', label: 'جدار شرقي', x1: 540, y1: 60, x2: 540, y2: 280, t: 10 },
    { id: 'w5', type: 'wall', label: 'فاصل وسطي', x1: 320, y1: 60, x2: 320, y2: 280, t: 8 },
    { id: 'c1', type: 'column', label: 'C1', x: 60, y: 60, w: 18, h: 18 },
    { id: 'c2', type: 'column', label: 'C2', x: 320, y: 60, w: 18, h: 18 },
    { id: 'c3', type: 'column', label: 'C3', x: 540, y: 60, w: 18, h: 18 },
    { id: 'c4', type: 'column', label: 'C4', x: 60, y: 280, w: 18, h: 18 },
    { id: 'c5', type: 'column', label: 'C5', x: 320, y: 280, w: 18, h: 18 },
    { id: 'c6', type: 'column', label: 'C6', x: 540, y: 280, w: 18, h: 18 },
    { id: 'd1', type: 'door', label: 'D1', x: 320, y: 170, w: 32 },
    { id: 'd2', type: 'door', label: 'D2', x: 430, y: 280, w: 36 },
    { id: 'win1', type: 'window', label: 'W1', x: 180, y: 60, w: 56 },
    { id: 'win2', type: 'window', label: 'W2', x: 420, y: 60, w: 56 },
    { id: 'f1', type: 'furniture', label: 'Master Bed', x: 130, y: 110, w: 80, h: 90 },
    { id: 'f2', type: 'furniture', label: 'Living Sofa', x: 380, y: 130, w: 95, h: 42 },
    { id: 's1', type: 'stair', label: 'UP · 20R', x: 60, y: 310, w: 140, h: 70 }
  ]
};

window.loadModel = function () {
  try {
    return JSON.parse(localStorage.getItem('bakr_bim_model') || 'null') || structuredClone(window.INITIAL_MODEL);
  } catch {
    return structuredClone(window.INITIAL_MODEL);
  }
};

window.saveModel = function (model, silent = false) {
  localStorage.setItem('bakr_bim_model', JSON.stringify(model));
  if (!silent) window.showToast('تم حفظ التغييرات ✓');
};

window.countType = function (model, t) {
  return model.elements.filter(e => e.type === t).length;
};

window.showToast = function (msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(window._tt);
  window._tt = setTimeout(() => t.style.display = 'none', 2200);
};

window.downloadFile = function (name, content, mime) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: mime }));
  a.download = name;
  a.click();
  window.showToast(`تم تصدير ${name}`);
};

window.renderNavbar = function (activePage) {
  const pages = [
    { id: 'index', href: 'index.html', label: '🏠 الرئيسية' },
    { id: 'plan2d', href: 'plan2d.html', label: '📐 المخطط 2D' },
    { id: 'view3d', href: 'view3d.html', label: '🧊 المنظور 3D' },
    { id: 'ai', href: 'ai-studio.html', label: '🤖 مساعد AI' },
    { id: 'quantities', href: 'quantities.html', label: '📊 الكميات والمساحات' }
  ];
  const hdr = document.createElement('header');
  hdr.className = 'topbar';
  hdr.innerHTML = `
    <a href="index.html" class="brand">
      <div class="brand-badge">B</div>
      <span>BAKR AI Studio</span>
    </a>
    <nav class="nav-links">
      ${pages.map(p => `<a class="nav-link ${p.id === activePage ? 'active' : ''}" href="${p.href}">${p.label}</a>`).join('')}
    </nav>
    <button class="btn" onclick="toggleDir()">⇄ RTL/LTR</button>
  `;
  document.body.prepend(hdr);
};

window.toggleDir = function () {
  const d = document.documentElement.dir === 'rtl' ? 'ltr' : 'rtl';
  document.documentElement.dir = d;
  window.showToast(`الاتجاه: ${d.toUpperCase()}`);
};
