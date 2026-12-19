@echo off
chcp 65001 >nul
title 法海津梁｜漢傳佛教影音藏經閣 (Win10 Chrome 啟動器)
echo 正在啟動「法海津梁｜漢傳佛教影音藏經閣」本機伺服器並開啟 Chrome...
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
if errorlevel 1 (
    echo.
    echo 伺服器啟動發生異常，正嘗試直接以瀏覽器開啟 index.html ...
    start "" "%~dp0index.html"
    pause
)
