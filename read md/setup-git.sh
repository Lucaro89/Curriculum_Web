#!/bin/bash

# Script para inicializar Git en Curriculum_Web
# Ejecutar con: bash setup-git.sh

echo "=========================================="
echo "Iniciando setup de Git para Curriculum_Web"
echo "=========================================="
echo ""

# Verificar Git
echo "1. Verificando Git..."
git --version
echo ""

# Mostrar directorio actual
echo "2. Directorio actual:"
pwd
ls -la
echo ""

# Inicializar repositorio
echo "3. Inicializando repositorio Git..."
if [ -d ".git" ]; then
    echo "   El repositorio ya existe"
else
    git init
    echo "   Repositorio inicializado"
fi
echo ""

# Agregar archivos
echo "4. Agregando archivos..."
git add .
git status
echo ""

# Crear primer commit
echo "5. Creando primer commit..."
git commit -m "Inicial: configurar repositorio Curriculum_Web"
echo ""

# Ver commit creado
echo "6. Verificando commit..."
git log --oneline
echo ""

# Crear rama de prueba
echo "7. Creando rama de prueba..."
git checkout -b prueba-rollback
echo ""

# Crear cambio en rama de prueba
echo "8. Creando cambio en rama prueba-rollback..."
echo "# Curriculum_Web - Prueba" > README_TEST.md
git add README_TEST.md
git commit -m "Cambio de prueba en rama prueba-rollback"
echo ""

# Volver a master/main
echo "9. Volviendo a rama principal..."
git checkout master 2>/dev/null || git checkout main
echo ""

# Ver logs
echo "10. Mostrando histórico de commits..."
git log --oneline --all --decorate --graph -n 20
echo ""

# Ver branches
echo "11. Ramas disponibles:"
git branch -a
echo ""

# Ver status
echo "12. Estado actual:"
git status
echo ""

echo "=========================================="
echo "Setup completado!"
echo "=========================================="
echo ""
echo "Próximos pasos:"
echo "1. Crear repositorio en https://github.com/new"
echo "2. Ejecutar: git remote add origin https://github.com/USUARIO/Curriculum_Web.git"
echo "3. Ejecutar: git push -u origin main"
echo ""
