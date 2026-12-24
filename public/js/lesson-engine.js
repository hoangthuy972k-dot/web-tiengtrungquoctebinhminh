// Giong doc may chu (Azure) khi co giao bat o /admin: nap doc-zh.js (cung ?v= voi file nay, xem
// tools/stamp-assets.js). Khong bat thi doc-zh.js de speechSynthesis chay y nhu cu.
// Quy tac phien am dung chung (pinyin-che-do.js) cung nap nhu vay, cung ?v=.
// ?v= cua chinh file nay (dau chung tools/stamp-assets.js) — file tu nap sau (luyen-noi.js...) dung lai
var LE_V=(function(){var me=document.currentScript,m=me&&/[?&]v=([^&]+)/.exec(me.src||'');return m?m[1]:'';})();
(function(){
  function nap(ten,id){
    var s=document.createElement('script');s.src='/js/'+ten+(LE_V?'?v='+LE_V:'');
    if(id) s.id=id;
    (document.head||document.documentElement).appendChild(s);
  }
  if(!window.DocZh&&!document.querySelector('script[src*="/js/doc-zh.js"]')) nap('doc-zh.js');
  if(!window.PinyinCheDo&&!document.querySelector('script[src*="/js/pinyin-che-do.js"]')) nap('pinyin-che-do.js','pcd-script');
  // Xep cau: cach xep khac cung dung (trang ngu thoi gian truoc / sau chu ngu) — public/js/xep-cau.js
  if(!window.XepCau&&!document.querySelector('script[src*="/js/xep-cau.js"]')) nap('xep-cau.js');
  // Di tu nong trai sang (Học kiếm sao) -> nut "Về nông trại"
  if(!document.querySelector('script[src*="/js/ve-nong-trai.js"]')) nap('ve-nong-trai.js');
})();
// Hoc truc quan (truc-quan.js + css): CHI bai co bien trucQuanData (tools/hsk4v3/bai-N/truc-quan.json).
// Bai khac: TQ = null, moi thu giu nguyen nhu cu.
var TQ=(typeof trucQuanData!=='undefined'&&trucQuanData)?trucQuanData:null;
var TQ_CHAT=!!(TQ&&TQ.hoiThoai&&TQ.hoiThoai.kieu==='chat');
var tqNapP=null;
function napTrucQuan(){
  if(window.TrucQuan) return Promise.resolve(true);
  if(!tqNapP){
    var v=LE_V?'?v='+LE_V:'';
    if(!document.querySelector('link[href*="/css/truc-quan.css"]')){
      var l=document.createElement('link');l.rel='stylesheet';l.href='/css/truc-quan.css'+v;document.head.appendChild(l);
    }
    tqNapP=new Promise(function(ok){
      var s=document.createElement('script');s.src='/js/truc-quan.js'+v;
      s.onload=function(){ok(!!window.TrucQuan);};s.onerror=function(){tqNapP=null;ok(false);};
      document.head.appendChild(s);
    });
  }
  return tqNapP;
}
if(TQ_CHAT) napTrucQuan(); // css bong bong chat nap som (khong chan ve trang)
// Khoa khac HSK4 (3.0) (tools/truc-quan/gan.js): hoiThoai.nguoi[i] = [{ten, anh svg}] theo sp, hoiThoai.anh[i] = anh boi canh
// -> gan vao dialogData[i] khi bai khoa chua co (moi noi ve hoi thoai: bong bong, Tung cau, dong vai deu dung d.nguoi/d.anh)
(function tqGanHoiThoai(){
  var H=TQ&&TQ.hoiThoai;
  if(!H||typeof dialogData==='undefined'||!dialogData) return;
  dialogData.forEach(function(d,i){
    if(!d) return;
    if(!d.nguoi&&H.nguoi&&H.nguoi[i]&&H.nguoi[i].length) d.nguoi=H.nguoi[i];
    if(!d.anh&&H.anh&&H.anh[i]&&H.anh[i].src) d.anh=H.anh[i].src;
  });
})();
// ══════════════════════════════════════════
// AUDIO (Web Speech API — không có file mp3 thật)
// ══════════════════════════════════════════
var zhVoice=null;
// Chon giong doc tot nhat trong so giong may hoc sinh dang co.
// - Bo han giong Quang Dong (zh-HK / yue): doc chu Han bang am Quang Dong
//   se day sai phat am, tha khong doc con hon.
// - Uu tien quan thoai dai luc (zh-CN), roi den giong Google / giong
//   "Natural" cua Microsoft vi nghe ro va tu nhien hon giong may cu.
function pickZhVoice(){
  if(!window.speechSynthesis) return null;
  var vs=window.speechSynthesis.getVoices()||[];
  var quanThoai=vs.filter(function(v){
    var lang=(v.lang||'').toLowerCase().replace('_','-');
    if(/^(yue|zh-hk)/.test(lang)) return false;
    return /^zh/.test(lang);
  });
  if(!quanThoai.length) return null;
  function diem(v){
    var lang=(v.lang||'').toLowerCase().replace('_','-');
    var ten=(v.name||'').toLowerCase();
    var d=0;
    if(/^zh-cn|^zh-hans/.test(lang)) d+=100;
    if(/google/.test(ten)) d+=40;
    if(/natural|online|neural/.test(ten)) d+=30;
    if(v.localService===false) d+=10;
    return d;
  }
  return quanThoai.slice().sort(function(a,b){return diem(b)-diem(a);})[0];
}
if(window.speechSynthesis){
  zhVoice=pickZhVoice();
  window.speechSynthesis.onvoiceschanged=function(){zhVoice=pickZhVoice();};
}
function speakZh(text){
  if(!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(text);
  u.lang='zh-CN';u.rate=0.9;
  if(zhVoice)u.voice=zhVoice;
  window.speechSynthesis.speak(u);
}
function speakSeq(texts){
  if(!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  texts.forEach(function(t){
    var u=new SpeechSynthesisUtterance(t);
    u.lang='zh-CN';u.rate=0.9;
    if(zhVoice)u.voice=zhVoice;
    window.speechSynthesis.speak(u);
  });
}
var LOA_SVG='<svg class="loa-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
function miniSpeakBtn(text){return '<button type="button" class="speak-mini" data-action="speak" data-text="'+text.replace(/"/g,'&quot;')+'" aria-label="Nghe đọc">'+LOA_SVG+'</button>';}

// ══════════════════════════════════════════
// REAL AUDIO (bản ghi âm gốc từ giáo trình HSK标准教程 2)
// ══════════════════════════════════════════
const LESSON_NUM=(function(){var m=location.pathname.match(/bai-(\d+)/);return m?parseInt(m[1],10):null;})();
// Thư mục audio theo cấp: /audio/<tiền tố>-bai-N (hsk1, hsk1v3, hsk2v3, hsk3, hsk4);
// riêng HSK2 (bai-N.html không có tiền tố) dùng /audio/bai-N. YCT chưa có bản ghi âm gốc.
// Trỏ thẳng tới tên miền âm thanh (đúng URL mà /audio/* của máy chủ chuyển hướng tới:
// AUDIO_BASE + '/audio' + đường dẫn — có ACAO:* nên fetch HEAD vẫn đọc được), bớt một vòng qua Node.
const AUDIO_HOST='https://amthanh.hihanchinese.online/audio/audio';
const AUDIO_BASE=(function(){var m=location.pathname.match(/\/(?:([a-z0-9]+)-)?bai-(\d+)\.html/);if(!m||m[1]==='yct')return null;return AUDIO_HOST+(m[1]?'/'+m[1]+'-bai-'+m[2]:'/bai-'+m[2]);})();
// Lỗi tải ảnh/âm thanh: CSP chặn onerror="…" viết trong HTML, nên bắt sự kiện error ở pha capture
document.addEventListener('error', function (e) {
  var el = e.target, k = el && el.getAttribute && el.getAttribute('data-loi');
  if (!k) return;
  if (k === 'audio') { if (typeof audioLoadError === 'function') audioLoadError(el); }
  else if (k === 'xoa') el.remove();
  else if (k === 'em') el.replaceWith(document.createTextNode(el.getAttribute('data-em') || ''));
}, true);

function audioLoadError(el){el.outerHTML='<span class="audio-missing">⚠️ Chưa có file audio gốc cho phần này.</span>';}
// Dò tìm tuần tự base/prefix-1.mp3, prefix-2.mp3... (dừng khi không còn file/không phải audio),
// dùng chung cho các phần có SỐ LƯỢNG track thay đổi theo từng bài (từ mới, nghe bổ sung...).
function fetchAudioParts(base,prefix,container,onFound,onEmpty){
  let idx=1;
  // Bai nao chua co file audio thi goi onEmpty de go han khung di,
  // khong de lai mot o trong hua hen co audio ma bam vao khong co gi.
  (function tryNext(){
    if(idx>20) return;
    fetch(base+'/'+prefix+'-'+idx+'.mp3',{method:'HEAD'}).then(function(r){
      const ct=r&&r.headers.get('content-type')||'';
      if(r&&r.ok&&/audio/i.test(ct)){
        if(onFound) onFound(idx);
        container.insertAdjacentHTML('beforeend',
          '<div class="vocab-audio-part"><span class="vap-label">Phần '+idx+'</span>'+
          '<audio class="real-audio" controls preload="none" src="'+base+'/'+prefix+'-'+idx+'.mp3" data-loi="audio"></audio></div>');
        idx++;
        tryNext();
      } else if(idx===1 && onEmpty){ onEmpty(); }
    }).catch(function(){ if(idx===1 && onEmpty) onEmpty(); });
  })();
}

// Doan nao chua co file ghi am thi bo khung audio cua rieng doan do,
// khong de lai trinh phat bam vao khong keu.
function hideDialogAudioIfMissing(){
  if(!AUDIO_BASE) return;
  document.querySelectorAll('#dlg-wrap .dlg-card').forEach(function(card,i){
    var box=card.querySelector('.audio-box');
    if(!box) return;
    fetch(AUDIO_BASE+'/dlg-'+(i+1)+'.mp3',{method:'HEAD'}).then(function(r){
      const ct=r&&r.headers.get('content-type')||'';
      if(!(r&&r.ok&&/audio/i.test(ct))) box.remove();
    }).catch(function(){ box.remove(); });
  });
}

// ══════════════════════════════════════════
// EXERCISE SCORES (Phần 5 · Tổng kết — dashboard tổng hợp)
// ══════════════════════════════════════════
window.exerciseScores = { collocation:null, listen:null, fill:null, sort:null, errorfix:null, speak:null };

// Luu diem tung bai tap cua trang nay vao hyv_lesson_scores (cung cho voi diem
// lam trong app), khoa "page-..." — de man "Ket qua cuoi bai" hien moi phan hoc
// sinh da lam, du lam trong app hay tren trang bai hoc day du. Trang chu se dong
// bo len may chu o lan mo tiep theo.
function savePageScore(key,val){
  try{
    var all=JSON.parse(localStorage.getItem('hyv_lesson_scores')||'{}');
    var ls=all[location.pathname]||{};
    ls['page-'+key]=val;
    all[location.pathname]=ls;
    localStorage.setItem('hyv_lesson_scores',JSON.stringify(all));
    // Cung quy tac ngay hoc voi trang chu: xong 1 bai tap tu 5 cau = 1 ngay hoc
    if(val&&val.total>=5) markPageStudyDay();
  }catch(e){/* localStorage unavailable */}
  // Thanh lo trinh 7 buoc: cap nhat dau ✓ ngay khi vua lam xong
  if(window.ltLoTrinh) window.ltLoTrinh.capNhat();
}
function markPageStudyDay(){
  try{
    var today=new Date();
    var key=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
    var days=JSON.parse(localStorage.getItem('hyv_study_days')||'[]');
    if(days.indexOf(key)===-1){days.push(key);localStorage.setItem('hyv_study_days',JSON.stringify(days));}
    // Dem 1 viec hoc hom nay (app.js GIU_CHUOI: du 2 viec trong ngay thi sua duoc chuoi lo hom qua); cach nhau < 30 giay = cung 1 viec
    var g=JSON.parse(localStorage.getItem('hyv_chuoi_giu')||'{}')||{},now=Date.now();
    if(!g.hd||g.hd.d!==key) g.hd={d:key,n:0,t:0};
    if(now-(Number(g.hd.t)||0)>30000) g.hd.n=(Number(g.hd.n)||0)+1;
    g.hd.t=now;localStorage.setItem('hyv_chuoi_giu',JSON.stringify(g));
  }catch(e){/* localStorage unavailable */}
}
// +1 sao ngay khi tra loi dung 1 cau (widgets.js gui len may chu; moi cau chi
// duoc thuong lan dau dung). Khoa = trang + phan + so thu tu cau.
function starAnswer(key){
  try{ if(window.hwStarAnswer) window.hwStarAnswer(location.pathname+'|page-'+key); }catch(e){}
}
// Moi lan mot bai tap ghi vao exerciseScores thi luu luon
['collocation','listen','fill','sort','errorfix','mc'].forEach(function(k){
  var v=window.exerciseScores[k];
  Object.defineProperty(window.exerciseScores,k,{
    enumerable:true,configurable:true,
    get:function(){return v;},
    set:function(nv){v=nv;if(nv&&nv.total)savePageScore(k==='collocation'?'match':k,{correct:nv.correct,total:nv.total});}
  });
});

// ══════════════════════════════════════════
// NAV
// ══════════════════════════════════════════
function showTab(id,btn){
  var sec=document.getElementById(id);
  if(!sec) return;
  document.querySelectorAll('.section').forEach(function(s){s.classList.remove('active');});
  document.querySelectorAll('.tab-btn').forEach(function(b){b.classList.remove('active');});
  sec.classList.add('active');
  if(!btn) btn=document.querySelector('.tab-btn[data-tab="'+id+'"]');
  if(btn) btn.classList.add('active');
  // Thanh lo trinh: to dung buoc / buoc con dang mo (moi duong vao: #hash, nut cu, Tiep theo)
  if(window.ltLoTrinh) window.ltLoTrinh.dongBo(id);
  if(id==='tongket' && typeof buildSummary==='function') buildSummary();
  // Luyen noi: nap khi mo buoc; roi buoc thi tat micro
  if(id==='speak') buildSpeaking(0); else if(window.LuyenNoi) window.LuyenNoi.stop();
  if(id==='dialog'){ var a=document.querySelector('.dlg-tb.active'),ai=a?parseInt(a.dataset.idx,10)||0:0; markDlgViewed(ai); dlgTcDocCau(ai); }
  else if(typeof dlgDcDungHet==='function') dlgDcDungHet(); // roi Bai khoa: trinh doc ngung doc
}

// ══════════════════════════════════════════
// WARMUP
// ══════════════════════════════════════════
let wuCardSel=null,wuDone=new Set();
function buildWarmup(){
  // Tranh 3D (Fluent Emoji, /images/wu/<ma unicode>.png) thay emoji; anh loi -> hien lai emoji
  function veTranhWu(box,img){
    if(img.charAt(0)==="/"){box.innerHTML='<img src="'+img+'" alt="">';return;}
    var ma=Array.from(String(img).trim()).map(function(c){return c.codePointAt(0).toString(16);}).filter(function(h){return h!=='fe0f';}).join('-');
    var im=document.createElement('img');
    im.className='wu-tranh';im.alt='';im.src='/images/wu/'+ma+'.png';
    im.addEventListener('error',function(){box.textContent=img;},{once:true});
    box.appendChild(im);
  }
  const grid=document.getElementById('wu-grid');
  const opts=document.getElementById('wu-opts');
  grid.innerHTML='';opts.innerHTML='';
  const letters=wuData.map(function(w){return w.letter;});
  const shuffled=[...wuData].sort(function(){return Math.random()-0.5;});
  shuffled.forEach(function(w){
    const d=document.createElement('div');
    d.className='wu-card';d.id='wuc_'+w.letter;
    d.innerHTML='<div class="wu-emoji"></div><div class="wu-label">（ ？ ）</div>';
    veTranhWu(d.firstChild,w.img);
    d.onclick=function(){selectWuCard(w.letter,d);};
    grid.appendChild(d);
  });
  const optLetters=[...letters].sort(function(){return Math.random()-0.5;});
  optLetters.forEach(function(l){
    const w=wuData.find(function(x){return x.letter===l;});
    const btn=document.createElement('button');
    btn.className='wu-opt';btn.id='wuopt_'+l;
    btn.textContent=l+'. '+w.label;
    btn.onclick=function(){selectWuOpt(l);};
    opts.appendChild(btn);
  });
}
function selectWuCard(letter,el){
  if(wuDone.has(letter))return;
  document.querySelectorAll('.wu-card').forEach(function(c){if(!c.classList.contains('matched'))c.style.borderColor='';});
  wuCardSel=letter;el.style.borderColor='var(--sky)';
  document.getElementById('wu-fb').innerHTML='<span style="color:var(--sky)">← Bây giờ chọn đáp án chữ!</span>';
}
function selectWuOpt(letter){
  if(!wuCardSel){document.getElementById('wu-fb').innerHTML='<span style="color:var(--warm)">Hãy chọn hình ảnh trước!</span>';return;}
  if(wuDone.has('O'+letter))return;
  const correct=wuCardSel===letter;
  const cardEl=document.querySelector('#wuc_'+wuCardSel);
  const optEl=document.getElementById('wuopt_'+letter);
  const w=wuData.find(function(x){return x.letter===wuCardSel;});
  if(correct){
    cardEl.classList.add('matched');
    cardEl.querySelector('.wu-label').innerHTML='<strong>'+w.label+'</strong><br><span class="wu-py">'+w.py+'</span>';
    cardEl.style.borderColor='';
    optEl.classList.add('sel-ok');
    wuDone.add(wuCardSel);wuDone.add('O'+letter);
    starAnswer('warmup|'+wuCardSel);
    document.getElementById('wu-fb').innerHTML='<span style="color:var(--green)">✓ Đúng rồi!</span>';
    if(wuDone.size===wuData.length*2){
      const sb=document.getElementById('wu-score');
      sb.style.display='flex';
      document.getElementById('wu-score-n').textContent=wuData.length+'/'+wuData.length;
      savePageScore('warmup',{correct:wuData.length,total:wuData.length});
      document.getElementById('wu-score-m').textContent='🎉 Hoàn hảo! Em đã ghép đúng tất cả!';
    }
  } else {
    optEl.classList.add('sel-err');
    document.getElementById('wu-fb').innerHTML='<span style="color:var(--red)">✗ Chưa đúng, thử lại!</span>';
    setTimeout(function(){optEl.classList.remove('sel-err');},600);
  }
  wuCardSel=null;
  document.querySelectorAll('.wu-card').forEach(function(c){if(!c.classList.contains('matched'))c.style.borderColor='';});
}

// ══════════════════════════════════════════
// BAC CAU HAN–VIET — dung chung cho moi bai
// Nguoi Viet co san mot kho tu Han-Viet. Voi nhieu chu Han, doc am Han-Viet
// len la ra nghia luon; nhung cung khong it chu ma am Han-Viet KHONG giup gi,
// tham chi danh lac huong. Tach doi ra de hoc sinh biet chu nao duoc phep
// doan, chu nao bat buoc phai nho rieng.
// Bai nao tu khai bao hvBridgeData (HSK 5) thi dung ban soan tay.
// ══════════════════════════════════════════
function hvNorm(s){
  return String(s==null?'':s).toLowerCase()
    .replace(/[（(][^）)]*[）)]/g,' ')
    .replace(/\s+/g,' ').trim();
}
// Am Han-Viet co "goi" ra duoc nghia tieng Viet khong?
function hvHelps(hv,vn){
  var h=hvNorm(hv);
  if(!h) return false;
  var parts=hvNorm(vn).split(/[,;/]/).map(function(x){return x.trim();}).filter(Boolean);
  return parts.some(function(p){
    return p===h || p.indexOf(h)>=0 || (h.length>3 && h.indexOf(p)>=0);
  });
}
function hvSpeakBtn(t){
  return '<button type="button" class="h5-spk" data-hv-say="'+String(t).replace(/"/g,'&quot;')+'" aria-label="Nghe đọc">'+LOA_SVG+'</button>';
}
function hvRow(x,warn){
  return '<div class="h5-hv'+(warn?' trap':'')+'">'+
    '<div class="h5-hv-zh">'+x.zh+' '+hvSpeakBtn(x.zh)+'</div>'+
    '<div class="h5-hv-mid"><span class="h5-hv-hv">'+(x.hv||'—')+'</span>'+
      '<span class="h5-hv-arrow">→</span><span class="h5-hv-vn">'+x.vn+'</span></div>'+
    '<div class="h5-hv-note">'+(warn?(x.warn||''):(x.note||''))+'</div>'+
  '</div>';
}
function buildHanViet(){
  var box=document.getElementById('hanviet-wrap');
  if(!box) return;

  // Ban soan tay (co loi canh bao rieng cho tung tu)
  if(typeof hvBridgeData!=='undefined' && hvBridgeData){
    var d=hvBridgeData;
    box.innerHTML=
      '<div class="h5-hv-intro">Người Việt có sẵn một kho từ Hán–Việt khổng lồ. Nhiều từ chỉ cần đọc âm Hán–Việt là hiểu ngay, '+
        'nhớ được cả cụm chứ không phải từng từ một. Nhưng cũng có những từ <b>giống chữ mà khác nghĩa</b> — chính chúng gây lỗi nhiều nhất.</div>'+
      '<div class="h5-block"><div class="h5-block-title ok">✅ Đọc âm Hán–Việt là đoán ra nghĩa</div>'+
        d.easy.map(function(x){return hvRow(x,false);}).join('')+'</div>'+
      (d.idiom&&d.idiom.length?'<div class="h5-block"><div class="h5-block-title ok">🏮 Thành ngữ tiếng Việt cũng dùng y nguyên</div>'+
        d.idiom.map(function(x){return hvRow(x,false);}).join('')+'</div>':'')+
      '<div class="h5-block"><div class="h5-block-title warn">⚠️ Từ bẫy — giống chữ nhưng ĐỪNG hiểu theo tiếng Việt</div>'+
        d.trap.map(function(x){return hvRow(x,true);}).join('')+'</div>';
    return;
  }

  // Tu dong tao tu vocabData cua bai
  if(typeof vocabData==='undefined' || !vocabData.length){ box.innerHTML=''; return; }
  var giup=[],phaiNho=[];
  vocabData.forEach(function(v){
    if(!v.hv) return;
    (hvHelps(v.hv,v.vn)?giup:phaiNho).push({zh:v.zh,hv:v.hv,vn:v.vn,py:v.py});
  });
  if(!giup.length && !phaiNho.length){ box.innerHTML=''; return; }

  box.innerHTML=
    '<div class="h5-hv-intro">Mỗi chữ Hán đều có một <b>âm Hán–Việt</b>. Với nhiều từ, đọc âm đó lên là ra nghĩa ngay — '+
      'đây là lợi thế mà người học nước khác không có. Nhưng cũng có những từ âm Hán–Việt <b>không giúp được gì</b>, '+
      'thậm chí đánh lạc hướng. Hai bảng dưới đây tách rõ hai loại đó.</div>'+
    (giup.length?'<div class="h5-block"><div class="h5-block-title ok">✅ Đoán được — âm Hán–Việt đã gần nghĩa ('+giup.length+' từ)</div>'+
      giup.map(function(x){return hvRow(x,false);}).join('')+'</div>':'')+
    (phaiNho.length?'<div class="h5-block"><div class="h5-block-title warn">⚠️ Phải nhớ riêng — âm Hán–Việt không gợi ra nghĩa ('+phaiNho.length+' từ)</div>'+
      phaiNho.map(function(x){return hvRow(x,true);}).join('')+'</div>':'');
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-hv-say]');
  if(b && typeof speakZh==='function') speakZh(b.getAttribute('data-hv-say'));
});


// ══════════════════════════════════════════════════════════════
// TU MOI HSK 4 — mot tu mot o, bo cuc theo slide giang cua thay/co
//   the dong : so thu tu · chu Han lon · pinyin · tu loai · nghia
//   the mo   : the tu (trai) + 搭配 va 句型 (phai) + 例句 + 翻译练习
// HSK 3 dung CUNG bo cuc nay, chi khac mot diem: van giu khoi chiet tu
// Han tu o cuoi phan mo ra. Len HSK 4 hoc sinh da thuoc mat chu nen bo,
// nhung o HSK 3 thi mat chu VAN DANG hoc — bo di la mat bai.
// ══════════════════════════════════════════════════════════════
// HSK 2 bo cu nam o /lessons/bai-N.html — khong co tien to cap do
function isHsk4Page(){ return /hsk(?:[13456]|[1234]v3)-bai-\d+|\/bai-\d+\.html/.test(location.pathname); }
// HSK 1 · HSK 2 · HSK 3 con dang hoc mat chu, nen giu khoi chiet tu Han tu
function hsk3GiuHanTu(){ return /hsk(?:[13]|[1234]v3)-bai-\d+|\/bai-\d+\.html/.test(location.pathname); }

// Khoi chiet tu Han tu — dung chung cho ca hai bo cuc (the cu va o HSK 3/4)
function hzListHtml(v,vi){
  return (v.hanzi||[]).map(function(h,hi){
    // Net chu nap tre (hzNap): luc ve the chua co STROKE_DATA thi cu hien nut,
    // nap xong chu nao khong co du lieu se bi go nut (hzGoNutThieu)
    const hasWriter=hzSan()?!!STROKE_DATA[h.c]:!!HZ_STROKES_URL;
    return '<div class="hz-item"><div class="hz-writer-wrap">'+
      '<div class="hz-writer-box" id="hzw'+vi+'_'+hi+'"><span class="hz-fallback">'+h.c+'</span></div>'+
      '<div class="hz-writer-under"><span class="hzw-py">'+h.p+'</span>'+
      (hasWriter?'<button type="button" class="hz-quiz-btn" data-action="hz-quiz" data-vi="'+vi+'" data-hi="'+hi+'">✏️ Luyện viết</button>':'')+
      '<div class="hz-quiz-fb" id="hzfb'+vi+'_'+hi+'"></div>'+
      '</div></div>'+
      '<div class="hz-info">'+
      '<div class="hz-row"><span class="hz-k">Loại:</span> '+h.type+' <span class="hz-strokes">'+h.st+' nét</span></div>'+
      '<div class="hz-row"><span class="hz-k">Bộ thủ:</span> '+(hasWriter?'<span class="hz-rad-dot"></span> ':'')+'<span class="hz-rad">'+h.rad+'</span></div>'+
      '<div class="hz-row"><span class="hz-k">Nghĩa:</span> '+h.mean+'</div>'+
      '<div class="hz-row"><span class="hz-k">Bút thuận:</span> '+h.ord+'</div>'+
      '<div class="hz-row"><span class="hz-k">Dễ nhầm:</span> '+h.cf+'</div>'+
      '</div><div class="hz-tip"><b>💡 Mẹo nhớ:</b> '+h.tip+'</div>'+
      '<div class="hz-words"><span class="hz-wl">Từ đại diện:</span> '+h.w+'</div></div>';
  }).join('');
}

function h4Collo(v){
  var list = v.colloFull && v.colloFull.length
    ? v.colloFull
    : (v.collo || []).map(function(c){ return { zh:c, py:'', vn:'' }; });
  if(!list.length) return '';
  var hasDetail = list.some(function(c){ return c.py || c.vn; });
  if(!hasDetail){
    // Chua kip soan pinyin/nghia thi hien dang the cho gon, khong de bang rong
    return '<div class="h4-chips">'+list.map(function(c){
      return '<span class="h4-chip">'+c.zh+'</span>';
    }).join('')+'</div>';
  }
  return '<table class="h4-tb"><thead><tr><th>Tiếng Trung</th><th>Pinyin</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>'+
    list.map(function(c){
      return '<tr><td class="h4-tb-zh">'+c.zh+'</td><td class="h4-tb-py">'+(c.py||'')+'</td><td class="h4-tb-vn">'+(c.vn||'')+'</td></tr>';
    }).join('')+'</tbody></table>';
}

function h4Patterns(v){
  if(!v.patterns || !v.patterns.length) return '';
  return '<div class="h4-sec-h"><span class="h4-sec-zh">句型</span> Cấu trúc câu</div>'+
    '<div class="h4-pats">'+v.patterns.map(function(p){
      // Co dong 句型 chi co mot ve (vi du mot luu y ✗/✓) — khong in mui ten rong
      return '<div class="h4-pat"><div class="h4-pat-s">'+p.s+'</div>'+
        (p.m?'<div class="h4-pat-m">→ '+p.m+'</div>':'')+'</div>';
    }).join('')+'</div>';
}

function h4Examples(v,vi){
  var list = v.exList || (v.ex_zh ? [{zh:v.ex_zh,py:v.ex_py,vn:v.ex_vn}] : []);
  if(!list.length) return '';
  return '<div class="h4-block"><div class="h4-sec-h"><span class="h4-sec-zh">例句</span> Ví dụ</div>'+
    list.map(function(e,i){
      return '<div class="h4-ex">'+
        '<span class="h4-ex-no">'+(i+1)+'</span>'+
        '<div class="h4-ex-body">'+
          '<div class="h4-ex-zh">'+e.zh+' '+h4Say(e.zh)+'</div>'+
          '<div class="h4-ex-py">'+(e.py||'')+'</div>'+
          '<button type="button" class="h4-peek" data-h4-peek>Xem nghĩa ▾</button>'+
          '<div class="h4-ex-vn" hidden>'+(e.vn||'')+'</div>'+
        '</div></div>';
    }).join('')+'</div>';
}

function h4Translate(v,vi){
  var list = v.checkList || [];
  if(!list.length) return '';
  return '<div class="h4-block"><div class="h4-sec-h"><span class="h4-sec-zh">翻译练习</span> Luyện dịch Việt → Trung</div>'+
    list.map(function(t,i){
      return '<div class="h4-tr">'+
        '<span class="h4-ex-no is-tr">'+(i+1)+'</span>'+
        '<div class="h4-ex-body">'+
          '<div class="h4-tr-vn">'+t.prompt+'</div>'+
          (t.pair?'<span class="h4-pair">'+t.pair+'</span>':'')+
          '<button type="button" class="h4-peek" data-h4-peek>Xem đáp án ▾</button>'+
          '<div class="h4-tr-ans" hidden>'+
            '<div class="h4-tr-zh">→ '+t.answer+' '+h4Say(t.answer)+'</div>'+
            (t.answerPy?'<div class="h4-ex-py">'+t.answerPy+'</div>':'')+
            (t.note?'<div class="h4-tr-note">💡 '+t.note+'</div>':'')+
          '</div>'+
        '</div></div>';
    }).join('')+'</div>';
}

function h4Say(t){
  return '<button type="button" class="h4-spk" data-h4-say="'+String(t).replace(/"/g,'&quot;')+'" aria-label="Nghe đọc">'+LOA_SVG+'</button>';
}

function buildVocabHsk4(){
  const giuHanTu=hsk3GiuHanTu();
  const g=document.getElementById('vocab-grid');
  g.className='h4-list';
  g.innerHTML=
    '<div class="h4-tools">'+
      '<button type="button" class="h4-tool" id="h4OpenAll">Mở tất cả</button>'+
      '<button type="button" class="h4-tool" id="h4CloseAll">Thu gọn</button>'+
      '<span class="h4-tools-hint">Bấm vào từ để mở phần chi tiết</span>'+
    '</div>'+
    vocabData.map(function(v,vi){
      return '<article class="h4-word" data-lesson="'+v.lesson+'" data-i="'+vi+'">'+
        '<button type="button" class="h4-bar" aria-expanded="false">'+
          '<span class="h4-no">'+v.n+'</span>'+
          '<span class="h4-zh">'+v.zh+'</span>'+
          '<span class="h4-py">'+v.py+'</span>'+
          '<span class="h4-pos" data-pos="'+v.pos+'">'+v.pos+'</span>'+
          '<span class="h4-vn">'+v.vn+'</span>'+
          '<span class="h4-caret">▾</span>'+
        '</button>'+
        '<div class="h4-panel" hidden>'+
          '<div class="h4-top">'+
            '<div class="h4-card">'+
              '<div class="h4-card-py">'+v.py+'</div>'+
              '<div class="h4-card-zh">'+v.zh+' '+h4Say(v.zh)+'</div>'+
              '<div class="h4-card-pos">'+v.pos+'</div>'+
              '<div class="h4-card-vn">'+v.vn+'</div>'+
              (v.hv?'<div class="h4-card-hv">Hán–Việt: <b>'+v.hv+'</b></div>':'')+
              (v.note?'<div class="h4-card-note">'+v.note+'</div>':
                ((v.explain&&v.explain[0])?'<div class="h4-card-note">'+v.explain[0]+'</div>':''))+
            '</div>'+
            '<div class="h4-right">'+
              // HSK 1 bai dau von tu qua it, co tu chua ghep duoc cum nao —
              // khong in tieu de 搭配 de khoi de lai mot muc trong
              ((v.colloFull&&v.colloFull.length)||(v.collo&&v.collo.length)
                ? '<div class="h4-sec-h"><span class="h4-sec-zh">搭配</span> Kết hợp từ</div>' : '')+
              h4Collo(v)+
              h4Patterns(v)+
              (v.usage&&!(v.patterns&&v.patterns.length)?'<div class="h4-usage"><b>Cách dùng:</b> '+v.usage+'</div>':'')+
            '</div>'+
          '</div>'+
          h4Examples(v,vi)+
          h4Translate(v,vi)+
          // HSK 3: giu khoi chiet tu Han tu, dat cuoi cung vi hoc sinh doc
          // nghia va cach dung truoc, xong moi soi tung chu
          (giuHanTu&&v.hanzi&&v.hanzi.length
            ? '<div class="h4-block"><div class="h4-sec-h"><span class="h4-sec-zh">汉字</span> Chiết tự Hán tự ('+v.hanzi.length+' chữ)</div>'+
              '<div class="hz-panel open" id="hzp'+vi+'">'+hzListHtml(v,vi)+'</div></div>'
            : '')+
        '</div>'+
      '</article>';
    }).join('');

  g.addEventListener('click',function(e){
    var say=e.target.closest('[data-h4-say]');
    if(say){ if(typeof speakZh==='function') speakZh(say.getAttribute('data-h4-say')); return; }

    var peek=e.target.closest('[data-h4-peek]');
    if(peek){
      var box=peek.nextElementSibling;
      box.hidden=!box.hidden;
      peek.textContent=(box.hidden?peek.textContent.replace('▴','▾'):peek.textContent.replace('▾','▴'));
      return;
    }

    var bar=e.target.closest('.h4-bar');
    if(!bar) return;
    var art=bar.closest('.h4-word');
    var moi=art.classList.toggle('is-open');
    art.querySelector('.h4-panel').hidden=!moi;
    bar.setAttribute('aria-expanded',moi?'true':'false');
    if(moi) savePageScore('vocab',{done:true});
  });

  var openAll=document.getElementById('h4OpenAll');
  var closeAll=document.getElementById('h4CloseAll');
  function datTatCa(mo){
    g.querySelectorAll('.h4-word').forEach(function(a){
      a.classList.toggle('is-open',mo);
      a.querySelector('.h4-panel').hidden=!mo;
      a.querySelector('.h4-bar').setAttribute('aria-expanded',mo?'true':'false');
    });
    if(mo) savePageScore('vocab',{done:true});
  }
  if(openAll) openAll.addEventListener('click',function(){ datTatCa(true); });
  if(closeAll) closeAll.addEventListener('click',function(){ datTatCa(false); });
  // O chu Han viet tay chi ve khi lot vao man hinh — goi sau khi da dung xong DOM
  if(giuHanTu) observeHzBoxes(g);
}

// ══════════════════════════════════════════
// VOCAB
// ══════════════════════════════════════════
const posStyle={'Danh từ':'background:#dbeafe;color:#1d4ed8','Động từ':'background:#dcfce7;color:#15803d','Tính từ':'background:#fef9c3;color:#b45309','Đại từ':'background:#fce7f3;color:#be185d','Lượng từ':'background:#f0fdf4;color:#15803d'};
function buildVocab(){
  const g=document.getElementById('vocab-grid');
  if(AUDIO_BASE && !document.getElementById('vocab-audio-box')){
    g.insertAdjacentHTML('beforebegin',
      '<div class="audio-box real-box" id="vocab-audio-box">'+
      '<span class="a-label"><span class="a-ico">🎙️</span> Audio gốc giáo trình · Từ mới</span>'+
      '<div class="vocab-audio-list" id="vocab-audio-list"></div>'+
      '<div class="audio-hint">Nghe cách đọc từ mới và câu ví dụ, đúng theo bản ghi âm gốc của giáo trình.</div>'+
      '</div>');
    fetchAudioParts(AUDIO_BASE,'vocab',document.getElementById('vocab-audio-list'),null,function(){
      var box=document.getElementById('vocab-audio-box');
      if(box) box.remove();
    });
  }
  g.innerHTML='';
  vocabData.forEach(function(v,vi){
    const d=document.createElement('div');
    d.className='vocab-card';d.dataset.lesson=v.lesson;
    // HSK4: pinyin + nghĩa tiếng Việt của ví dụ ẩn sau nút "Xem pinyin & nghĩa"
    // để học sinh tự đọc, tự dịch trước rồi mới đối chiếu.
    const hideExVn=/hsk4-bai-\d+/.test(location.pathname);
    const exs=(v.exList||[{zh:v.ex_zh,py:v.ex_py,vn:v.ex_vn}]).map(function(e){
      const detail=hideExVn
        ? '<button type="button" class="vc-ex-vn-btn" data-action="toggle-ex-vn">👁 Xem pinyin &amp; nghĩa</button><div class="vc-ex-detail" hidden><div class="vc-ex-py">'+e.py+'</div><div class="vc-ex-vn">'+e.vn+'</div></div>'
        : '<div class="vc-ex-py">'+e.py+'</div><div class="vc-ex-vn">'+e.vn+'</div>';
      return '<div class="vc-ex-item"><div class="vc-ex-zh">'+e.zh+'</div>'+detail+'</div>';
    }).join('');
    const hzs=hzListHtml(v,vi);
    // O hinh cua tu: uu tien anh minh hoa (v.img), khong co thi dung emoji.
    // Anh loi (chua ve kip) se tu an di va emoji hien lai, nen khong bao gio vo o.
    const icon=v.img
      ? '<img class="vc-img" src="'+v.img+'" alt="'+v.vn+'" loading="lazy" decoding="async" data-loi="xoa">'+
        '<span class="vc-emoji is-fallback">'+v.em+'</span>'
      : '<span class="vc-emoji">'+v.em+'</span>';
    d.innerHTML='<div class="vc-icon'+(v.img?' has-img':'')+'"><span class="vc-num">'+v.n+'</span>'+icon+'</div>'+
      '<div class="vc-body">'+
      '<div class="vc-head">'+
        '<div class="vc-zh">'+v.zh+'</div>'+
        '<span class="vc-pos-badge" style="'+(posStyle[v.pos]||'')+'">'+v.pos+'</span>'+
      '</div>'+
      '<div class="vc-py">'+v.py+'</div>'+
      (v.hv?'<div class="vc-hv">Hán Việt: <b>'+v.hv+'</b></div>':'')+
      '<div class="vc-vn">→ <strong>'+v.vn+'</strong></div>'+
      '<div class="vc-ex"><div class="vc-ex-label">📝 Ví dụ mở rộng</div>'+exs+'</div>'+
      (hzs?'<div class="vc-hz"><div class="vc-ex-label">🀄 Hán tự ('+v.hanzi.length+' chữ)</div><div class="hz-panel open" id="hzp'+vi+'">'+hzs+'</div></div>':'')+
      '</div>';
    d.querySelector('.vc-icon').onclick=function(){d.classList.toggle('flipped');};
    d.querySelector('.vc-py').onclick=function(){d.classList.toggle('flipped');};
    g.appendChild(d);
  });
  observeHzBoxes(g);
}
// ══════════════════════════════════════════
// STROKE ORDER WRITER (HanziWriter, tuỳ chọn — chỉ hoạt động khi
// trang có nạp /js/vendor/hanzi-writer.min.js + STROKE_DATA riêng của bài)
// ══════════════════════════════════════════
const hzWriters={};
const hzQuizTok={};
// Nap tre: trang bai khong con the <script> hanzi-writer + -strokes.js (~30-60KB)
// ma chi khai bao <meta name="hz-strokes" content="/js/...-strokes.js?v=...">.
// Hai file chi duoc tai khi o chu Han dau tien lot vao man hinh (mo the tu vung)
// hoac khi bam "Luyen viet" — hoc sinh chi lam bai tap thi khong ton byte nao.
const HZ_STROKES_URL=(function(){
  const m=document.querySelector('meta[name="hz-strokes"]');
  return m?m.getAttribute('content'):'';
})();
let hzNapP=null;
function hzSan(){ return typeof HanziWriter!=='undefined'&&typeof STROKE_DATA!=='undefined'; }
function hzNapScript(src){
  return new Promise(function(ok,loi){
    const s=document.createElement('script');
    s.src=src; s.onload=ok; s.onerror=loi;
    document.head.appendChild(s);
  });
}
function hzNap(){
  if(hzSan()) return Promise.resolve(true);
  if(!HZ_STROKES_URL) return Promise.resolve(false);
  if(!hzNapP){
    hzNapP=Promise.all([
      typeof HanziWriter!=='undefined'?null:hzNapScript('/js/vendor/hanzi-writer.min.js'),
      typeof STROKE_DATA!=='undefined'?null:hzNapScript(HZ_STROKES_URL)
    ]).then(function(){ hzGoNutThieu(); return hzSan(); },function(){
      hzNapP=null;   // mat mang: lan sau mo the se thu lai
      return false;
    });
  }
  return hzNapP;
}
// Nap xong: chu nao khong co du lieu net thi go nut "Luyen viet" + cham bo thu
function hzGoNutThieu(){
  if(!hzSan()) return;
  document.querySelectorAll('.hz-writer-box').forEach(function(el){
    const fb=el.querySelector('.hz-fallback');
    if(!fb||STROKE_DATA[fb.textContent]) return;
    const item=el.closest('.hz-item');
    if(!item) return;
    item.querySelectorAll('.hz-quiz-btn,.hz-rad-dot').forEach(function(x){ x.remove(); });
  });
}
function hzHien(el){
  if(hzSan()){ showHzWriter(el); return; }
  hzNap().then(function(ok){ if(ok&&el.isConnected&&el.dataset.hzVis==='1') showHzWriter(el); });
}
// Net chu tu chay khi o chu hien tren man hinh (the tu vung da lat), tam dung khi khuat
function observeHzBoxes(root){
  if(!hzSan()&&!HZ_STROKES_URL) return;
  const boxes=root.querySelectorAll('.hz-writer-box');
  if(typeof IntersectionObserver==='undefined'){
    boxes.forEach(function(el){ el.dataset.hzVis='1'; hzHien(el); });
    return;
  }
  const io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      en.target.dataset.hzVis=en.isIntersecting?'1':'';
      if(en.isIntersecting) hzHien(en.target);
      else hideHzWriter(en.target);
    });
  },{rootMargin:'120px 0px'});
  boxes.forEach(function(el){ io.observe(el); });
}
function hideHzWriter(el){
  const key=el.id.replace('hzw','');
  if(hzWriters[key]&&!hzQuizTok[key]) hzWriters[key].pauseAnimation();
}
function showHzWriter(el){
  const key=el.id.replace('hzw','');
  if(hzWriters[key]){ if(!hzQuizTok[key]) hzWriters[key].resumeAnimation(); return; }
  const parts=key.split('_');
  const v=vocabData[parseInt(parts[0],10)];
  const h=v&&v.hanzi&&v.hanzi[parseInt(parts[1],10)];
  const charData=h&&STROKE_DATA[h.c];
  if(!charData) return;
  el.innerHTML='';
  hzWriters[key]=HanziWriter.create(el,h.c,{
    width:118,height:118,padding:6,
    showOutline:true,
    strokeAnimationSpeed:1,
    delayBetweenStrokes:280,
    delayBetweenLoops:1600,
    strokeColor:'#201e1c',
    radicalColor:'#d8202e',
    outlineColor:'#dde3ea',
    charDataLoader:function(){return charData;}
  });
  hzWriters[key].loopCharacterAnimation();
}
function hzQuiz(vi,hi){
  const w=hzWriters[vi+'_'+hi];
  const fb=document.getElementById('hzfb'+vi+'_'+hi);
  if(!w&&!hzSan()&&HZ_STROKES_URL){
    // Net chu chua tai xong (nap tre) — tai roi ve o chu, xong moi bat dau luyen
    if(fb)fb.textContent='⏳ Đang tải nét chữ...';
    hzNap().then(function(ok){
      const box=document.getElementById('hzw'+vi+'_'+hi);
      if(ok&&box) showHzWriter(box);
      if(ok&&hzWriters[vi+'_'+hi]) hzQuiz(vi,hi);
      else if(fb) fb.textContent=ok?'Chữ này chưa có dữ liệu để luyện viết.':'Chưa tải được nét chữ, kiểm tra mạng rồi thử lại nhé.';
    });
    return;
  }
  if(!w){ if(fb)fb.textContent='Chữ này chưa có dữ liệu để luyện viết.'; return; }
  const key=vi+'_'+hi;
  const tok=(hzQuizTok[key]||0)+1;
  hzQuizTok[key]=tok;
  if(fb)fb.textContent='✏️ Hãy vẽ từng nét vào ô trên nhé!';
  w.quiz({
    onMistake:function(){ if(fb)fb.textContent='❌ Chưa đúng nét, thử lại nhé!'; },
    onCorrectStroke:function(){ if(fb)fb.textContent='✅ Đúng rồi! Vẽ tiếp nét sau...'; },
    onComplete:function(summary){
      if(fb)fb.textContent='🎉 Viết xong! (Sai '+summary.totalMistakes+' lần)';
      // viet xong thi net chu tu chay lai sau 2 giay
      setTimeout(function(){
        if(hzQuizTok[key]!==tok) return;
        hzQuizTok[key]=0;
        w.loopCharacterAnimation();
      },2000);
    }
  });
}
function filterVocab(lesson,btn){
  document.querySelectorAll('.lesson-tab').forEach(function(t){t.classList.remove('active');});
  btn.classList.add('active');
  document.querySelectorAll('.vocab-card').forEach(function(c){
    c.style.display=(lesson===0||parseInt(c.dataset.lesson)===lesson)?'':'none';
  });
}

