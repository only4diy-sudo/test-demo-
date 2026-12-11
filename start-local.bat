@echo off
setlocal
cd /d "%~dp0"
if not exist "cockbladeV3.swf" (
  echo Copy cockbladeV3.swf into this folder, then run this file again.
  pause
  exit /b 1
)
py -3 -V >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import http.server, webbrowser; server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), http.server.SimpleHTTPRequestHandler); url = f'http://127.0.0.1:{server.server_port}/'; print(url, flush=True); webbrowser.open(url); server.serve_forever()"
  exit /b
)
python -V >nul 2>nul
if not errorlevel 1 (
  python -c "import http.server, webbrowser; server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), http.server.SimpleHTTPRequestHandler); url = f'http://127.0.0.1:{server.server_port}/'; print(url, flush=True); webbrowser.open(url); server.serve_forever()"
  exit /b
)
echo Local preview requires Python 3. You can also test via GitHub Pages.
pause
exit /b 1
