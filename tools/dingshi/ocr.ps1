# Nhan chu Trung (Windows.Media.Ocr zh-Hans) cho moi anh trang trong thu muc.
# Dung: powershell -File ocr.ps1 <thu-muc-anh> <thu-muc-ra-txt>
param([string]$Vao, [string]$Ra)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($op, [Type]$t) { $task = $asTask.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(-1) | Out-Null; $task.Result }
$null = [Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime]
$lang = [Windows.Globalization.Language]::new("zh-Hans-CN")
$eng = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($lang)
if (-not $eng) { throw "khong tao duoc OCR zh-Hans" }
New-Item -ItemType Directory -Force $Ra | Out-Null
Get-ChildItem $Vao -Filter *.jpg | Sort-Object Name | ForEach-Object {
  $out = Join-Path $Ra ($_.BaseName + '.txt')
  if (Test-Path $out) { return }
  $f = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($_.FullName)) ([Windows.Storage.StorageFile])
  $s = Await ($f.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $d = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($s)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $b = Await ($d.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $r = Await ($eng.RecognizeAsync($b)) ([Windows.Media.Ocr.OcrResult])
  $lines = New-Object System.Collections.Generic.List[string]
  foreach ($ln in $r.Lines) { $ws = @($ln.Words); $bx = $ws[0].BoundingRect; $lines.Add(("{0:D4} {1:D4} | {2}" -f [int]$bx.Y, [int]$bx.X, (($ws | ForEach-Object { $_.Text }) -join " "))) }
  [IO.File]::WriteAllText($out, ($lines -join "`n"), [Text.Encoding]::UTF8)
  $s.Dispose()
}
"ocr xong"