// ══════════════════════════════════════════
// FLASH
// ══════════════════════════════════════════
let fIdx=0,fOrder=vocabData.map(function(_,i){return i;}),fFlip=false;
function updateFlash(){
  const v=vocabData[fOrder[fIdx]];
  const fem=document.getElementById('ff-em');
  fem.innerHTML=v.img
    ? '<img class="f-img" src="'+v.img+'" alt="'+v.vn+'" loading="lazy" decoding="async" data-loi="em" data-em="'+v.em+'">'
    : v.em;
  document.getElementById('ff-zh').textContent=v.zh;
  document.getElementById('ff-py').textContent=v.py;
  document.getElementById('fb-vn').textContent=v.vn;
  document.getElementById('fb-py').textContent=v.py;
  document.getElementById('fb-ex').textContent=v.ex_zh+' — '+v.ex_vn;
  document.getElementById('flash-ctr').textContent=(fIdx+1)+' / '+fOrder.length;
  document.getElementById('flash-card').classList.remove('flipped');
  fFlip=false;
}
function flipFlash(){fFlip=!fFlip;document.getElementById('flash-card').classList.toggle('flipped',fFlip);}
function flashNext(){fIdx=(fIdx+1)%fOrder.length;updateFlash();}
function flashPrev(){fIdx=(fIdx-1+fOrder.length)%fOrder.length;updateFlash();}
function shuffleFlash(){fOrder.sort(function(){return Math.random()-0.5;});fIdx=0;updateFlash();}

