﻿# ==============================================================================
# 法海津梁｜漢傳佛教影音藏經閣 — Windows 10 內建本機伺服器
# 免安裝 Python / Node.js，直接使用 Windows 10 內建 PowerShell + .NET HttpListener
# 確保 YouTube 內嵌播放器與選集 API 於 Chrome 100% 順暢運作
# ==============================================================================

$ErrorActionPreference = "Stop"
$RootDir = [System.IO.Path]::GetFullPath($PSScriptRoot)

$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".ico"  = "image/x-icon"
    ".txt"  = "text/plain; charset=utf-8"
}

$Listener = $null
$ChosenPort = 8788

for ($port = 8788; $port -le 8799; $port++) {
    $tryListener = New-Object System.Net.HttpListener
    $tryListener.Prefixes.Add("http://127.0.0.1:$port/")
    try {
        $tryListener.Start()
        $Listener = $tryListener
        $ChosenPort = $port
        break
    } catch {
        $tryListener.Close()
    }
}

if (-not $Listener) {
    Write-Host "[錯誤] 無法啟動本機連接埠 8788-8799，請改為直接雙擊 index.html 開啟。" -ForegroundColor Red
    Read-Host "按 Enter 鍵結束"
    exit 1
}

$Url = "http://127.0.0.1:$ChosenPort/index.html"

Write-Host ""
Write-Host "============================================================" -ForegroundColor Yellow
Write-Host "  法海津梁｜漢傳佛教影音藏經閣 已啟動！" -ForegroundColor Green
Write-Host "  本機網址：$Url" -ForegroundColor Cyan
Write-Host "  使用完畢後，直接關閉此黑色視窗即可停止伺服器。" -ForegroundColor Gray
Write-Host "============================================================" -ForegroundColor Yellow
Write-Host ""

# 優先以 Google Chrome 開啟，若未安裝於預設路徑則以系統預設瀏覽器開啟
$ChromePaths = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
    "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
)

$ChromeExe = $ChromePaths | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($ChromeExe) {
    Start-Process -FilePath $ChromeExe -ArgumentList $Url
} else {
    Start-Process $Url
}

try {
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response

        $RelPath = [System.Uri]::UnescapeDataString($Request.Url.AbsolutePath.TrimStart('/'))
        if ([string]::IsNullOrWhiteSpace($RelPath)) {
            $RelPath = "index.html"
        }

        $SafeRelPath = $RelPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar)
        $FullPath = [System.IO.Path]::GetFullPath((Join-Path $RootDir $SafeRelPath))

        if ($FullPath.StartsWith($RootDir, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $FullPath -PathType Leaf)) {
            $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
            $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
            $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
            $Response.StatusCode = 200
            $Response.ContentType = $ContentType
            $Response.Headers.Add("Cache-Control", "no-cache")
            $Response.ContentLength64 = $Bytes.Length
            $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
        } else {
            $Response.StatusCode = 404
            $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $Response.ContentType = "text/plain; charset=utf-8"
            $Response.ContentLength64 = $NotFound.Length
            $Response.OutputStream.Write($NotFound, 0, $NotFound.Length)
        }
        $Response.OutputStream.Close()
    }
} finally {
    if ($Listener) {
        $Listener.Stop()
        $Listener.Close()
    }
}
