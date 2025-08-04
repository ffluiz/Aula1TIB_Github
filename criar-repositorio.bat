@echo off
echo ==========================================
echo    SCRIPT PARA CRIAR REPOSITORIO GITHUB
echo ==========================================
echo.

echo [1/6] Inicializando repositorio Git local...
git init

echo.
echo [2/6] Adicionando arquivos ao staging...
git add .

echo.
echo [3/6] Fazendo commit inicial...
git commit -m "Projeto inicial: Sistema de Login com HTML, CSS e JavaScript"

echo.
echo [4/6] Definindo branch principal como 'main'...
git branch -M main

echo.
echo [5/6] Conectando com repositorio remoto...
echo IMPORTANTE: Substitua 'SEU_USUARIO' pelo seu usuario do GitHub!
echo.
echo Exemplo: git remote add origin https://github.com/fabio-luiz/sistema-login.git
echo.
set /p repo_url="Digite a URL do seu repositorio GitHub: "
git remote add origin %repo_url%

echo.
echo [6/6] Enviando arquivos para o GitHub...
git push -u origin main

echo.
echo ==========================================
echo    REPOSITORIO CRIADO COM SUCESSO!
echo ==========================================
echo.
echo Acesse: %repo_url%
echo.
pause
