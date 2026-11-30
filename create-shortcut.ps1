$desktop = [Environment]::GetFolderPath('Desktop')
if (-not (Test-Path $desktop)) {
    $desktop = Join-Path $env:USERPROFILE 'Desktop'
}
Write-Output "Found Desktop at: $desktop"

$targetBat = "C:\Users\milkd\.gemini\antigravity\scratch\matthew-gcse-app\launch.bat"
$workingDir = "C:\Users\milkd\.gemini\antigravity\scratch\matthew-gcse-app"

# Create .lnk shortcut
$wsh = New-Object -ComObject WScript.Shell
$lnkPath = Join-Path $desktop "Quantum GCSE - Matthew.lnk"
$shortcut = $wsh.CreateShortcut($lnkPath)
$shortcut.TargetPath = $targetBat
$shortcut.WorkingDirectory = $workingDir
$shortcut.Description = "Personalised GCSE Revision App for Matthew"
$shortcut.IconLocation = "shell32.dll,220" # Nice science/gear or monitor icon
$shortcut.Save()

Write-Output "SUCCESS: Created shortcut at $lnkPath"

# Also check OneDrive Desktop if it exists
$oneDriveDesktop = Join-Path $env:USERPROFILE "OneDrive\Desktop"
if (Test-Path $oneDriveDesktop) {
    $oneDriveLnk = Join-Path $oneDriveDesktop "Quantum GCSE - Matthew.lnk"
    $sc2 = $wsh.CreateShortcut($oneDriveLnk)
    $sc2.TargetPath = $targetBat
    $sc2.WorkingDirectory = $workingDir
    $sc2.Description = "Personalised GCSE Revision App for Matthew"
    $sc2.IconLocation = "shell32.dll,220"
    $sc2.Save()
    Write-Output "SUCCESS: Created OneDrive Desktop shortcut at $oneDriveLnk"
}
