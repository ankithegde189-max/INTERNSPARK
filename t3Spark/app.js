/* ==========================================
   SPARKDS INTERACTIVE CORE JAVASCRIPT
   ========================================== */

// --- DATA STRUCTURES ---

const TOKENS = {
  colors: {
    brand: [
      { name: 'Primary 50', var: '--color-primary-50', hex: '#eef2ff' },
      { name: 'Primary 100', var: '--color-primary-100', hex: '#e0e7ff' },
      { name: 'Primary 200', var: '--color-primary-200', hex: '#c7d2fe' },
      { name: 'Primary 300', var: '--color-primary-300', hex: '#a5b4fc' },
      { name: 'Primary 400', var: '--color-primary-400', hex: '#818cf8' },
      { name: 'Primary 500', var: '--color-primary-500', hex: '#6366f1', isBrandMain: true },
      { name: 'Primary 600', var: '--color-primary-600', hex: '#4f46e5' },
      { name: 'Primary 700', var: '--color-primary-700', hex: '#4338ca' },
      { name: 'Primary 800', var: '--color-primary-800', hex: '#3730a3' },
      { name: 'Primary 900', var: '--color-primary-900', hex: '#312e81' },
      { name: 'Secondary 500', var: '--color-secondary-500', hex: '#14b8a6' },
      { name: 'Secondary 600', var: '--color-secondary-600', hex: '#0d9488' }
    ],
    neutrals: [
      { name: 'Neutral 50', var: '--color-neutral-50', hex: '#f8fafc' },
      { name: 'Neutral 100', var: '--color-neutral-100', hex: '#f1f5f9' },
      { name: 'Neutral 200', var: '--color-neutral-200', hex: '#e2e8f0' },
      { name: 'Neutral 300', var: '--color-neutral-300', hex: '#cbd5e1' },
      { name: 'Neutral 400', var: '--color-neutral-400', hex: '#94a3b8' },
      { name: 'Neutral 500', var: '--color-neutral-500', hex: '#64748b' },
      { name: 'Neutral 600', var: '--color-neutral-600', hex: '#475569' },
      { name: 'Neutral 700', var: '--color-neutral-700', hex: '#334155' },
      { name: 'Neutral 800', var: '--color-neutral-800', hex: '#1e293b' },
      { name: 'Neutral 900', var: '--color-neutral-900', hex: '#0f172a' },
      { name: 'Neutral 950', var: '--color-neutral-950', hex: '#020617' }
    ],
    feedback: [
      { name: 'Success 50', var: '--color-success-50', hex: '#f0fdf4' },
      { name: 'Success 500', var: '--color-success-500', hex: '#22c55e' },
      { name: 'Success 600', var: '--color-success-600', hex: '#16a34a' },
      { name: 'Warning 50', var: '--color-warning-50', hex: '#fffbeb' },
      { name: 'Warning 500', var: '--color-warning-500', hex: '#eab308' },
      { name: 'Warning 600', var: '--color-warning-600', hex: '#ca8a04' },
      { name: 'Danger 50', var: '--color-danger-50', hex: '#fef2f2' },
      { name: 'Danger 500', var: '--color-danger-500', hex: '#ef4444' },
      { name: 'Danger 600', var: '--color-danger-600', hex: '#dc2626' }
    ]
  },
  typography: [
    { var: '--font-size-xs', val: '0.75rem (12px)', weight: 'Light/Regular', preview: 'Microcopy and labels' },
    { var: '--font-size-sm', val: '0.875rem (14px)', weight: 'Regular/Medium', preview: 'Standard body helper text' },
    { var: '--font-size-md', val: '1rem (16px)', weight: 'Regular/Medium', preview: 'Base paragraphs and values' },
    { var: '--font-size-lg', val: '1.125rem (18px)', weight: 'Medium/SemiBold', preview: 'Large article paragraphs' },
    { var: '--font-size-xl', val: '1.25rem (20px)', weight: 'Medium/SemiBold', preview: 'Card subheaders and details' },
    { var: '--font-size-2xl', val: '1.5rem (24px)', weight: 'SemiBold/Bold', preview: 'Sections and widget headers' },
    { var: '--font-size-3xl', val: '1.875rem (30px)', weight: 'Bold', preview: 'Primary section titles' },
    { var: '--font-size-4xl', val: '2.25rem (36px)', weight: 'Bold/ExtraBold', preview: 'Dashboard landing headers' },
    { var: '--font-size-5xl', val: '3rem (48px)', weight: 'ExtraBold', preview: 'Hero display headings' }
  ],
  spacing: [
    { var: '--space-xxs', px: '2px', val: '0.125rem' },
    { var: '--space-xs', px: '4px', val: '0.25rem' },
    { var: '--space-sm', px: '8px', val: '0.5rem' },
    { var: '--space-ms', px: '12px', val: '0.75rem' },
    { var: '--space-md', px: '16px', val: '1rem' },
    { var: '--space-lg', px: '24px', val: '1.5rem' },
    { var: '--space-xl', px: '32px', val: '2rem' },
    { var: '--space-xxl', px: '48px', val: '3rem' },
    { var: '--space-3xl', px: '64px', val: '4rem' },
    { var: '--space-4xl', px: '96px', val: '6rem' }
  ]
};

