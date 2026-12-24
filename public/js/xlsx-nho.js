/* Xuat file Excel (.xlsx) ngay tren trinh duyet — khong can thu vien ngoai.
   window.XlsxNho.tai(tenFile, { ten: 'Sổ điểm', dong: [[...], ...], rong: [6, 30, ...], dauDam: 1, dongBang: 2 })
   - dong: mang cac hang; o la so -> o so trong Excel (tinh toan duoc), con lai la chu.
   - dauDam: so hang dau in dam (tieu de + ten cot); dongBang: so hang co dinh khi cuon.
   File zip "stored" (khong nen) gom cac phan toi thieu cua mot workbook. */
(function () {
  'use strict';
  var CRC = null;
  function crc32(b) {
    if (!CRC) {
      CRC = [];
      for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; }
    }
    var x = 0xFFFFFFFF;
    for (var i = 0; i < b.length; i++) x = CRC[(x ^ b[i]) & 0xFF] ^ (x >>> 8);
    return (x ^ 0xFFFFFFFF) >>> 0;
  }
  function utf8(s) {
    if (window.TextEncoder) return new TextEncoder().encode(s);
    var t = unescape(encodeURIComponent(s)), a = new Uint8Array(t.length);
    for (var i = 0; i < t.length; i++) a[i] = t.charCodeAt(i);
    return a;
  }
  function zip(tep) { // tep: [{ ten, du (Uint8Array) }]
    var phan = [], tt = [], vt = 0;
    function u16(v) { return [v & 255, (v >>> 8) & 255]; }
    function u32(v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }
    tep.forEach(function (f) {
      var ten = utf8(f.ten), crc = crc32(f.du), n = f.du.length;
      var dau = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(n), u32(n), u16(ten.length), u16(0));
      phan.push(new Uint8Array(dau), ten, f.du);
      tt.push({ ten: ten, crc: crc, n: n, vt: vt });
      vt += dau.length + ten.length + n;
    });
    var batDauTt = vt, coTt = 0;
    tt.forEach(function (f) {
      var h = [].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(f.crc), u32(f.n), u32(f.n),
        u16(f.ten.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(f.vt));
      phan.push(new Uint8Array(h), f.ten);
      coTt += h.length + f.ten.length;
    });
    phan.push(new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(tt.length), u16(tt.length), u32(coTt), u32(batDauTt), u16(0))));
    return new Blob(phan, { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  function xml(s) {
    return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function cot(i) { var s = ''; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }

  function sheet(o) {
    var dong = o.dong || [], dam = o.dauDam || 0, bang = o.dongBang || 0;
    var h = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
    if (bang) h += '<sheetViews><sheetView workbookViewId="0"><pane ySplit="' + bang + '" topLeftCell="A' + (bang + 1) + '" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>';
    if (o.rong && o.rong.length) {
      h += '<cols>' + o.rong.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols>';
    }
    h += '<sheetData>';
    dong.forEach(function (r, ri) {
      h += '<row r="' + (ri + 1) + '">';
      (r || []).forEach(function (v, ci) {
        if (v == null || v === '') return;
        var ref = cot(ci) + (ri + 1), s = ri < dam ? ' s="1"' : '';
        if (typeof v === 'number' && isFinite(v)) h += '<c r="' + ref + '"' + s + '><v>' + v + '</v></c>';
        else h += '<c r="' + ref + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + xml(v) + '</t></is></c>';
      });
      h += '</row>';
    });
    h += '</sheetData>';
    if (o.gop) h += '<mergeCells count="' + o.gop.length + '">' + o.gop.map(function (g) { return '<mergeCell ref="' + g + '"/>'; }).join('') + '</mergeCells>';
    return h + '</worksheet>';
  }

  function tai(tenFile, o) {
    var tenSheet = xml(String(o.ten || 'Sheet1').replace(/[\\\/?*\[\]:]/g, ' ').slice(0, 31));
    var tep = [
      { ten: '[Content_Types].xml', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
      { ten: '_rels/.rels', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { ten: 'xl/workbook.xml', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + tenSheet + '" sheetId="1" r:id="rId1"/></sheets></workbook>' },
      { ten: 'xl/_rels/workbook.xml.rels', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
        '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { ten: 'xl/styles.xml', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
        '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
        '<fill><patternFill patternType="solid"><fgColor rgb="FFFBE3D6"/><bgColor indexed="64"/></patternFill></fill></fills>' +
        '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
        '<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs>' +
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>' },
      { ten: 'xl/worksheets/sheet1.xml', s: sheet(o) }
    ].map(function (f) { return { ten: f.ten, du: utf8(f.s) }; });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(zip(tep));
    a.download = /\.xlsx$/i.test(tenFile) ? tenFile : tenFile + '.xlsx';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }

  window.XlsxNho = { tai: tai };
})();
