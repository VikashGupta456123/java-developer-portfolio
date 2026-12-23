$ErrorActionPreference = "Stop"
$projectDirectory = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectDirectory

$javaHomes = @(
    $env:JAVA_HOME,
    "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot",
    "C:\Program Files\Eclipse Adoptium\jdk-21",
    "C:\Program Files\Eclipse Adoptium\jdk-17",
    "C:\Program Files\Java"
)

$javaHome = $javaHomes |
    Where-Object { $_ -and (Test-Path (Join-Path $_ "bin\java.exe")) } |
    Select-Object -First 1

if (-not $javaHome) {
    throw "Java JDK not found. Install JDK 17 or newer and set JAVA_HOME."
}

$env:JAVA_HOME = $javaHome
$env:Path = "$javaHome\bin;$env:Path"

Write-Host "Starting Task Management API..." -ForegroundColor Cyan
Write-Host "Open http://localhost:8080/api/projects after startup." -ForegroundColor Green
& "$projectDirectory\mvnw.cmd" spring-boot:run
