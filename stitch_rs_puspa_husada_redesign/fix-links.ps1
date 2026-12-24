$root = "D:\rumahsakituspaweb"
$base = "stitch_rs_puspa_husada_redesign"

$map = @{
  "/stitch_rs_puspa_husada_redesign/rs_puspa_husada_beranda/code"                      = "/$base/rs_puspa_husada_beranda/code.html"
  "/stitch_rs_puspa_husada_redesign/rs_puspa_husada_booking_janji_temu/code"           = "/$base/rs_puspa_husada_booking_janji_temu/code.html"
  "/stitch_rs_puspa_husada_redesign/rs_puspa_husada_cari_dokter_jadwal_praktik/code"   = "/$base/rs_puspa_husada_cari_dokter_jadwal_praktik/code.html"
  "/stitch_rs_puspa_husada_redesign/rs_puspa_husada_dasbor_pendaftaran_pasien/code"    = "/$base/rs_puspa_husada_dasbor_pendaftaran_pasien/code.html"
  "/stitch_rs_puspa_husada_redesign/rs_puspa_husada_portal_login_staf/code"            = "/$base/rs_puspa_husada_portal_login_staf/code.html"
  "/stitch_rs_puspa_husada_redesign/rs_puspa_husada_rekam_medis_singkat_pasien/code"   = "/$base/rs_puspa_husada_rekam_medis_singkat_pasien/code.html"
}

$files = @()
if (Test-Path "$root\index.html") { $files += Get-Item "$root\index.html" }
$files += Get-ChildItem -Path "$root\$base" -Filter *.html -Recurse

foreach ($file in $files) {
  $content = Get-Content $file.FullName -Raw
  $changed = $false
  foreach ($k in $map.Keys) {
    if ($content.Contains($k)) {
      $content = $content.Replace($k, $map[$k])
      $changed = $true
    }
  }
  if ($changed) {
    Set-Content -Path $file.FullName -Value $content -NoNewline
    Write-Host "Updated: $($file.FullName)"
  }
}