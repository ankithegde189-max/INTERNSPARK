/**
 * Workspace Logic - AuraCraft Studio Designer Shell
 * Manages device frames, iframe scaling, design theme sync, and sidebar tabs.
 */

document.addEventListener('DOMContentLoaded', () => {
  const iframe = document.getElementById('preview-iframe');
  const container = document.getElementById('iframe-container');
  const viewport = document.getElementById('canvas-viewport');
  const frameTag = document.getElementById('frame-tag');

  // State
  let currentDevice = 'desktop'; // desktop, mobile, responsive
  let currentMode = 'hifi'; // hifi, wireframe

  // Tab Buttons Switching
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const pane = document.getElementById(targetTab);
      if (pane) pane.classList.add('active');
    });
  });

  // Scale Calculator to fit large frames inside small screen viewports
  function updateZoomScale() {
    if (currentDevice === 'responsive') {
      container.style.width = '100%';
      container.style.height = '100%';
      container.style.transform = 'scale(1)';
      frameTag.textContent = 'Responsive View - 100%';
      return;
    }

    let targetWidth = 1440;
    let targetHeight = 900;
    
    if (currentDevice === 'mobile') {
      targetWidth = 375;
      targetHeight = 812;
    }

    // Adjust container dimensions
    container.style.width = `${targetWidth}px`;
    container.style.height = `${targetHeight}px`;

    // Calculate scaling factor
    const viewportWidth = viewport.clientWidth - 80; // margins
    const viewportHeight = viewport.clientHeight - 80;

    const scaleX = viewportWidth / targetWidth;
    const scaleY = viewportHeight / targetHeight;
    const scaleFactor = Math.min(1, scaleX, scaleY); // don't upscale beyond 100%

    // Apply scale transform
    container.style.transform = `scale(${scaleFactor})`;
    
    // Update label tag
    const percentage = Math.round(scaleFactor * 100);
    frameTag.textContent = `${currentDevice.toUpperCase()} FRAME (${targetWidth}px) — Scale: ${percentage}%`;
  }

  // Device Button Events
  const btnDesktop = document.getElementById('btn-desktop');
  const btnMobile = document.getElementById('btn-mobile');
  const btnResponsive = document.getElementById('btn-responsive');

  function setDevice(device) {
    currentDevice = device;
    [btnDesktop, btnMobile, btnResponsive].forEach(b => b.classList.remove('active'));

    if (device === 'desktop') btnDesktop.classList.add('active');
    if (device === 'mobile') btnMobile.classList.add('active');
    if (device === 'responsive') btnResponsive.classList.add('active');

    updateZoomScale();
  }

  btnDesktop.addEventListener('click', () => setDevice('desktop'));
  btnMobile.addEventListener('click', () => setDevice('mobile'));
  btnResponsive.addEventListener('click', () => setDevice('responsive'));

  // Design Theme Toggle (Hi-Fi vs Wireframe)
  const btnHifi = document.getElementById('btn-hifi');
  const btnWireframe = document.getElementById('btn-wireframe');

  function syncThemeInsideIframe() {
    try {
      const iframeDoc = iframe.contentWindow.document;
      if (iframeDoc && iframeDoc.body) {
        if (currentMode === 'wireframe') {
          iframeDoc.body.classList.add('wireframe-mode');
        } else {
          iframeDoc.body.classList.remove('wireframe-mode');
        }
      }
    } catch (e) {
      console.warn("Could not sync theme with iframe (loading/origin limitation):", e);
    }
  }

  function setMode(mode) {
    currentMode = mode;
    [btnHifi, btnWireframe].forEach(b => b.classList.remove('active'));

    if (mode === 'hifi') btnHifi.classList.add('active');
    if (mode === 'wireframe') btnWireframe.classList.add('active');

    syncThemeInsideIframe();
  }

  btnHifi.addEventListener('click', () => setMode('hifi'));
  btnWireframe.addEventListener('click', () => setMode('wireframe'));

  // Synchronize design theme when iframe completes loading
  iframe.addEventListener('load', () => {
    syncThemeInsideIframe();
  });

  // Watch window resize to recalculate Zoom fits
  window.addEventListener('resize', updateZoomScale);

  // Initialize
  setTimeout(() => {
    setDevice('desktop');
    setMode('hifi');
  }, 100);
});
