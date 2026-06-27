// copy-commands.js — per-line copy buttons for terminal code blocks

(function () {
  function build(pre) {
    var code = pre.querySelector('code');
    if (!code) return;

    var lines = code.textContent.replace(/\n$/, '').split('\n');
    var block = document.createElement('div');
    block.className = 'shell-block';

    lines.forEach(function (line) {
      var isComment = /^\s*#/.test(line);
      var isEmpty   = line.trim() === '';
      var row       = document.createElement('div');

      if (isEmpty) {
        row.className = 'shell-spacer';
        block.appendChild(row);
        return;
      }

      if (isComment) {
        row.className = 'shell-comment';
        row.textContent = line;
        block.appendChild(row);
        return;
      }

      row.className = 'shell-cmd';

      var span = document.createElement('span');
      span.className = 'shell-cmd-text';
      span.textContent = line;
      row.appendChild(span);

      var btn = document.createElement('button');
      btn.className = 'shell-copy-btn';
      btn.title = 'Copia';
      btn.innerHTML = '⎘';
      var cmd = line.trim();

      btn.addEventListener('click', function () {
        function flash() {
          btn.innerHTML = '✓';
          setTimeout(function () { btn.innerHTML = '⎘'; }, 1500);
        }
        if (navigator.clipboard) {
          navigator.clipboard.writeText(cmd).then(flash).catch(fallback);
        } else {
          fallback();
        }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = cmd;
          ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta);
          flash();
        }
      });

      row.appendChild(btn);
      block.appendChild(row);
    });

    pre.parentNode.insertBefore(block, pre);
    pre.style.display = 'none';
  }

  function init() {
    document.querySelectorAll('pre').forEach(build);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
