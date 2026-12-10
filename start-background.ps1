# Starts the AutoSocial dashboard as a hidden background process and turns the YouTube and TikTok schedulers on.
# The server keeps running after VS Code is closed. Run this again after a reboot
# (right-click -> "Run with PowerShell"); it does nothing if the server is already up.
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$port = 3000

# Already running: just make sure the YouTube scheduler is on.
$listening = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if (-not $listening) {
    $node = 'C:\Program Files\nodejs\node.exe'
    if (-not (Test-Path $node)) { $node = (Get-Command node).Source }
    Start-Process -FilePath $node -ArgumentList 'src/dashboard-server.js' -WorkingDirectory $root `
        -WindowStyle Hidden `
        -RedirectStandardOutput (Join-Path $root '.dashboard.background.log') `
        -RedirectStandardError (Join-Path $root '.dashboard.background-error.log')
}

# The dashboard does not auto-start schedulers after a restart, so start them once the server answers.
for ($i = 0; $i -lt 60; $i++) {
    Start-Sleep -Seconds 1
    try {
        Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:$port/api/youtube/start" `
            -ContentType 'application/json' -Body '{}' | Out-Null
        Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:$port/api/start" `
            -ContentType 'application/json' -Body '{}' | Out-Null
        exit 0
    } catch {
        # server not up yet
    }
}
exit 1
