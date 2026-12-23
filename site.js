'use strict';
(() => {
  const S = window.SILENCE, NAMES = { mac: 'Mac', macold: 'Mac', windows: 'Windows', linux: 'Linux' };
  const ua = navigator.userAgent, phone = /Android|iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const os = /Windows/.test(ua) ? 'windows' : /Macintosh|Mac OS X/.test(ua) ? 'mac' : /Linux|X11|CrOS/.test(ua) ? 'linux' : 'windows';
  document.getElementById('version').textContent = 'Version ' + S.version;
  const mine = document.getElementById('mine');
  // on a phone there is nothing to install: the three systems are enough
  if (phone) mine.hidden = true;
  function offer(name) {
    mine.dataset.os = name; mine.textContent = 'Download for ' + NAMES[name]; mine.href = S.files + S[name].file;
    // two programs for the Mac: say which one this button brings
    if (S[name].needs) mine.append(Object.assign(document.createElement('small'), { textContent: S[name].needs }));
  }
  offer(os);
  // only some browsers tell which macOS it is; the others get the newer one, and the older one stands right below
  if (os === 'mac') navigator.userAgentData?.getHighEntropyValues?.(['platformVersion']).then(v => { if (parseInt(v.platformVersion) < 15) offer('macold'); }).catch(() => {});
  for (const a of document.querySelectorAll('[data-os]')) {
    const f = S[a.dataset.os];
    if (a !== mine) a.href = S.files + f.file, a.querySelector('span').append(Object.assign(document.createElement('i'), { textContent: f.size }));
    // the steps below switch to the system you chose
    a.addEventListener('click', () => pick(a.dataset.os.replace('old', '')));
  }
  const tabs = [...document.querySelectorAll('[role=tab]')];
  function pick(name, focus) {
    for (const t of tabs) {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    }
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t.dataset.tab));
    t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); } });
  });
  pick(phone ? 'windows' : os);
  silenceScene(document.getElementById('scene'), { base: 'img/scene/', still: matchMedia('(prefers-reduced-motion: reduce)').matches });
})();
