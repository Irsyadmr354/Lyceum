(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  var RAW = 'https://raw.githubusercontent.com/Irsyadmr354/Lyceum/master/Lyceum.md';
  var RAW_API = 'https://api.github.com/repos/Irsyadmr354/Lyceum/contents/Lyceum.md?ref=master';
  var LOCAL = 'Lyceum.md';
  var REPO = 'Irsyadmr354/Lyceum';
  var source = null;

  /* ---------------------------------------------------------------- data */
  function looksLikeSource(t) {
    return typeof t === 'string' && /#\s*system[ _]prompt/i.test(t);
  }
  function validSource(t) {
    if (!looksLikeSource(t)) throw new Error('not source');
    return t;
  }
  function okText(r) {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  }
  function getLocal() {
    return fetch(LOCAL, { cache: 'no-store' }).then(okText).then(validSource);
  }
  function getApi() {
    // GitHub Contents API returns the live blob; raw.githubusercontent.com is
    // CDN-cached and can serve a stale file for minutes after a push.
    return fetch(RAW_API, { cache: 'no-store', headers: { Accept: 'application/vnd.github.raw' } })
      .then(okText).then(validSource);
  }
  function getRaw() {
    return fetch(RAW, { cache: 'no-store' }).then(okText).then(validSource);
  }
  function loadSource() {
    if (source) return Promise.resolve(source);
    return getLocal().catch(getApi).catch(getRaw).then(function (t) {
      source = t; return t;
    });
  }

  /* --------------------------------------------------------------- toast */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(text) {
    if (!toastEl) return;
    toastEl.innerHTML = text;
    toastEl.classList.add('in');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('in'); }, 2200);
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

  /* ------------------------------------------------------------ copy file */
  function copyFile(btn) {
    var label = btn ? btn.querySelector('.cp-label') : null;
    var original = label ? label.textContent : '';
    function flash(text, ok) {
      if (label) label.textContent = text;
      if (btn) btn.classList.toggle('done', ok !== false);
      clearTimeout(btn && btn._t);
      if (btn) btn._t = setTimeout(function () {
        if (label) label.textContent = original;
        btn.classList.remove('done');
      }, 1900);
    }
    return loadSource().then(function (t) {
      return writeClipboard(t).then(function () {
        var bytes = new TextEncoder().encode(t).length.toLocaleString('en-US');
        flash('Copied · ' + bytes + ' b', true);
        toast('clipboard <b>' + bytes + ' bytes</b> · Lyceum.md');
      });
    }).catch(function () {
      fallbackCopy(RAW);
      flash('URL copied', true);
      toast('offline · <b>file URL</b> copied');
    });
  }

  var copyBtns = document.querySelectorAll('[data-copy]');
  for (var cb = 0; cb < copyBtns.length; cb++) {
    copyBtns[cb].addEventListener('click', function () { copyFile(this); });
  }

  var addrBtn = document.getElementById('copyAddr');
  if (addrBtn) {
    addrBtn.addEventListener('click', function () {
      var addr = document.getElementById('addr');
      var label = addrBtn.querySelector('.cp-label') || addrBtn;
      var original = label.textContent;
      var text = addr ? addr.textContent.trim() : '';
      writeClipboard(text).then(function () {
        label.textContent = 'Copied';
        addrBtn.classList.add('done');
        toast('wallet <b>' + text.slice(0, 6) + '…' + text.slice(-4) + '</b> copied');
        setTimeout(function () {
          label.textContent = original;
          addrBtn.classList.remove('done');
        }, 1900);
      });
    });
  }

  /* --------------------------------------------------------------- stars */
  var starEls = document.querySelectorAll('#stars');
  function paintStars(v) {
    if (v === null || v === undefined || v === '') return;
    var s = (typeof v === 'number') ? v.toLocaleString('en-US') : String(v);
    for (var i = 0; i < starEls.length; i++) {
      starEls[i].textContent = s;
      starEls[i].hidden = false;
    }
  }
  function shieldsStars() {
    return fetch('https://img.shields.io/github/stars/' + REPO + '.json', {
      headers: { Accept: 'application/json' }, cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) { if (d && d.message) paintStars(d.message); });
  }
  fetch('https://api.github.com/repos/' + REPO, {
    headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store'
  }).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(function (d) {
    if (typeof d.stargazers_count !== 'number') throw new Error('no count');
    paintStars(d.stargazers_count);
  }).catch(function () { shieldsStars().catch(function () {}); });

  /* ------------------------------------------------------- live sync read */
  loadSource().then(function (t) {
    var lines = t.replace(/\n$/, '').split('\n').length;
    var bytes = new TextEncoder().encode(t).length;
    var sl = document.getElementById('specLines');
    if (sl) sl.textContent = lines.toLocaleString('en-US');
    var tag = document.getElementById('wbTag');
    if (tag) tag.textContent = 'master · ' + lines + ' lines';
    var by = document.getElementById('wbBytes');
    if (by) by.textContent = bytes.toLocaleString('en-US') + ' bytes';
    var ann = document.getElementById('syncAnn');
    var txt = document.getElementById('syncTxt');
    if (txt) txt.textContent = 'synced · ' + lines + ' lines';
    if (ann) ann.classList.add('ok');
  }).catch(function () {
    var ann = document.getElementById('syncAnn');
    var txt = document.getElementById('syncTxt');
    if (txt) txt.textContent = 'static copy';
    if (ann) ann.classList.add('off');
  });

  /* ---------------------------------------------------------------- boot */
  var bootCmd = document.getElementById('bootCmd');
  if (bootCmd) {
    var bootText = 'cat Lyceum.md';
    if (reduce) { bootCmd.textContent = bootText; }
    else {
      var k = 0;
      (function type() {
        if (k <= bootText.length) {
          bootCmd.textContent = bootText.slice(0, k);
          k++;
          setTimeout(type, 48 + Math.random() * 40);
        }
      })();
    }
  }

  var headline = document.querySelectorAll('h1 .ln > span');
  if (reduce || !hasIO) {
    for (var hl = 0; hl < headline.length; hl++) headline[hl].classList.add('in');
  } else {
    setTimeout(function () {
      for (var i = 0; i < headline.length; i++) headline[i].classList.add('in');
    }, 60);
  }

  /* -------------------------------------------------------------- reveal */
  var prints = document.querySelectorAll('[data-print], [data-draw]');
  if (reduce || !hasIO) {
    for (var p = 0; p < prints.length; p++) prints[p].classList.add('in');
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        ro.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    for (var r = 0; r < prints.length; r++) ro.observe(prints[r]);
  }

  /* --------------------------------------------------------- annunciator */
  var wall = document.querySelector('[data-wall]');
  if (wall) {
    var cells = wall.querySelectorAll('.ch');
    var lgName = document.getElementById('lgName');
    var lgState = document.getElementById('lgState');
    var lgDetail = document.getElementById('lgDetail');
    var stateWord = { built: 'finished', cut: 'cut', part: 'partial' };
    var stateClass = { built: 'ok', cut: 'cut', part: 'part' };

    function show(cell) {
      if (!cell) return;
      if (lgName) lgName.textContent = cell.getAttribute('data-name');
      if (lgDetail) lgDetail.textContent = cell.getAttribute('data-detail');
      if (lgState) {
        var s = cell.getAttribute('data-s');
        lgState.textContent = cell.getAttribute('data-state') || stateWord[s];
        lgState.className = 'stt ' + (stateClass[s] || '');
      }
    }
    for (var c = 0; c < cells.length; c++) {
      (function (cell) {
        cell.addEventListener('mouseenter', function () { show(cell); });
        cell.addEventListener('focus', function () { show(cell); });
      })(cells[c]);
    }
    var grid = wall.querySelector('.wall-grid');
    if (grid) {
      grid.addEventListener('mouseleave', function () {
        var current = grid.querySelector('.ch[aria-current], .ch');
        show(current);
      });
    }

    if (!reduce) {
      setTimeout(function () {
        for (var i = 0; i < cells.length; i++) {
          (function (cell, i) {
            setTimeout(function () {
              cell.classList.add('pulse');
              setTimeout(function () { cell.classList.remove('pulse'); }, 210);
            }, i * 62);
          })(cells[i], i);
        }
      }, 420);
    }
  }

  /* ------------------------------------------------------- rendered view */
  var codePane = document.getElementById('code');
  var mdPane = document.getElementById('rendered');
  var viewBtns = document.querySelectorAll('.vt');
  var viewMode = 'source';
  var mdBuilt = false;

  function sourceLines() {
    var cells = codePane ? codePane.querySelectorAll('.cl .v') : [];
    var out = [];
    for (var i = 0; i < cells.length; i++) out.push(cells[i].textContent);
    return out.join('\n');
  }

  function slugify(s) {
    return String(s).replace(/^\s*\d+\.\s*/, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  }

  /* escape the literal <boundaries>/<operations>/<domains> tags outside fences */
  function shieldTags(src) {
    var rows = src.split('\n');
    var fence = false;
    for (var i = 0; i < rows.length; i++) {
      var l = rows[i];
      if (/^```/.test(l)) { fence = !fence; continue; }
      if (fence) continue;
      rows[i] = l.replace(/<(\/?)(boundaries|operations|domains)>/g, function (m, close, name) {
        return '\\<' + close + name + '>';
      });
    }
    return rows.join('\n');
  }

  /* keep angle brackets out of mermaid labels so they render as text */
  function shieldMermaid(src) {
    return src.replace(/\[([^\]]*)\]/g, function (m, label) {
      var s = label.replace(/`/g, '');
      s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return '[' + s + ']';
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('load failed: ' + src)); };
      document.head.appendChild(s);
    });
  }

  function buildRendered() {
    if (mdBuilt || !mdPane) return Promise.resolve();
    mdPane.innerHTML = '<p class="md-load">rendering…</p>';
    return loadScript('vendor/marked.min.js').then(function () {
      mdPane.innerHTML = window.marked.parse(shieldTags(sourceLines()), { gfm: true });
      var heads = mdPane.querySelectorAll('h2');
      for (var h = 0; h < heads.length; h++) heads[h].id = 'md-' + slugify(heads[h].textContent);
      var blocks = mdPane.querySelectorAll('pre > code.language-mermaid');
      if (!blocks.length) { mdBuilt = true; return; }
      return loadScript('vendor/mermaid.min.js').then(function () {
        if (!window.mermaid) return;
        window.mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          fontFamily: '"Martian Mono", ui-monospace, monospace',
          themeVariables: {
            background: '#0c0e0f',
            primaryColor: '#111416',
            primaryTextColor: '#d8d0c2',
            primaryBorderColor: '#363c3f',
            lineColor: '#948b7c',
            secondaryColor: '#111416',
            tertiaryColor: '#0c0e0f',
            fontSize: '12px'
          },
          flowchart: { curve: 'linear', htmlLabels: true, padding: 12 }
        });
        var nodes = [];
        for (var b = 0; b < blocks.length; b++) {
          var pre = blocks[b].parentNode;
          var box = document.createElement('div');
          box.className = 'mermaid';
          box.textContent = shieldMermaid(blocks[b].textContent);
          pre.parentNode.replaceChild(box, pre);
          nodes.push(box);
        }
        if (!nodes.length) return null;
        return new Promise(function (resolve) {
          var attempt = 0;
          function run() {
            attempt++;
            var pending = nodes.filter(function (n) { return !n.getAttribute('data-processed'); });
            if (!pending.length || attempt > 6) { resolve(); return; }
            Promise.all(pending.map(function (n) {
              try { return window.mermaid.run({ nodes: [n] }).catch(function () { return null; }); }
              catch (e) { return null; }
            })).then(function () {
              var left = nodes.filter(function (n) { return !n.getAttribute('data-processed'); });
              if (left.length) setTimeout(run, 250);
              else resolve();
            });
          }
          setTimeout(run, 30);
        });
      });
    }).then(function () {
      mdBuilt = true;
    }).catch(function () {
      mdPane.innerHTML = '<pre class="md-fallback"></pre>';
      mdPane.firstChild.textContent = sourceLines();
      mdBuilt = true;
    });
  }

  function setView(mode) {
    viewMode = mode;
    for (var i = 0; i < viewBtns.length; i++) {
      viewBtns[i].setAttribute('aria-selected', viewBtns[i].getAttribute('data-view') === mode ? 'true' : 'false');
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

  function jumpRendered(stage) {
    if (!mdPane || viewMode !== 'rendered') return false;
    var target = document.getElementById('md-' + stage);
    if (!target) return false;
    mdPane.scrollTo({ top: Math.max(0, target.offsetTop - 12), behavior: 'auto' });
    return true;
  }

  /* ------------------------------------------------------------- stages */
  var stages = document.querySelectorAll('[data-stage]');
  var codeBox = document.getElementById('code');
  if (stages.length && codeBox) {
    var lines = codeBox.querySelectorAll('.cl');
    var noteTag = document.getElementById('noteTag');
    var noteText = document.getElementById('noteText');
    var noteLines = document.getElementById('noteLines');

    function pick(btn) {
      var stage = btn.getAttribute('data-stage');
      for (var i = 0; i < stages.length; i++) {
        stages[i].setAttribute('aria-selected', stages[i] === btn ? 'true' : 'false');
        stages[i].tabIndex = stages[i] === btn ? 0 : -1;
      }
      if (noteTag) noteTag.textContent = '<' + stage + '>';
      if (noteText) noteText.textContent = btn.getAttribute('data-note');
      if (noteLines) noteLines.textContent = btn.getAttribute('data-lines');
      var first = null;
      for (var j = 0; j < lines.length; j++) {
        var match = lines[j].getAttribute('data-block') === stage;
        lines[j].classList.toggle('on', match);
        if (match && !first) first = lines[j];
      }
      if (first) {
        codeBox.scrollTo({
          top: Math.max(0, first.offsetTop - codeBox.offsetTop - 8),
          behavior: reduce ? 'auto' : 'smooth'
        });
      }
      jumpRendered(stage);
    }

    for (var s = 0; s < stages.length; s++) {
      (function (btn, index) {
        btn.tabIndex = btn.getAttribute('aria-selected') === 'true' ? 0 : -1;
        btn.addEventListener('click', function () { pick(btn); });
        btn.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowDown') next = stages[(index + 1) % stages.length];
          else if (e.key === 'ArrowUp') next = stages[(index - 1 + stages.length) % stages.length];
          else if (e.key === 'Home') next = stages[0];
          else if (e.key === 'End') next = stages[stages.length - 1];
          if (next) {
            e.preventDefault();
            pick(next);
            next.focus();
          }
        });
      })(stages[s], s);
    }
  }

  /* -------------------------------------------------------- run browser */
  var runRows = document.querySelectorAll('.run-row');
  if (runRows.length) {
    var rvImg = document.getElementById('rvImg');
    var rvFile = document.getElementById('rvFile');
    var rvSize = document.getElementById('rvSize');
    var rvName = document.getElementById('rvName');
    var rvNote = document.getElementById('rvNote');
    var rvState = document.getElementById('rvState');
    var rvLink = document.getElementById('rvLink');

    function inspect(row) {
      for (var i = 0; i < runRows.length; i++) {
        runRows[i].setAttribute('aria-pressed', runRows[i] === row ? 'true' : 'false');
      }
      var num = row.querySelector('.ix').textContent;
      if (rvFile) rvFile.textContent = 'frame ' + num + ' · ' + row.getAttribute('data-file');
      if (rvSize) rvSize.textContent = row.getAttribute('data-w') + ' × ' + row.getAttribute('data-h');
      if (rvName) rvName.textContent = row.getAttribute('data-name');
      if (rvNote) rvNote.textContent = row.getAttribute('data-note');
      if (rvState) rvState.textContent = row.getAttribute('data-state');
      if (rvLink) rvLink.href = row.getAttribute('data-href');
      if (rvImg) {
        rvImg.src = row.getAttribute('data-src');
        rvImg.width = row.getAttribute('data-w');
        rvImg.height = row.getAttribute('data-h');
        rvImg.alt = row.getAttribute('data-name') + ' capture: ' + row.getAttribute('data-note');
      }
    }
    for (var rr = 0; rr < runRows.length; rr++) {
      (function (row) {
        row.addEventListener('click', function () { inspect(row); });
        row.addEventListener('focus', function () { inspect(row); });
      })(runRows[rr]);
    }
  }

  /* ----------------------------------------------------------- side rail */
  var railLinks = document.querySelectorAll('.rail a');
  if (railLinks.length && hasIO) {
    var seen = [];
    var secs = [];
    for (var rl = 0; rl < railLinks.length; rl++) {
      var id = railLinks[rl].getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) secs.push({ el: sec, link: railLinks[rl] });
    }
    var railIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var match = null;
        for (var i = 0; i < secs.length; i++) if (secs[i].el === e.target) match = secs[i];
        if (!match) return;
        if (e.isIntersecting) {
          seen.push(match);
        } else {
          seen = seen.filter(function (x) { return x !== match; });
        }
        if (seen.length) {
          var top = seen[seen.length - 1];
          for (var j = 0; j < secs.length; j++) {
            if (secs[j] === top) secs[j].link.setAttribute('aria-current', 'true');
            else secs[j].link.removeAttribute('aria-current');
          }
        }
      });
    }, { rootMargin: '-20% 0px -55% 0px', threshold: 0 });
    for (var rs = 0; rs < secs.length; rs++) railIO.observe(secs[rs].el);
  }

  /* -------------------------------------------------------- proof filter */
  var filterBtns = document.querySelectorAll('[data-filter]');
  var caseCards = document.querySelectorAll('[data-case]');
  var manRows = document.querySelectorAll('[data-case-row]');
  var railItems = document.querySelectorAll('[data-rail-link]');

  if (filterBtns.length && caseCards.length) {
    for (var fb = 0; fb < filterBtns.length; fb++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var f = btn.getAttribute('data-filter');
          for (var b = 0; b < filterBtns.length; b++) {
            filterBtns[b].setAttribute('aria-pressed', filterBtns[b] === btn ? 'true' : 'false');
          }
          for (var i = 0; i < caseCards.length; i++) {
            caseCards[i].hidden = !(f === 'all' || caseCards[i].getAttribute('data-status') === f);
          }
          for (var j = 0; j < manRows.length; j++) {
            manRows[j].hidden = !(f === 'all' || manRows[j].getAttribute('data-case-row') === f);
          }
          for (var k = 0; k < railItems.length; k++) {
            railItems[k].hidden = !(f === 'all' || railItems[k].getAttribute('data-status') === f);
          }
        });
      })(filterBtns[fb]);
    }
  }

  if (railItems.length && caseCards.length && hasIO) {
    var currentRail = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        for (var i = 0; i < railItems.length; i++) {
          if (railItems[i].getAttribute('href') === '#' + e.target.id) railItems[i].setAttribute('aria-current', 'true');
          else railItems[i].removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-16% 0px -64% 0px', threshold: 0 });
    for (var rc = 0; rc < caseCards.length; rc++) currentRail.observe(caseCards[rc]);
  }
  /* ------------------------------------------------------------ palette */
  var pal = document.getElementById('pal');
  var palInput = document.getElementById('palInput');
  var palList = document.getElementById('palList');
  var cmdbar = document.getElementById('cmdbar');
  var lastFocus = null;

  if (pal && palInput && palList) {
    var onIndex = !!document.getElementById('pipeline');
    var commands = [
      { label: 'copy Lyceum.md', hint: 'c', keys: 'copy clipboard file', run: function () { copyFile(document.querySelector('.btn-live')); } },
      { label: 'read Lyceum.md', hint: 'open', keys: 'source raw github file', run: function () { window.open('https://github.com/Irsyadmr354/Lyceum/blob/master/Lyceum.md', '_blank', 'noopener'); } },
      { label: 'proof run · 16 models', hint: '2', keys: 'proof captures evidence run', run: function () { location.href = 'proof.html'; } },
      { label: 'limits & compute', hint: '3', keys: 'limits budget compute wallet', run: function () { location.href = 'limitations.html'; } },
      { label: 'overview', hint: '1', keys: 'home index start', run: function () { location.href = 'index.html'; } },
      { label: 'github repository', hint: 'out', keys: 'github stars source', run: function () { window.open('https://github.com/Irsyadmr354/Lyceum', '_blank', 'noopener'); } },
      { label: 'x / @IrsyadMR5', hint: 'out', keys: 'x twitter author', run: function () { window.open('https://x.com/IrsyadMR5', '_blank', 'noopener'); } }
    ];
    if (onIndex) {
      commands.splice(3, 0,
        { label: 'jump · pipeline', hint: '⏎', keys: 'stages file workbench', run: function () { go('#pipeline'); } },
        { label: 'jump · gates', hint: '⏎', keys: 'safety constraints deny', run: function () { go('#gates'); } },
        { label: 'jump · run', hint: '⏎', keys: 'proof captures preview', run: function () { go('#run'); } },
        { label: 'jump · install', hint: '⏎', keys: 'paste harness curl agents', run: function () { go('#install'); } }
      );
    }
    var modelNames = ['hydrogen', 'argon', 'qwen4-max', 'gemini-38', 'opus', 'sonnet', 'kimi-pro', 'deepseek', 'gemini', 'glm', 'minimax', 'mimo', 'qwen', 'kimi', 'grok', 'beam'];
    if (!onIndex) {
      for (var mn = 0; mn < modelNames.length; mn++) {
        (function (m) {
          commands.push({
            label: 'open frame · ' + m.replace(/-/g, ' '),
            hint: '#',
            keys: 'proof frame capture ' + m,
            run: function () { location.href = 'proof.html#' + m; }
          });
        })(modelNames[mn]);
      }
    }

    function go(hash) {
      location.hash = hash.slice(1);
      var el = document.querySelector(hash);
      if (el) el.scrollIntoView();
      closePal();
    }

    var filtered = commands.slice();
    var active = 0;

    function render() {
      palList.innerHTML = '';
      if (!filtered.length) {
        var empty = document.createElement('li');
        empty.className = 'pal-empty';
        empty.textContent = 'no command matches. try "copy", "proof", "install".';
        palList.appendChild(empty);
        return;
      }
      for (var i = 0; i < filtered.length; i++) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.tabIndex = -1;
        b.id = 'pal-opt-' + i;
        b.setAttribute('role', 'option');
        b.setAttribute('aria-selected', i === active ? 'true' : 'false');
        b.innerHTML = '<span class="ic" aria-hidden="true">▸</span><span>' + filtered[i].label + '</span><span class="kbd">' + filtered[i].hint + '</span>';
        (function (index) {
          b.addEventListener('mouseenter', function () { active = index; syncActive(); });
          b.addEventListener('click', function () { runActive(index); });
        })(i);
        li.appendChild(b);
        palList.appendChild(li);
      }
      syncActive();
    }

    function syncActive() {
      var opts = palList.querySelectorAll('button');
      for (var i = 0; i < opts.length; i++) opts[i].setAttribute('aria-selected', i === active ? 'true' : 'false');
      palInput.setAttribute('aria-activedescendant', 'pal-opt-' + active);
    }

    function filter(q) {
      var needle = q.trim().toLowerCase();
      if (!needle) { filtered = commands.slice(); }
      else {
        filtered = commands.filter(function (c) {
          var hay = (c.label + ' ' + c.keys).toLowerCase();
          var i = 0;
          for (var j = 0; j < hay.length && i < needle.length; j++) {
            if (hay[j] === needle[i]) i++;
          }
          return i === needle.length || hay.indexOf(needle) !== -1;
        });
      }
      active = 0;
      render();
    }

    function runActive(index) {
      var cmd = filtered[index || 0];
      if (!cmd) return;
      closePal();
      setTimeout(function () { cmd.run(); }, 30);
    }

    function openPal() {
      lastFocus = document.activeElement;
      pal.setAttribute('open', 'open');
      document.body.style.overflow = 'hidden';
      palInput.value = '';
      filtered = commands.slice();
      active = 0;
      render();
      setTimeout(function () { palInput.focus(); }, 20);
    }

    function closePal() {
      pal.removeAttribute('open');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    palInput.addEventListener('input', function () { filter(this.value); });
    palInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        active = Math.min(active + 1, filtered.length - 1);
        syncActive();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        active = Math.max(active - 1, 0);
        syncActive();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runActive(active);
      } else if (e.key === 'Tab') {
        e.preventDefault();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePal();
      }
    });

    if (cmdbar) cmdbar.addEventListener('click', openPal);
    var closers = pal.querySelectorAll('[data-pal-close]');
    for (var pc = 0; pc < closers.length; pc++) closers[pc].addEventListener('click', closePal);

    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
      if (e.metaKey && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); return; }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '/') { e.preventDefault(); openPal(); return; }
      if (e.key === 'c') { e.preventDefault(); copyFile(document.querySelector('.btn-live')); return; }
      if (e.key === '1') { location.href = 'index.html'; return; }
      if (e.key === '2') { location.href = 'proof.html'; return; }
      if (e.key === '3') { location.href = 'limitations.html'; }
    });
  }
})();