/* ══════════════════════════════════════════════════════════════════
   AM THANH TRO CHOI (/game) — mot cho chung cho moi tieng phat ra       (2026-12-24)
   ------------------------------------------------------------------
   Ba nut rieng, nho trong localStorage:
     · Nhac nen  — NhacNen (nhac-nen.js, khoa hyv_nhac_nen)
     · Hieu ung  — tieng bip dung / sai / thang... (khoa hyv_am_hieu_ung, '0' = tat)
     · Doc tu    — giong doc chu Han (speechSynthesis / DocZh / file mp3) (khoa hyv_am_doc_tu, '0' = tat)
   Tat "Doc tu" thi cau nghe doi sang de bai doc chu, y nhu bam "Không nghe được?"
   (TroNha.coNghe() tra false; cac tro co coGiong() rieng cung hoi AmGame.docTu()).

   Moi tieng bip trong tro choi di qua AmGame.keu() (TroNha.keu goi lai ham nay);
   lop-bay.js / lop-doantau.js (tro chia lop dung lai o /game) hoi AmGame.hieuUng() truoc khi bip.
   Luoi an toan: khi tat Doc tu, speechSynthesis.speak() va DocZh.doc() tren trang nay
   khong phat gi va bao loi 'not-allowed' de tro dang cho doc biet ma chuyen sang chu.

   Nut "🔊" nam o goc phai thanh tren man choi (#ghPlay .gh-play-top) — mo bang 3 nut bat/tat.
   Chi nap tren game.html (cac trang khac khong doi gi).
   ══════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';
  if (root.AmGame) return;

  var K_HU = 'hyv_am_hieu_ung', K_DOC = 'hyv_am_doc_tu';
  function docKhoa(k) { try { return localStorage.getItem(k) !== '0'; } catch (e) { return true; } }
  function ghiKhoa(k, v) { try { localStorage.setItem(k, v ? '1' : '0'); } catch (e) { /* bo qua */ } }
  function hieuUng() { return docKhoa(K_HU); }
  function docTu() { return docKhoa(K_DOC); }
  function nhacBat() { return !!(root.NhacNen && root.NhacNen.batDuoc && root.NhacNen.batDuoc()); }

  /* ---------- tieng bip hieu ung (WebAudio, khong can file) ---------- */
  var actx = null;
  function keu(tanSo, dai, kieu, tre, to) {
    if (!hieuUng()) return;
    try {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      actx = actx || new AC();
      if (actx.state === 'suspended' && actx.resume) actx.resume();
      var t0 = actx.currentTime + (tre || 0);
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = kieu || 'sine';
      o.frequency.value = tanSo;
      g.gain.setValueAtTime(to || 0.06, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dai);
      o.connect(g); g.connect(actx.destination);
      o.start(t0);
      o.stop(t0 + dai);
    } catch (e) { /* bo qua */ }
  }

  /* ---------- giong doc ---------- */
  var SS = root.speechSynthesis || null;
  function dungDoc() {
    try { if (root.DocZh && root.DocZh.dung) root.DocZh.dung(); else if (SS) SS.cancel(); } catch (e) { /* bo qua */ }
  }
  // Doc mot tu / cau tieng Trung (khi Doc tu dang bat)
  function doc(zh) {
    if (!zh || !docTu()) return false;
    try {
      if (!SS) return false;
      SS.cancel();
      var u = new SpeechSynthesisUtterance(zh);
      u.lang = 'zh-CN';
      u.rate = 0.85;
      SS.speak(u);
      return true;
    } catch (e) { return false; }
  }
  // Bao cho tro dang cho doc biet la khong phat (chay sau, nhu su kien that)
  function baoKhong(u, cb) {
    setTimeout(function () {
      var ev = { error: 'not-allowed', type: 'error', utterance: u || null };
      try { if (cb && cb.onerror) cb.onerror(ev); } catch (e) { /* bo qua */ }
      try { if (u && typeof u.onerror === 'function') u.onerror(ev); } catch (e) { /* bo qua */ }
    }, 0);
  }
  if (SS && typeof SS.speak === 'function') {
    var speakCu = SS.speak;
    SS.speak = function (u) {
      if (!docTu()) { baoKhong(u); return; }
      return speakCu.apply(SS, arguments);
    };
  }
  function bocDocZh() {
    var D = root.DocZh;
    if (!D || D.__amGame || typeof D.doc !== 'function') return;
    var docCu = D.doc;
    D.doc = function (text, o) {
      if (!docTu()) { baoKhong(null, o); return; }
      return docCu.apply(D, arguments);
    };
    D.__amGame = 1;
  }
  bocDocZh();

  /* ---------- nut + bang am thanh ---------- */
  var MUC = [
    { k: 'nhac', ic: '🎵', ten: 'Nhạc nền', ghi: 'Nhạc vui khi chơi' },
    { k: 'hu', ic: '🔔', ten: 'Hiệu ứng', ghi: 'Tiếng đúng / sai, tiếng thưởng' },
    { k: 'doc', ic: '🗣️', ten: 'Đọc từ', ghi: 'Máy đọc chữ Hán. Tắt thì câu nghe đổi sang câu đọc chữ' }
  ];
  function dangBat(k) { return k === 'nhac' ? nhacBat() : k === 'hu' ? hieuUng() : docTu(); }
  function datMuc(k, v) {
    if (k === 'nhac') { if (root.NhacNen && root.NhacNen.datBat) root.NhacNen.datBat(v); }
    else if (k === 'hu') { ghiKhoa(K_HU, v); if (v) keu(880, 0.12, 'triangle'); }
    else {
      ghiKhoa(K_DOC, v);
      if (!v) {
        dungDoc();
        // cau nghe dang tren man hinh: doi ngay sang de bai doc chu (giong nut "Không nghe được?")
        Array.prototype.forEach.call(document.querySelectorAll('.tn-nghe'), function (o) {
          var b = o.querySelector('[data-tn-thay]');
          if (b) o.outerHTML = b.getAttribute('data-tn-thay');
        });
      }
    }
    veNut();
    try { document.dispatchEvent(new CustomEvent('amgame:doi', { detail: { k: k, bat: v } })); } catch (e) { /* bo qua */ }
  }

  var nut = null, bang = null;
  function bieuTuong() {
    var n = MUC.filter(function (m) { return dangBat(m.k); }).length;
    return n === MUC.length ? '🔊' : n === 0 ? '🔇' : '🔉';
  }
  function veNut() {
    if (nut) {
      nut.querySelector('.am-nut-ic').textContent = bieuTuong();
      nut.setAttribute('aria-expanded', bang && !bang.hidden ? 'true' : 'false');
    }
    if (!bang) return;
    MUC.forEach(function (m) {
      var b = bang.querySelector('[data-am="' + m.k + '"]');
      if (!b) return;
      var on = dangBat(m.k);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.querySelector('.am-tt').textContent = on ? 'Bật' : 'Tắt';
    });
  }
  function moBang(mo) {
    if (!bang) return;
    bang.hidden = !mo;
    veNut();
    if (mo) { var f = bang.querySelector('button'); if (f) try { f.focus({ preventScroll: true }); } catch (e) { /* bo qua */ } }
  }
  function gan() {
    var tren = document.querySelector('#ghPlay .gh-play-top');
    if (!tren || document.getElementById('amNut')) return;
    var hop = document.createElement('div');
    hop.className = 'am-hop';
    hop.innerHTML =
      '<button type="button" class="am-nut" id="amNut" aria-expanded="false" aria-controls="amBang" aria-label="Âm thanh: nhạc nền, hiệu ứng, đọc từ" title="Âm thanh">' +
        '<span class="am-nut-ic" aria-hidden="true">🔊</span><span class="am-nut-chu">Âm thanh</span></button>' +
      '<div class="am-bang" id="amBang" role="group" aria-label="Âm thanh trò chơi" hidden>' +
        MUC.map(function (m) {
          return '<button type="button" class="am-muc" data-am="' + m.k + '" aria-pressed="true">' +
            '<span class="am-ic" aria-hidden="true">' + m.ic + '</span>' +
            '<span class="am-chu"><b>' + m.ten + '</b><small>' + m.ghi + '</small></span>' +
            '<span class="am-tt" aria-hidden="true">Bật</span></button>';
        }).join('') +
      '</div>';
    tren.appendChild(hop);
    nut = hop.querySelector('#amNut');
    bang = hop.querySelector('#amBang');
    nut.addEventListener('click', function (e) { e.stopPropagation(); moBang(bang.hidden); });
    bang.addEventListener('click', function (e) {
      e.stopPropagation();
      var b = e.target.closest && e.target.closest('[data-am]');
      if (b) datMuc(b.getAttribute('data-am'), b.getAttribute('aria-pressed') !== 'true');
    });
    document.addEventListener('click', function (e) { if (!bang.hidden && !hop.contains(e.target)) moBang(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !bang.hidden) { moBang(false); try { nut.focus(); } catch (er) { /* bo qua */ } }
    });
    // nhac nen tu bat / tat (vao tro, het van) -> ve lai bieu tuong
    if (root.NhacNen && root.NhacNen.datBat && !root.NhacNen.__amGame) {
      var datCu = root.NhacNen.datBat;
      root.NhacNen.datBat = function () { var r = datCu.apply(root.NhacNen, arguments); veNut(); return r; };
      root.NhacNen.__amGame = 1;
    }
    veNut();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { bocDocZh(); gan(); });
  else gan();

  root.AmGame = {
    hieuUng: hieuUng,   // true = duoc phat tieng hieu ung
    docTu: docTu,       // true = duoc doc chu Han
    keu: keu,           // keu(tanSo, giay, kieu, tre, to)
    doc: doc,           // doc(zh) -> false neu dang tat / may khong doc
    dungDoc: dungDoc,
    dat: datMuc         // dat('nhac' | 'hu' | 'doc', true/false)
  };
})(typeof window !== 'undefined' ? window : this);
