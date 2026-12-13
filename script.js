(() => {
  'use strict';
  const config = window.SHOP_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => { if ($(id) && value != null && String(value).trim()) $(id).textContent = value; };
  const setLink = (id, href, visible = true) => {
    const el = $(id);
    if (!el) return;
    el.hidden = !visible || !href;
    if (href) el.href = href;
  };

  const shopName = String(config.name || 'Your Shop').trim();
  document.title = `${shopName} | Local, close to home`;
  const description = config.heroDescription || 'Shop information, opening hours and contact details.';
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  ['brandName', 'footerName', 'artShopName'].forEach((id) => setText(id, id === 'artShopName' ? shopName.toUpperCase() : shopName));
  setText('brandSubline', config.subline);
  setText('heroEyebrow', config.eyebrow);
  setText('heroDescription', config.heroDescription);
  setText('heroNote', config.heroNote);
  setText('aboutDescription', config.aboutDescription);
  setText('aboutSignoff', config.aboutSignoff);
  setText('asideQuote', config.asideQuote);
  setText('visitIntro', config.visitIntro);
  setText('footerYear', `© ${new Date().getFullYear()}`);

  const heroTitle = $('heroTitle');
  if (heroTitle) heroTitle.innerHTML = `${escapeHtml(config.heroTitleLine1 || 'Good things.')}<br><em>${escapeHtml(config.heroTitleLine2 || 'Close to home.')}</em>`;
  const aboutTitle = $('aboutTitle');
  if (aboutTitle) aboutTitle.innerHTML = `${escapeHtml(config.aboutTitleLine1 || 'A familiar place')}<br><em>${escapeHtml(config.aboutTitleLine2 || 'for everyday needs.')}</em>`;

  const products = Array.isArray(config.products) ? config.products.filter((item) => item && item.name) : [];
  const productGrid = $('productGrid');
  if (productGrid) {
    if (products.length) {
      productGrid.innerHTML = products.map((product, index) => `
        <article class="product-card">
          <div class="product-art product-art-${index % 4}"><span>${escapeHtml(String(product.name).trim().slice(0, 1).toUpperCase())}</span></div>
          <div class="product-info">
            <div class="product-meta"><span>${escapeHtml(product.category || 'SHOP RANGE')}</span>${product.price ? `<strong>${escapeHtml(product.price)}</strong>` : ''}</div>
            <h3>${escapeHtml(product.name)}</h3>
            ${product.description ? `<p>${escapeHtml(product.description)}</p>` : ''}
          </div>
        </article>`).join('');
    }
  }

  const address = String(config.address || '').trim();
  if (address) {
    setText('shopAddress', address);
    $('addressPlaceholder').hidden = true;
  }
  if (config.mapUrl) setLink('mapLink', config.mapUrl, true);

  const hours = Array.isArray(config.hours) ? config.hours.filter((row) => row && row.day && row.time) : [];
  if (hours.length) {
    $('hoursPlaceholder').hidden = true;
    $('hoursList').innerHTML = hours.map((row) => `<div class="hours-row"><span>${escapeHtml(row.day)}</span><strong>${escapeHtml(row.time)}</strong></div>`).join('');
  }

  const phone = String(config.phone || '').trim();
  if (phone) {
    setText('phoneText', phone);
    setLink('phoneLink', `tel:${phone.replace(/[^+\d]/g, '')}`, true);
    $('contactPlaceholder').hidden = true;
  }
  const email = String(config.email || '').trim();
  if (email) {
    setText('emailText', email);
    setLink('emailLink', `mailto:${email}`, true);
    $('contactPlaceholder').hidden = true;
  }

  const toggle = $('menuToggle');
  const nav = $('siteNav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }));

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
})();
