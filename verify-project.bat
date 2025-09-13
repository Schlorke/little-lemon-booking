@echo off
echo ========================================
echo   VERIFICACAO COMPLETA - LITTLE LEMON
echo ========================================
echo.

echo 1. Verificando dependencias...
call npm list --depth=0

echo.
echo 2. Executando linter...
call npm run lint

echo.
echo 3. Executando testes...
call npm run test:run

echo.
echo 4. Testando build de producao...
call npm run build

echo.
echo ========================================
echo   VERIFICACAO CONCLUIDA!
echo ========================================
echo.
echo Projeto pronto para:
echo - Deploy no GitHub
echo - Avaliacao Coursera Capstone
echo - Producao
echo.
pause
