# 🍋 Little Lemon Booking

Sistema de reservas online para o restaurante Little Lemon, desenvolvido em React com Vite seguindo as melhores práticas de acessibilidade, UX/UI e testes.

## ✨ Funcionalidades

- **Formulário de Reserva Completo**: Nome, email, data, horário, número de pessoas e ocasião
- **Validação em Tempo Real**: Validação de campos obrigatórios e formato de email
- **Acessibilidade Completa**: ARIA labels, navegação por teclado, leitores de tela
- **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- **Gerenciamento de Estado**: Horários disponíveis baseados na data selecionada
- **Feedback Visual**: Mensagens de erro, sucesso e estados de carregamento
- **SEO Otimizado**: Meta tags e estrutura semântica

## 🚀 Tecnologias Utilizadas

- **React 19** - Biblioteca principal
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento
- **Vitest** - Framework de testes
- **React Testing Library** - Testes de componentes
- **CSS3** - Estilização responsiva com CSS Grid/Flexbox
- **HTML5 Semântico** - Estrutura acessível

## 📋 Requisitos

- Node.js 16+ 
- npm ou yarn

## 🛠️ Instalação e Execução

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd little-lemon-booking
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Execute o projeto em desenvolvimento
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### 4. Execute os testes
```bash
# Executar testes em modo watch
npm test

# Executar testes uma vez
npm run test:run
```

### 5. Build para produção
```bash
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── components/           # Componentes React
│   ├── BookingPage.jsx  # Página principal de reservas
│   ├── BookingForm.jsx  # Formulário de reserva
│   ├── *.test.jsx       # Testes unitários
├── test/                # Configurações de teste
├── App.jsx              # Componente raiz
├── App.css              # Estilos do App
├── index.css            # Estilos globais
└── main.jsx             # Ponto de entrada
```

## 🎯 Funcionalidades do Formulário

### Campos Obrigatórios
- **Nome Completo**: Mínimo 2 caracteres
- **Email**: Formato válido obrigatório
- **Data**: Não permite datas passadas
- **Horário**: Seleção baseada em horários disponíveis
- **Número de Pessoas**: Entre 1 e 10 pessoas

### Validações
- ✅ Validação em tempo real
- ✅ Mensagens de erro específicas
- ✅ Botão desabilitado até formulário válido
- ✅ Estados de carregamento durante submissão

## ♿ Acessibilidade

- **ARIA Labels**: Todos os campos têm labels apropriados
- **Navegação por Teclado**: Totalmente acessível via teclado
- **Leitores de Tela**: Compatível com screen readers
- **Alto Contraste**: Suporte a modo de alto contraste
- **Foco Visível**: Indicadores claros de foco
- **Semântica HTML**: Tags semânticas apropriadas

## 📱 Responsividade

- **Mobile First**: Design otimizado para dispositivos móveis
- **Breakpoints**: 480px, 768px, 1200px
- **Flexbox/Grid**: Layout flexível e moderno
- **Touch Friendly**: Botões e campos otimizados para touch

## 🧪 Testes

O projeto inclui testes abrangentes para:

### BookingForm
- ✅ Renderização correta do formulário
- ✅ Validação de campos obrigatórios
- ✅ Validação de formato de email
- ✅ Validação de datas passadas
- ✅ Validação de número de pessoas
- ✅ Submissão com dados válidos
- ✅ Estados de carregamento
- ✅ Atributos de acessibilidade

### BookingPage
- ✅ Renderização de título e descrição
- ✅ Gerenciamento de horários disponíveis
- ✅ Processamento de submissão
- ✅ Mensagens de sucesso/erro
- ✅ Estrutura semântica

## 🎨 Design System

### Cores
- **Primary Green**: #495E57 (Little Lemon brand)
- **Primary Yellow**: #F4CE14 (Accent color)
- **Secondary Orange**: #EE9972
- **Background Light**: #EDEFEE
- **Text Dark**: #333333

### Typography
- **Font Family**: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- **Responsive Sizes**: 2.5rem (h1) a 0.875rem (small text)
- **Line Height**: 1.5 para melhor legibilidade

## 🚀 Deploy

O projeto está pronto para deploy em qualquer plataforma que suporte aplicações React:

- **Vercel**: `vercel --prod`
- **Netlify**: Conecte o repositório GitHub
- **GitHub Pages**: `npm run build` + upload da pasta `dist`

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

**Harry Schlorke**  
*Desenvolvedor Full Stack | Estudante de Sistemas de Informação*

### 🔗 Contatos e Links

- **🌐 Portfólio**: [harryschlorke.com](https://harryschlorke.com)
- **💼 LinkedIn**: [harry-schlorke](https://www.linkedin.com/in/harry-schlorke/)
- **🐙 GitHub**: [Schlorke](https://github.com/Schlorke?tab=repositories)
- **📸 Instagram**: [@harryschlorke](https://www.instagram.com/harryschlorke/)
- **🖼️ Gravatar**: [harryschlorke](https://gravatar.com/harryschlorke)

### 📧 Emails de Contato

- **💼 Profissional**: [ti@harryschlorke.com](mailto:ti@harryschlorke.com)
- **🎓 Acadêmico**: [harry.8314900@edu.univali.br](mailto:harry.8314900@edu.univali.br)
- **👤 Pessoal**: [harryschlorke@gmail.com](mailto:harryschlorke@gmail.com)

### 📱 Outros Contatos

- **📞 Telefone**: (51) 9 9815-8015
- **📍 Localização**: Porto Alegre – RS, Brasil

## 📞 Suporte

Para suporte ou dúvidas sobre o projeto, entre em contato através dos canais acima ou abra uma issue no GitHub.

---

**Desenvolvido com ❤️ por Harry Schlorke para o Coursera Capstone Project**  
*Little Lemon Restaurant Booking System*