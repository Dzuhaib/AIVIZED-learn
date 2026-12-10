# Generates public/images/og-cover.png (1200x630) — run once, re-run if branding changes.
Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 630
$bmp = New-Object System.Drawing.Bitmap($width, $height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

function Get-Font([string]$family, [float]$size, [System.Drawing.FontStyle]$style) {
  try { return New-Object System.Drawing.Font($family, $size, $style, [System.Drawing.GraphicsUnit]::Pixel) }
  catch { return New-Object System.Drawing.Font('Segoe UI', $size, $style, [System.Drawing.GraphicsUnit]::Pixel) }
}

$bg     = [System.Drawing.Color]::FromArgb(255, 8, 8, 8)
$border = [System.Drawing.Color]::FromArgb(255, 41, 41, 41)
$purple = [System.Drawing.Color]::FromArgb(255, 139, 92, 246)
$white  = [System.Drawing.Color]::FromArgb(255, 255, 255, 255)
$gray   = [System.Drawing.Color]::FromArgb(255, 161, 161, 170)
$dim    = [System.Drawing.Color]::FromArgb(255, 113, 113, 122)

$brushBg     = New-Object System.Drawing.SolidBrush($bg)
$brushPurple = New-Object System.Drawing.SolidBrush($purple)
$brushWhite  = New-Object System.Drawing.SolidBrush($white)
$brushGray   = New-Object System.Drawing.SolidBrush($gray)
$brushDim    = New-Object System.Drawing.SolidBrush($dim)
$penBorder   = New-Object System.Drawing.Pen($border, 2)

$g.FillRectangle($brushBg, 0, 0, $width, $height)
$g.DrawRectangle($penBorder, 1, 1, $width - 2, $height - 2)

# Logo mark: AIVIZED icon
$iconPath = Join-Path $PSScriptRoot '..\public\images\aivized-icon.png'
$iconImg = New-Object System.Drawing.Bitmap($iconPath)
$g.DrawImage($iconImg, 80, 88, 96, 96)
$iconImg.Dispose()

# Brand title
$titleFont = Get-Font 'Segoe UI Semibold' 68 ([System.Drawing.FontStyle]::Bold)
$g.DrawString('AIVIZED Learn', $titleFont, $brushWhite, 80, 258)

# Accent rule
$g.FillRectangle($brushPurple, 80, 360, 120, 6)

# Tagline
$subFont = Get-Font 'Segoe UI' 36 ([System.Drawing.FontStyle]::Regular)
$g.DrawString('Practical courses in AI automation and modern skills', $subFont, $brushGray, 80, 400)

# Footer line
$footFont = Get-Font 'Segoe UI' 26 ([System.Drawing.FontStyle]::Regular)
$g.DrawString('Explore courses  |  Enquire directly on WhatsApp', $footFont, $brushDim, 80, 520)

$dir = Join-Path $PSScriptRoot '..\public\images'
if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
$out = Join-Path $dir 'og-cover.png'
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$bmp.Dispose()
Write-Host "Saved $out"
