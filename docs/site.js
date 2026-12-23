(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  var RAW = 'https://raw.githubusercontent.com/Irsyadmr354/Lyceum/master/Lyceum.md';
  var RAW_API = 'https://api.github.com/repos/Irsyadmr354/Lyceum/contents/Lyceum.md?ref=master';
  var REPO = 'Irsyadmr354/Lyceum';
  var source = null;

  /* ------------------------------------------------------------- Source */
  function embeddedSource() {
    var pane = document.getElementById('code');
    if (!pane) return null;
    var cells = pane.querySelectorAll('.cl .cl-v');
    if (!cells.length) return null;
    var out = [];
    for (var i = 0; i < cells.length; i++) out.push(cells[i].textContent);
    return out.join('\n') + '\n';
  }

  function looksLikeSource(t) {
    return typeof t === 'string' && (/#\s*(system[ _]prompt|lumen:|how lumen|lumen operating instructions|lumen instructions|working instructions)/i.test(t) || (/Lumen/i.test(t) && /<(boundaries|hard_limits)>/i.test(t)));
  }

  function validSource(t) {
    if (!looksLikeSource(t)) throw new Error('invalid');
    return t;
  }

  function okText(r) {
    if (!r.ok) throw new Error(String(r.status));
    return r.text();
  }

  function fetchSource(url, headers) {
    return fetch(url, { cache: 'no-store', headers: headers || {} })
      .then(okText)
      .then(function (t) { return t.replace(/\r\n/g, '\n'); })
      .then(validSource);
  }

  function loadSource() {
    if (source) return Promise.resolve(source);
    var localDom = embeddedSource();
    var isLocal = location.protocol === 'file:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost';
    var chain = fetchSource('../Lyceum.md')
      .catch(function () { return fetchSource('Lyceum.md'); })
      .catch(function () {
        if (isLocal && localDom) return localDom;
        return fetchSource(RAW_API, { Accept: 'application/vnd.github.raw' })
          .catch(function () { return fetchSource(RAW); })
          .catch(function () {
            if (localDom) return localDom;
            throw new Error('unavailable');
          });
      });
    return chain.then(function (t) {
      source = t;
      return t;
    });
  }

  /* -------------------------------------------------------------- Toast */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(html) {
    if (!toastEl) return;
    toastEl.innerHTML = html;
    toastEl.classList.add('in');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('in'); }, 2400);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  /* ---------------------------------------------------------- Copy file */
  function copyFile(btn) {
    var label = btn ? btn.querySelector('.cp-label') : null;
    var original = label ? label.textContent : '';
    function flash(text) {
      if (label) label.textContent = text;
      if (btn) btn.classList.add('done');
      clearTimeout(btn && btn._t);
      if (btn) btn._t = setTimeout(function () {
        if (label) label.textContent = original;
        btn.classList.remove('done');
      }, 2000);
    }

    return loadSource().then(function (t) {
      return writeClipboard(t).then(function () {
        var bytes = new TextEncoder().encode(t).length.toLocaleString('en-US');
        flash('Copied · ' + bytes + ' B');
        toast('Copied <b>Lyceum.md</b> (' + bytes + ' bytes)');
      });
    }).catch(function () {
      fallbackCopy(RAW);
      flash('URL Copied');
      toast('Copied <b>Lyceum.md</b> raw URL');
    });
  }

  var copyBtns = document.querySelectorAll('[data-copy]');
  for (var i = 0; i < copyBtns.length; i++) {
    copyBtns[i].addEventListener('click', function () { copyFile(this); });
  }

  /* --------------------------------------------------- Copy text targets */
  var copyTextBtns = document.querySelectorAll('[data-copy-text]');
  for (var ct = 0; ct < copyTextBtns.length; ct++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy-text');
        var label = btn.querySelector('.cp-label') || btn;
        var orig = label.textContent;
        writeClipboard(text).then(function () {
          label.textContent = 'Copied';
          toast('Copied <b>' + (btn.getAttribute('data-copy-toast') || 'command') + '</b>');
          setTimeout(function () { label.textContent = orig; }, 1900);
        });
      });
    })(copyTextBtns[ct]);
  }

  /* ------------------------------------------------------ Copy wallet(s) */
  var addrBtns = document.querySelectorAll('[data-copy-addr]');
  for (var ab = 0; ab < addrBtns.length; ab++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-copy-addr') || 'addr';
        var addrEl = document.getElementById(targetId);
        var addr = addrEl ? addrEl.textContent.trim() : '0x8d4a012b743b68e2773d21080fdf9f5c27706082';
        var label = btn.querySelector('.cp-label') || btn;
        var orig = label.textContent;
        writeClipboard(addr).then(function () {
          label.textContent = 'Copied';
          toast('Copied BEP20 wallet <b>' + addr.slice(0, 6) + '…' + addr.slice(-4) + '</b>');
          setTimeout(function () { label.textContent = orig; }, 1900);
        });
      });
    })(addrBtns[ab]);
  }

  /* -------------------------------------------------------- Live metadata */
  if (document.getElementById('wbTag') || document.getElementById('wbBytes')) {
    loadSource().then(function (t) {
      var lines = t.replace(/\r?\n$/, '').split(/\r?\n/).length;
      var bytes = new TextEncoder().encode(t).length;
      var tag = document.getElementById('wbTag');
      var by = document.getElementById('wbBytes');
      var meta = document.getElementById('pipelineMeta');
      if (tag) tag.textContent = 'master · ' + lines + ' lines';
      if (by) by.textContent = bytes.toLocaleString('en-US') + ' bytes';
      if (meta) meta.textContent = 'Lyceum.md · ' + lines + ' lines · ' + bytes.toLocaleString('en-US') + ' bytes';
    }).catch(function () {});
  }

  /* -------------------------------------------------------- GitHub stars */
  var starEls = document.querySelectorAll('[data-stars]');
  if (starEls.length && /^https?:/.test(location.protocol)) {
    var STAR_KEY = 'lyceum_gh_stars';
    var STAR_TTL = 5 * 60 * 1000;
    function renderStars(count) {
      var formatted = count.toLocaleString('en-US');
      for (var s = 0; s < starEls.length; s++) {
        starEls[s].textContent = formatted;
        starEls[s].hidden = false;
        var wrap = starEls[s].closest ? starEls[s].closest('[data-stars-wrap]') : null;
        if (wrap) {
          wrap.setAttribute('aria-label', formatted + ' GitHub stars');
          wrap.hidden = false;
        }
      }
    }
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(STAR_KEY) || 'null'); } catch (e) {}
    if (cached && typeof cached.count === 'number') {
      renderStars(cached.count);
    }
    if (!cached || (Date.now() - (cached.ts || 0)) > STAR_TTL) {
      fetch('https://api.github.com/repos/' + REPO, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store'
      }).then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      }).then(function (d) {
        if (typeof d.stargazers_count !== 'number') return;
        renderStars(d.stargazers_count);
        try { sessionStorage.setItem(STAR_KEY, JSON.stringify({ count: d.stargazers_count, ts: Date.now() })); } catch (e) {}
      }).catch(function () {});
    }
  }

  /* ------------------------------------------------------ Scroll reveals */
  var drawEls = document.querySelectorAll('[data-draw], [data-reveal]');
  if (drawEls.length) {
    if (reduce || !hasIO) {
      for (var d = 0; d < drawEls.length; d++) drawEls[d].classList.add('in');
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
      for (var r = 0; r < drawEls.length; r++) io.observe(drawEls[r]);
    }
  }

  /* ----------------------------------------- Authored Eclipse Drift Motion */
  var eclipseImg = document.querySelector('.eclipse-plate-img');
  var eclipseSec = document.querySelector('.eclipse-section');
  if (eclipseImg && eclipseSec && !reduce) {
    var ticking = false;
    function updateEclipse() {
      ticking = false;
      var rect = eclipseSec.getBoundingClientRect();
      var vh = window.innerHeight || 900;
      if (rect.bottom < 0 || rect.top > vh) return;
      var progress = (vh - rect.top) / (vh + rect.height);
      var clamped = Math.max(0, Math.min(1, progress));
      var shift = (clamped - 0.5) * 26;
      eclipseImg.style.transform = 'scale(1.04) translate3d(0, ' + shift.toFixed(1) + 'px, 0)';
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateEclipse);
      }
    }, { passive: true });
    updateEclipse();
  }

  /* ---------------------------------------------- 8-Stage Prompt Explorer */
  var codePane = document.getElementById('code');
  var mdPane = document.getElementById('rendered');
  var viewBtns = document.querySelectorAll('.view-tab');
  var stages = document.querySelectorAll('[data-stage]');
  var viewMode = 'source';
  var mdBuilt = false;

  function slugify(s) {
    return String(s).replace(/^\s*\d+\.\s*/, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  }

  function shieldTags(src) {
    var rows = src.split('\n');
    var fence = false;
    for (var idx = 0; idx < rows.length; idx++) {
      var l = rows[idx];
      if (/^```/.test(l)) { fence = !fence; continue; }
      if (fence) continue;
      rows[idx] = l.replace(/<(\/?)(boundaries|operations|domains|hard_limits|soft_limits)>/g, function (_, close, name) {
        return '\\<' + close + name + '>';
      });
    }
    return rows.join('\n');
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('load failed')); };
      document.head.appendChild(s);
    });
  }

  function buildRendered() {
    if (mdBuilt || !mdPane) return Promise.resolve();
    mdPane.innerHTML = '<p class="md-load">Rendering Lyceum.md…</p>';
    var rawText = embeddedSource() || '';
    return loadScript('vendor/marked.min.js').then(function () {
      mdPane.innerHTML = window.marked.parse(shieldTags(rawText), { gfm: true });
      var heads = mdPane.querySelectorAll('h2');
      for (var h = 0; h < heads.length; h++) heads[h].id = 'md-' + slugify(heads[h].textContent);
      mdBuilt = true;
    }).catch(function () {
      mdPane.innerHTML = '<pre></pre>';
      mdPane.firstChild.textContent = rawText;
      mdBuilt = true;
    });
  }

  function setView(mode) {
    viewMode = mode;
    for (var v = 0; v < viewBtns.length; v++) {
      viewBtns[v].setAttribute('aria-selected', viewBtns[v].getAttribute('data-view') === mode ? 'true' : 'false');
    }
    if (codePane) codePane.hidden = mode !== 'source';
    if (mdPane) mdPane.hidden = mode !== 'rendered';
    if (mode === 'rendered') buildRendered();
  }

  for (var vb = 0; vb < viewBtns.length; vb++) {
    (function (btn) {
      btn.addEventListener('click', function () { setView(btn.getAttribute('data-view')); });
    })(viewBtns[vb]);
  }

  if (stages.length && codePane) {
    var codeLines = codePane.querySelectorAll('.cl');
    var noteStage = document.getElementById('noteStage');
    var noteTitle = document.getElementById('noteTitle');
    var noteText = document.getElementById('noteText');
    var noteLines = document.getElementById('noteLines');

    function selectStage(btn) {
      var stage = btn.getAttribute('data-stage');
      var ixEl = btn.querySelector('.stage-ix');
      for (var k = 0; k < stages.length; k++) {
        stages[k].setAttribute('aria-selected', stages[k] === btn ? 'true' : 'false');
        stages[k].tabIndex = stages[k] === btn ? 0 : -1;
      }
      var totalStages = (stages.length < 10 ? '0' : '') + stages.length;
      if (noteStage && ixEl) noteStage.textContent = ixEl.textContent + ' / ' + totalStages;
      if (noteTitle) noteTitle.textContent = btn.getAttribute('data-title') || stage;
      if (noteText) noteText.textContent = btn.getAttribute('data-note') || '';
      if (noteLines) noteLines.textContent = btn.getAttribute('data-lines') || '';

      var first = null;
      for (var j = 0; j < codeLines.length; j++) {
        var match = codeLines[j].getAttribute('data-block') === stage;
        codeLines[j].classList.toggle('on', match);
        if (match && !first) first = codeLines[j];
      }
      if (first && viewMode === 'source') {
        codePane.scrollTo({
          top: Math.max(0, first.offsetTop - codePane.offsetTop - 12),
          behavior: reduce ? 'auto' : 'smooth'
        });
      }
      if (mdPane && viewMode === 'rendered') {
        var mdTarget = document.getElementById('md-' + stage);
        if (mdTarget) mdPane.scrollTo({ top: Math.max(0, mdTarget.offsetTop - 14), behavior: 'auto' });
      }
    }

    for (var sIdx = 0; sIdx < stages.length; sIdx++) {
      (function (btn, idx) {
        btn.tabIndex = btn.getAttribute('aria-selected') === 'true' ? 0 : -1;
        btn.addEventListener('click', function () { selectStage(btn); });
        btn.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = stages[(idx + 1) % stages.length];
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = stages[(idx - 1 + stages.length) % stages.length];
          else if (e.key === 'Home') next = stages[0];
          else if (e.key === 'End') next = stages[stages.length - 1];
          if (next) {
            e.preventDefault();
            selectStage(next);
            next.focus();
          }
        });
      })(stages[sIdx], sIdx);
    }
  }

  /* ------------------------------------------ 16-Model Run Preview (Home) */
  var runRows = document.querySelectorAll('.run-row');
  if (runRows.length) {
    var rvImg = document.getElementById('rvImg');
    var rvFile = document.getElementById('rvFile');
    var rvSize = document.getElementById('rvSize');
    var rvName = document.getElementById('rvName');
    var rvNote = document.getElementById('rvNote');
    var rvState = document.getElementById('rvState');
    var rvLink = document.getElementById('rvLink');

    function inspectRun(row) {
      for (var n = 0; n < runRows.length; n++) {
        runRows[n].setAttribute('aria-pressed', runRows[n] === row ? 'true' : 'false');
      }
      var num = row.querySelector('.ix') ? row.querySelector('.ix').textContent : '01';
      if (rvFile) rvFile.textContent = 'frame ' + num + ' · ' + row.getAttribute('data-file');
      if (rvSize) rvSize.textContent = row.getAttribute('data-w') + ' × ' + row.getAttribute('data-h');
      if (rvName) rvName.textContent = row.getAttribute('data-name');
      if (rvNote) rvNote.textContent = row.getAttribute('data-note');
      if (rvState) rvState.textContent = row.getAttribute('data-state');
      if (rvLink) rvLink.href = row.getAttribute('data-href');
      if (rvImg) {
        rvImg.src = row.getAttribute('data-src');
        rvImg.width = Number(row.getAttribute('data-w')) || 1918;
        rvImg.height = Number(row.getAttribute('data-h')) || 880;
        rvImg.alt = row.getAttribute('data-name') + ' capture: ' + row.getAttribute('data-note');
      }
    }

    for (var rr = 0; rr < runRows.length; rr++) {
      (function (row) {
        row.addEventListener('click', function () { inspectRun(row); });
      })(runRows[rr]);
    }
  }

  /* ------------------------------------------- Proof Archive Filters/Rail */
  var filterBtns = document.querySelectorAll('[data-filter]');
  var casePlates = document.querySelectorAll('[data-case]');
  var manRows = document.querySelectorAll('[data-case-row]');
  var railLinks = document.querySelectorAll('[data-rail-link]');

  if (filterBtns.length && casePlates.length) {
    for (var fb = 0; fb < filterBtns.length; fb++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var filterVal = btn.getAttribute('data-filter');
          for (var b = 0; b < filterBtns.length; b++) {
            filterBtns[b].setAttribute('aria-pressed', filterBtns[b] === btn ? 'true' : 'false');
          }
          for (var c = 0; c < casePlates.length; c++) {
            casePlates[c].hidden = !(filterVal === 'all' || casePlates[c].getAttribute('data-status') === filterVal);
          }
          for (var m = 0; m < manRows.length; m++) {
            manRows[m].hidden = !(filterVal === 'all' || manRows[m].getAttribute('data-case-row') === filterVal);
          }
          for (var l = 0; l < railLinks.length; l++) {
            railLinks[l].hidden = !(filterVal === 'all' || railLinks[l].getAttribute('data-status') === filterVal);
          }
        });
      })(filterBtns[fb]);
    }
  }

  if (railLinks.length && casePlates.length && hasIO) {
    var railObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        for (var idx = 0; idx < railLinks.length; idx++) {
          if (railLinks[idx].getAttribute('href') === '#' + entry.target.id) {
            railLinks[idx].setAttribute('aria-current', 'true');
          } else {
            railLinks[idx].removeAttribute('aria-current');
          }
        }
      });
    }, { rootMargin: '-18% 0px -62% 0px', threshold: 0 });
    for (var cp = 0; cp < casePlates.length; cp++) railObserver.observe(casePlates[cp]);
  }

  /* -------------------------------------------- Quiet Keyboard Shortcuts */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'c') {
      e.preventDefault();
      copyFile(document.querySelector('[data-copy]'));
    } else if (e.key === '1') {
      location.href = 'index.html';
    } else if (e.key === '2') {
      location.href = 'proof.html';
    } else if (e.key === '3') {
      location.href = 'limitations.html';
    }
  });
})();