// ══════════════════════════════════════════
// DIALOGS
// ══════════════════════════════════════════
// Moi nguoi noi trong doan hoi thoai co mot mau + mot chu cai rieng (toi da 4 nguoi).
const spColors=[['sp1','bub1'],['sp2','bub2'],['sp3','bub3'],['sp4','bub4']];
const spLetters=['A','B','C','D'];
function buildDialogs(){
  const w=document.getElementById('dlg-wrap');
  w.innerHTML='';
  if(TQ_CHAT) w.classList.add('tq-chat');
  dialogData.forEach(function(d,di){
    const div=document.createElement('div');
    div.className='dlg-card'+(di===0?' active':'');
    div.id='dlg'+di;
    let h=(TQ_CHAT?tqCanh(d.scene):'<div class="dlg-scene">🎭 '+d.scene+'</div>')+(d.anh?'<img class="dlg-scene-anh" src="'+d.anh+'" alt="" loading="lazy">':'')+
      (AUDIO_BASE?('<div class="audio-box real-box">'+
      '<span class="a-label"><span class="a-ico">🎙️</span> Audio gốc giáo trình</span>'+
      '<audio class="real-audio" controls preload="none" src="'+AUDIO_BASE+'/dlg-'+(di+1)+'.mp3" data-loi="audio"></audio>'+
      '<div class="audio-hint">Nghe từng câu, lặp lại theo (shadowing) — nghe 2 lượt trước khi luyện nói.</div>'+
      '</div>'):'');
    // YCT: che do "Tung cau" (tung-cau.js) — nut doi sang lai khi dang xem ca bai
    if(DLG_TC) h+='<button type="button" class="dlg-che-do" hidden>👆 Từng câu</button><div class="dlg-tc"></div>';
    // Doc theo cau (doc-cap.js): nut bat / tat + cho ve trinh doc
    if(d.lines&&d.lines.length) h+=dlgDcNutHtml()+'<div class="dlg-dc" hidden></div>';
    h+='<div class="dlg-full">';
    d.lines.forEach(function(l){
      // Kieu chat (bai co trucQuanData): nguoi thu 2, 4 o ben phai; con lai giu nhu cu
      const isR=TQ_CHAT&&!d.doan?l.sp%2===1:l.sp===1;
      const sc=spColors[l.sp]||spColors[0];
      h+='<div class="dlg-line'+(isR?' r':'')+'">'+
        // Giao trinh HSK 3.0 moi: d.nguoi[sp] = {ten, anh} -> mat nhan vat cat tu sach thay chu A/B
        ((d.nguoi&&d.nguoi[l.sp]&&d.nguoi[l.sp].anh)?'<div class="dlg-sp co-anh"><img src="'+d.nguoi[l.sp].anh+'" alt="">'+(d.nguoi[l.sp].ten||'')+'</div>':'<div class="dlg-sp '+sc[0]+'">'+(spLetters[l.sp]||'A')+'</div>')+
        // Cham vao bong bong (hoac loa nho) = nghe cau do
        '<div class="dlg-bub '+sc[1]+'" title="Bấm để nghe câu này">'+
        '<div class="dlg-zh">'+l.zh+miniSpeakBtn(String(l.zh).replace(/<[^>]*>/g,''))+'</div>'+
        '<div class="dlg-py">'+l.py+'</div>'+
        '<div class="dlg-vn">'+l.vn+'</div></div></div>';
    });
    h+='</div>';
    div.innerHTML=h;
    w.appendChild(div);
  });
  dlgGanLam(w);
  dlgDcGan(w);
  if(DLG_TC) dlgTcNap();
  if(AUDIO_BASE && !document.getElementById('dlg-extra-wrap')){
    let extraWrap=null,idx=1;
    (function tryNext(){
      if(idx>20) return;
      fetch(AUDIO_BASE+'/extra-'+idx+'.mp3',{method:'HEAD'}).then(function(r){
        const ct=r&&r.headers.get('content-type')||'';
        if(r&&r.ok&&/audio/i.test(ct)){
          if(!extraWrap){
            w.insertAdjacentHTML('afterend','<div id="dlg-extra-wrap"></div>');
            extraWrap=document.getElementById('dlg-extra-wrap');
          }
          extraWrap.insertAdjacentHTML('beforeend',
            '<div class="audio-box real-box">'+
            '<span class="a-label"><span class="a-ico">🎧</span> Đoạn nghe bổ sung '+idx+' (giáo trình gốc)</span>'+
            '<audio class="real-audio" controls preload="none" src="'+AUDIO_BASE+'/extra-'+idx+'.mp3"></audio>'+
            '</div>');
          idx++;
          tryNext();
        }
      }).catch(function(){});
    })();
  }
}
// Boi canh hoi thoai kieu chat: '中文 · tiếng Việt' -> tieng Viet in to, tieng Trung in nho
function tqCanh(scene){
  var t=String(scene||''),i=t.indexOf(' · ');
  if(i<0) return '<div class="tq-canh"><span class="tq-canh-vn">🎭 '+t+'</span></div>';
  return '<div class="tq-canh"><span class="tq-canh-vn">🎭 '+t.slice(i+3)+'</span><span class="tq-canh-zh" lang="zh">'+t.slice(0,i)+'</span></div>';
}
function showDlg(i,btn){
  document.querySelectorAll('.dlg-card').forEach(function(c){c.classList.remove('active');});
  document.querySelectorAll('.dlg-tb').forEach(function(b){b.classList.remove('active');});
  document.getElementById('dlg'+i).classList.add('active');
  if(!btn) btn=document.querySelector('.dlg-tb[data-idx="'+i+'"]');
  if(btn) btn.classList.add('active');
  dlgDcDungHet();
  markDlgViewed(i);
  dlgTcDocCau(i);
}
// ── Hoan thanh phan Hoi thoai (page-dialog) — 2026-12-16 ──
// Xong khi em (a) da LAM voi it nhat 1 doan: nghe audio / bam nghe 1 cau / doc toi cau cuoi
// (cuon xuong het doan, hoac Tiep toi cau cuoi o che do Tung cau), VA (b) da mo it nhat nua
// so doan (lam tron len; bai 1–2 doan thi ca bai). Van giu cach cu: mo het cac doan (tu 2 doan
// tro len) cung tinh xong. Chi mo trang thi KHONG tinh.
var dlgViewed={},dlgLam={},dlgDaGhi=false;
function dlgCanMo(n){return n<=2?n:Math.ceil(n/2);}
function markDlgViewed(i){
  if(typeof dialogData==='undefined')return;
  dlgViewed[i]=true;
  dlgKiemXong();
}
function markDlgLam(i){
  if(typeof dialogData==='undefined'||!(i>=0))return;
  dlgLam[i]=true;dlgViewed[i]=true;
  dlgKiemXong();
}
function dlgKiemXong(){
  if(dlgDaGhi)return;
  var n=dialogData.length,mo=Object.keys(dlgViewed).length,lam=Object.keys(dlgLam).length;
  if((lam>=1&&mo>=dlgCanMo(n))||(n>=2&&mo>=n)){dlgDaGhi=true;savePageScore('dialog',{done:true});}
}
function dlgSoDoan(el){var c=el&&el.closest&&el.closest('.dlg-card');return c?parseInt(c.id.slice(3),10):-1;}
// Dau hieu "co lam": phat audio goc, bam loa / bong bong de nghe, cuon toi cau cuoi cua doan
var dlgCuon={tay:0,cuoiAn:{}};
function dlgGanLam(w){
  if(w._dlgLam)return;
  w._dlgLam=true;
  w.addEventListener('play',function(e){markDlgLam(dlgSoDoan(e.target));},true);
  w.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('.dlg-che-do')){dlgTcDoi(true);return;}
    if(t.closest('.speak-mini')){markDlgLam(dlgSoDoan(t));return;}
    var bub=t.closest('.dlg-full .dlg-bub');
    if(!bub||t.closest('.dlg-py,button,a,audio'))return;
    var nut=bub.querySelector('.speak-mini');
    if(nut)speakZh(nut.getAttribute('data-text'));
    markDlgLam(dlgSoDoan(bub));
  });
  // Cuon toi cau cuoi: chi tinh khi chinh em cuon (cau cuoi luc mo doan con nam duoi man hinh)
  function tay(){dlgCuon.tay=Date.now();}
  ['wheel','touchmove','keydown'].forEach(function(ev){window.addEventListener(ev,tay,{passive:true});});
  var cho=false;
  window.addEventListener('scroll',function(){
    if(cho)return;cho=true;
    setTimeout(function(){
      cho=false;
      if(Date.now()-dlgCuon.tay>1500)return;
      var sec=document.getElementById('dialog');
      if(!sec||!sec.classList.contains('active'))return;
      var card=w.querySelector('.dlg-card.active');
      if(!card||card.classList.contains('tc-bat'))return;
      var i=dlgSoDoan(card);
      if(!dlgCuon.cuoiAn[i]||dlgLam[i])return;
      var ls=card.querySelectorAll('.dlg-full .dlg-line'),cuoi=ls[ls.length-1];
      if(!cuoi)return;
      var r=cuoi.getBoundingClientRect();
      if(r.bottom>0&&r.bottom<=window.innerHeight)markDlgLam(i);
    },120);
  },{passive:true});
}
// Luc mo 1 doan: cau cuoi co nam duoi man hinh khong (co thi cuon toi do moi la "doc het")
function dlgDanhDauCuoi(i){
  var card=document.getElementById('dlg'+i);
  if(!card)return;
  var ls=card.querySelectorAll('.dlg-full .dlg-line'),cuoi=ls[ls.length-1];
  if(cuoi&&!dlgCuon.cuoiAn[i])dlgCuon.cuoiAn[i]=cuoi.getBoundingClientRect().top>window.innerHeight;
}

// ── YCT: che do "Tung cau" (public/js/tung-cau.js + css/tung-cau.css, cung ?v= voi file nay) ──
var DLG_TC=/\/yct-bai-\d+\.html/.test(location.pathname);
var dlgTc=[];
var DLG_NV=[['gau-truc','Gấu Trúc'],['cao','Cáo'],['ho','Hổ'],['ca-heo','Cá Heo']];
function dlgTcBat(){return !!(window.TungCau&&window.TungCau.bat());}
function dlgTcNap(){
  if(window.TungCau){dlgTcDung();return;}
  var q=LE_V?'?v='+LE_V:'';
  lnNapTep('/css/tung-cau.css'+q,true).catch(function(){});
  lnNapTep('/js/tung-cau.js'+q).then(dlgTcDung).catch(function(){});
}
// Em vua bam (con trong luc thao tac) thi moi tu doc — mo trang bang #hash khong tu phat tieng
function dlgTcCoBam(){var u=navigator.userActivation;return u?!!u.isActive:true;}
function dlgTcGan(i,li,doc){
  var d=dialogData[i],hop=document.querySelector('#dlg'+i+' .dlg-tc');
  if(!d||!hop||!window.TungCau)return;
  if(dlgTc[i])dlgTc[i].huy();
  dlgTc[i]=window.TungCau.mount(hop,{
    lines:d.lines,li:li||0,tuDoc:!!doc,
    nutCuoi:i<dialogData.length-1?'Đoạn sau':'Xong bài',
    ten:function(sp){var n=d.nguoi&&d.nguoi[sp];return n&&n.ten?n.ten:DLG_NV[sp%4][1];},
    avatar:function(sp){
      var n=d.nguoi&&d.nguoi[sp];
      return n&&n.anh?'<img class="tc-anh-that" src="'+n.anh+'" alt="" draggable="false">'
        :'<img class="nv-anh nv-thu" src="/images/game/lop-team-'+DLG_NV[sp%4][0]+'.svg" alt="" draggable="false">';
    },
    say:speakZh,
    onLine:function(k,n){if(k===n-1)markDlgLam(i);},
    onNghe:function(){markDlgLam(i);},
    onCa:function(){dlgTcDoi(false);},
    onEnd:function(){
      markDlgLam(i);
      if(i<dialogData.length-1){
        showDlg(i+1);
        var c=document.getElementById('dlg'+(i+1));
        if(c&&c.scrollIntoView)c.scrollIntoView({block:'nearest',behavior:'smooth'});
        return;
      }
      hop.innerHTML='<div class="tc"><div class="tc-het"><b>🎉 Con đã nghe hết '+(dialogData.length>1?'cả '+dialogData.length+' đoạn':'cả bài')+'!</b>'+
        '<div class="tc-nut"><button type="button" class="tc-tiep" data-tc="sau">Sang bước tiếp <span aria-hidden="true">→</span></button>'+
        '<button type="button" class="tc-nghe" data-tc="lai">↺ Nghe lại từ đầu</button></div></div></div>';
      hop.querySelector('[data-tc="sau"]').addEventListener('click',lnSangBuocSau);
      hop.querySelector('[data-tc="lai"]').addEventListener('click',function(){
        dlgTcGan(i,0,false);
        if(dialogData.length>1){dlgTcGan(0,0,false);showDlg(0);}else dlgTcDocCau(0);
      });
    }
  });
}
function dlgTcDung(){
  if(!window.TungCau)return;
  dialogData.forEach(function(_,i){dlgTcGan(i,0,false);});
  document.querySelectorAll('#dlg-wrap .dlg-che-do').forEach(function(x){x.hidden=false;});
  dlgTcDoi(dlgTcBat(),true);
}
// Bat / tat che do Tung cau cho moi doan (nho lua chon trong hyv_tung_cau)
function dlgTcDoi(bat,dauTien){
  if(!window.TungCau)return;
  if(!dauTien)window.TungCau.datBat(bat);
  document.querySelectorAll('#dlg-wrap .dlg-card').forEach(function(c){c.classList.toggle('tc-bat',bat);});
  if(window.speechSynthesis)window.speechSynthesis.cancel();
  var a=document.querySelector('#dlg-wrap .dlg-card.active');
  if(!a)return;
  var i=dlgSoDoan(a);
  if(bat){if(!dauTien)dlgTcDocCau(i);}
  else{dlgCuon.cuoiAn[i]=false;dlgDanhDauCuoi(i);}
}
// Mo 1 doan: che do Tung cau -> doc cau dang hien (neu em vua bam); xem ca bai -> ghi cau cuoi con an khong
function dlgTcDocCau(i){
  var c=document.getElementById('dlg'+i);
  if(c&&c.classList.contains('tc-bat')&&dlgTc[i]){
    var sec=document.getElementById('dialog');
    if(sec&&sec.classList.contains('active')&&dlgTcCoBam())speakZh((c.querySelector('.tc-zh')||{}).textContent||'');
  }else dlgDanhDauCuoi(i);
}

