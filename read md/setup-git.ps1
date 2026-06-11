# Script para inicializar Git en Curriculum_Web con GitHub
# Ejecutar con: powershell -ExecutionPolicy Bypass -File setup-git.ps1

Write-Host "==========================================" -ForegroundColor Green
Write-Host "Configurando Git + GitHub - Curriculum_Web" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""

# Configurar alias de Git
$gitPath = "C:\Program Files\Git\bin\git.exe"
Set-Alias -Name git -Value $gitPath -Force
$env:PATH = "C:\Program Files\Git\bin;" + $env:PATH

# Configuración
$githubUser = "Lucaro89"
$githubEmail = "lc1246ro.ut@cendi.edu.co"
$repoName = "Curriculum_Web"
$remoteUrl = "https://github.com/$githubUser/$repoName.git"

# 1. Verificar Git
Write-Host "1. Verificando Git..." -ForegroundColor Cyan
git --version
Write-Host ""

# 2. Mostrar directorio actual
Write-Host "2. Directorio actual:" -ForegroundColor Cyan
$currentPath = Get-Location
Write-Host $currentPath
Write-Host ""

# 3. Configurar usuario y email global
Write-Host "3. Configurando usuario y email de Git..." -ForegroundColor Cyan
git config --global user.name "$githubUser"
git config --global user.email "$githubEmail"
Write-Host "   Usuario: $githubUser" -ForegroundColor Green
Write-Host "   Email: $githubEmail" -ForegroundColor Green
Write-Host ""

# 4. Inicializar repositorio
Write-Host "4. Inicializando repositorio Git..." -ForegroundColor Cyan
if (Test-Path ".\.git") {
    Write-Host "   El repositorio ya existe" -ForegroundColor Yellow
} else {
    git init
    Write-Host "   Repositorio inicializado" -ForegroundColor Green
}
Write-Host ""

# 5. Configurar rama principal como main
Write-Host "5. Configurando rama principal..." -ForegroundColor Cyan
git branch -M main
Write-Host "   Rama configurada como: main" -ForegroundColor Green
Write-Host ""

# 6. Agregar repositorio remoto
Write-Host "6. Agregando repositorio remoto..." -ForegroundColor Cyan
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    Write-Host "   El remoto ya existe: $existingRemote" -ForegroundColor Yellow
    Write-Host "   Actualizando URL..." -ForegroundColor Cyan
    git remote set-url origin $remoteUrl
} else {
    git remote add origin $remoteUrl
    Write-Host "   Remoto agregado: $remoteUrl" -ForegroundColor Green
}
Write-Host ""

# 7. Verificar remoto
Write-Host "7. Verificando remoto..." -ForegroundColor Cyan
git remote -v
Write-Host ""

# 8. Agregar archivos
Write-Host "8. Agregando archivos..." -ForegroundColor Cyan
git add .
git status
Write-Host ""

# 9. Crear primer commit (si no existe)
Write-Host "9. Creando commit..." -ForegroundColor Cyan
$commitCount = (git rev-list --all --count 2>$null)
if ($commitCount -eq 0) {
    git commit -m "Initial commit: Curriculum_Web project setup"
    Write-Host "   Primer commit creado" -ForegroundColor Green
} else {
    Write-Host "   Ya existen commits" -ForegroundColor Yellow
}
Write-Host ""

# 10. Ver historial de commits
Write-Host "10. Historial de commits:" -ForegroundColor Cyan
git log --oneline -5
Write-Host ""

# 11. Instrucciones finales
Write-Host "==========================================" -ForegroundColor Green
Write-Host "Proximos pasos:" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host "1. Asegurate de que el repositorio existe en GitHub:" -ForegroundColor White
Write-Host "   https://github.com/$githubUser/$repoName" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Para enviar cambios a GitHub, ejecuta:" -ForegroundColor White
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Si necesitas autenticarte:" -ForegroundColor White
Write-Host "   - HTTPS: usa Personal Access Token como contraseña" -ForegroundColor Cyan
Write-Host "   - SSH: configura tus claves SSH en GitHub" -ForegroundColor Cyan
Write-Host ""

# Crear rama de prueba
Write-Host "7. Creando rama de prueba..." -ForegroundColor Cyan
git checkout -b prueba-rollback
Write-Host ""

# Crear cambio en rama de prueba
Write-Host "8. Creando cambio en rama prueba-rollback..." -ForegroundColor Cyan
"# Curriculum_Web - Prueba" | Out-File -Encoding UTF8 "README_TEST.md"
git add README_TEST.md
git commit -m "Cambio de prueba en rama prueba-rollback"
Write-Host ""

# Volver a master/main
Write-Host "9. Volviendo a rama principal..." -ForegroundColor Cyan
try {
    git checkout master
} catch {
    git checkout main
}
Write-Host ""

# Ver logs
Write-Host "10. Mostrando histórico de commits..." -ForegroundColor Cyan
git log --oneline --all --decorate --graph -n 20
Write-Host ""

# Ver branches
Write-Host "11. Ramas disponibles:" -ForegroundColor Cyan
git branch -a
Write-Host ""

# Ver status
Write-Host "12. Estado actual:" -ForegroundColor Cyan
git status
Write-Host ""

# Configuración de Git
Write-Host "13. Configuración de Git:" -ForegroundColor Cyan
git config --list --show-origin | Select-String -Pattern "user\.|credential\."
Write-Host ""

Write-Host "==========================================" -ForegroundColor Green
Write-Host "Setup completado!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Próximos pasos:" -ForegroundColor Yellow
Write-Host "1. Crear repositorio en https://github.com/new" -ForegroundColor White
Write-Host "2. Ejecutar: git remote add origin https://github.com/USUARIO/Curriculum_Web.git" -ForegroundColor White
Write-Host "3. Ejecutar: git branch -M main" -ForegroundColor White
Write-Host "4. Ejecutar: git push -u origin main" -ForegroundColor White
Write-Host ""
