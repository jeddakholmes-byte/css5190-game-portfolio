param(
    [ValidateSet('01', '02', '03', '04', '05')]
    [string[]] $Assignment = @('01', '02', '03', '04', '05'),
    [string] $Editor = 'D:\Programe\UnityEditor\Editor\Unity.exe',
    [string] $AssignmentsDirectory,
    [string] $Assignment01Project,
    [switch] $PrepareOnly
)

$ErrorActionPreference = 'Stop'
$portfolio = Split-Path -Parent $PSScriptRoot
$workspace = Split-Path -Parent $portfolio
$src = if ($AssignmentsDirectory) { (Resolve-Path -LiteralPath $AssignmentsDirectory).Path } else { Join-Path $workspace 'assignments' }
if (-not $Assignment01Project) {
    $archivedProject = Join-Path $src 'A01_simple-interactive-3d-scene/project'
    $Assignment01Project = if (Test-Path -LiteralPath $archivedProject -PathType Container) { $archivedProject } else { 'D:\unity project\CSS5190_A01_226030230' }
}
$projects = @{
    '01' = @($Assignment01Project, 'Assets/Scenes/A01_SimpleInteractive3DScene.unity', 'Simple Interactive 3D Scene', 'simple-interactive-3d-scene')
    '02' = @("$src/A02_orbital-greenhouse/project", 'Assets/Scenes/OrbitalGreenhouse.unity', 'Orbital Greenhouse', 'orbital-greenhouse')
    '03' = @("$src/A03_afterlight-courier/project", 'Assets/Afterlight/Scenes/Afterlight.unity', 'Afterlight Lantern Garden', 'afterlight-lantern-garden')
    '04' = @("$src/A04_eva-blackout/project", 'Assets/Scenes/Blackout.unity', 'EVA Blackout', 'eva-blackout')
    '05' = @("$src/A05_the-last-signal/project", 'Assets/Scenes/The Last Signal.unity', 'The Last Signal', 'the-last-signal')
}

foreach ($number in $Assignment) {
    $source, $scene, $title, $slug = $projects[$number]
    $project = Join-Path $portfolio "build-work/a$number"
    $output = Join-Path $portfolio "docs/games/$slug"
    $log = Join-Path $portfolio "build-work/a$number.log"
    foreach ($folder in @('Assets', 'Packages', 'ProjectSettings')) {
        robocopy (Join-Path $source $folder) (Join-Path $project $folder) /E /NJH /NJS /NFL /NDL /NP /R:1 /W:1 | Out-Null
        if ($LASTEXITCODE -ge 8) { throw "Could not copy $folder for assignment $number (robocopy $LASTEXITCODE)." }
    }
    $scripts = New-Item -ItemType Directory -Force -Path (Join-Path $project 'Assets/Editor')
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'PortfolioWebBuild.cs') -Destination $scripts.FullName
    if ($number -eq '02') {
        Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'KeepContentLoader.xml') -Destination (Join-Path $project 'Assets/link.xml')
    }
    if ($number -eq '04') {
        & (Join-Path $PSScriptRoot 'Set-WebAudio.ps1') -Project $project
    }
    if ($PrepareOnly) { continue }

    Write-Output "Building assignment $number — $title"
    $arguments = @('-batchmode', '-nographics', '-quit', '-projectPath', "`"$project`"", '-buildTarget', 'WebGL', '-executeMethod', 'PortfolioWebBuild.Build', '-portfolioScene', "`"$scene`"", '-portfolioOutput', "`"$output`"", '-portfolioTitle', "`"$title`"", '-logFile', "`"$log`"")
    $process = Start-Process -FilePath $Editor -ArgumentList $arguments -WindowStyle Hidden -PassThru
    $process.WaitForExit()
    if ($process.ExitCode -ne 0 -or -not (Select-String -LiteralPath $log -SimpleMatch 'PORTFOLIO_WEB_OK' -Quiet)) {
        Get-Content -LiteralPath $log -Tail 35 -ErrorAction SilentlyContinue
        throw "Unity Web build failed for assignment $number (exit $($process.ExitCode))."
    }
    Select-String -LiteralPath $log -SimpleMatch 'PORTFOLIO_WEB_OK' | ForEach-Object { $_.Line }
}