// ── Doc theo cau (public/js/doc-cap.js + css/doc-cap.css, cung ?v= voi file nay) — 2026-12-24 ──
// Nut "Đọc theo câu" o moi doan Bai khoa / Hoi thoai: bat thi thay bong bong bang trinh doc dung chung
// voi trang chu va /truyen: to cau dang doc, toc do 0,5–1,5× (hyv_doc_toc), pinyin Luon hien / Chi tu kho / An
// (hyv_py_doc), cham tu xem nghia + "+ Sổ từ" (so-tu.js), the cuoi "Em vừa gặp N từ mới · M từ đã biết".
// Lua chon nho o hyv_doc_bai ('1' = bat, ap cho moi doan, moi bai). Tat -> bong bong cu nhu truoc
// (pinyin mo dan theo PinyinCheDo / hyv_py_bai giu nguyen). Doan co file mp3 goc: "Nghe cả bài" phat file
// do (to cau uoc luong), khong co thi giong may doc tung cau.
var DLG_DC_KHOA='hyv_doc_bai',dlgDc=[],dlgDcNapP=null;
function dlgDcMuon(){try{return localStorage.getItem(DLG_DC_KHOA)==='1';}catch(e){return false;}}
function dlgDcNutHtml(){
  var bat=dlgDcMuon();
  return '<div class="dlg-dc-hang"><button type="button" class="dlg-dc-nut" data-dc-bat aria-pressed="'+bat+'">'+
    (bat?'<span aria-hidden="true">💬</span> Xem kiểu bong bóng':'<span aria-hidden="true">📖</span> Đọc theo câu')+'</button>'+
    (bat?'':'<span class="dlg-dc-meo">tô câu đang đọc · chỉnh tốc độ · chạm từ xem nghĩa</span>')+'</div>';
}
function dlgDcNap(){
  if(window.DocCap) return Promise.resolve();
  if(!dlgDcNapP){
    var q=LE_V?'?v='+LE_V:'';
    // Sổ từ (nut "+ Sổ từ" trong o nghia): khong can doi, doc-cap.js tu an nut khi chua co SoTu
    if(!window.SoTu&&!document.querySelector('script[src*="/js/so-tu.js"]')){
      lnNapTep('/css/so-tu.css'+q,true).catch(function(){});
      lnNapTep('/js/so-tu.js'+q).catch(function(){});
    }
    dlgDcNapP=Promise.all([
      lnNapTep('/css/doc-cap.css'+q,true).catch(function(){}),
      lnNapTep('/js/doc-cap.js'+q)
    ]).catch(function(){dlgDcNapP=null;});
  }
  return dlgDcNapP;
}
function dlgDcSach(s){return String(s==null?'':s).replace(/<[^>]*>/g,'').trim();}
// Tu dien cho trinh doc: tu moi cua bai (On tap + Sổ từ do doc-cap.js tu them)
function dlgDcTu(){
  return (typeof vocabData!=='undefined'&&vocabData?vocabData:[]).filter(function(v){return v&&v.zh;})
    .map(function(v){return {zh:dlgDcSach(v.zh),py:dlgDcSach(v.py),vn:dlgDcSach(v.vn),hv:dlgDcSach(v.hv)};});
}
function dlgDcCap(){var m=location.pathname.match(/\/(?:([a-z0-9]+)-)?bai-\d+\.html/);return m?(m[1]||'hsk2'):'';}
function dlgDcVe(i){
  var d=dialogData[i],card=document.getElementById('dlg'+i),hop=card&&card.querySelector('.dlg-dc');
  if(!d||!hop||!window.DocCap||dlgDc[i])return;
  hop.innerHTML='<div class="dlg-dc-phat-hang"><button type="button" class="dc-nut is-chinh" data-dc-phat></button>'+
    '<span class="dlg-dc-goi-y">Chạm 🔊 để nghe từng câu · chạm một từ để xem nghĩa</span></div><div class="dlg-dc-ke"></div>';
  var nut=hop.querySelector('[data-dc-phat]');
  function veNut(chay){nut.innerHTML=chay?'<span aria-hidden="true">⏸</span> Dừng':'<span aria-hidden="true">▶</span> Nghe cả bài';}
  veNut(false);
  var tuBai=dlgDcTu().map(function(v){return v.zh;});
  dlgDc[i]=window.DocCap.ke(hop.querySelector('.dlg-dc-ke'),{
    dong:d.lines.map(function(l){return {zh:dlgDcSach(l.zh),py:dlgDcSach(l.py),vn:dlgDcSach(l.vn),sp:l.sp||0};}),
    cap:location.pathname,capDoc:dlgDcCap(),url:location.pathname,che:'doc',cuoi:true,
    tu:dlgDcTu(),tuBai:tuBai,
    // file mp3 goc cua doan (neu co) — hideDialogAudioIfMissing go hop audio khi file khong co
    audio:card.querySelector('.audio-box .real-audio'),
    tenVai:function(sp){var n=d.nguoi&&d.nguoi[sp];return n&&n.ten?n.ten:(spLetters[sp]||'A');},
    onPhat:function(){markDlgLam(i);},
    onHet:function(){markDlgLam(i);},
    onTrangThai:veNut
  });
  nut.addEventListener('click',function(){
    var k=dlgDc[i];if(!k)return;
    if(k.dangChay())k.dung();else{dlgDcDungHet(i);k.phat();}
  });
}
// Bat / tat trinh doc cho moi doan
function dlgDcDoi(bat){
  try{localStorage.setItem(DLG_DC_KHOA,bat?'1':'0');}catch(e){}
  dlgDcDungHet();
  var w=document.getElementById('dlg-wrap');
  if(!w)return;
  w.querySelectorAll('.dlg-dc-hang').forEach(function(h){h.outerHTML=dlgDcNutHtml();});
  if(!bat){
    w.querySelectorAll('.dlg-card').forEach(function(c){c.classList.remove('dc-bat');var h=c.querySelector('.dlg-dc');if(h)h.hidden=true;});
    if(window.DocCap)window.DocCap.dongTu(false);
    return;
  }
  w.querySelectorAll('.dlg-dc-nut').forEach(function(b){b.disabled=true;});
  dlgDcNap().then(function(){
    w.querySelectorAll('.dlg-dc-nut').forEach(function(b){b.disabled=false;});
    if(!window.DocCap||!dlgDcMuon()){
      if(!window.DocCap){try{localStorage.setItem(DLG_DC_KHOA,'0');}catch(e){}w.querySelectorAll('.dlg-dc-hang').forEach(function(h){h.outerHTML=dlgDcNutHtml();});}
      return;
    }
    dialogData.forEach(function(_,i){
      var c=document.getElementById('dlg'+i),h=c&&c.querySelector('.dlg-dc');
      if(!h)return;
      dlgDcVe(i);
      h.hidden=false;
      c.classList.add('dc-bat');
    });
  });
}
// Ngung doc o moi doan (tru doan tru)
function dlgDcDungHet(tru){
  dlgDc.forEach(function(k,i){if(k&&i!==tru&&k.dangChay())k.dung();});
}
function dlgDcGan(w){
  if(w._dlgDc)return;
  w._dlgDc=true;
  w.addEventListener('click',function(e){
    var b=e.target.closest('[data-dc-bat]');
    if(b)dlgDcDoi(b.getAttribute('aria-pressed')!=='true');
  });
  // Lan truoc em da chon doc theo cau -> mo lai luon
  if(dlgDcMuon())dlgDcDoi(true);
}

// ══════════════════════════════════════════
// GOI Y AN MAC DINH
// Nhieu goi y tieng Viet chinh la nghia cua tu can dien ("(có)", "(đừng)") hoac
// goi ten chuc nang ngu phap (的/地/得, 了/着/过) — hien san thi lo dap an.
// -> an sau nut "💡 Gợi ý", hoc sinh bam moi hien.
// ══════════════════════════════════════════
function hintBtnHtml(hint){
  if(!hint) return '';
  return '<span class="hint-wrap"><button type="button" class="hint-btn" data-action="toggle-hint" aria-expanded="false">💡 Gợi ý</button>'+
    '<span class="hint-text" hidden>'+hint+'</span></span>';
}
// Cau trac nghiem dang "你家＿＿几口人？(có)": tach goi y trong ngoac o cuoi cau
function tachGoiY(text){
  const s=String(text||'');
  const m=s.match(/\s*[（(]([^（）()]*[A-Za-zÀ-ỹ][^（）()]*)[）)]\s*$/);
  if(!m||!/＿|_{2,}/.test(s.slice(0,m.index))) return {q:s,hint:''};
  return {q:s.slice(0,m.index),hint:'('+m[1]+')'};
}
// Giai thich cua 1 cau (exp / why / giai) — chuoi rong neu khong co
function giaiThich(q){
  if(!q) return '';
  const s=q.exp||q.why||q.giai||'';
  return typeof s==='string'?s.trim():'';
}
// Ban ngan khi tra loi dung: cau dau tien cua loi giai (toi da ~110 ky tu)
function giaiThichNgan(s){
  const m=String(s).match(/^[\s\S]*?[.!?。！？](?=\s|$)/);
  let t=m&&m[0].length>=12?m[0]:String(s);
  if(t.length>110) t=t.slice(0,108).replace(/\s+\S*$/,'')+'…';
  return t;
}
// Them dong "💡 giai thich" duoi phan phan hoi (sai: day du; dung: ban ngan)
function themGiaiThich(fb,q,dung){
  const s=giaiThich(q);
  if(!fb||!s) return;
  const d=document.createElement('div');
  d.className='q-exp'+(dung?' is-ngan':'');
  d.textContent='💡 '+(dung?giaiThichNgan(s):s);
  fb.appendChild(d);
}
function anGoiY(scope){
  (scope||document).querySelectorAll('.hint-text').forEach(function(t){ t.hidden=true; });
  (scope||document).querySelectorAll('.hint-btn').forEach(function(b){ b.setAttribute('aria-expanded','false'); b.classList.remove('open'); });
}

// ══ THẺ ÔN LẠI TẠI CHỖ — public/js/the-on-lai.js (+ css/the-on-lai.css), cùng ?v= với file này ══
// Làm SAI một câu luyện tập -> dưới phần phản hồi hiện thẻ thu gọn cho từ / điểm ngữ pháp câu đó
// đang hỏi (lấy từ vocabData + thẻ ngữ pháp của chính trang). Không đổi điểm, sao hay luồng bài.
// Thẻ ngữ pháp gốc bị widgets.js thay bằng giao diện "ví dụ trước" khi DOMContentLoaded -> chụp lại ngay.
var olNguPhapGoc=(function(){var s=document.getElementById('grammar');return s?s.cloneNode(true):null;})();
var olBo=null;
function olCaiDat(){
  if(!window.TheOnLai) return;
  TheOnLai.noi=function(t){speakZh(t);};
  if(document.getElementById('grammar')) TheOnLai.moNguPhap=function(i){
    showTab('grammar');
    var el=document.querySelector('#grammar .gd-point[data-gd="'+i+'"]')||document.querySelectorAll('#grammar .grammar-card')[i]||document.getElementById('grammar');
    window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+window.scrollY-100),behavior:'smooth'}); // chừa thanh lộ trình dính trên cùng
  };
}
(function(){
  var q=LE_V?'?v='+LE_V:'';
  if(!document.querySelector('link[href*="/css/the-on-lai.css"]')){
    var l=document.createElement('link');l.rel='stylesheet';l.href='/css/the-on-lai.css'+q;document.head.appendChild(l);
  }
  if(window.TheOnLai){olCaiDat();return;}
  var s=document.createElement('script');s.src='/js/the-on-lai.js'+q;s.onload=olCaiDat;
  document.head.appendChild(s);
})();
// kieu: fill | sort | mc | errfix | match (TheOnLai.info) — hoặc truyền thẳng info {focus, full, exp, loai}
function themOnLai(fb,kieu,q,them){
  if(!fb||!window.TheOnLai) return;
  if(!olBo) olBo=TheOnLai.tao({vocab:typeof vocabData!=='undefined'?vocabData:[],grammar:TheOnLai.docNguPhap(olNguPhapGoc)});
  var info=typeof kieu==='string'?(TheOnLai.info[kieu]?TheOnLai.info[kieu](q,them):null):kieu;
  if(info) olBo.gan(fb,info);
}

// ══════════════════════════════════════════
// FILL BLANK
// ══════════════════════════════════════════
function buildFill(){
  const l=document.getElementById('fill-list');
  l.innerHTML='';
  fillData.forEach(function(q,i){
    l.innerHTML+='<div class="quiz-card" id="fq'+i+'">'+
      '<div class="q-text"><span class="q-num">'+(i+1)+'</span>'+
      '<span>'+q.pre+'</span>'+
      '<input class="q-inp" id="fi'+i+'" type="text" placeholder="___">'+
      '<span>'+q.post+'</span></div>'+
      (q.hint?'<div class="q-hint">'+hintBtnHtml(q.hint)+'</div>':'')+
      '<div class="q-fb" id="ff'+i+'"></div></div>';
  });
}
function checkFill(){
  let ok=0;
  fillData.forEach(function(q,i){
    const inp=document.getElementById('fi'+i),card=document.getElementById('fq'+i),fb=document.getElementById('ff'+i);
    const v=inp.value.trim().replace(/\s+/g,''),a=q.ans.replace(/\s+/g,'');
    const c=v===a;
    card.className='quiz-card '+(c?'ok':'err');
    inp.className='q-inp '+(c?'ok':'err');
    fb.className='q-fb '+(c?'ok':'err');
    fb.textContent=c?'✓ Đúng rồi!':'✗ Đáp án：「'+q.ans+'」';
    themGiaiThich(fb,q,c);
    if(!c) themOnLai(fb,'fill',q);
    if(c){ok++;starAnswer('fill|'+i);}
  });
  const pct=Math.round(ok/fillData.length*100);
  const sb=document.getElementById('fill-score');sb.style.display='flex';
  document.getElementById('fill-sn').textContent=ok+'/'+fillData.length;
  document.getElementById('fill-sm').textContent=pct===100?'🎉 Hoàn hảo!':pct>=70?'👍 Làm tốt!':'💪 Thử lại nhé!';
  document.getElementById('fill-prog').style.width=pct+'%';
  window.exerciseScores.fill={correct:ok,total:fillData.length};
}
function resetFill(){
  fillData.forEach(function(_,i){
    document.getElementById('fi'+i).value='';
    document.getElementById('fi'+i).className='q-inp';
    document.getElementById('fq'+i).className='quiz-card';
    document.getElementById('ff'+i).className='q-fb';
  });
  anGoiY(document.getElementById('fill-list'));
  document.getElementById('fill-score').style.display='none';
  document.getElementById('fill-prog').style.width='0%';
}

// ══════════════════════════════════════════
// SORT
// ══════════════════════════════════════════
let sortState=[];
function buildSort(){
  const l=document.getElementById('sort-list');
  l.innerHTML='';sortState=[];
  sortData.forEach(function(s,i){
    const sh=[...s.words].sort(function(){return Math.random()-0.5;});
    sortState[i]={placed:[],words:sh};
    const chips=sh.map(function(w,j){
      const isPunc=/^[。！？，、；：]$/.test(w);
      return '<span class="w-chip'+(isPunc?' punc-chip':'')+'" id="wc'+i+'_'+j+'" data-action="place-word" data-si="'+i+'" data-wi="'+j+'" data-word="'+w+'">'+w+'</span>';
    }).join('');
    l.innerHTML+='<div class="sort-q">'+
      '<div class="sort-lbl">'+miniSpeakBtn(s.audio)+' <span>Nhấn nút loa để nghe câu cần sắp xếp</span></div>'+
      '<div class="word-bank" id="wb'+i+'">'+chips+'</div>'+
      '<div class="ans-zone" id="az'+i+'"></div>'+
      '<div class="q-fb" id="sf'+i+'"></div></div>';
  });
}
function placeW(si,wi,word){
  const chip=document.getElementById('wc'+si+'_'+wi);
  if(chip.classList.contains('used'))return;
  chip.classList.add('used');
  sortState[si].placed.push({wi:wi,word:word});
  const az=document.getElementById('az'+si);
  const pc=document.createElement('span');
  pc.className='p-chip'+(/^[。！？，、；：]$/.test(word)?' punc-pchip':'');pc.textContent=word;
  pc.onclick=function(){
    sortState[si].placed=sortState[si].placed.filter(function(p){return p.wi!==wi;});
    pc.remove();chip.classList.remove('used');
    document.getElementById('az'+si).classList.remove('ok-z','err-z');
    document.getElementById('sf'+si).className='q-fb';
  };
  az.appendChild(pc);
}
function checkSort(){
  let ok=0;
  sortData.forEach(function(s,i){
    const placed=sortState[i].placed.map(function(p){return p.word;}).join('');
    const c=window.XepCau?XepCau.dung(placed,s.ans,s.words,s.alt):(placed===s.ans||(s.alt||[]).indexOf(placed)>=0);
    const az=document.getElementById('az'+i),fb=document.getElementById('sf'+i);
    az.classList.remove('ok-z','err-z');az.classList.add(c?'ok-z':'err-z');
    fb.className='q-fb '+(c?'ok':'err');
    fb.textContent=c?'✓ Đúng!':'✗ Đáp án：「'+s.ans+'」';
    if(!c) themOnLai(fb,'sort',s);
    if(c){ok++;starAnswer('sort|'+i);}
  });
  const pct=Math.round(ok/sortData.length*100);
  const sb=document.getElementById('sort-score');sb.style.display='flex';
  document.getElementById('sort-sn').textContent=ok+'/'+sortData.length;
  document.getElementById('sort-sm').textContent=pct===100?'🎉 Xuất sắc!':pct>=60?'👍 Làm tốt!':'💪 Xem lại và thử lại!';
  window.exerciseScores.sort={correct:ok,total:sortData.length};
}
function resetSort(){
  document.getElementById('sort-score').style.display='none';
  buildSort();
}