// --- INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  renderTokensView();
  initComponentShowroom();
  initContrastChecker();
  updateFigmaJsonPreview();
});

// --- NAVIGATION STATE MACHINE ---

function setupNavigation() {
  const navBtns = document.querySelectorAll('.ds-nav-btn');
  const sections = document.querySelectorAll('.ds-section');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');

      // Update Nav Buttons
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update Sections
      sections.forEach(sec => {
        if (sec.id === target) {
          sec.classList.add('active');
        } else {
          sec.classList.remove('active');
        }
      });
    });
  });
}

// --- RENDER DESIGN TOKENS ---

function renderTokensView() {
  // Brand Colors
  const brandGrid = document.getElementById('color-grid-brand');
  brandGrid.innerHTML = TOKENS.colors.brand.map(c => createColorCardHTML(c)).join('');

  // Neutrals Colors
  const neutralsGrid = document.getElementById('color-grid-neutrals');
  neutralsGrid.innerHTML = TOKENS.colors.neutrals.map(c => createColorCardHTML(c)).join('');

  // Feedback Colors
  const feedbackGrid = document.getElementById('color-grid-feedback');
  feedbackGrid.innerHTML = TOKENS.colors.feedback.map(c => createColorCardHTML(c)).join('');

  // Typography Table
  const typeBody = document.getElementById('type-table-body');
  typeBody.innerHTML = TOKENS.typography.map(t => `
    <tr>
      <td style="font-family: monospace; font-size: 0.85rem; color: var(--color-primary-600);">${t.var}</td>
      <td style="font-family: monospace; font-size: 0.85rem;">${t.val}</td>
      <td>${t.weight}</td>
      <td class="type-preview-cell">
        <span style="font-size: var(${t.var}); font-weight: var(--font-weight-semibold);">${t.preview}</span>
      </td>
    </tr>
  `).join('');

  // Spacing Visualizer
  const spacingVis = document.getElementById('spacing-visualizer');
  spacingVis.innerHTML = TOKENS.spacing.map(s => `
    <div class="spacing-row">
      <span class="spacing-label">${s.var}</span>
      <span class="spacing-value">${s.px} (${s.val})</span>
      <div class="spacing-visual" style="width: calc(${s.px} * 4)"></div>
    </div>
  `).join('');

  // Bind Color Cards Copy
  document.querySelectorAll('.color-card').forEach(card => {
    card.addEventListener('click', () => {
      const hex = card.getAttribute('data-hex');
      const variable = card.getAttribute('data-var');
      navigator.clipboard.writeText(`${variable} /* ${hex} */`);
      showToast(`Copied: ${variable}`);
    });
  });
}

function createColorCardHTML(color) {
  return `
    <div class="color-card" data-hex="${color.hex}" data-var="${color.var}">
      <div class="color-swatch" style="background-color: var(${color.var});"></div>
      <div class="color-info">
        <div class="color-name">${color.name}</div>
        <div class="color-var">${color.var}</div>
        <div class="color-hex">${color.hex}</div>
      </div>
    </div>
  `;
}

