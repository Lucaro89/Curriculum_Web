# Guía Completa: Git, Commits y GitHub para Curriculum_Web

## ESTADO ACTUAL DEL SISTEMA

### ✅ Paso 1: Instalación de Git
- **Estado**: ✅ COMPLETADO
- **Versión instalada**: Git v2.54.0.windows.1
- **Ubicación**: `C:\Program Files\Git\bin\git.exe`
- **Comando para verificar**: `git --version`

### ✅ Paso 2: Configuración Global de Git
- **Estado**: ✅ COMPLETADO
- **Configuraciones aplicadas**:
  - `user.name`: "Tu Nombre"
  - `user.email`: "tu@email.com"
  - `credential.helper`: "manager-core" (para autenticación segura en Windows)

**Verificar con**:
```powershell
git config --list --show-origin
```

---

## INSTRUCCIONES PARA CONTINUAR MANUALMENTE

### OPCIÓN A: Abrir Terminal PowerShell y ejecutar paso a paso

#### Paso 3a: Inicializar repositorio Git

```powershell
# Abrir PowerShell como Administrador (IMPORTANTE)
# Navegar al directorio del proyecto
cd "C:\Users\lucar\Documents\ADSO - SENA\Curriculum_Web"

# Agregar Git al PATH temporalmente
$env:PATH = "C:\Program Files\Git\bin;" + $env:PATH

# Verificar que estamos en la carpeta correcta
pwd

# Inicializar el repositorio
git init
```

**Salida esperada**:
```
C:\Users\lucar\Documents\ADSO - SENA\Curriculum_Web
Initialized empty Git repository in C:\Users\lucar\Documents\ADSO - SENA\Curriculum_Web\.git\
```

#### Paso 3b: Agregar archivos al índice

```powershell
# Agregar todos los archivos
git add .

# Verificar archivos agregados
git status
```

**Salida esperada**:
```
On branch master

No commits yet

Changes to be committed:
  (use "rm --cached <file>..." to unstage)
        new file:   index.html
        new file:   read.md
        new file:   css/style.css
        new file:   js/app.js
        new file:   js/script.js
```

#### Paso 3c: Crear primer commit

```powershell
git commit -m "Inicial: configurar repositorio Curriculum_Web"
```

**Salida esperada**:
```
[master (root-commit) xxxxxxx] Inicial: configurar repositorio Curriculum_Web
 5 files changed, xxxx insertions(+)
 create mode 100644 index.html
 create mode 100644 read.md
 create mode 100644 css/style.css
 create mode 100644 js/app.js
 create mode 100644 js/script.js
```

---

### PASO 4: Navegar entre ramas/revisiones

#### 4.1 Ver rama actual

```powershell
git branch --show-current
```

**Salida esperada**: `master` (o `main`)

#### 4.2 Ver historial de commits

```powershell
git log --oneline --decorate --graph --all -n 20
```

**Salida esperada**:
```
* xxxxxxx (HEAD -> master) Inicial: configurar repositorio Curriculum_Web
```

#### 4.3 Crear rama de prueba

```powershell
git checkout -b prueba-rollback
```

**Salida esperada**:
```
Switched to a new branch 'prueba-rollback'
```

#### 4.4 Hacer un cambio en la rama de prueba

```powershell
# Crear o editar un archivo
Add-Content "README.md" "# Curriculum_Web

Proyecto de currículum web responsivo.

## Descripción
Este proyecto es un sitio web de currículum con HTML, CSS y JavaScript.
"

# Agregar el cambio
git add README.md

# Hacer commit
git commit -m "Cambio de prueba en rama prueba-rollback"
```

#### 4.5 Volver a la rama principal (master/main)

```powershell
git checkout master
```

**Salida esperada**:
```
Switched to branch 'master'
```

#### 4.6 Recuperar cambios sin perder historial (usando revert)

```powershell
# Ver el hash del commit anterior (opcional)
git log --oneline -n 1 prueba-rollback

# Crear un nuevo commit que revierta los cambios
git revert <HASH_DEL_COMMIT>
```

**Salida esperada**:
```
[master xxxxxxx] Revert "Cambio de prueba en rama prueba-rollback"
 1 file changed, 0 insertions(-)
 delete mode 100644 README.md
```

#### 4.7 Reset (PELIGROSO - solo si necesitas eliminar commits)

```powershell
# Para volver al commit anterior SIN perder cambios locales
git reset --soft HEAD~1

# Para volver al commit anterior Y PERDER cambios (CUIDADO)
git reset --hard HEAD~1
```

---

### PASO 5: Ver status y logs

```powershell
# Estado actual resumido
git status --short

# Estado actual detallado
git status

# Ver histórico de commits recientes
git log --oneline --decorate --graph --all -n 20

# Ver commits por autor
git log --author="Tu Nombre" --oneline

# Ver todos los commits globales
git log --all --oneline
```

---

### PASO 6: Conectar con GitHub (Repositorio Remoto)

