@echo off
echo ================================
echo  Enviando pasta inteira para o GitHub
echo ================================

:: Ir até a pasta do projeto
cd C:\Users\bab\Desktop\licenca-react-spa

:: Configura usuario e email do Git (apenas primeira vez)
git config --global user.name "zacariasprojeto"
git config --global user.email "aprigio.rj@gmail.com"

:: Inicia o repositório Git (só na primeira vez)
git init

:: Adiciona todos os arquivos e pastas
git add .

:: Faz o primeiro commit
git commit -m "Primeiro commit - projeto completo"

:: Define a branch principal como main
git branch -M main

:: Conecta ao repositório remoto
git remote add origin https://github.com/zacariasprojeto/sistema-licencas.git

:: Envia tudo para o GitHub
git push -u origin main

echo ================================
echo  Projeto enviado com sucesso! 🚀
echo ================================
pause