// Custom simple toast helper
function showToast(message) {
  let toast = document.getElementById('ds-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ds-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: var(--space-xl);
      right: var(--space-xl);
      background: var(--color-neutral-900);
      color: white;
      padding: var(--space-sm) var(--space-lg);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      font-size: var(--font-size-sm);
      z-index: 1000;
      opacity: 0;
      transform: translateY(10px);
      transition: all var(--transition-fast);
      pointer-events: none;
      border: 1px solid var(--color-neutral-800);
    `;
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 2000);
}

// --- INTERACTIVE COMPONENT SHOWROOM STATE MACHINE ---

let currentCompTab = 'btn'; // 'btn', 'form', 'card'
const compState = {
  btn: {
    variant: 'primary',
    size: 'md',
    state: 'default',
    icon: 'none'
  },
  form: {
    type: 'input', // 'input', 'select', 'switch', 'checkbox', 'radio'
    variant: 'default', // 'default', 'floating', 'icon-left'
    state: 'default' // 'default', 'error', 'success', 'disabled'
  },
  card: {
    type: 'product', // 'product', 'profile', 'article'
    variant: 'elevated' // 'elevated', 'outlined', 'flat', 'glass'
  }
};

function switchComponentTab(tab) {
  currentCompTab = tab;
  
  // Update Tabs CSS
  ['btn', 'form', 'card'].forEach(t => {
    const btn = document.getElementById(`comp-tab-${t}`);
    if (t === tab) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  renderShowroom();
}

function initComponentShowroom() {
  renderShowroom();
  
  // Set up code snippet copy button
  document.getElementById('snippet-copy-btn').addEventListener('click', () => {
    const code = document.getElementById('snippet-code-display').innerText;
    navigator.clipboard.writeText(code);
    showToast('HTML copied to clipboard!');
  });
}

function renderShowroom() {
  const canvas = document.getElementById('showroom-canvas');
  const panel = document.getElementById('showroom-controls-panel');
  const codeDisplay = document.getElementById('snippet-code-display');
  const copyBtn = document.getElementById('snippet-copy-btn');
  
  copyBtn.innerText = 'Copy HTML';

  if (currentCompTab === 'btn') {
    renderButtonShowroom(canvas, panel, codeDisplay);
  } else if (currentCompTab === 'form') {
    renderFormShowroom(canvas, panel, codeDisplay);
  } else if (currentCompTab === 'card') {
    renderCardShowroom(canvas, panel, codeDisplay);
  }
}

// --- 1. RENDER BUTTONS ---
function renderButtonShowroom(canvas, panel, codeDisplay) {
  const state = compState.btn;
  
  // Create sidebar controls html
  panel.innerHTML = `
    <div class="control-group">
      <span class="control-label">Variant Style</span>
      <div class="control-options">
        ${['primary', 'secondary', 'ghost', 'link', 'danger', 'success'].map(v => `
          <button class="control-pill ${state.variant === v ? 'active' : ''}" onclick="updateBtnState('variant', '${v}')">${v}</button>
        `).join('')}
      </div>
    </div>
    
    <div class="control-group">
      <span class="control-label">Size Option</span>
      <div class="control-options">
        ${['sm', 'md', 'lg'].map(s => `
          <button class="control-pill ${state.size === s ? 'active' : ''}" onclick="updateBtnState('size', '${s}')">${s.toUpperCase()}</button>
        `).join('')}
      </div>
    </div>

    <div class="control-group">
      <span class="control-label">Interactive State</span>
      <div class="control-options">
        ${['default', 'hover', 'active', 'focus', 'disabled', 'loading'].map(st => `
          <button class="control-pill ${state.state === st ? 'active' : ''}" onclick="updateBtnState('state', '${st}')">${st}</button>
        `).join('')}
      </div>
    </div>

    <div class="control-group">
      <span class="control-label">Icons Attachment</span>
      <div class="control-options">
        ${['none', 'leading', 'trailing', 'icon-only'].map(i => `
          <button class="control-pill ${state.icon === i ? 'active' : ''}" onclick="updateBtnState('icon', '${i}')">${i.replace('-', ' ')}</button>
        `).join('')}
      </div>
    </div>
  `;

  // Build the live HTML element based on state
  let btnClasses = ['btn', `btn-${state.variant}`, `btn-${state.size}`];
  let btnAttributes = '';
  
  if (state.state === 'disabled') {
    btnAttributes += ' disabled';
  }
  if (state.state === 'loading') {
    btnClasses.push('btn-loading');
  }
  if (state.state === 'hover') {
    // Add custom style to simulate hover in playground
    btnAttributes += ' style="filter: brightness(0.92);"';
  }
  if (state.state === 'active') {
    btnAttributes += ' style="transform: scale(0.97);"';
  }
  if (state.state === 'focus') {
    let focusColor = 'var(--shadow-focus)';
    if (state.variant === 'danger') focusColor = 'var(--shadow-focus-danger)';
    if (state.variant === 'success') focusColor = 'var(--shadow-focus-success)';
    btnAttributes += ` style="box-shadow: ${focusColor};"`;
  }

  // Icons SVG definitions
  const arrowIcon = `<svg class="btn-icon" viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>`;
  const settingsIcon = `<svg class="btn-icon" viewBox="0 0 24 24"><path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/></svg>`;

  let btnLabel = 'Button Action';
  let innerHTML = '';

  if (state.icon === 'none') {
    innerHTML = btnLabel;
  } else if (state.icon === 'leading') {
    innerHTML = settingsIcon + ' ' + btnLabel;
  } else if (state.icon === 'trailing') {
    innerHTML = btnLabel + ' ' + arrowIcon;
  } else if (state.icon === 'icon-only') {
    innerHTML = settingsIcon;
    btnClasses.push('btn-icon-only'); // styling utility helper
  }

  const finalClassStr = btnClasses.join(' ');
  const renderedHTML = `<button class="${finalClassStr}"${btnAttributes}>${innerHTML}</button>`;
  
  canvas.innerHTML = renderedHTML;

  // Render raw copyable html
  codeDisplay.innerText = renderedHTML.replace(' style="filter: brightness(0.92);"', '')
                                      .replace(' style="transform: scale(0.97);"', '')
                                      .replace(/ style="box-shadow: [^"]*"/, '');
}

window.updateBtnState = function(key, val) {
  compState.btn[key] = val;
  renderShowroom();
};


// --- 2. RENDER FORM ELEMENTS ---
function renderFormShowroom(canvas, panel, codeDisplay) {
  const state = compState.form;

  panel.innerHTML = `
    <div class="control-group">
      <span class="control-label">Control Type</span>
      <div class="control-options">
        ${['input', 'select', 'switch', 'checkbox', 'radio'].map(t => `
          <button class="control-pill ${state.type === t ? 'active' : ''}" onclick="updateFormState('type', '${t}')">${t}</button>
        `).join('')}
      </div>
    </div>

    ${state.type === 'input' ? `
      <div class="control-group">
        <span class="control-label">Label Variant</span>
        <div class="control-options">
          ${['default', 'floating', 'icon-left'].map(v => `
            <button class="control-pill ${state.variant === v ? 'active' : ''}" onclick="updateFormState('variant', '${v}')">${v}</button>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${['input', 'select'].includes(state.type) ? `
      <div class="control-group">
        <span class="control-label">Validation State</span>
        <div class="control-options">
          ${['default', 'error', 'success', 'disabled'].map(st => `
            <button class="control-pill ${state.state === st ? 'active' : ''}" onclick="updateFormState('state', '${st}')">${st}</button>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;

  let innerHTML = '';
  
  // Icon definition
  const searchIcon = `<svg class="input-icon-left" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>`;
  const selectArrow = `<svg class="form-select-arrow" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>`;
  const checkIcon = `<svg class="custom-checkbox-check" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;

  if (state.type === 'input') {
    let fieldClass = 'form-field';
    let inputClass = 'form-input';
    let extraHTML = '';
    let isDisabled = state.state === 'disabled';

    if (state.state === 'error') fieldClass += ' form-field-error';
    if (state.state === 'success') fieldClass += ' form-field-success';
    if (state.variant === 'floating') fieldClass += ' form-field-floating';
    if (state.variant === 'icon-left') inputClass += ' input-with-icon-left';

    innerHTML = `<div class="${fieldClass}">\n`;
    if (state.variant !== 'floating') {
      innerHTML += `  <label class="form-label" for="ex-input">Email Address</label>\n`;
    }
    innerHTML += `  <div class="input-container">\n`;
    if (state.variant === 'icon-left') {
      innerHTML += `    ${searchIcon}\n`;
    }
    innerHTML += `    <input class="${inputClass}" id="ex-input" type="text" placeholder="${state.variant === 'floating' ? ' ' : 'Enter your email'}"${isDisabled ? ' disabled' : ''}>\n`;
    if (state.variant === 'floating') {
      innerHTML += `    <label class="form-label" for="ex-input">Email Address</label>\n`;
    }
    innerHTML += `  </div>\n`;
    
    if (state.state === 'error') {
      innerHTML += `  <span class="form-helper">Invalid email layout format.</span>\n`;
    } else if (state.state === 'success') {
      innerHTML += `  <span class="form-helper">Email is validated and available.</span>\n`;
    } else {
      innerHTML += `  <span class="form-helper">We'll never share your email address.</span>\n`;
    }
    innerHTML += `</div>`;

  } else if (state.type === 'select') {
    let fieldClass = 'form-field';
    let isDisabled = state.state === 'disabled';
    
    if (state.state === 'error') fieldClass += ' form-field-error';
    if (state.state === 'success') fieldClass += ' form-field-success';

    innerHTML = `<div class="${fieldClass}">\n`;
    innerHTML += `  <label class="form-label" for="ex-select">Select Option</label>\n`;
    innerHTML += `  <div class="form-select-container">\n`;
    innerHTML += `    <select class="form-select" id="ex-select"${isDisabled ? ' disabled' : ''}>\n`;
    innerHTML += `      <option value="">Choose one...</option>\n`;
    innerHTML += `      <option value="1">Standard Delivery</option>\n`;
    innerHTML += `      <option value="2">Express Shipping</option>\n`;
    innerHTML += `    </select>\n`;
    innerHTML += `    ${selectArrow}\n`;
    innerHTML += `  </div>\n`;
    innerHTML += `  <span class="form-helper">Select shipping method.</span>\n`;
    innerHTML += `</div>`;

  } else if (state.type === 'switch') {
    innerHTML = `<label class="control-label-row">\n`;
    innerHTML += `  <input type="checkbox" class="custom-switch-input custom-checkbox-input" style="position: absolute; opacity: 0;">\n`;
    innerHTML += `  <div class="custom-switch">\n`;
    innerHTML += `    <div class="custom-switch-thumb"></div>\n`;
    innerHTML += `  </div>\n`;
    innerHTML += `  <span class="form-label">Auto-renew subscription</span>\n`;
    innerHTML += `</label>`;

  } else if (state.type === 'checkbox') {
    innerHTML = `<label class="control-label-row">\n`;
    innerHTML += `  <input type="checkbox" class="custom-checkbox-input" checked>\n`;
    innerHTML += `  <div class="custom-checkbox">\n`;
    innerHTML += `    ${checkIcon}\n`;
    innerHTML += `  </div>\n`;
    innerHTML += `  <span class="form-label">Accept terms of service</span>\n`;
    innerHTML += `</label>`;

  } else if (state.type === 'radio') {
    innerHTML = `<div style="display: flex; flex-direction: column; gap: var(--space-sm);">\n`;
    innerHTML += `  <label class="control-label-row">\n`;
    innerHTML += `    <input type="radio" name="showroom-radio" class="custom-radio-input" checked>\n`;
    innerHTML += `    <div class="custom-radio">\n`;
    innerHTML += `      <div class="custom-radio-dot"></div>\n`;
    innerHTML += `    </div>\n`;
    innerHTML += `    <span class="form-label">Credit Card</span>\n`;
    innerHTML += `  </label>\n`;
    innerHTML += `  <label class="control-label-row">\n`;
    innerHTML += `    <input type="radio" name="showroom-radio" class="custom-radio-input">\n`;
    innerHTML += `    <div class="custom-radio">\n`;
    innerHTML += `      <div class="custom-radio-dot"></div>\n`;
    innerHTML += `    </div>\n`;
    innerHTML += `    <span class="form-label">PayPal Payment</span>\n`;
    innerHTML += `  </label>\n`;
    innerHTML += `</div>`;
  }

  canvas.innerHTML = innerHTML;
  codeDisplay.innerText = innerHTML;

  // Add click events to switch/checkbox state triggers in preview to let user test interactivity
  if (state.type === 'switch') {
    const input = canvas.querySelector('.custom-switch-input');
    input.addEventListener('change', () => {
      // Toggle CSS styles locally
    });
  }
}

window.updateFormState = function(key, val) {
  compState.form[key] = val;
  renderShowroom();
};


// --- 3. RENDER CARDS ---
function renderCardShowroom(canvas, panel, codeDisplay) {
  const state = compState.card;

  panel.innerHTML = `
    <div class="control-group">
      <span class="control-label">Card Type</span>
      <div class="control-options">
        ${['product', 'profile', 'article'].map(t => `
          <button class="control-pill ${state.type === t ? 'active' : ''}" onclick="updateCardState('type', '${t}')">${t}</button>
        `).join('')}
      </div>
    </div>

    <div class="control-group">
      <span class="control-label">Background Style</span>
      <div class="control-options">
        ${['elevated', 'outlined', 'flat', 'glass'].map(v => `
          <button class="control-pill ${state.variant === v ? 'active' : ''}" onclick="updateCardState('variant', '${v}')">${v}</button>
        `).join('')}
      </div>
    </div>
  `;

  let cardClass = `card card-${state.variant}`;
  if (state.type === 'product') cardClass += ' product-card';
  if (state.type === 'profile') cardClass += ' profile-card';
  if (state.type === 'article') cardClass += ' article-card';
  if (state.variant === 'glass') cardClass += ' card-glass';

  let innerHTML = '';

  const wishlistIcon = `<svg class="product-wishlist-btn" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  const starIcon = `<svg class="rating-star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;

  if (state.type === 'product') {
    innerHTML = `
<div class="${cardClass}">
  <span class="product-badge">-20% Off</span>
  ${wishlistIcon}
  <div class="product-image-area">
    <!-- SVG illustration for card asset completeness -->
    <svg width="100%" height="100%" viewBox="0 0 200 120" style="background: linear-gradient(135deg, #eef2ff, #c7d2fe);">
      <circle cx="100" cy="60" r="35" fill="none" stroke="#6366f1" stroke-width="4" stroke-dasharray="10 5" />
      <polygon points="100,35 110,65 85,45" fill="#14b8a6" opacity="0.8"/>
      <circle cx="100" cy="60" r="15" fill="#4f46e5" />
    </svg>
  </div>
  <div class="product-content">
    <span class="product-category">Audio Equipment</span>
    <h3 class="product-title">Studio Pro Headphones</h3>
    <div class="product-rating">
      <div class="rating-stars">
        ${starIcon}${starIcon}${starIcon}${starIcon}${starIcon}
      </div>
      <span class="rating-count">(124 reviews)</span>
    </div>
    <div class="product-footer">
      <div class="product-price-container">
        <span class="product-price">$240.00</span>
        <span class="product-original-price">$300.00</span>
      </div>
      <button class="btn btn-sm btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    `.trim();

  } else if (state.type === 'profile') {
    innerHTML = `
<div class="${cardClass}">
  <div class="profile-avatar-container">
    <svg class="profile-avatar" viewBox="0 0 100 100" style="background-color: var(--color-primary-100);">
      <circle cx="50" cy="35" r="20" fill="var(--color-primary-500)"/>
      <path d="M15 85c0-15 15-25 35-25s35 10 35 25z" fill="var(--color-primary-600)"/>
    </svg>
    <div class="profile-status-dot"></div>
  </div>
  <h3 class="profile-name">Sarah Jenkins</h3>
  <span class="profile-role">Lead Product Designer</span>
  <p class="profile-bio">Creating delightful visual experiences and design frameworks. Focuses on scalable UI systems, CSS architectures, and micro-interactions.</p>
  <div class="profile-tags">
    <span class="profile-tag">System Spec</span>
    <span class="profile-tag">Figma API</span>
    <span class="profile-tag">CSS Grid</span>
  </div>
  <div class="profile-stats">
    <div class="profile-stat-item">
      <span class="profile-stat-num">4.9k</span>
      <span class="profile-stat-lbl">Followers</span>
    </div>
    <div class="profile-stat-item">
      <span class="profile-stat-num">124</span>
      <span class="profile-stat-lbl">Projects</span>
    </div>
    <div class="profile-stat-item">
      <span class="profile-stat-num">1.2m</span>
      <span class="profile-stat-lbl">Reach</span>
    </div>
  </div>
  <div class="profile-actions">
    <button class="btn btn-sm btn-primary">Follow</button>
    <button class="btn btn-sm btn-secondary">Message</button>
  </div>
</div>
    `.trim();

  } else if (state.type === 'article') {
    innerHTML = `
<div class="${cardClass}">
  <div class="article-image-area">
    <span class="article-badge">Design Patterns</span>
    <svg width="100%" height="100%" viewBox="0 0 200 120" style="background: linear-gradient(135deg, #0f172a, #1e293b);">
      <rect x="20" y="20" width="160" height="80" rx="4" fill="none" stroke="rgba(99, 102, 241, 0.4)" stroke-width="2" />
      <line x1="40" y1="50" x2="160" y2="50" stroke="rgba(255,255,255,0.15)" stroke-width="6" stroke-linecap="round"/>
      <line x1="40" y1="70" x2="110" y2="70" stroke="#14b8a6" stroke-width="6" stroke-linecap="round"/>
    </svg>
  </div>
  <div class="article-content">
    <div class="article-meta">
      <span>June 17, 2026</span>
      <span>•</span>
      <span>6 min read</span>
    </div>
    <h3 class="article-title">Mastering Design Token Architectures</h3>
    <p class="article-excerpt">How to construct automated pipelines matching Figma variables and JSON-formatted tokens to custom CSS custom properties variables.</p>
    <div class="article-author">
      <svg class="article-author-avatar" viewBox="0 0 40 40" style="background-color: var(--color-secondary-100);">
        <circle cx="20" cy="15" r="8" fill="var(--color-secondary-600)"/>
        <path d="M6 35c0-6 6-10 14-10s14 4 14 10z" fill="var(--color-secondary-700)"/>
      </svg>
      <div class="article-author-info">
        <span class="article-author-name">Alex Rivera</span>
        <span class="article-author-role">Design Architect</span>
      </div>
    </div>
  </div>
</div>
    `.trim();
  }

  canvas.innerHTML = `<div class="showroom-card-wrapper">${innerHTML}</div>`;
  codeDisplay.innerText = innerHTML;
}

window.updateCardState = function(key, val) {
  compState.card[key] = val;
  renderShowroom();
};


// --- WCAG CONTRAST RATIO CHECKER MODULE ---

function initContrastChecker() {
  const fgPicker = document.getElementById('contrast-fg-picker');
  const fgText = document.getElementById('contrast-fg-text');
  const bgPicker = document.getElementById('contrast-bg-picker');
  const bgText = document.getElementById('contrast-bg-text');

  function calculateContrast() {
    const fgColor = fgText.value;
    const bgColor = bgText.value;

    // Apply colors to preview box
    const preview = document.getElementById('contrast-preview-box');
    preview.style.color = fgColor;
    preview.style.backgroundColor = bgColor;

    // Luminances
    const l1 = getRelativeLuminance(fgColor);
    const l2 = getRelativeLuminance(bgColor);

    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const ratioStr = ratio.toFixed(2) + ':1';
    
    document.getElementById('contrast-ratio-value').innerText = ratioStr;

    // Render pass/fail conditions
    // AA Normal text threshold: 4.5
    // AAA Normal text threshold: 7.0
    // AA Large text threshold: 3.0 (AAA Large: 4.5)
    
    updateScoreBadge('score-aa-normal', ratio >= 4.5);
    updateScoreBadge('score-aaa-normal', ratio >= 7.0);
    updateScoreBadge('score-aa-large', ratio >= 3.0);
  }

  function updateScoreBadge(elemId, hasPassed) {
    const elem = document.getElementById(elemId);
    if (hasPassed) {
      elem.innerText = 'Pass';
      elem.className = 'contrast-score-val pass';
    } else {
      elem.innerText = 'Fail';
      elem.className = 'contrast-score-val fail';
    }
  }

  // Event binders
  fgPicker.addEventListener('input', (e) => {
    fgText.value = e.target.value;
    calculateContrast();
  });
  fgText.addEventListener('input', (e) => {
    if (e.target.value.match(/^#[0-9a-fA-F]{6}$/)) {
      fgPicker.value = e.target.value;
      calculateContrast();
    }
  });

  bgPicker.addEventListener('input', (e) => {
    bgText.value = e.target.value;
    calculateContrast();
  });
  bgText.addEventListener('input', (e) => {
    if (e.target.value.match(/^#[0-9a-fA-F]{6}$/)) {
      bgPicker.value = e.target.value;
      calculateContrast();
    }
  });

  // Run initial contrast assessment
  calculateContrast();
}

// Rel-Luminance calculation formula according to WCAG requirements
function getRelativeLuminance(hex) {
  // Parse colors
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  const R = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  const G = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
  const B = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);

  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}


// --- FIGMA VARIABLES EXPORTER MODULE ---

// Build a clean design variables JSON matching FigmaVariables importer structure
function generateFigmaVariablesJson() {
  const figmaJson = {
    "SparkTokens": {
      "Colors": {
        "Brand": {},
        "Neutrals": {},
        "Feedback": {}
      },
      "Spacing": {},
      "Radiuses": {
        "none": { "$value": "0px", "$type": "dimension" },
        "xs": { "$value": "2px", "$type": "dimension" },
        "sm": { "$value": "4px", "$type": "dimension" },
        "md": { "$value": "8px", "$type": "dimension" },
        "lg": { "$value": "12px", "$type": "dimension" },
        "xl": { "$value": "16px", "$type": "dimension" },
        "2xl": { "$value": "24px", "$type": "dimension" },
        "full": { "$value": "9999px", "$type": "dimension" }
      }
    }
  };

  // Hydrate Brand colors
  TOKENS.colors.brand.forEach(c => {
    const cleanName = c.name.replace('Primary ', '').replace('Secondary ', 'teal-');
    figmaJson.SparkTokens.Colors.Brand[cleanName] = {
      "$value": c.hex,
      "$type": "color",
      "$description": `Variable mapping for brand token ${c.var}`
    };
  });

  // Hydrate Neutrals colors
  TOKENS.colors.neutrals.forEach(c => {
    const cleanName = c.name.replace('Neutral ', 'slate-');
    figmaJson.SparkTokens.Colors.Neutrals[cleanName] = {
      "$value": c.hex,
      "$type": "color",
      "$description": `Slate token value mapping for ${c.var}`
    };
  });

  // Hydrate Feedback colors
  TOKENS.colors.feedback.forEach(c => {
    const cleanName = c.name.replace(' ', '-').toLowerCase();
    figmaJson.SparkTokens.Colors.Feedback[cleanName] = {
      "$value": c.hex,
      "$type": "color",
      "$description": `Semantic status token mapping for ${c.var}`
    };
  });

  // Hydrate Spacing
  TOKENS.spacing.forEach(s => {
    const cleanName = s.var.replace('--space-', '');
    figmaJson.SparkTokens.Spacing[cleanName] = {
      "$value": s.px,
      "$type": "dimension",
      "$description": `System 8pt scale step index: ${s.var}`
    };
  });

  return figmaJson;
}

function updateFigmaJsonPreview() {
  const codeBlock = document.getElementById('figma-json-preview');
  if (codeBlock) {
    const tokens = generateFigmaVariablesJson();
    codeBlock.innerText = JSON.stringify(tokens, null, 2);
  }
}

// Triggers variable.json file download
window.downloadFigmaTokens = function() {
  const tokens = generateFigmaVariablesJson();
  const blob = new Blob([JSON.stringify(tokens, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sparkds_figma_tokens.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Figma JSON Variable file downloaded successfully!');
};

// Copy CSS root properties helper
window.copyCSSVariables = function() {
  let cssText = ':root {\n';
  
  // Build colors variables
  cssText += '  /* Brand & Accents */\n';
  TOKENS.colors.brand.forEach(c => cssText += `  ${c.var}: ${c.hex};\n`);
  
  cssText += '\n  /* Neutrals */\n';
  TOKENS.colors.neutrals.forEach(c => cssText += `  ${c.var}: ${c.hex};\n`);
  
  cssText += '\n  /* Feedback Semantics */\n';
  TOKENS.colors.feedback.forEach(c => cssText += `  ${c.var}: ${c.hex};\n`);

  cssText += '\n  /* Spacing Scale */\n';
  TOKENS.spacing.forEach(s => cssText += `  ${s.var}: ${s.val}; /* ${s.px} */\n`);
  
  cssText += '\n  /* Typography Scale */\n';
  TOKENS.typography.forEach(t => cssText += `  ${t.var}: ${t.val.split(' ')[0]};\n`);

  cssText += '}';

  navigator.clipboard.writeText(cssText);
  showToast('CSS root variable tokens copied successfully!');
};