#### 6.1 Crear repositorio en GitHub

1. Ir a https://github.com/new
2. Nombre del repositorio: `Curriculum_Web`
3. Descripción: `Proyecto de currículum web responsivo`
4. Opción: Público o Privado (según prefieras)
5. **NO** inicializar con README.md (ya tenemos un repositorio local)
6. Hacer clic en "Create repository"

#### 6.2 Agregar remoto (HTTPS - sin SSH)

Si elegiste HTTPS en GitHub:

```powershell
# Reemplazar USUARIO con tu nombre de usuario de GitHub
git remote add origin https://github.com/USUARIO/Curriculum_Web.git

# Verificar remoto agregado
git remote -v
```

**Salida esperada**:
```
origin  https://github.com/USUARIO/Curriculum_Web.git (fetch)
origin  https://github.com/USUARIO/Curriculum_Web.git (push)
```

#### 6.3 Agregar remoto (SSH - más seguro)

Si prefieres SSH:

```powershell
# Primero, generar clave SSH (opcional si ya tienes)
ssh-keygen -t ed25519 -C "tu@email.com"

# Agregar clave al ssh-agent
ssh-add C:\Users\lucar\.ssh\id_ed25519

# Copiar la clave pública a GitHub:
# 1. Ir a https://github.com/settings/keys
# 2. Hacer clic en "New SSH key"
# 3. Pegar el contenido de: (Get-Content C:\Users\lucar\.ssh\id_ed25519.pub | Set-Clipboard)
# 4. Guardar

# Agregar remoto SSH
git remote add origin git@github.com:USUARIO/Curriculum_Web.git

# Verificar conexión SSH
ssh -T git@github.com
```

**Salida esperada para SSH**:
```
Hi USUARIO! You've successfully authenticated, but GitHub does not provide shell access.
```

#### 6.4 Renombrar rama a 'main' (opcional pero recomendado)

```powershell
git branch -M main
```

#### 6.5 Subir cambios a GitHub

```powershell
# Subir la rama y establecer upstream
git push -u origin main

# O si usas 'master':
git push -u origin master
```

**Salida esperada (primera vez)**:
```
Enumerating objects: X, done.
Counting objects: 100% (X/X), done.
...
 * [new branch]      main -> main
Branch 'main' set to track remote branch 'main' from 'origin'.
```

#### 6.6 Verificar conexión remota

```powershell
git remote show origin
```

**Salida esperada**:
```
* remote origin
  Fetch URL: https://github.com/USUARIO/Curriculum_Web.git
  Push  URL: https://github.com/USUARIO/Curriculum_Web.git
  HEAD branch: main
  Remote branch:
    main tracked
  Local branch configured for 'git pull':
    main merges with remote main
  Local refs configured for 'git push':
    main pushes to main (up to date)
```

---

## RESUMEN DE COMANDOS EJECUTADOS

```powershell
# 1. Verificar Git
git --version

# 2. Configurar Git
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
git config --global credential.helper manager-core

# 3. Inicializar y hacer commit
git init
git add .
git commit -m "Inicial: configurar repositorio Curriculum_Web"

# 4. Crear rama de prueba
git checkout -b prueba-rollback
git add README.md
git commit -m "Cambio de prueba en rama prueba-rollback"

# 5. Volver a rama principal
git checkout master

# 6. Ver logs y status
git status
git log --oneline --decorate --graph --all -n 20

# 7. Conectar con GitHub
git remote add origin https://github.com/USUARIO/Curriculum_Web.git
git branch -M main
git push -u origin main

# 8. Verificar remoto
git remote -v
git remote show origin
```

---

## POSIBLES ERRORES Y SOLUCIONES

### Error: "fatal: not a git repository"
**Solución**: Ejecutar `git init` en el directorio correcto

### Error al hacer push con HTTPS: "fatal: could not read Username for..."
**Solución**: 
1. Git abrirá un diálogo para credenciales
2. Usar token de GitHub en lugar de contraseña:
   - Ir a https://github.com/settings/tokens
   - Generar nuevo token
   - Usar token como contraseña

### Error: "Please tell me who you are" (user.name no configurado)
**Solución**:
```powershell
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

### Error al conectar SSH: "Permission denied (publickey)"
**Solución**:
1. Verificar que la clave pública está agregada a GitHub
2. Asegurarse de que ssh-agent está ejecutándose
3. Probar: `ssh -vT git@github.com`

---

## PRÓXIMOS PASOS

1. ✅ Instalar Git
2. ✅ Configurar Git
3. 👉 Ejecutar comandos de inicialización (git init, git add, git commit)
4. 👉 Crear repositorio en GitHub
5. 👉 Conectar remoto y hacer push
6. 👉 Navegar entre ramas según sea necesario

---

**Última actualización**: 3 de junio de 2026
**Sistema**: Windows (PowerShell)
**Versión Git**: 2.54.0.windows.1
