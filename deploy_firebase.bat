@echo off
echo ================================
echo  Build e Deploy no Firebase
echo ================================

cd C:\Users\bab\Desktop\sistema-licencas

:: Gera a versão de produção (dist/)
npm run build

:: Faz o deploy para o Firebase Hosting
firebase deploy --only hosting

:: Abre o navegador no painel
start https://sistema-licencas.web.app

echo ================================
echo  Deploy concluído! 🚀
echo ================================
pause
