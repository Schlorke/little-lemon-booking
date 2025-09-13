@echo off
echo Iniciando deploy para GitHub...

echo Configurando Git...
git config --global user.name "Harry Schlorke"
git config --global user.email "harryschlorke@gmail.com"

echo Inicializando repositorio...
git init

echo Adicionando arquivos...
git add .

echo Fazendo commit...
git commit -m "feat: Little Lemon Booking System - Coursera Capstone Project

Desenvolvido por Harry Schlorke
Sistema completo de reservas com React + Vite

✨ Funcionalidades:
- Formulário de reserva com validação completa
- Design responsivo e acessível
- Testes unitários abrangentes
- SEO otimizado

🛠️ Tecnologias:
- React 19, Vite, React Router
- Vitest, React Testing Library
- CSS3 responsivo, HTML5 semântico

📧 Contato: harryschlorke@gmail.com
🌐 Portfolio: https://harryschlorke.com"

echo Configurando branch main...
git branch -M main

echo Adicionando repositorio remoto...
git remote add origin https://github.com/Schlorke/little-lemon-booking.git

echo Fazendo push...
git push -u origin main

echo Deploy concluido!
pause
