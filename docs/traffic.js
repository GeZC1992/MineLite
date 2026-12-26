(() => {
  if (location.hostname !== 'gezc1992.github.io') return;
  const key = 'arcTrail.noStats';
  const owner = location.hash === '#arc-owner';
  try {
    if (owner) localStorage.setItem(key, '1');
    if (localStorage.getItem(key) === '1') {
      if (owner) {
        const notice = document.createElement('p');
        notice.textContent = '当前浏览器已排除统计 · Visits excluded on this browser';
        notice.style.cssText = 'text-align:center;margin:auto;padding:12px;color:#6addce';
        document.body.prepend(notice);
      }
      return;
    }
  } catch { if (owner) return; }
  if (navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const page = location.pathname.replace(/^\/MineLite\//,'').replace(/index\.html$/,'');
  if (!/^(zh\/)?((benchmarks|powm|trai|rqt|prl|arc-a-series|arc-b-series|news(?:\/[a-z0-9-]+)?)\/)?$/.test(page)) return;
  let source = 'direct';
  try {
    const ref = document.referrer && new URL(document.referrer);
    if (ref && ref.hostname !== location.hostname) source = ref.hostname;
    if (ref && ref.hostname === location.hostname) source = sessionStorage.getItem('arcTrail.source') || 'internal';
    sessionStorage.setItem('arcTrail.source', source);
  } catch {}
  function record(event) {
    const params = new URLSearchParams({event, page:page || 'home', source, n:Math.random().toString(36).slice(2)});
    fetch('https://cloud1-d1gbnjlcj31588d51-1540004922.tcloudbaseapp.com/arctrail/visit.txt?' + params, {
      mode:'no-cors', cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true
    }).catch(() => {});
  }
  function view() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', view);
    record('view');
  }
  document.addEventListener('visibilitychange', view);
  view();
  function download(e) {
    if (e.button !== (e.type === 'auxclick' ? 1 : 0)) return;
    const link = e.target.closest('a[href]');
    if (!link || link.hostname !== 'github.com') return;
    if (!/^\/GeZC1992\/MineLite\/releases\/download\/[^/]+\/MineLite-v[0-9.]+-windows-x64\.zip$/i.test(link.pathname)) return;
    const guide = page.match(/(?:^|\/)(powm|trai|rqt|prl)\/$/);
    record(guide ? guide[1].toUpperCase() : 'MineLite');

  }
  document.addEventListener('click', download, true);
  document.addEventListener('auxclick', download, true);
})();