// ══════════════════════════════════════════
// MATCH
// ══════════════════════════════════════════
let mSel=null,mDone=new Set(),mOrder=[];
// Co chu theo do dai: o ngan chu rat to, o dai vua phai
function mSizeClass(text){
  const len=Array.from(String(text)).length;
  return len<=6?' m-sz-lg':(len<=14?' m-sz-md':' m-sz-sm');
}
function buildMatch(){
  const lEl=document.getElementById('m-left'),rEl=document.getElementById('m-right');
  lEl.innerHTML='';rEl.innerHTML='';
  mOrder=matchData.map(function(_,i){return i;}).sort(function(){return Math.random()-0.5;});
  matchData.forEach(function(p,i){
    const d=document.createElement('div');
    d.className='m-item'+mSizeClass(p.left);d.id='ml'+i;
    d.textContent=p.left;d.onclick=function(){mClickL(i);};
    lEl.appendChild(d);
  });
  mOrder.forEach(function(ri){
    const d=document.createElement('div');
    d.className='m-item'+mSizeClass(matchData[ri].right);d.id='mr'+ri;
    d.textContent=matchData[ri].right;d.onclick=function(){mClickR(ri);};
    rEl.appendChild(d);
  });
}
function mClickL(i){
  if(mDone.has('L'+i))return;
  document.querySelectorAll('#m-left .m-item').forEach(function(e){e.classList.remove('sel');});
  mSel=i;document.getElementById('ml'+i).classList.add('sel');
  document.getElementById('m-fb').textContent='';
}
function mClickR(i){
  if(mSel===null){document.getElementById('m-fb').innerHTML='<span style="color:var(--warm)">← Chọn vế trái trước</span>';return;}
  if(mDone.has('R'+i))return;
  let c=mSel===i;
  // Cap trung chu (vd 下雨 / 下雪 co 2 o "下"): ghep dung noi dung thi van tinh dung —
  // doi vai 2 o trai de cap con lai van khop.
  if(!c&&!mDone.has('L'+i)&&(matchData[mSel].left===matchData[i].left||matchData[mSel].right===matchData[i].right)){
    const ea=document.getElementById('ml'+mSel),eb=document.getElementById('ml'+i),a=mSel;
    ea.id='ml'+i;eb.id='ml'+a;
    ea.onclick=function(){mClickL(i);};eb.onclick=function(){mClickL(a);};
    mSel=i;c=true;
  }
  if(c){
    document.getElementById('ml'+mSel).classList.remove('sel');
    document.getElementById('ml'+mSel).classList.add('m-ok');
    document.getElementById('mr'+i).classList.add('m-ok');
    mDone.add('L'+mSel);mDone.add('R'+i);
    starAnswer('match|'+mSel);
    document.getElementById('m-fb').innerHTML='<span style="color:var(--green)">✓ Đúng rồi!</span>';
    window.exerciseScores.collocation={correct:mDone.size/2,total:matchData.length};
    if(mDone.size===matchData.length*2)setTimeout(function(){document.getElementById('m-fb').innerHTML='<span style="color:var(--sky-d);font-weight:700">🎉 Hoàn thành! Xuất sắc!</span>';},300);
  } else {
    document.getElementById('ml'+mSel).classList.remove('sel');
    const re=document.getElementById('mr'+i);
    re.classList.add('m-shake');
    document.getElementById('m-fb').innerHTML='<span style="color:var(--red)">✗ Chưa đúng, thử lại!</span>';
    themOnLai(document.getElementById('m-fb'),'match',matchData[mSel]);
    setTimeout(function(){re.classList.remove('m-shake');},350);
  }
  mSel=null;
}
function resetMatch(){
  document.getElementById('m-fb').textContent='';
  mSel=null;mDone=new Set();buildMatch();
}

// ══════════════════════════════════════════
// MULTIPLE CHOICE
// ══════════════════════════════════════════
let mcAns=[];
function buildMC(){
  mcAns=Array(mcData.length).fill(false);
  const l=document.getElementById('mc-list');
  l.innerHTML='';
  mcData.forEach(function(q,i){
    const opts=q.opts.map(function(o,j){return '<button class="q-opt" id="mo'+i+'_'+j+'" data-action="check-mc" data-qi="'+i+'" data-ci="'+j+'">'+o+'</button>';}).join('');
    const gy=tachGoiY(q.q);
    l.innerHTML+='<div class="quiz-card" id="mcq'+i+'">'+
      '<div class="q-text"><span class="q-num">'+(i+1)+'</span>'+gy.q+'</div>'+
      (gy.hint?'<div class="q-hint">'+hintBtnHtml(gy.hint)+'</div>':'')+
      '<div class="q-opts">'+opts+'</div>'+
      '<div class="q-fb" id="mf'+i+'"></div></div>';
  });
  document.getElementById('mc-score').style.display='none';
  document.getElementById('mc-prog').style.width='0%';
}
function checkMC(qi,chosen){
  if(mcAns[qi])return;mcAns[qi]=true;
  const q=mcData[qi],c=chosen===q.ans;
  if(c)starAnswer('mc|'+qi);
  const fb=document.getElementById('mf'+qi);
  q.opts.forEach(function(_,j){
    const b=document.getElementById('mo'+qi+'_'+j);
    b.style.pointerEvents='none';
    if(j===q.ans)b.classList.add('show-ok');
    else if(j===chosen&&!c)b.classList.add('sel-err');
  });
  fb.className='q-fb '+(c?'ok':'err');
  fb.textContent=c?'✓ Đúng rồi!':'✗ Đáp án：「'+q.opts[q.ans]+'」';
  themGiaiThich(fb,q,c);
  if(!c) themOnLai(fb,'mc',q);
  const done=mcAns.filter(Boolean).length;
  let okC=0;mcData.forEach(function(_,i){if(mcAns[i]&&document.getElementById('mf'+i).classList.contains('ok'))okC++;});
  const sb=document.getElementById('mc-score');sb.style.display='flex';
  document.getElementById('mc-sn').textContent=okC+'/'+done;
  document.getElementById('mc-sm').textContent=done===mcData.length?(okC>=9?'🎉 Xuất sắc!':okC>=7?'👍 Giỏi lắm!':'💪 Xem lại và thử lại!'):'Đã trả lời '+done+'/'+mcData.length+' câu';
  document.getElementById('mc-prog').style.width=(done/mcData.length*100)+'%';
  window.exerciseScores.mc={correct:okC,total:mcData.length,done:done};
}

// ══ LUYỆN NÓI — public/js/luyen-noi.js (+ doc-to.js chấm từng chữ, + css/luyen-noi.css) ══
// Nạp khi học sinh mở bước Luyện nói (showTab('speak')), cùng ?v= với file này.
// Một câu một lần: Nói theo mẫu (máy nghe, tô xanh/đỏ, 1–3 sao) → Tự trả lời.
// Không có nhận diện giọng nói / micro bị chặn -> ghi âm nghe lại hoặc tự đánh dấu.
// Xong từ 3 câu (bài ít hơn 3 câu thì tất cả) = xong bước (page-speak).
var lnNapP=null,lnInst=null;
function lnNapTep(url,css){
  return new Promise(function(ok,loi){
    var el;
    if(css){el=document.createElement('link');el.rel='stylesheet';el.href=url;}
    else{el=document.createElement('script');el.src=url;}
    el.onload=ok;el.onerror=loi;
    document.head.appendChild(el);
  });
}
function napLuyenNoi(){
  if(window.LuyenNoi&&window.DocTo&&document.querySelector('link[href*="/css/luyen-noi.css"]')) return Promise.resolve();
  if(!lnNapP){
    var q=LE_V?'?v='+LE_V:'';
    lnNapP=Promise.all([
      document.querySelector('link[href*="/css/luyen-noi.css"]')?null:lnNapTep('/css/luyen-noi.css'+q,true).catch(function(){}),
      window.DocTo?null:lnNapTep('/js/doc-to.js'+q).catch(function(){}), // thiếu doc-to: vẫn ghi âm / tự đánh dấu được
      window.LuyenNoi?null:lnNapTep('/js/luyen-noi.js'+q)
    ]).catch(function(e){lnNapP=null;throw e;});
  }
  return lnNapP;
}
function showSpeak(tier,btn){
  document.querySelectorAll('.speak-tb').forEach(function(b){b.classList.toggle('active',b===btn);});
  buildSpeaking(tier);
}
function lnDongBoTang(t){
  document.querySelectorAll('.speak-tb').forEach(function(b){b.classList.toggle('active',+b.dataset.tier===t);});
}
// Nút "Sang bước tiếp →": giống nút "Tiếp theo" ở chân trang (thanh lộ trình); không có thì sang thẻ kế
function lnSangBuocSau(){
  var b=document.querySelector('.lt-tiep .lt-sau');
  if(b){b.click();return;}
  var tabs=[].slice.call(document.querySelectorAll('.tab-btn[data-tab]'));
  for(var i=0;i<tabs.length;i++){
    if(tabs[i].dataset.tab==='speak'&&tabs[i+1]){showTab(tabs[i+1].dataset.tab,tabs[i+1]);window.scrollTo(0,0);return;}
  }
}
function lnLuu(r,doi){
  window.exerciseScores.speak={done:r.xong,total:r.total,dat:r.dat,sao:r.sao,scores:r.scores};
  if(doi&&r.done) savePageScore('speak',{done:true,total:r.total,correct:r.dat,sao:r.sao});
}
function buildSpeaking(tier){
  var w=document.getElementById('speak-wrap');
  if(!w||typeof speakingData==='undefined') return;
  if(lnInst){ if(tier) lnInst.denTang(tier); return; }
  if(!w.querySelector('.ln')) w.innerHTML='<div class="ln-cho">Đang mở phần luyện nói…</div>';
  napLuyenNoi().then(function(){
    if(lnInst||!window.LuyenNoi) return;
    lnInst=window.LuyenNoi.mount(w,speakingData,{
      key:location.pathname,
      tang:tier||0,
      say:function(t){speakZh(t);},
      onSave:lnLuu,
      onPass:function(i){starAnswer('speak|'+i);},
      onNext:lnSangBuocSau,
      onTier:lnDongBoTang
    });
  },function(){
    w.innerHTML='<div class="ln-cho">Chưa tải được phần luyện nói (mạng yếu?). <button type="button" data-action="ln-thu-lai">Thử lại</button></div>';
  });
}
// Lời dẫn của mục (HTML cũ còn nói "ghi âm, gửi chấm điểm AI") + nút tầng của bài cũ
(function(){
  if(typeof speakingData==='undefined') return;
  var sub=document.querySelector('#speak .sec-sub');
  if(sub) sub.textContent='Nghe cô hỏi 🔊 → chạm 🎙️ và nói to → máy nghe, tô màu từng chữ, chấm sao. Từng câu một — xong 3 câu là xong bước này.';
  document.querySelectorAll('.speak-tb').forEach(function(b){
    var d=speakingData['t'+b.dataset.tier];
    if(!d) b.remove();
  });
})();


