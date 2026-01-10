# 🌿 Site Profissional para Nutricionistas

<div align="center">

![Logo RN Nutricionista](public/logo.png)

**Site institucional de alta conversão desenvolvido para nutricionistas**

[![Deploy on Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/DevAndreNarcizo/Site-Profissional-Para-Nutricionistas)
[![License](https://img.shields.io/badge/license-Proprietary-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19.2.0-61dafb.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff.svg)](https://vitejs.dev/)

[Demo ao Vivo](#) · [Reportar Bug](https://github.com/DevAndreNarcizo/Site-Profissional-Para-Nutricionistas/issues) · [Solicitar Feature](https://github.com/DevAndreNarcizo/Site-Profissional-Para-Nutricionistas/issues)

</div>

---

## 📋 Sobre o Projeto

Site profissional desenvolvido especificamente para **Rayssa Narcizo**, nutricionista especializada em nutrição clínica, esportiva e emagrecimento saudável. O projeto foi construído com foco em **conversão**, **performance** e **experiência do usuário**.

### ✨ Destaques

- 🎨 **Design Premium** - Interface moderna com animações suaves
- 📱 **100% Responsivo** - Perfeito em qualquer dispositivo
- ⚡ **Performance Otimizada** - Bundle de 117 KB (gzipped)
- 🚀 **Deploy Rápido** - Pronto para Vercel/Netlify
- 💬 **Integração WhatsApp** - Formulário com redirecionamento direto
- 🎯 **SEO Otimizado** - Meta tags e Open Graph configurados

---

## 🛠️ Stack Tecnológica

### Core

- **[React 19.2.0](https://react.dev/)** - Biblioteca JavaScript para interfaces
- **[TypeScript 5.9.3](https://www.typescriptlang.org/)** - Tipagem estática
- **[Vite 7.2.4](https://vitejs.dev/)** - Build tool ultra-rápida

### Styling & UI

- **[Tailwind CSS 3.4.19](https://tailwindcss.com/)** - Framework CSS utility-first
- **[Framer Motion 12.25.0](https://www.framer.com/motion/)** - Animações fluidas
- **[Lucide React 0.562.0](https://lucide.dev/)** - Ícones modernos

### Ferramentas de Desenvolvimento

- **ESLint** - Linting de código
- **PostCSS** - Processamento de CSS
- **Autoprefixer** - Compatibilidade cross-browser

---

## 🎯 Funcionalidades

### 🏠 Seções do Site

| Seção | Descrição |
|-------|-----------|
| **Hero** | Proposta de valor clara + CTA destacado |
| **Diferenciais** | 4 pilares da metodologia única |
| **Serviços** | Cards interativos com especialidades |
| **Sobre** | Narrativa humanizada + credenciais (CRN) |
| **Depoimentos** | Carrossel de transformações reais |
| **Blog** | Grid de conteúdo educacional do Instagram |
| **FAQ** | Accordion para dúvidas frequentes |
| **Contato** | Formulário integrado com WhatsApp |
| **Footer** | Informações completas + redes sociais |

### 💡 Recursos Técnicos

- ✅ **Navbar Sticky** - Navegação fixa com efeito blur
- ✅ **Smooth Scroll** - Rolagem suave entre seções
- ✅ **WhatsApp Integration** - Mensagem pré-formatada
- ✅ **Form Validation** - Validação HTML5 nativa
- ✅ **Lazy Loading** - Carregamento otimizado de imagens
- ✅ **Code Splitting** - Bundle dividido por vendor
- ✅ **Mobile Menu** - Menu hambúrguer responsivo
- ✅ **Animations** - Micro-interações com Framer Motion

---

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/DevAndreNarcizo/Site-Profissional-Para-Nutricionistas.git

# Entre na pasta
cd Site-Profissional-Para-Nutricionistas

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:5173`

### Scripts Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de produção
npm run preview  # Preview do build
npm run lint     # Verificar código
```

---

## 📁 Estrutura do Projeto

```
Site-Profissional-Para-Nutricionistas/
├── public/
│   ├── blog/                    # Imagens dos posts (6 arquivos)
│   ├── depoimentos/             # Fotos de depoimentos (3 arquivos)
│   ├── logo.png                 # Logo personalizada RN
│   └── rayssa-profile.jpg       # Foto de perfil profissional
├── src/
│   ├── components/              # Componentes React
│   │   ├── Navbar.tsx          # Navegação fixa
│   │   ├── Hero.tsx            # Seção principal
│   │   ├── Diferenciais.tsx    # Cards de diferenciais
│   │   ├── Servicos.tsx        # Grid de serviços
│   │   ├── Sobre.tsx           # Sobre a nutricionista
│   │   ├── Depoimentos.tsx     # Carrossel de depoimentos
│   │   ├── Blog.tsx            # Grid de posts
│   │   ├── FAQ.tsx             # Perguntas frequentes
│   │   ├── CTAFinal.tsx        # Formulário de contato
│   │   ├── Footer.tsx          # Rodapé completo
│   │   └── WhatsAppButton.tsx  # Botão flutuante
│   ├── hooks/
│   │   └── useWhatsAppForm.ts  # Hook do formulário
│   ├── data/
│   │   └── content.ts          # Conteúdo centralizado
│   ├── App.tsx                 # Componente raiz
│   ├── main.tsx               # Entry point
│   └── index.css              # Estilos globais
├── vercel.json                # Configuração Vercel
├── vite.config.ts            # Configuração Vite
├── tailwind.config.js        # Configuração Tailwind
└── package.json              # Dependências
```

---

## 🎨 Personalização

### 1. Informações da Nutricionista

Edite o arquivo `src/data/content.ts`:

```typescript
export const siteData = {
  profissional: {
    nome: "Seu Nome",
    titulo: "Nutricionista Clínica",
    crn: "CRN X/XXXXX",
    whatsapp: "5562999999999",
    // ...
  }
}
```

### 2. Cores do Site

Edite `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0fdf4',
    // ... suas cores
  }
}
```

### 3. Logo

Substitua `/public/logo.png` pela sua logo (recomendado: 512x512px, PNG transparente)

### 4. Imagens

- **Foto de perfil**: `/public/rayssa-profile.jpg`
- **Posts do blog**: `/public/blog/`
- **Depoimentos**: `/public/depoimentos/`

---

## 🌐 Deploy

### Vercel (Recomendado)

#### Opção 1: Via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

#### Opção 2: Via GitHub

1. Conecte seu repositório na [Vercel](https://vercel.com)
2. Importe o projeto
3. Deploy automático!

### Netlify

```bash
# Build
npm run build

# Arraste a pasta dist/ para Netlify
```

---

## 📊 Performance

### Métricas de Build

```
Bundle Size (gzipped):
├── CSS:    4.66 KB
├── Icons:  2.75 KB
├── React:  4.03 KB
├── Motion: 39.20 KB
└── App:    66.69 KB
─────────────────────
Total:      117.33 KB
```

### Otimizações Implementadas

- ✅ Code splitting por vendor
- ✅ Tree shaking automático
- ✅ Minificação de assets
- ✅ Lazy loading de componentes
- ✅ Imagens otimizadas

---

## 🔍 SEO

### Meta Tags Configuradas

- ✅ Title e Description otimizados
- ✅ Open Graph para redes sociais
- ✅ Twitter Cards
- ✅ Canonical URLs
- ✅ Structured Data ready
- ✅ Semantic HTML5

### Lighthouse Score (Target)

- 🟢 Performance: 95+
- 🟢 Accessibility: 100
- 🟢 Best Practices: 100
- 🟢 SEO: 100

---

## 📱 Responsividade

### Breakpoints

| Device | Width | Comportamento |
|--------|-------|---------------|
| Mobile | < 768px | Menu hambúrguer, layout vertical |
| Tablet | 768px - 1024px | Grid 2 colunas |
| Desktop | > 1024px | Grid 3 colunas, navbar completa |

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Para mudanças importantes:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add: nova feature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📞 Contato

### Nutricionista

**Rayssa Narcizo**

- 📱 WhatsApp: [(62) 98458-6610](https://wa.me/5562984586610)
- 📧 Email: <nutrirayssanarcizo@gmail.com>
- 📸 Instagram: [@rayssanarcizo.nutri](https://instagram.com/rayssanarcizo.nutri)

### Desenvolvedor

**André Narcizo**

- 🌐 Portfolio: [dev-andrenarcizo.netlify.app](https://dev-andrenarcizo.netlify.app)
- 💼 GitHub: [@DevAndreNarcizo](https://github.com/DevAndreNarcizo)
- 📧 Email: <dev.andrenarcizo@gmail.com>

---

## 📄 Licença

Este projeto é **proprietário** e foi desenvolvido exclusivamente para Rayssa Narcizo. Todos os direitos reservados.

Para uso comercial ou adaptação, entre em contato com o desenvolvedor.

---

## 🙏 Agradecimentos

- [React](https://react.dev/) - Biblioteca incrível
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS produtivo
- [Framer Motion](https://www.framer.com/motion/) - Animações fluidas
- [Lucide](https://lucide.dev/) - Ícones lindos
- [Vite](https://vitejs.dev/) - Build tool rápida

---

<div align="center">

**Desenvolvido com 💚 por [André Narcizo](https://dev-andrenarcizo.netlify.app)**

⭐ Se este projeto te ajudou, considere dar uma estrela!

</div>
