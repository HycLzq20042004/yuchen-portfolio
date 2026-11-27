$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$projectRoot = "C:\Users\huang\.gemini\antigravity\scratch\yuchen-portfolio"
$scriptsDir = Join-Path $projectRoot "scripts"
$icoPath = Join-Path $scriptsDir "portfolio.ico"
$vbsPath = Join-Path $scriptsDir "open-portfolio.vbs"
$desktopLnk = "C:\Users\huang\Desktop\黄宇辰个人网站.lnk"

# 1. Render crisp 256x256 obsidian + cyan YH monogram icon
$size = 256
$bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear([System.Drawing.Color]::Transparent)

# Rounded rectangle helper
function New-RoundedRectPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $r * 2
    $path.AddArc($x, $y, $d, $d, 180, 90)
    $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
    $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
    $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
    $path.CloseFigure()
    return $path
}

$bgPath = New-RoundedRectPath 14 14 228 228 48
$bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Point(14, 14)),
    (New-Object System.Drawing.Point(242, 242)),
    ([System.Drawing.Color]::FromArgb(255, 8, 16, 30)),
    ([System.Drawing.Color]::FromArgb(255, 5, 8, 15))
)
$g.FillPath($bgBrush, $bgPath)

# Subtle internal grid accent
$gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(28, 34, 211, 238), 1.5)
for ($i = 56; $i -le 200; $i += 48) {
    $g.DrawLine($gridPen, 28, $i, 228, $i)
    $g.DrawLine($gridPen, $i, 28, $i, 228)
}

# Glowing cyan/amber border
$borderBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Point(14, 14)),
    (New-Object System.Drawing.Point(242, 242)),
    ([System.Drawing.Color]::FromArgb(255, 34, 211, 238)),
    ([System.Drawing.Color]::FromArgb(255, 245, 158, 11))
)
$borderPen = New-Object System.Drawing.Pen($borderBrush, 8)
$g.DrawPath($borderPen, $bgPath)

# Monogram "YH"
$font = New-Object System.Drawing.Font("Segoe UI", 94, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$sf.LineAlignment = [System.Drawing.StringAlignment]::Center
$textBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Point(40, 60)),
    (New-Object System.Drawing.Point(216, 196)),
    ([System.Drawing.Color]::FromArgb(255, 248, 250, 252)),
    ([System.Drawing.Color]::FromArgb(255, 103, 232, 249))
)
$g.DrawString("YH", $font, $textBrush, (New-Object System.Drawing.RectangleF(0, 10, 256, 226)), $sf)

# Live emerald telemetry dot
$dotGlow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(70, 16, 185, 129))
$g.FillEllipse($dotGlow, 184, 34, 36, 36)
$dotCore = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))
$g.FillEllipse($dotCore, 193, 43, 18, 18)

# Bottom telemetry bar
$barBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(210, 245, 158, 11))
$g.FillRectangle($barBrush, 82, 198, 92, 6)

# Encode as PNG inside ICO container
$ms = New-Object System.IO.MemoryStream
$bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
$pngBytes = $ms.ToArray()
$ms.Dispose()
$g.Dispose()
$bmp.Dispose()

$icoStream = [System.IO.File]::Open($icoPath, [System.IO.FileMode]::Create)
$bw = New-Object System.IO.BinaryWriter($icoStream)
$bw.Write([UInt16]0)                    # Reserved
$bw.Write([UInt16]1)                    # Type: ICO
$bw.Write([UInt16]1)                    # Image count: 1
$bw.Write([Byte]0)                      # Width: 256
$bw.Write([Byte]0)                      # Height: 256
$bw.Write([Byte]0)                      # Colors
$bw.Write([Byte]0)                      # Reserved
$bw.Write([UInt16]1)                    # Planes
$bw.Write([UInt16]32)                   # BPP
$bw.Write([UInt32]$pngBytes.Length)     # Payload bytes
$bw.Write([UInt32]22)                   # Offset
$bw.Write($pngBytes)
$bw.Close()
$icoStream.Close()

# 2. Create Desktop Shortcut
$wsh = New-Object -ComObject WScript.Shell
$sc = $wsh.CreateShortcut($desktopLnk)
$sc.TargetPath = "C:\Windows\System32\wscript.exe"
$sc.Arguments = "`"$vbsPath`""
$sc.WorkingDirectory = $projectRoot
$sc.IconLocation = "$icoPath,0"
$sc.Description = "黄宇辰互动个人网站 (Yuchen Huang Portfolio · http://127.0.0.1:4178)"
$sc.Save()

Write-Output "ICON_CREATED: $icoPath ($((Get-Item $icoPath).Length) bytes)"
Write-Output "SHORTCUT_CREATED: $desktopLnk"
