/* nicco-ui / grid-calibrate.js
   Two jobs:
   1. Pin --nc-cell to the exact pixel width of 2ch at the mono host's
      font-size. This is set INLINE on the host so it beats the class-rule
      "--nc-cell: 2ch" fallback (inline > class in the cascade).
   2. Snap the widths of inline components (badges, buttons, tabs) to
      cell multiples after they render. CSS round() can't operate on
      intrinsic sizes like max-content, so we do it here.

   Without (1), badges with smaller font-sizes recompute 2ch locally and
   drift off the grid. Without (2), inline element right-edges land
   anywhere a text run happens to end.
*/
(function () {
  var SNAP_SELECTOR = '.nc-mono .nc-badge, .nc-mono .nc-btn, .nc-mono .nc-tab';

  function getHost() {
    return document.querySelector('.nc-mono') || document.body;
  }

  function measureCellPx(host) {
    var probe = document.createElement('span');
    probe.style.cssText =
      'font:inherit;visibility:hidden;position:absolute;top:0;left:0;' +
      'white-space:pre;padding:0;margin:0;border:0';
    probe.textContent = '0'.repeat(100);
    host.appendChild(probe);
    var per1ch = probe.getBoundingClientRect().width / 100;
    probe.remove();
    // Round to integer px so element edges and grid lines both land on
    // pixel boundaries — fractional cells (e.g. 16.0725) cause Safari to
    // round element outlines and background-image gradient lines to
    // different subpixel positions, producing visible misalignment.
    return Math.round(per1ch * 2);
  }

  function snapWidths(cellPx) {
    if (!cellPx || cellPx <= 0) return;
    var els = document.querySelectorAll(SNAP_SELECTOR);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      // Don't snap fixed-size elements (like btn-sm which is 1 cell square)
      if (el.classList.contains('nc-btn-sm')) continue;
      // Clear any previous width so max-content is natural
      el.style.width = '';
      var natural = el.getBoundingClientRect().width;
      var cells = Math.max(1, Math.ceil(natural / cellPx - 0.001));
      el.style.width = cells * cellPx + 'px';
    }
  }

  function calibrate() {
    var host = getHost();
    if (!host) return;
    var cellPx = measureCellPx(host);
    if (cellPx > 0) {
      host.style.setProperty('--nc-cell', cellPx + 'px');
      // getBoundingClientRect() inside snapWidths forces a synchronous layout,
      // so we don't need requestAnimationFrame — and relying on rAF means the
      // snap silently skips on hidden tabs (background preview, inactive window).
      snapWidths(cellPx);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', calibrate);
  } else {
    calibrate();
  }
  window.addEventListener('resize', calibrate);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(calibrate);
  }

  // Expose for manual recalibration after dynamic content
  window.ncGridCalibrate = calibrate;
})();
