param([string]$Nguon, [string]$Dich)
# Xuat moi trang chieu (bo trang an) thanh PNG 1600 px ngang + meta.json (tieu de, co am thanh/hieu ung)
$ErrorActionPreference = 'Stop'
$ds = @()
Get-ChildItem -LiteralPath $Nguon -Filter *.pptx | ForEach-Object { $ds += [pscustomobject]@{ id = $_.BaseName; tep = $_.FullName } }
$pp = New-Object -ComObject PowerPoint.Application
foreach ($x in $ds) {
  $ra = Join-Path $Dich $x.id
  if (Test-Path (Join-Path $ra 'meta.json')) { Write-Output ('bo qua ' + $x.id); continue }
  New-Item -ItemType Directory -Force $ra | Out-Null
  try { $p = $pp.Presentations.Open($x.tep, -1, 0, 0) } catch { Write-Output ('LOI mo ' + $x.id + ': ' + $_.Exception.Message); continue }  # ReadOnly, Untitled=false, WithWindow=false
  $W = 1600; $H = [int][math]::Round(1600 * $p.PageSetup.SlideHeight / $p.PageSetup.SlideWidth)
  $trang = @(); $k = 0
  foreach ($s in $p.Slides) {
    if ($s.SlideShowTransition.Hidden -eq -1) { continue }
    $k++
    $f = Join-Path $ra ('{0:D3}.png' -f $k)
    $s.Export($f, 'PNG', $W, $H)
    $tieu = ''
    try { if ($s.Shapes.HasTitle) { $tieu = $s.Shapes.Title.TextFrame.TextRange.Text } } catch {}
    if (-not $tieu) { foreach ($sh in $s.Shapes) { try { if ($sh.HasTextFrame -and $sh.TextFrame.HasText) { $tieu = $sh.TextFrame.TextRange.Text; break } } catch {} } }
    $media = 0; foreach ($sh in $s.Shapes) { if ($sh.Type -eq 16) { $media++ } }
    $trang += [pscustomobject]@{ so = $k; goc = $s.SlideIndex; tieu = ($tieu -replace '\s+', ' ').Trim(); media = $media; hieuUng = $s.TimeLine.MainSequence.Count }
  }
  $meta = [pscustomobject]@{ id = $x.id; tep = [IO.Path]::GetFileName($x.tep); w = $W; h = $H; trang = $trang }
  $meta | ConvertTo-Json -Depth 5 | Out-File -Encoding utf8 (Join-Path $ra 'meta.json')
  $p.Close()
  Write-Output ($x.id + ': ' + $k + ' trang')
}
$pp.Quit()