// ══════════════════════════════════════════
// PHẦN 2 · NGHE (Listening comprehension — TTS + trắc nghiệm)
// ══════════════════════════════════════════
let listenAns=[];
function buildListen(){
  if(listenData && !Array.isArray(listenData) && listenData.type==='workbook'){
    buildListenWorkbook();
    return;
  }
  let qFlat=[];
  listenData.forEach(function(g,gi){g.questions.forEach(function(q,qi){qFlat.push({gi:gi,qi:qi});});});
  listenAns=Array(qFlat.length).fill(false);
  const wrap=document.getElementById('listen-wrap');
  wrap.innerHTML=listenData.map(function(g,gi){
    const qs=g.questions.map(function(q,qi){
      const flatIdx=qFlat.findIndex(function(f){return f.gi===gi&&f.qi===qi;});
      return '<div class="quiz-card" id="lq'+gi+'_'+qi+'">'+
        '<div class="q-text"><span class="q-num">'+(flatIdx+1)+'</span>'+q.q+'</div>'+
        '<div class="q-opts">'+q.opts.map(function(o,ci){return '<button class="q-opt" id="lo'+gi+'_'+qi+'_'+ci+'" data-action="check-listen" data-gi="'+gi+'" data-qi="'+qi+'" data-ci="'+ci+'">'+o+'</button>';}).join('')+'</div>'+
        '<div class="q-fb" id="lf'+gi+'_'+qi+'"></div></div>';
    }).join('');
    return '<div class="listen-passage">'+
      '<button type="button" class="listen-play-btn" data-action="speak" data-text="'+g.audio.replace(/"/g,'&quot;')+'">'+LOA_SVG+'Nghe đoạn '+(gi+1)+'</button>'+
      qs+'</div>';
  }).join('');
  document.getElementById('listen-score').style.display='none';
}
function checkListenAnswer(gi,qi,chosen){
  const idKey=gi+'_'+qi;
  const q=listenData[gi].questions[qi];
  const fb=document.getElementById('lf'+idKey);
  if(fb.dataset.done)return;
  fb.dataset.done='1';
  const c=chosen===q.ans;
  if(c)starAnswer('listen|'+idKey);
  q.opts.forEach(function(_,ci){
    const b=document.getElementById('lo'+gi+'_'+qi+'_'+ci);
    b.style.pointerEvents='none';
    if(ci===q.ans)b.classList.add('show-ok');
    else if(ci===chosen&&!c)b.classList.add('sel-err');
  });
  fb.className='q-fb '+(c?'ok':'err');
  fb.textContent=c?'✓ Đúng rồi!':'✗ Đáp án：「'+q.opts[q.ans]+'」';
  if(!c) themOnLai(fb,'mc',q);
  let total=0,ok=0,done=0;
  listenData.forEach(function(g,gi2){g.questions.forEach(function(qq,qi2){
    total++;
    const f=document.getElementById('lf'+gi2+'_'+qi2);
    if(f.dataset.done){done++;if(f.classList.contains('ok'))ok++;}
  });});
  const sb=document.getElementById('listen-score');sb.style.display='flex';
  document.getElementById('listen-sn').textContent=ok+'/'+total;
  document.getElementById('listen-sm').textContent=done===total?(ok===total?'🎉 Xuất sắc!':'👍 Xem lại câu sai nhé!'):'Đã trả lời '+done+'/'+total+' câu';
  window.exerciseScores.listen={correct:ok,total:total};
}

// ══════════════════════════════════════════
// PHẦN 2b · NGHE — đề thi thật dạng workbook (nghe điền từ + nghe chọn đáp án)
// ══════════════════════════════════════════
function buildListenWorkbook(){
  const wrap=document.getElementById('listen-wrap');
  const total=listenData.dictation.length+listenData.mc.length;
  // Audio chia phần theo số câu của sách bài tập (HSK4: listen-1 = câu 1-5,
  // listen-2 = câu 6-12, listen-3 = câu 13-22). Bài chỉ có 1 file audio thì
  // coi như 1 phần cho toàn đề.
  const parts=(listenData.audioParts&&listenData.audioParts.length)
    ?listenData.audioParts
    :(listenData.audio?[{src:listenData.audio,from:1,to:Math.max(total,1)}]:[]);
  const dictCards=listenData.dictation.map(function(item,i){
    const fullZh=item.lines.map(function(ln){return (ln.pre||'')+ln.blank+(ln.post||'');}).join(' ');
    const lines=item.lines.map(function(ln,li){
      return '<div class="q-text" style="margin-bottom:6px;">'+
        (ln.speaker?'<b style="color:var(--sky-d)">'+ln.speaker+'：</b>':'')+
        '<span>'+(ln.pre||'')+'</span>'+
        '<input class="q-inp" id="dict'+i+'_'+li+'" type="text" placeholder="___" style="width:130px;">'+
        '<span>'+(ln.post||'')+'</span></div>';
    }).join('');
    // Đề gốc HSK4 câu 1-5 là "判断对错": hiện câu ★ để học sinh phán đoán
    // đúng/sai (tự kiểm tra, không tính vào điểm điền từ).
    const judge=item.stmt?'<div class="wb-judge" data-idx="'+i+'">'+
      '<span class="wb-judge-stmt">★ '+item.stmt+'</span>'+
      '<button type="button" class="btn-s wb-judge-btn" data-action="judge" data-idx="'+i+'" data-val="1">✓ Đúng</button>'+
      '<button type="button" class="btn-s wb-judge-btn" data-action="judge" data-idx="'+i+'" data-val="0">✗ Sai</button>'+
      '<span class="wb-judge-result" id="judgefb'+i+'"></span></div>':'';
    return '<div class="quiz-card" id="dictcard'+i+'">'+
      '<div class="q-text" style="margin-bottom:8px;"><span class="q-num">'+item.num+'</span>'+
      '<button type="button" class="speak-mini" data-action="speak" data-text="'+fullZh.replace(/"/g,'&quot;')+'" aria-label="Nghe đọc">'+LOA_SVG+'</button></div>'+
      judge+
      lines+
      '<div class="btn-row" style="margin-top:8px;"><button class="btn-s" data-action="check-dictation" data-idx="'+i+'">Kiểm tra</button></div>'+
      '<div class="q-fb" id="dictfb'+i+'"></div></div>';
  });
  const mcCards=listenData.mc.map(function(item,i){
    const hasLines=item.lines&&item.lines.length;
    const fullZh=hasLines?item.lines.map(function(ln){return (ln.pre||'')+ln.blank+(ln.post||'');}).join(' '):'';
    const transcript=hasLines?item.lines.map(function(ln){
      return '<div style="margin-bottom:4px;">'+(ln.speaker?'<b style="color:var(--sky-d)">'+ln.speaker+'：</b>':'')+(ln.pre||'')+ln.blank+(ln.post||'')+'</div>';
    }).join(''):'';
    const opts=item.options.map(function(o,ci){return '<button class="q-opt" id="mco'+i+'_'+ci+'" data-action="check-listen-mc" data-idx="'+i+'" data-ci="'+ci+'">'+o+'</button>';}).join('');
    return '<div class="quiz-card" id="mccard'+i+'">'+
      '<div class="q-text" style="margin-bottom:8px;"><span class="q-num">'+item.num+'</span>'+
      (hasLines?'<button type="button" class="speak-mini" data-action="speak" data-text="'+fullZh.replace(/"/g,'&quot;')+'" aria-label="Nghe đọc">'+LOA_SVG+'</button>':'')+
      (item.q?'<span class="wb-mc-q">问：'+item.q+'</span>':'')+'</div>'+
      (hasLines?'<div style="font-size:0.85rem;color:var(--soft);margin:0 0 10px 30px;">'+transcript+'</div>':'')+
      '<div class="q-opts">'+opts+'</div>'+
      '<div class="q-fb" id="mcfb'+i+'"></div></div>';
  });
  function rangeLabel(items){return 'câu '+items[0].num+(items.length>1?'-'+items[items.length-1].num:'');}
  const usedD={},usedM={};
  // Mỗi phần = 1 audio + các câu (điền từ / trắc nghiệm) nằm trong khoảng số
  // câu của phần đó; part=null gom các câu còn sót (không thuộc phần nào).
  function renderGroup(part,pi){
    function inRange(it){return !part||(it.num>=part.from&&it.num<=part.to);}
    const dIdx=[],mIdx=[];
    listenData.dictation.forEach(function(it,i){if(!usedD[i]&&inRange(it)){dIdx.push(i);usedD[i]=1;}});
    listenData.mc.forEach(function(it,i){if(!usedM[i]&&inRange(it)){mIdx.push(i);usedM[i]=1;}});
    if(!dIdx.length&&!mIdx.length)return '';
    let h='';
    if(part){
      h+='<div class="listen-passage" style="text-align:center;">'+
        '<div style="font-weight:600;color:var(--mid);margin-bottom:8px;">🎧 Audio '+(parts.length>1?'phần '+(pi+1)+' · ':'')+'câu '+part.from+'-'+part.to+' (bản ghi âm gốc sách bài tập)</div>'+
        '<audio class="real-audio" controls preload="none" src="'+part.src+'" data-loi="audio" style="width:100%;max-width:480px;"></audio></div>';
    }
    if(dIdx.length){
      h+='<div class="sec-sub" style="margin:18px 0 10px;font-weight:600;color:var(--ink);">📝 Nghe điền từ còn thiếu ('+rangeLabel(dIdx.map(function(i){return listenData.dictation[i];}))+')</div>'+
        dIdx.map(function(i){return dictCards[i];}).join('');
    }
    if(mIdx.length){
      h+='<div class="sec-sub" style="margin:18px 0 10px;font-weight:600;color:var(--ink);">✅ Nghe hiểu, chọn đáp án đúng ('+rangeLabel(mIdx.map(function(i){return listenData.mc[i];}))+')</div>'+
        mIdx.map(function(i){return mcCards[i];}).join('');
    }
    return h;
  }
  wrap.innerHTML=parts.map(renderGroup).join('')+renderGroup(null,-1);
  document.getElementById('listen-score').style.display='none';
}
// Câu ★ đúng/sai (判断对错) của đề HSK4 — tự kiểm tra, không tính điểm.
function judgeDictation(i,chosen,btn){
  const item=listenData.dictation[i];
  const box=btn.closest('.wb-judge');
  if(!box||box.classList.contains('done'))return;
  const ok=chosen===!!item.judge;
  box.classList.add('done',ok?'ok':'err');
  btn.classList.add('chosen');
  const fb=document.getElementById('judgefb'+i);
  fb.textContent=ok?'✓ Đúng':('✗ Sai — đáp án: '+(item.judge?'√ Đúng':'× Sai'));
  fb.className='wb-judge-result '+(ok?'ok':'err');
}
function checkDictation(i){
  const item=listenData.dictation[i];
  let allOk=true;
  item.lines.forEach(function(ln,li){
    const inp=document.getElementById('dict'+i+'_'+li);
    const v=inp.value.trim().replace(/\s+/g,'');
    const a=ln.blank.replace(/\s+/g,'');
    const c=v===a;
    inp.className='q-inp '+(c?'ok':'err');
    if(!c)allOk=false;
  });
  const fb=document.getElementById('dictfb'+i);
  fb.className='q-fb '+(allOk?'ok':'err');
  const answerText=item.lines.map(function(ln){return ln.blank;}).join(' / ');
  const pyvn=item.lines.map(function(ln){return ln.py?('<div style="margin-top:4px;font-size:0.82rem;">'+ln.py+'<br><span style="color:var(--soft)">'+ln.vn+'</span></div>'):'';}).join('');
  fb.innerHTML=(allOk?'✓ Đúng rồi!':'✗ Đáp án：「'+answerText+'」')+pyvn;
  if(!allOk){
    const sai=item.lines.filter(function(ln,li){return document.getElementById('dict'+i+'_'+li).classList.contains('err');})[0];
    if(sai) themOnLai(fb,{focus:sai.blank,full:(sai.pre||'')+sai.blank+(sai.post||''),loai:'tu'});
  }
  updateListenWbScore();
}
function checkListenMC(i,ci){
  const fb=document.getElementById('mcfb'+i);
  if(fb.dataset.done)return;
  fb.dataset.done='1';
  const item=listenData.mc[i];
  const c=ci===item.ans;
  if(c)starAnswer('listenmc|'+i);
  item.options.forEach(function(_,j){
    const b=document.getElementById('mco'+i+'_'+j);
    b.style.pointerEvents='none';
    if(j===item.ans)b.classList.add('show-ok');
    else if(j===ci&&!c)b.classList.add('sel-err');
  });
  fb.className='q-fb '+(c?'ok':'err');
  fb.innerHTML=(c?'✓ Đúng rồi!':'✗ Đáp án：「'+item.options[item.ans]+'」')+'<div style="margin-top:6px;color:var(--soft);font-size:0.82rem;">'+(item.explain||'')+'</div>';
  if(!c&&window.TheOnLai) themOnLai(fb,TheOnLai.infoChon(item.q||'',item.options,item.ans,item.explain||''));
  updateListenWbScore();
}
function updateListenWbScore(){
  const total=listenData.dictation.length+listenData.mc.length;
  let done=0,ok=0;
  listenData.dictation.forEach(function(_,i){
    const fb=document.getElementById('dictfb'+i);
    if(fb.classList.contains('ok')||fb.classList.contains('err')){done++;if(fb.classList.contains('ok'))ok++;}
  });
  listenData.mc.forEach(function(_,i){
    const fb=document.getElementById('mcfb'+i);
    if(fb.classList.contains('ok')||fb.classList.contains('err')){done++;if(fb.classList.contains('ok'))ok++;}
  });
  const sb=document.getElementById('listen-score');sb.style.display='flex';
  document.getElementById('listen-sn').textContent=ok+'/'+total;
  document.getElementById('listen-sm').textContent=done===total?(ok===total?'🎉 Xuất sắc!':'👍 Xem lại câu sai nhé!'):'Đã trả lời '+done+'/'+total+' câu';
  window.exerciseScores.listen={correct:ok,total:total};
}

// ══════════════════════════════════════════
// PHẦN 3c · SỬA LỖI SAI (Error correction — lỗi thường gặp của HS Việt)
// ══════════════════════════════════════════
let errAns=[];
function buildErrorFix(){
  errAns=Array(errorFixData.length).fill(false);
  const l=document.getElementById('errfix-list');
  const isWordChoice=typeof errorFixMode!=='undefined'&&errorFixMode==='wordchoice';
  const icon=isWordChoice?'📝':'❌';
  const hint=isWordChoice?'👆 Chọn từ phù hợp với nghĩa của câu để điền vào chỗ trống:':'👆 Câu này sai — chọn câu SỬA ĐÚNG bên dưới:';
  l.innerHTML=errorFixData.map(function(q,i){
    const opts=q.opts.map(function(o,j){return '<button class="q-opt" id="eo'+i+'_'+j+'" data-action="check-errorfix" data-qi="'+i+'" data-ci="'+j+'">'+o+'</button>';}).join('');
    return '<div class="quiz-card" id="efq'+i+'">'+
      '<div class="q-text"><span class="q-num">'+(i+1)+'</span>'+icon+' '+q.wrong+'</div>'+
      '<div style="font-size:0.82rem;color:var(--soft);margin:-6px 0 10px 30px;">'+hint+'</div>'+
      '<div class="q-opts">'+opts+'</div>'+
      '<div class="q-fb" id="ef'+i+'"></div></div>';
  }).join('');
  document.getElementById('errfix-score').style.display='none';
}
function checkErrorFix(qi,chosen){
  if(errAns[qi])return;errAns[qi]=true;
  const q=errorFixData[qi],c=chosen===q.ans;
  if(c)starAnswer('errfix|'+qi);
  const fb=document.getElementById('ef'+qi);
  q.opts.forEach(function(_,j){
    const b=document.getElementById('eo'+qi+'_'+j);
    b.style.pointerEvents='none';
    if(j===q.ans)b.classList.add('show-ok');
    else if(j===chosen&&!c)b.classList.add('sel-err');
  });
  fb.className='q-fb '+(c?'ok':'err');
  // Sua loi sai: giai thich la phan chinh cua bai -> hien day du ca khi dung
  fb.textContent=c?'✓ Đúng rồi!':'✗ Đáp án：「'+q.opts[q.ans]+'」';
  themGiaiThich(fb,q,false);
  if(!c) themOnLai(fb,'errfix',q,typeof errorFixMode!=='undefined'&&errorFixMode==='wordchoice');
  const done=errAns.filter(Boolean).length;
  let ok=0;errorFixData.forEach(function(_,i){if(errAns[i]&&document.getElementById('ef'+i).classList.contains('ok'))ok++;});
  const sb=document.getElementById('errfix-score');sb.style.display='flex';
  document.getElementById('errfix-sn').textContent=ok+'/'+done;
  document.getElementById('errfix-sm').textContent=done===errorFixData.length?(ok===errorFixData.length?'🎉 Xuất sắc!':'💪 Xem lại giải thích nhé!'):'Đã trả lời '+done+'/'+errorFixData.length+' câu';
  window.exerciseScores.errorfix={correct:ok,total:errorFixData.length};
}

// ══════════════════════════════════════════
// PHẦN 5 · TỔNG KẾT (Score dashboard — thang 100 + huy hiệu)
// ══════════════════════════════════════════
function buildSummary(){
  const s=window.exerciseScores;
  function pct(part){return part&&part.total?part.correct/part.total:0;}
  const p1=pct(s.collocation)*15;
  const p2=pct(s.listen)*20;
  const gTotal=(s.fill?s.fill.total:0)+(s.sort?s.sort.total:0)+(s.errorfix?s.errorfix.total:0);
  const gCorrect=(s.fill?s.fill.correct:0)+(s.sort?s.sort.correct:0)+(s.errorfix?s.errorfix.correct:0);
  const p3=gTotal?(gCorrect/gTotal)*40:0;
  const p4=(s.speak&&s.speak.total)?Math.min(1,s.speak.done/3)*25:0;
  const total=Math.round(p1+p2+p3+p4);
  let badge,stars;
  if(total>=90){badge='🏆 Xuất sắc';stars='⭐⭐⭐';}
  else if(total>=70){badge='👍 Khá tốt';stars='⭐⭐';}
  else if(total>=50){badge='💪 Cần cố gắng thêm';stars='⭐';}
  else {badge='🌱 Hãy luyện tập lại';stars='';}
  const wrap=document.getElementById('summary-wrap');
  wrap.innerHTML=
    '<div class="sum-total"><div class="sum-total-n">'+total+'<span>/100</span></div><div class="sum-badge">'+badge+' '+stars+'</div></div>'+
    '<div class="sum-parts">'+
      '<div class="sum-part"><span>1️⃣ Ghép từ</span><b>'+Math.round(p1)+'/15</b></div>'+
      '<div class="sum-part"><span>2️⃣ Nghe hiểu</span><b>'+Math.round(p2)+'/20</b></div>'+
      '<div class="sum-part"><span>3️⃣ Ngữ pháp</span><b>'+Math.round(p3)+'/40</b></div>'+
      '<div class="sum-part"><span>4️⃣ Luyện nói</span><b>'+Math.round(p4)+'/25</b></div>'+
    '</div>'+
    '<div class="sum-tip">💡 Hoàn thành đủ cả 4 phần bài tập ở trên rồi quay lại đây để xem điểm chính xác nhất nhé!</div>';
}

// ══════════════════════════════════════════
// EVENT DELEGATION (thay cho onclick="..." nội tuyến — bị CSP chặn)
// ══════════════════════════════════════════
document.addEventListener('click', function(e){
  const el = e.target.closest('[data-action]');
  if(!el) return;
  const action = el.dataset.action;
  if(action==='speak'){ e.stopPropagation(); speakZh(el.dataset.text); return; }
  if(action==='speak-seq'){ e.stopPropagation(); speakSeq(JSON.parse(el.dataset.texts)); return; }
  if(action==='show-tab'){ showTab(el.dataset.tab, el); return; }
  if(action==='filter-vocab'){ filterVocab(parseInt(el.dataset.lesson,10), el); return; }
  if(action==='show-dlg'){ showDlg(parseInt(el.dataset.idx,10), el); return; }
  if(action==='show-speak'){ showSpeak(parseInt(el.dataset.tier,10), el); return; }
  if(action==='flash-prev'){ flashPrev(); return; }
  if(action==='flash-next'){ flashNext(); return; }
  if(action==='flash-flip'){ flipFlash(); return; }
  if(action==='flash-shuffle'){ shuffleFlash(); return; }
  if(action==='check-fill'){ checkFill(); return; }
  if(action==='reset-fill'){ resetFill(); return; }
  if(action==='check-sort'){ checkSort(); return; }
  if(action==='reset-sort'){ resetSort(); return; }
  if(action==='reset-match'){ resetMatch(); return; }
  if(action==='hz-quiz'){ e.stopPropagation(); hzQuiz(parseInt(el.dataset.vi,10), parseInt(el.dataset.hi,10)); return; }
  if(action==='place-word'){ placeW(parseInt(el.dataset.si,10), parseInt(el.dataset.wi,10), el.dataset.word); return; }
  if(action==='check-mc'){ checkMC(parseInt(el.dataset.qi,10), parseInt(el.dataset.ci,10)); return; }
  if(action==='toggle-show'){ document.getElementById(el.dataset.target).classList.toggle('show'); return; }
  if(action==='toggle-hint'){
    e.stopPropagation();
    const t=el.nextElementSibling; if(!t) return;
    const show=t.hidden; t.hidden=!show;
    el.setAttribute('aria-expanded',show?'true':'false');
    el.classList.toggle('open',show);
    return;
  }
  if(action==='toggle-ex-vn'){
    e.stopPropagation();
    const p=el.nextElementSibling; if(!p) return;
    const show=p.hidden; p.hidden=!show;
    el.textContent=show?'🙈 Ẩn pinyin & nghĩa':'👁 Xem pinyin & nghĩa';
    el.classList.toggle('open',show);
    return;
  }
  if(action==='check-listen'){ checkListenAnswer(parseInt(el.dataset.gi,10), parseInt(el.dataset.qi,10), parseInt(el.dataset.ci,10)); return; }
  if(action==='check-dictation'){ checkDictation(parseInt(el.dataset.idx,10)); return; }
  if(action==='judge'){ judgeDictation(parseInt(el.dataset.idx,10), el.dataset.val==='1', el); return; }
  if(action==='check-listen-mc'){ checkListenMC(parseInt(el.dataset.idx,10), parseInt(el.dataset.ci,10)); return; }
  if(action==='check-errorfix'){ checkErrorFix(parseInt(el.dataset.qi,10), parseInt(el.dataset.ci,10)); return; }
  if(action==='ln-thu-lai'){ e.stopPropagation(); buildSpeaking(0); return; }
});

// ══════════════════════════════════════════
// INIT
// ══════════════════════════════════════════
// ── Hoc truc quan (chi bai co trucQuanData): 看图配对 thay khoi ghep tranh cu; the tu theo cap
// dat truoc danh sach tu chi tiet (nut doi qua lai); nguon anh o cuoi trang. Nap truc-quan.js
// khong duoc -> quay ve dung y khoi cu. Diem ghi y nhu cu: page-warmup, page-vocab.
function tqAn(ds,an){ ds.forEach(function(x){ if(x) x.style.display=an?'none':''; }); }
function tqNguonCuoi(){
  if(!TQ||!TQ.nguonAnh||!TQ.nguonAnh.length||document.getElementById('tq-nguon-trang')) return;
  var main=document.querySelector('.main');
  if(!main) return;
  var d=document.createElement('div');
  d.className='tq';d.id='tq-nguon-trang';
  d.innerHTML=window.TrucQuan.nguon(TQ);
  main.appendChild(d);
}
function tqKhoiDongTrang(){
  var sec=document.getElementById('warmup');
  if(!sec){ buildWarmup(); return; }
  var cu=[].slice.call(sec.children).filter(function(c){ return !c.classList.contains('sec-head'); });
  tqAn(cu,true);
  var hop=document.createElement('div');
  hop.className='tq-hop';hop.textContent='Đang tải…';
  sec.appendChild(hop);
  napTrucQuan().then(function(ok){
    if(!ok){ hop.remove(); tqAn(cu,false); if(tqCoWu()) buildWarmup(); else boKhoiDongRong(true); return; }
    var sub=sec.querySelector('.sec-sub');
    if(sub) sub.textContent=window.TrucQuan.moTa?window.TrucQuan.moTa(TQ,false):'看图配对 — nhìn ảnh, ghép mỗi món với tên món và vị, rồi bấm Kiểm tra';
    window.TrucQuan.khoiDong(hop,TQ,{
      doc:function(t){ speakZh(t); },
      ghi:function(dung,tong){ savePageScore('warmup',{correct:dung,total:tong}); },
      sao:function(i){ starAnswer('warmup|tq'+i); }
    });
    tqNguonCuoi();
  });
}
function tqTuTrang(){
  var sec=document.getElementById('vocab');
  var head=sec&&sec.querySelector('.sec-head');
  if(!head) return;
  var cu=[sec.querySelector('.lesson-tabs'),sec.querySelector('.flip-tip'),document.getElementById('vocab-grid'),document.getElementById('vocab-audio-box')];
  napTrucQuan().then(function(ok){
    if(!ok) return; // giu nguyen danh sach chi tiet
    var KEY='hyv_tq_xem',xem='cap';
    try{ xem=localStorage.getItem(KEY)==='chi'?'chi':'cap'; }catch(e){}
    var sw=document.createElement('div');
    sw.className='tq tq-xem';sw.setAttribute('role','group');sw.setAttribute('aria-label','Cách xem từ mới');
    sw.innerHTML='<button type="button" class="tq-nut" data-xem="cap">🖼️ Thẻ trực quan ('+TQ.capTu.length+' cặp)</button>'+
      '<button type="button" class="tq-nut" data-xem="chi">📋 Danh sách chi tiết ('+vocabData.length+' từ)</button>';
    var hop=document.createElement('div');
    head.parentNode.insertBefore(sw,head.nextSibling);
    sw.parentNode.insertBefore(hop,sw.nextSibling);
    function dat(x){
      xem=x;
      cu.forEach(function(c){ if(c) c.style.display=x==='cap'?'none':''; });
      hop.style.display=x==='cap'?'':'none';
      sw.querySelectorAll('[data-xem]').forEach(function(b){ var on=b.getAttribute('data-xem')===x; b.classList.toggle('is-on',on); b.setAttribute('aria-pressed',on?'true':'false'); });
      try{ localStorage.setItem(KEY,x); }catch(e){}
    }
    sw.addEventListener('click',function(e){ var b=e.target.closest('[data-xem]'); if(b) dat(b.getAttribute('data-xem')); });
    window.TrucQuan.theTu(hop,TQ,{
      doc:function(t){ speakZh(t); },
      pinyin:!!(window.PinyinCheDo&&window.PinyinCheDo.hien(location.pathname,'hoc')),
      hz:{lib:'/js/vendor/hanzi-writer.min.js',net:HZ_STROKES_URL},
      daXem:function(){ savePageScore('vocab',{done:true}); }
    });
    dat(xem);
    tqNguonCuoi();
  });
}
function tqCoWu(){ return typeof wuData!=='undefined'&&!!wuData&&wuData.length>0; }
// Bai co trucQuanData.khoiDong: 看图配对 thay khoi cu — ca khi bai khong co wuData (HSK4 2.0…), mien la trang co the #warmup
var TQ_KD=!!(TQ&&TQ.khoiDong&&TQ.khoiDong.mon&&TQ.khoiDong.mon.length&&document.getElementById('warmup'));
if(TQ_KD) tqKhoiDongTrang();
else if(tqCoWu())buildWarmup();
// Bai khong co phan Khoi dong (du lieu rong) thi bo han the do, mo the ke tiep
boKhoiDongRong(false);
function boKhoiDongRong(ep){
  if(!ep&&(tqCoWu()||TQ_KD)) return;
  var sec=document.getElementById('warmup');
  if(!sec) return;
  var dangMo=sec.classList.contains('active');
  document.querySelectorAll('[data-tab="warmup"]').forEach(function(b){ b.remove(); });
  sec.remove();
  if(dangMo){ var b=document.querySelector('.tab-btn[data-tab]'); if(b) showTab(b.dataset.tab,b); }
}
if(typeof vocabData!=='undefined'){ isHsk4Page()?buildVocabHsk4():buildVocab(); if(TQ&&TQ.capTu&&TQ.capTu.length) tqTuTrang(); }
buildHanViet();
if(typeof vocabData!=='undefined')updateFlash();
if(typeof dialogData!=='undefined'){buildDialogs();hideDialogAudioIfMissing();}
if(typeof fillData!=='undefined')buildFill();
if(typeof sortData!=='undefined')buildSort();
if(typeof matchData!=='undefined')buildMatch();
// Xao thu tu dap an trac nghiem / sua loi sai: du lieu goc hay de dap an dung o vi tri
// dau. Xao co dinh theo noi dung cau (lan nao mo cung mot thu tu) — cung cach app.js.
function tronDapAn(ds,khoa){
  if(!Array.isArray(ds))return;
  ds.forEach(function(q){
    if(!q||!Array.isArray(q.opts)||q.opts.length<2||typeof q.ans!=='number')return;
    var s=String(q[khoa]||'')+'|'+q.opts.join('|'),h=2166136261;
    for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
    h=h>>>0;
    var thu=q.opts.map(function(_,k){return k;});
    for(var k=thu.length-1;k>0;k--){h=Math.imul(h^(h>>>15),2246822519)>>>0;var j=h%(k+1),t=thu[k];thu[k]=thu[j];thu[j]=t;}
    var cu=q.opts.slice();
    q.opts=thu.map(function(x){return cu[x];});
    q.ans=thu.indexOf(q.ans);
  });
}
if(typeof mcData!=='undefined')tronDapAn(mcData,'q');
if(typeof errorFixData!=='undefined')tronDapAn(errorFixData,'wrong');
if(typeof mcData!=='undefined')buildMC();
// Luyện nói nạp khi mở bước (showTab('speak')); mục đang mở sẵn trong HTML thì nạp luôn
if(typeof speakingData!=='undefined'){var spSec=document.getElementById('speak');if(spSec&&spSec.classList.contains('active'))buildSpeaking(0);}
if(typeof listenData!=='undefined')buildListen();
if(typeof errorFixData!=='undefined')buildErrorFix();

// ══════════════════════════════════════════
// GHI NHẬN TIẾN ĐỘ (cho thẻ thống kê ở trang chủ)
// ══════════════════════════════════════════
// Chi mo trang KHONG con tinh la 1 ngay hoc — ngay hoc ghi o savePageScore
// (xong 1 bai tap tu 5 cau), cung quy tac voi trang chu.
(function recordHomepageProgress(){
  if(typeof vocabData==='undefined') return;
  try{
    var visited=JSON.parse(localStorage.getItem('hyv_visited_lessons')||'{}');
    var vocabCount=vocabData.length;
    var exampleCount=vocabData.reduce(function(sum,v){return sum+((v.exList&&v.exList.length)||(v.ex_zh?1:0));},0);
    visited[location.pathname]={vocab:vocabCount,examples:exampleCount};
    localStorage.setItem('hyv_visited_lessons',JSON.stringify(visited));
    // Mo bai bang link thang (co gui link, bai giao...): nho la "bai dang hoc" de trang chu hien nut "Học tiếp".
    // Cung quy tac showLessonHub (app.js): bai o cap khac cap em dang hoc chi la xem thu, khong ghi de.
    var m=location.pathname.match(/\/lessons\/(?:([a-z0-9]+)-)?bai-\d+\.html$/);
    if(m){
      var lv=m[1]||'hsk2', au=JSON.parse(localStorage.getItem('hyv_auth')||'null'), us=au&&au.user;
      var uid=(us&&us.id)||null;
      var ghim=us?us.capHoc||'':(JSON.parse(localStorage.getItem('hyv_cap_hoc')||'null')||{}).lv||'';
      var cu=JSON.parse(localStorage.getItem('hyv_last_lesson')||'null');
      if(cu&&cu.uid!==undefined&&(cu.uid||null)!==uid) cu=null;
      if(ghim?ghim===lv:(!cu||!cu.levelId||cu.levelId===lv)) localStorage.setItem('hyv_last_lesson',JSON.stringify({levelId:lv,url:location.pathname,uid:uid}));
    }
  }catch(e){/* localStorage unavailable - fail silently */}
})();

// ══════════════════════════════════════════
// LỘ TRÌNH BÀI HỌC — thay hàng 13 thẻ bằng các bước CÙNG SỐ, CÙNG TÊN với lộ trình
// trong app (PATH_STEPS / PATH_STEPS_HSK5 / PATH_STEPS_HSK4V3 ở app.js). Không bỏ mục
// nào: mỗi thẻ cũ thành một bước hoặc một bước con. Không khoá bước nào — bước chưa
// tới chỉ mờ đi. Dấu ✓ đọc lại đúng điểm đã lưu (hyv_lesson_scores, cả trong app lẫn
// trên trang này), không ghi thêm gì. Thanh thẻ cũ vẫn nằm trong trang (ẩn) để mọi
// đường vào cũ (showTab, nút lộ trình HSK 5, #hash) chạy y nguyên.
// ══════════════════════════════════════════
(function(){
  var nav=document.querySelector('.tab-nav');
  var main=document.querySelector('.main');
  var m=location.pathname.match(/\/(?:([a-z0-9]+)-)?bai-(\d+)\.html/);
  if(!nav||!main||!m) return;
  var cap=m[1]||'hsk2', slug=(m[1]?m[1]+'-':'')+'bai-'+m[2];
  var caoCap=cap==='hsk5'||cap==='hsk6'||cap==='dingshi';
  var CO_SGK={hsk4v3:1,hsk5:1,hsk6:1,dingshi:1}; // = cap co 'sgk' trong LEVEL_GAME_TYPES (app.js)
  var APP='/?hoc='+slug;
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

  // ---- Các bước (key = khoá bước trong app) ----
  var DN=[
    {key:'warmup',ten:'Khởi động',tabs:['warmup'],mo:'Nhìn tranh, đoán nghĩa từ mới'},
    {key:'vocab',ten:'Từ mới',tabs:caoCap?['vocab','hanviet','synonym','flash']:['vocab','hanviet','flash'],mo:'Thẻ từ có tranh, âm thanh và âm Hán Việt'},
    {key:'dialog',ten:caoCap?'Bài khoá':'Hội thoại',tabs:caoCap?['dialog','listenexam']:['dialog'],mo:caoCap?'Nghe cả bài → đọc theo → trả lời câu hỏi':'Nghe hiểu → đọc theo → đóng vai'},
    {key:'grammar',ten:'Ngữ pháp',tabs:caoCap?['grammar','register']:['grammar'],mo:'Xem ví dụ, rút ra công thức, luyện ngay'},
    {key:'game',ten:'Luyện tập',tabs:['match','listen','fill','sort','errfix','mc','situation'],mo:'Làm ít nhất 2 dạng, đúng từ 70% để được ✓'}
  ];
  if(caoCap){
    DN.push({key:'writing',ten:'Luyện viết',tabs:['writing'],mo:cap==='dingshi'?'Viết theo đề 写作 của sách → chấm điểm và sửa lỗi chi tiết':cap==='hsk6'?'Viết theo đề 写一写 của sách → chấm điểm và sửa lỗi chi tiết':'Xếp câu, viết đoạn 80 chữ → chấm điểm và sửa lỗi chi tiết'});
    DN.push({key:'retell',ten:'Kể lại bài đọc',ngan:'Kể lại',tabs:['retell','speak'],mo:'Ghi âm kể lại bằng lời của em → máy chấm đủ ý, từ mới'});
  } else {
    DN.push({key:'speak',ten:'Luyện nói',tabs:['speak'],mo:'Trả lời câu hỏi thật về bản thân'});
    if(cap==='hsk4v3') DN.push({key:'writing',ten:'Luyện viết',tabs:[],mo:'Viết theo đề 写作 của sách (ít nhất 120 chữ) → chấm điểm và sửa lỗi chi tiết'});
  }
  DN.push({key:'final',ten:'Kiểm tra cuối bài',ngan:'Kiểm tra',tabs:['tongket'],mo:'20–30 câu trộn cả bài (bài ít từ thì đề ngắn hơn), đúng từ 70% là qua bài → sao và chứng nhận'});

  function tabBtn(id){return nav.querySelector('.tab-btn[data-tab="'+id+'"]');}
  function nhanTab(id){
    var b=tabBtn(id); if(!b) return id;
    var c=b.cloneNode(true);
    c.querySelectorAll('svg,.tab-so').forEach(function(x){x.remove();});
    return c.textContent.trim()||id;
  }
  function laMuc(id){var s=document.getElementById(id);return !!(s&&s.classList.contains('section'));}
  function taoMuc(id,tieuDe,phu,html){
    var s=document.createElement('div');
    s.id=id;s.className='section';
    s.innerHTML='<div class="sec-head"><div class="sec-title">'+esc(tieuDe)+'</div><div class="sec-sub">'+esc(phu)+'</div></div>'+html;
    main.appendChild(s);
    return s;
  }
  // Thẻ trên trang mà bảng trên chưa biết (bài sau này thêm dạng mới) -> vào Luyện tập
  var daCo={};
  DN.forEach(function(d){d.tabs.forEach(function(t){daCo[t]=1;});});
  nav.querySelectorAll('.tab-btn[data-tab]').forEach(function(b){
    var t=b.dataset.tab;
    if(!daCo[t]&&laMuc(t)){daCo[t]=1;DN.filter(function(d){return d.key==='game';})[0].tabs.push(t);}
  });

  var BUOC=[];
  DN.forEach(function(d){
    var con=d.tabs.filter(laMuc).filter(function(t){
      // Bắc cầu Hán–Việt không có từ nào thì bỏ khỏi lộ trình (mục vẫn còn, chỉ trống)
      if(t==='hanviet'){var w=document.getElementById('hanviet-wrap');return !w||w.innerHTML.trim()!=='';}
      return true;
    }).map(function(t){return {id:t,ten:nhanTab(t)};});
    if(d.key==='final'){
      var ktHtml='<div class="lt-kt"><div class="lt-kt-ico" aria-hidden="true">🎓</div><div class="lt-kt-txt"><b>Bài kiểm tra cuối bài</b>'+
        '<span>'+esc(d.mo)+'.</span><span class="lt-kt-tt" data-lt-tt="final"></span></div>'+
        '<a class="lt-kt-nut" href="'+APP+'&buoc=final">Làm bài kiểm tra →</a></div>'+
        '<a class="lt-kt-lt" href="'+APP+'">Mở lộ trình bài này trong app (Luyện thêm · Kết quả cuối bài) →</a>';
      if(con.length){
        var tk=document.getElementById('tongket'),tkDau=tk.querySelector('.sec-head');
        if(tkDau) tkDau.insertAdjacentHTML('afterend',ktHtml); else tk.insertAdjacentHTML('afterbegin',ktHtml);
        con[0].ten='Tổng kết';
      } else {
        taoMuc('kiemtra',d.ten,'Bước cuối của bài',ktHtml);
        con=[{id:'kiemtra',ten:d.ten}];
      }
    } else if(!con.length&&d.key==='writing'){
      taoMuc('luyenviet',d.ten,'Phần viết của bài làm trong app',
        '<div class="lt-kt"><div class="lt-kt-ico" aria-hidden="true">✍️</div><div class="lt-kt-txt"><b>Luyện viết làm trong app</b>'+
        '<span>Đề viết của sách, nộp bài là được chấm điểm và sửa lỗi chi tiết.</span><span class="lt-kt-tt" data-lt-tt="writing"></span></div>'+
        '<a class="lt-kt-nut" href="'+APP+'&buoc=writing">Mở Luyện viết →</a></div>');
      con=[{id:'luyenviet',ten:d.ten}];
    }
    // Bài tập của sách (趁热打铁 / 练习) chỉ làm trong app mà lại bắt buộc để xong Luyện tập -> mục đầu tiên của bước,
    // có nút mở thẳng dạng này (trước đây trang không chỉ chỗ, em làm mãi không được ✓)
    if(d.key==='game'&&CO_SGK[cap]&&typeof sgkData!=='undefined'&&sgkData&&sgkData.length){
      var tenSach=cap==='dingshi'?'趁热打铁':'Bài tập SGK';
      taoMuc('baitapsach','Bài tập của sách','Bắt buộc · làm trong app',
        '<div class="lt-kt"><div class="lt-kt-ico" aria-hidden="true">📘</div><div class="lt-kt-txt"><b>'+esc(tenSach)+' — '+sgkData.length+' phần</b>'+
        '<span>Làm trước các dạng khác: đây là phần bắt buộc để xong bước Luyện tập. Làm xong có đáp án và giải thích.</span><span class="lt-kt-tt" data-lt-tt="sgk"></span></div>'+
        '<a class="lt-kt-nut" href="'+APP+'&buoc=game&dang=sgk">Làm bài tập sách →</a></div>');
      con.unshift({id:'baitapsach',ten:'Bài tập sách'});
    }
    if(!con.length) return; // vd bài không có Khởi động (app cũng bỏ bước này)
    BUOC.push({key:d.key,ten:d.ten,ngan:d.ngan||d.ten,mo:d.key==='final'?'Làm bài kiểm tra cuối bài trong app, rồi xem điểm tổng kết các phần ngay dưới đây':d.mo,con:con});
  });
  if(!BUOC.length) return;
  var DUNG=[]; // mọi điểm dừng theo thứ tự "Tiếp theo"
  BUOC.forEach(function(b,bi){b.con.forEach(function(c,ci){DUNG.push({b:bi,c:ci,id:c.id});});});
  function viTri(id){for(var i=0;i<DUNG.length;i++) if(DUNG[i].id===id) return i;return -1;}

  // ---- Đã xong chưa: đọc lại điểm đã lưu (app ghi 'warmup', 'game'...; trang này ghi 'page-...') ----
  function diem(){try{return (JSON.parse(localStorage.getItem('hyv_lesson_scores')||'{}')[location.pathname])||{};}catch(e){return {};}}
  function docJ(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{};}catch(e){return {};}}
  function xong(v){return !!(v&&(v.done||(typeof v.total==='number'&&v.total>0)));}
  function dat(v){return !!(v&&v.total>0&&(Number(v.correct)||0)>=Math.ceil(v.total*0.7-1e-9));}
  var KHOA_TRANG={match:'page-match',listen:'page-listen',fill:'page-fill',sort:'page-sort',errfix:'page-errorfix',mc:'page-mc'};
  // Điểm tốt nhất của một dạng luyện tập (trên trang này hoặc trong app)
  function diemCon(s,id){
    var ds=[s[KHOA_TRANG[id]],s.game&&s.game[id]];
    if(id==='listen') ds.push(s.listen);
    var tot=null;
    ds.forEach(function(v){
      if(!v||!(v.total>0)) return;
      var c=Math.max(0,Math.min(v.total,Number(v.correct)||0)),t=v.total;
      if(v.bt>0&&(Number(v.bc)||0)/v.bt>c/t){c=Math.min(v.bt,Number(v.bc)||0);t=v.bt;}
      if(!tot||c/t>tot.correct/tot.total) tot={correct:c,total:t};
    });
    return tot;
  }
  // Giống gameStepStatus() trong app: ít nhất 2 dạng, tổng đúng từ 70%, có Bài tập SGK nếu bài có
  function luyenTapApp(s){
    var g=s.game||{},loai=0,dung=0,tong=0;
    Object.keys(g).forEach(function(k){
      var v=g[k]; if(!v||!(v.total>0)) return;
      var c=Math.max(0,Math.min(v.total,Number(v.correct)||0)),t=v.total;
      if(v.bt>0&&(Number(v.bc)||0)/v.bt>c/t){c=Math.max(0,Math.min(v.bt,Number(v.bc)||0));t=v.bt;}
      loai++;dung+=c;tong+=t;
    });
    var can=Math.min(2,docJ('hyv_game_types')[location.pathname]||2);
    return loai>=can&&tong>0&&dung>=Math.ceil(tong*0.7-1e-9)&&(!canSgk()||!!(g.sgk&&g.sgk.total>0));
  }
  function canSgk(){var mm=docJ('hyv_game_sgk');return (location.pathname in mm)?!!mm[location.pathname]:!!CO_SGK[cap];}
  function buocXong(b,s){
    switch(b.key){
      case 'warmup': return xong(s.warmup)||xong(s['page-warmup']);
      case 'vocab': return xong(s.vocab)||xong(s['page-vocab']);
      case 'dialog': return xong(s.dialog)||xong(s['page-dialog']);
      case 'grammar': return xong(s.grammar);
      case 'game':
        if(luyenTapApp(s)) return true;
        if(canSgk()) return false; // Bài tập SGK bắt buộc chỉ có trong app
        var co=b.con.filter(function(c){return KHOA_TRANG[c.id];});
        var datN=co.filter(function(c){return dat(diemCon(s,c.id));}).length;
        return co.length>0&&datN>=Math.min(2,co.length);
      case 'speak': return xong(s.speak)||xong(s['page-speak']);
      case 'writing': return xong(s.writing);
      case 'retell': return xong(s.retell);
      case 'final': return dat(s.final);
    }
    return false;
  }
  function conTrangThai(id,s){
    if(KHOA_TRANG[id]){var d=diemCon(s,id);return d?{txt:d.correct+'/'+d.total,ok:dat(d)}:null;}
    if(id==='vocab') return (xong(s.vocab)||xong(s['page-vocab']))?{ok:true}:null;
    if(id==='dialog') return (xong(s.dialog)||xong(s['page-dialog']))?{ok:true}:null;
    if(id==='speak') return (xong(s.speak)||xong(s['page-speak']))?{ok:true}:null;
    if(id==='warmup') return (xong(s.warmup)||xong(s['page-warmup']))?{ok:true}:null;
    return null;
  }

  // ---- Dựng giao diện ----
  document.body.classList.add('co-lo-trinh');
  var bar=document.createElement('nav');
  bar.className='lt-lo';
  bar.setAttribute('aria-label','Các bước của bài học');
  bar.innerHTML='<div class="lt-lo-in"><div class="lt-lo-o"><p class="lt-lo-dang" aria-live="polite"></p><p class="lt-lo-xong"></p></div>'+
    '<div class="lt-lo-cuon"><ol class="lt-lo-ds" style="--lt-n:'+BUOC.length+'">'+BUOC.map(function(b,i){
      return '<li><button type="button" class="lt-b" data-lt-b="'+i+'"><span class="lt-b-so" aria-hidden="true">'+(i+1)+'</span>'+
        '<span class="lt-b-ten"><span class="lt-dai">'+esc(b.ten)+'</span><span class="lt-ngan">'+esc(b.ngan)+'</span></span></button></li>';
    }).join('')+'</ol></div></div>';
  nav.parentNode.insertBefore(bar,nav);
  var dau=document.createElement('div');
  dau.className='lt-dau';
  main.insertBefore(dau,main.firstChild);
  var chan=document.createElement('div');
  chan.className='lt-tiep';
  chan.innerHTML='<button type="button" class="lt-truoc" data-lt-di="-1">← <span>Trước</span></button>'+
    '<button type="button" class="lt-sau" data-lt-di="1"></button>';
  main.appendChild(chan);

  var dang=-1; // điểm dừng đang mở
  var giam=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function nhanSau(i){
    var d=DUNG[i+1];
    if(!d) return 'Làm bài kiểm tra cuối bài →';
    if(d.b===DUNG[i].b) return '<span class="lt-dai">Tiếp theo: '+esc(BUOC[d.b].con[d.c].ten)+'&nbsp;→</span><span class="lt-ngan">Tiếp: '+esc(BUOC[d.b].con[d.c].ten)+'&nbsp;→</span>';
    return '<span class="lt-dai">Tiếp theo: Bước '+(d.b+1)+' · '+esc(BUOC[d.b].ten)+'&nbsp;→</span><span class="lt-ngan">Tiếp: '+esc(BUOC[d.b].ngan)+'&nbsp;→</span>';
  }
  function ve(){
    if(dang<0) return;
    var s=diem(),d=DUNG[dang],b=BUOC[d.b];
    var xongDs=BUOC.map(function(x){return buocXong(x,s);});
    var soXong=xongDs.filter(Boolean).length;
    var goiY=xongDs.indexOf(false);
    bar.querySelector('.lt-lo-dang').innerHTML='<span class="lt-dai">Em đang ở bước</span><span class="lt-ngan">Bước</span> <b>'+(d.b+1)+'/'+BUOC.length+'</b> · '+esc(b.ten);
    bar.querySelector('.lt-lo-xong').textContent=soXong===BUOC.length?'Đã xong cả bài 🎉':'Đã xong '+soXong+'/'+BUOC.length+' bước';
    // Vạch xanh chạy tới bước cuối của chuỗi bước đã xong liên tiếp từ đầu
    var ol=bar.querySelector('.lt-lo-ds'),lien=0;
    while(lien<xongDs.length&&xongDs[lien]) lien++;
    var tron=lien?ol.querySelectorAll('.lt-b-so')[lien-1]:null;
    var px=tron?Math.max(0,tron.getBoundingClientRect().left+tron.offsetWidth/2-ol.getBoundingClientRect().left-22):0;
    ol.style.setProperty('--lt-px',Math.round(px)+'px');
    bar.querySelectorAll('.lt-b').forEach(function(nut,i){
      var x=xongDs[i],o=i===d.b;
      nut.classList.toggle('is-xong',x);
      nut.classList.toggle('is-dang',o);
      nut.classList.toggle('is-goi-y',!x&&!o&&i===goiY);
      nut.classList.toggle('is-sau',!x&&!o&&goiY>=0&&i>goiY);
      nut.querySelector('.lt-b-so').textContent=x?'✓':String(i+1);
      if(o) nut.setAttribute('aria-current','step'); else nut.removeAttribute('aria-current');
      nut.setAttribute('aria-label','Bước '+(i+1)+'/'+BUOC.length+': '+BUOC[i].ten+(x?' — đã xong':i===goiY?' — nên làm tiếp':''));
    });
    var tt=xongDs[d.b]?'<span class="lt-dau-tt is-ok">✓ Đã xong</span>':'';
    dau.innerHTML='<div class="lt-dau-t"><span class="lt-dau-so" aria-hidden="true">'+(xongDs[d.b]?'✓':(d.b+1))+'</span>'+
      '<div class="lt-dau-chu"><b>Bước '+(d.b+1)+'/'+BUOC.length+' · '+esc(b.ten)+'</b><span>'+esc(b.mo)+'</span></div>'+tt+'</div>'+
      (b.con.length>1?'<div class="lt-con" role="group" aria-label="Các phần của bước '+(d.b+1)+'">'+b.con.map(function(c,ci){
        var t=conTrangThai(c.id,s);
        return '<button type="button" class="lt-c'+(ci===d.c?' is-dang':'')+(t&&t.ok?' is-ok':'')+'" data-lt-con="'+esc(c.id)+'"'+(ci===d.c?' aria-current="true"':'')+'>'+
          '<span class="lt-c-so">'+(d.b+1)+'.'+(ci+1)+'</span>'+esc(c.ten)+
          (t?'<span class="lt-c-td">'+(t.txt?esc(t.txt)+' ':'')+(t.ok?'✓':'')+'</span>':'')+'</button>';
      }).join('')+'</div>':'');
    // trạng thái bài kiểm tra / luyện viết trong thẻ của bước cuối
    document.querySelectorAll('[data-lt-tt]').forEach(function(el){
      var k=el.getAttribute('data-lt-tt'),v=s[k];
      if(k==='final'&&v&&v.total>0){var p=Math.round((Number(v.correct)||0)/v.total*100);el.textContent=dat(v)?'✓ Đã qua bài ('+p+'%)':'Chưa đạt ('+p+'%) — làm lại để qua bài';el.classList.toggle('is-ok',dat(v));}
      else if(k==='writing'&&xong(v)){el.textContent='✓ Đã nộp bài viết';el.classList.add('is-ok');}
      else if(k==='sgk'&&s.game&&s.game.sgk&&s.game.sgk.total>0){var g=s.game.sgk,pp=Math.round((Number(g.correct)||0)/g.total*100);el.textContent='✓ Đã làm ('+pp+'%)';el.classList.add('is-ok');}
      else el.textContent='';
    });
    var truoc=chan.querySelector('.lt-truoc'),sau=chan.querySelector('.lt-sau');
    truoc.style.visibility=dang>0?'':'hidden';
    sau.innerHTML=nhanSau(dang);
  }
  function giuaBuoc(){
    var cuon=bar.querySelector('.lt-lo-cuon'),nut=bar.querySelector('.lt-b.is-dang');
    if(!cuon||!nut||cuon.scrollWidth<=cuon.clientWidth) return;
    var cr=cuon.getBoundingClientRect(),nr=nut.getBoundingClientRect();
    var x=cuon.scrollLeft+(nr.left-cr.left)-(cr.width-nr.width)/2;
    try{cuon.scrollTo({left:x,behavior:giam?'auto':'smooth'});}catch(e){cuon.scrollLeft=x;}
  }
  function cuonLen(){
    var y=dau.getBoundingClientRect().top+window.pageYOffset-bar.offsetHeight-10;
    if(window.pageYOffset>y+4) window.scrollTo({top:Math.max(0,y),behavior:giam?'auto':'smooth'});
  }
  function mo(id,opt){
    if(viTri(id)<0) return false;
    showTab(id); // -> dongBo(id)
    if(opt&&opt.hash){try{history.replaceState(null,'',location.pathname+location.search+'#'+id);}catch(e){}}
    if(opt&&opt.cuon) cuonLen();
    return true;
  }
  function dongBo(id){
    var i=viTri(id);
    if(i<0) return;
    var doiBuoc=dang<0||DUNG[dang].b!==DUNG[i].b;
    dang=i;
    ve();
    if(doiBuoc) giuaBuoc();
  }
  // #hash -> mục: tên mục cũ (#vocab, #match...), khoá bước của app (#game, #final),
  // số bước (#buoc-3), vài tên Việt (#luyen-tap, #kiem-tra)
  function tuHash(h){
    h=decodeURIComponent(String(h||'')).replace(/^#/,'').toLowerCase();
    if(!h) return null;
    if(viTri(h)>=0) return h;
    var BI={luyentap:'game','luyen-tap':'game',kiemtra:'final','kiem-tra':'final',tongket:'final',test:'final',noi:'speak','luyen-noi':'speak','tu-moi':'vocab',baikhoa:'dialog','bai-khoa':'dialog','luyen-viet':'writing','ke-lai':'retell'};
    var so=h.match(/^(?:buoc|b|step)-?(\d+)$/);
    var bi=so?(+so[1]-1):-1;
    if(bi<0){var k=BI[h]||h;BUOC.forEach(function(b,i){if(b.key===k) bi=i;});}
    if(bi<0&&h==='warmup') bi=0; // bài không có Khởi động -> bước đầu tiên
    if(bi<0||bi>=BUOC.length){
      // mục cũ không có trên trang này (vd #speak ở HSK 5 nằm trong "Kể lại") đã xử lý ở trên;
      // còn lại thì chịu
      return null;
    }
    return BUOC[bi].con[0].id;
  }

  bar.addEventListener('click',function(e){
    var n=e.target.closest('[data-lt-b]'); if(!n) return;
    var b=BUOC[+n.getAttribute('data-lt-b')];
    // Bấm lại bước đang mở thì giữ phần con đang xem
    var id=(dang>=0&&DUNG[dang].b===+n.getAttribute('data-lt-b'))?DUNG[dang].id:b.con[0].id;
    mo(id,{hash:true,cuon:true});
  });
  // Bàn phím: ← → Home End đi giữa các bước (Enter / Space để mở — nút thường)
  bar.addEventListener('keydown',function(e){
    var n=e.target.closest&&e.target.closest('.lt-b'); if(!n) return;
    var ds=[].slice.call(bar.querySelectorAll('.lt-b')),i=ds.indexOf(n),j=-1;
    if(e.key==='ArrowRight'||e.key==='ArrowDown') j=Math.min(ds.length-1,i+1);
    else if(e.key==='ArrowLeft'||e.key==='ArrowUp') j=Math.max(0,i-1);
    else if(e.key==='Home') j=0; else if(e.key==='End') j=ds.length-1;
    if(j<0) return;
    e.preventDefault(); ds[j].focus();
    try{ds[j].scrollIntoView({block:'nearest',inline:'nearest'});}catch(er){}
  });
  dau.addEventListener('click',function(e){
    var n=e.target.closest('[data-lt-con]'); if(!n) return;
    mo(n.getAttribute('data-lt-con'),{hash:true});
  });
  chan.addEventListener('click',function(e){
    var n=e.target.closest('[data-lt-di]'); if(!n||dang<0) return;
    var j=dang+(+n.getAttribute('data-lt-di'));
    if(j>=DUNG.length){location.href=APP+'&buoc=final';return;}
    if(j<0) return;
    mo(DUNG[j].id,{hash:true,cuon:true});
  });
  window.addEventListener('hashchange',function(){var id=tuHash(location.hash);if(id&&id!==(DUNG[dang]||{}).id) mo(id,{cuon:true});});
  // Làm trong app ở thẻ khác -> cập nhật dấu ✓
  window.addEventListener('storage',function(e){if(e.key==='hyv_lesson_scores') ve();});
  function datCao(){document.body.style.setProperty('--lt-cao',bar.offsetHeight+'px');}
  var henCo=null;
  window.addEventListener('resize',function(){clearTimeout(henCo);henCo=setTimeout(function(){ve();giuaBuoc();datCao();},120);});
  // phông chữ nạp xong làm đổi bề rộng nhãn -> tính lại vạch tiến độ
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ve();datCao();});

  window.ltLoTrinh={
    dongBo:dongBo,
    capNhat:ve,
    moHash:function(h){
      var id=tuHash(h); if(!id||!mo(id,{cuon:false})) return false;
      // Trình duyệt tự cuộn tới phần tử trùng #hash (che mất đầu bước) -> đặt lại cho đầu bước nằm ngay dưới thanh lộ trình
      var dat=function(){window.scrollTo(0,Math.max(0,dau.getBoundingClientRect().top+window.pageYOffset-bar.offsetHeight-10));};
      if(document.readyState==='complete') setTimeout(dat,0); else window.addEventListener('load',function(){setTimeout(dat,0);},{once:true});
      return true;
    },
    buoc:function(){return BUOC.map(function(b){return {key:b.key,ten:b.ten,con:b.con.map(function(c){return c.id;})};});}
  };

  // Mục đang mở sẵn trong HTML (Khởi động / Từ mới) -> tô bước tương ứng
  var dangMo=document.querySelector('.main > .section.active');
  if(dangMo&&viTri(dangMo.id)>=0) dongBo(dangMo.id); else showTab(DUNG[0].id);
  datCao();
})();

// ══════════════════════════════════════════
// MỞ SẴN TAB THEO #hash (đến từ hub "Danh sách bài học" ở trang chủ)
// ══════════════════════════════════════════
// Co lo trinh thi #hash cu (#vocab, #match...) va #hash moi (#game, #final, #buoc-3) deu
// duoc anh xa ve dung buoc / buoc con; khong co thi giu cach cu (bam the tuong ung).
(function openTabFromHash(){
  var tabId=location.hash.replace('#','');
  if(!tabId) return;
  if(window.ltLoTrinh&&window.ltLoTrinh.moHash(tabId)) return;
  var btn=document.querySelector('.tab-btn[data-tab="'+tabId+'"]');
  if(btn) btn.click();
})();

// ══════════════════════════════════════════
// NGỮ PHÁP: VÍ DỤ TRƯỚC — QUY TẮC SAU (renderer dùng chung trong widgets.js)
// ══════════════════════════════════════════
document.addEventListener('DOMContentLoaded',function(){
  var sec=document.getElementById('grammar');
  if(!sec||!window.hwGrammarDiscover) return;
  var cards=sec.querySelectorAll('.grammar-card');
  if(!cards.length) return;
  var points=window.hwGrammarDiscover.parse(sec);
  var box=document.createElement('div');
  box.className='gd-wrap';
  cards[0].parentNode.insertBefore(box,cards[0]);
  cards.forEach(function(c){c.remove();});
  window.hwGrammarDiscover.render(box,points,{key:location.pathname,speak:function(t){if(typeof speakZh==='function')speakZh(t);}});
  gdTungDiem(box,sec);
});

// Ngữ pháp TỪNG ĐIỂM (2026-12-24): bài nhiều điểm (HSK5/6/顶石 có tới 18 điểm ~ 28 màn điện thoại) không đổ
// hết một lượt — mỗi lần một điểm, có 'Điểm x/N', dải số để nhảy, nút điểm sau; vẫn có 'Xem tất cả' để ôn.
function gdTungDiem(box,sec){
  var pts=[].slice.call(box.querySelectorAll(':scope > .gd-point'));
  if(pts.length<4) return;
  var KHOA='hyv_gd_diem:'+location.pathname, dang=0, tatCa=false;
  try{dang=Math.min(pts.length-1,Math.max(0,Number(sessionStorage.getItem(KHOA))||0));}catch(e){}
  function ten(p){var t=p.querySelector('.gd-title span:last-child');return t?t.textContent.trim():'';}
  var thanh=document.createElement('div');
  thanh.className='gd-trang';
  thanh.innerHTML='<div class="gd-trang-dau"><span class="gd-trang-so"></span><button type="button" class="gd-trang-het">Xem tất cả</button></div>'+
    '<div class="gd-trang-dai" role="tablist" aria-label="Chọn điểm ngữ pháp">'+pts.map(function(p,i){return '<button type="button" role="tab" data-gd-i="'+i+'" title="'+ten(p).replace(/"/g,'&quot;')+'">'+(i+1)+'</button>';}).join('')+'</div>';
  box.insertBefore(thanh,pts[0]);
  var xem={};
  pts.forEach(function(p,i){
    var c=document.createElement('div');
    c.className='gd-trang-chan';
    c.innerHTML=(i>0?'<button type="button" class="gd-truoc">← Điểm '+i+'</button>':'<span></span>')+
      (i<pts.length-1?'<button type="button" class="gd-sau">Điểm sau: '+ten(pts[i+1]).replace(/</g,'&lt;')+' →</button>':'<span class="gd-het">Đã xem hết '+pts.length+' điểm ✓</span>');
    p.appendChild(c);
    var t=c.querySelector('.gd-truoc'),n=c.querySelector('.gd-sau');
    if(t) t.addEventListener('click',function(){den(i-1,true);});
    if(n) n.addEventListener('click',function(){den(i+1,true);});
  });
  function den(i,cuon){
    dang=i;xem[i]=1;
    try{sessionStorage.setItem(KHOA,String(i));}catch(e){}
    pts.forEach(function(p,k){p.hidden=!tatCa&&k!==i;p.querySelector('.gd-trang-chan').hidden=tatCa;});
    thanh.querySelector('.gd-trang-so').innerHTML=tatCa?'Đang xem cả <b>'+pts.length+'</b> điểm':'Điểm <b>'+(i+1)+'</b>/'+pts.length;
    thanh.querySelector('.gd-trang-het').textContent=tatCa?'Học từng điểm':'Xem tất cả';
    [].forEach.call(thanh.querySelectorAll('[data-gd-i]'),function(b,k){b.classList.toggle('is-dang',!tatCa&&k===i);b.classList.toggle('da-xem',!!xem[k]);b.setAttribute('aria-selected',!tatCa&&k===i?'true':'false');});
    var nut=thanh.querySelector('[data-gd-i="'+i+'"]'),dai=thanh.querySelector('.gd-trang-dai');
    if(nut&&dai.scrollWidth>dai.clientWidth) dai.scrollLeft=nut.offsetLeft-dai.clientWidth/2+nut.offsetWidth/2;
    if(cuon){var cao=parseInt(getComputedStyle(document.body).getPropertyValue('--lt-cao'),10)||0,y=thanh.getBoundingClientRect().top+window.pageYOffset-cao-70;window.scrollTo({top:Math.max(0,y),behavior:'smooth'});}
  }
  thanh.addEventListener('click',function(e){
    var b=e.target.closest('[data-gd-i]');
    if(b){tatCa=false;den(Number(b.getAttribute('data-gd-i')),false);return;}
    if(e.target.closest('.gd-trang-het')){tatCa=!tatCa;den(dang,false);}
  });
  den(dang,false);
}

// ══════════════════════════════════════════
// BIỂU TƯỢNG: thay emoji ở tiêu đề mục / chip đầu trang bằng icon nét của thanh tab
// ══════════════════════════════════════════
(function(){
  var EMO=/^(?:\p{Extended_Pictographic}|\uFE0F|\u200D|\s)+/u;
  function svgTab(id){ var s=document.querySelector('.tab-btn[data-tab="'+id+'"] svg'); return s?s.cloneNode(true):null; }
  function boEmoji(el){
    var n=el.firstChild;
    while(n&&n.nodeType===3&&!n.nodeValue.trim()) n=n.nextSibling;
    if(!n||n.nodeType!==3) return null;
    var so=n.nodeValue.match(/^\s*(\d)\uFE0F?\u20E3\s*/);
    if(so){ n.nodeValue=n.nodeValue.slice(so[0].length); return {so:so[1]}; }
    var m=n.nodeValue.match(EMO);
    if(!m||!m[0].trim()) return null;
    n.nodeValue=n.nodeValue.slice(m[0].length);
    return {emo:m[0].trim()};
  }
  document.querySelectorAll('.sec-title').forEach(function(t){
    var r=boEmoji(t); if(!r) return;
    var sec=t.closest('.section');
    var dau=sec&&sec.querySelector('.sec-title')===t;
    var ic=dau&&svgTab(sec.id);
    // So 1️⃣–5️⃣ cu (phan diem cua Tong ket) de lan voi so buoc cua lo trinh -> dung icon cua muc
    if(r.so&&!ic){ if(document.body.classList.contains('co-lo-trinh')) return; var b=document.createElement('span'); b.className='sec-num'; b.textContent=r.so; t.insertBefore(b,t.firstChild); return; }
    if(ic){ ic.setAttribute('class','sec-ico'); t.insertBefore(ic,t.firstChild); }
  });
  document.querySelectorAll('.sec-sub').forEach(boEmoji);
  var CHIP={'📚':'vocab','💬':'dialog','📖':'dialog','📐':'grammar'};
  document.querySelectorAll('.header-meta .h-chip, .lesson-tab').forEach(function(c){
    var r=boEmoji(c); if(!r||!r.emo) return;
    var ic=c.classList.contains('h-chip')&&CHIP[r.emo]&&svgTab(CHIP[r.emo]);
    if(ic){ ic.setAttribute('class','h-ico'); c.insertBefore(ic,c.firstChild); }
  });
})();

// ══════════════════════════════════════════
// PHIÊN ÂM THEO QUY TẮC CHUNG (public/js/pinyin-che-do.js — PinyinCheDo.nen):
// HSK1 / HSK1 3.0 / YCT hiện pinyin của câu; HSK2 trở lên ẩn, chạm 👁 để hiện từng dòng.
// Học sinh chọn "Phiên âm: Luôn hiện / Ẩn, chạm để hiện / Theo cấp độ" ở đầu trang
// (lưu hyv_phien_am, dùng chung mọi nơi dùng PinyinCheDo; lựa chọn cũ hyv_py_bai vẫn
// được đọc lại). Pinyin của từ mới (thẻ từ) luôn hiện; thẻ nhớ ẩn pinyin mặt trước
// theo cùng quy tắc.
// ══════════════════════════════════════════
(function(){
  var m=location.pathname.match(/\/(?:([a-z0-9]+)-)?bai-(\d+)\.html/);
  var meta=document.querySelector('.header-meta');
  if(!m||!meta) return;
  var cap=m[1]||'hsk2';
  var soCap=/^(hsk1|hsk1v3|yct)$/.test(cap);
  var NHAN={cap:'Theo cấp độ (mặc định)',hien:'Luôn hiện',an:'Ẩn, chạm để hiện'};
  function P(){ return window.PinyinCheDo||null; }
  // Chưa nạp xong pinyin-che-do.js (hoặc nạp lỗi) thì tạm theo cấp độ
  function cheDo(){ return P()?P().cheDo():'cap'; }
  function canAn(){ return P()?P().nen(cap,'hoc')==='an':!soCap; }
  var mo=canAn();
  var PY='.dlg-py,.vc-ex-py,.model-py,.drill-py,.qa-py,.ts-py,.h4-ex-py,.h4-tb-py,.f-front .f-py';
  var chip=document.createElement('label');
  chip.className='h-chip h-chip-py';
  chip.innerHTML='<span>Phiên âm:</span> <select aria-label="Cách hiện phiên âm (pinyin)">'+
    ['cap','hien','an'].map(function(v){return '<option value="'+v+'">'+NHAN[v]+'</option>';}).join('')+'</select>';
  var sel=chip.querySelector('select');
  var goiY=document.createElement('p');
  goiY.className='py-goi-y';
  goiY.innerHTML='Pinyin của câu đang ẩn để em tập đọc chữ Hán — chạm 👁 ở dòng nào thì dòng đó hiện. <button type="button" class="py-hien-het">Luôn hiện pinyin</button>';
  goiY.querySelector('button').addEventListener('click',function(){ if(P()) P().datCheDo('hien'); });
  var dlgHead=document.querySelector('#dialog .sec-head');
  if(dlgHead) dlgHead.appendChild(goiY);
  function ap(){
    mo=canAn();
    document.body.classList.toggle('py-mo',mo);
    sel.value=cheDo();
    sel.options[0].textContent='Theo cấp độ ('+(soCap?'đang hiện':'đang ẩn')+')';
    chip.title=mo?'Pinyin đang ẩn — chạm 👁 để hiện từng dòng':'Pinyin đang hiện dưới chữ Hán';
    goiY.hidden=!mo;
  }
  sel.addEventListener('change',function(){
    document.querySelectorAll('.py-lo').forEach(function(e){ e.classList.remove('py-lo'); });
    if(P()) P().datCheDo(sel.value);
  });
  window.addEventListener('pinyinchedo',ap);
  meta.insertBefore(chip,meta.firstChild); // dau hang: tren dien thoai hang chip cuon ngang
  ap();
  if(!P()){ var sc=document.getElementById('pcd-script'); if(sc) sc.addEventListener('load',ap); }
  // chạm vào pinyin đang ẩn: hiện dòng đó (bắt sớm để không lật thẻ / chọn đáp án)
  document.addEventListener('click',function(e){
    // sang thẻ nhớ khác: pinyin mặt trước ẩn lại theo quy tắc
    var fl=e.target.closest&&e.target.closest('[data-action="flash-prev"],[data-action="flash-next"],[data-action="flash-shuffle"]');
    if(fl){ document.querySelectorAll('.f-py.py-lo').forEach(function(x){ x.classList.remove('py-lo'); }); return; }
    if(!mo) return;
    var el=e.target.closest&&e.target.closest(PY);
    if(!el||el.classList.contains('py-lo')) return;
    e.stopPropagation(); e.preventDefault();
    el.classList.add('py-lo');
  },true);
})();

// Ban do HSK (2026-12-24): "Em đã biết X% từ của bài này" o dau trang — dem tu cua bai (vocabData) da o
// hop nho 2+ trong lich on tren may (hyv_srs, cung quy uoc voi /js/ban-do-hsk.js). Chua biet tu nao thi khong hien.
(function(){
  try{
    if(typeof vocabData==='undefined'||!vocabData||!vocabData.length) return;
    var srs=JSON.parse(localStorage.getItem('hyv_srs')||'{}')||{};
    var ds=[],biet=0;
    vocabData.forEach(function(v){
      var z=v&&String(v.zh||'').trim();
      if(!z||ds.indexOf(z)>=0) return;
      ds.push(z);
      if(srs[z]&&(srs[z].box||0)>=2) biet++;
    });
    if(!ds.length||!biet) return;
    var pct=Math.round(biet/ds.length*100);
    var meta=document.querySelector('.site-header .header-meta');
    if(!meta) return;
    var s=document.createElement('span');
    s.className='h-chip h-chip-biet';
    s.title='Em đã biết '+biet+'/'+ds.length+' từ (từ đã ôn đúng qua ít nhất 2 ngày)';
    s.textContent='🗺️ '+(pct>=100?'Em đã biết hết từ của bài này':'Em đã biết '+pct+'% từ của bài này');
    meta.appendChild(s);
  }catch(e){}
})();
