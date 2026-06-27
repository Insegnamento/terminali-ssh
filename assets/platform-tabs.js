// Platform tabs — shared component for all lessons
// Remembers the selected platform across tabs via sessionStorage.

(function () {
  const STORAGE_KEY = 'preferred-platform';

  function initTabs() {
    document.querySelectorAll('.platform-tabs').forEach(function (widget) {
      var buttons = widget.querySelectorAll('.platform-tab-btn');
      var panels  = widget.querySelectorAll('.platform-tab-panel');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.dataset.platform;
          sessionStorage.setItem(STORAGE_KEY, target);
          activatePlatform(target);
        });
      });

      function activatePlatform(platform) {
        document.querySelectorAll('.platform-tab-btn').forEach(function (b) {
          b.classList.toggle('active', b.dataset.platform === platform);
        });
        document.querySelectorAll('.platform-tab-panel').forEach(function (p) {
          p.classList.toggle('active', p.dataset.platform === platform);
        });
      }

      // Restore saved preference, or activate first tab
      var saved = sessionStorage.getItem(STORAGE_KEY);
      var platforms = Array.from(buttons).map(function (b) { return b.dataset.platform; });
      var initial = (saved && platforms.includes(saved)) ? saved : platforms[0];
      activatePlatform(initial);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTabs);
  } else {
    initTabs();
  }
})();
