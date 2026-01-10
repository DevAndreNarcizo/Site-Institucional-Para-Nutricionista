# Site Institucional - Nutricionista Rayssa Narcizo

Site profissional de alta conversão desenvolvido para a nutricionista Rayssa Narcizo, especializada em nutrição clínica, esportiva e emagrecimento saudável.

## 🚀 Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool moderna e rápida
- **Tailwind CSS 3** - Framework CSS utility-first
- **Framer Motion** - Biblioteca de animações para React
- **Lucide React** - Ícones modernos e consistentes

## ✨ Características

### Design Premium

- Interface moderna e profissional
- Paleta de cores verde (saúde e bem-estar)
- Tipografia customizada (Inter + Poppins)
- Animações suaves e micro-interações
- Totalmente responsivo (mobile-first)

### Seções Estratégicas

1. **Hero** - Proposta de valor clara com CTA destacado
2. **Diferenciais** - 4 pilares da metodologia única
3. **Serviços** - Cards interativos com especialidades
4. **Sobre** - Narrativa humanizada + credenciais
5. **Depoimentos** - Carrossel de transformações reais
6. **Blog** - Grid de conteúdo educacional
7. **FAQ** - Accordion para dúvidas frequentes
8. **CTA Final** - Formulário de contato com validação
9. **Footer** - Informações completas de contato

### Funcionalidades

- ✅ Botão flutuante do WhatsApp com mensagem pré-preenchida
- ✅ Formulário de contato com validação
- ✅ Carrossel de depoimentos com navegação
- ✅ FAQ com accordion animado
- ✅ Scroll suave entre seções
- ✅ Animações de entrada (Framer Motion)
- ✅ Hover effects em cards e botões
- ✅ SEO otimizado (meta tags, Open Graph)

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview
```

## 🎨 Personalização

### Informações da Nutricionista

Todas as informações personalizadas estão centralizadas em `src/data/content.ts`:

- Nome e credenciais (CRN)
- Especialidades
- Contatos (WhatsApp, Instagram, Email)
- Depoimentos de pacientes
- Artigos do blog
- Perguntas frequentes
- Horário de atendimento

### Cores

As cores podem ser customizadas em `tailwind.config.js`:

```javascript
colors: {
  primary: { /* Verde - Saúde */ },
  accent: { /* Laranja - Destaque */ }
}
```

### Imagens

- Foto de perfil: `/public/rayssa-profile.jpg`
- Adicione mais imagens em `/public/images/`

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Hero.tsx        # Seção principal
│   ├── Diferenciais.tsx
│   ├── Servicos.tsx
│   ├── Sobre.tsx
│   ├── Depoimentos.tsx
│   ├── Blog.tsx
│   ├── FAQ.tsx
│   ├── CTAFinal.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
├── data/
│   └── content.ts      # Conteúdo centralizado
├── App.tsx             # Componente principal
├── main.tsx           # Entry point
└── index.css          # Estilos globais + Tailwind

public/
└── rayssa-profile.jpg  # Foto profissional
```

## 🌐 Deploy

### Netlify (Recomendado)

```bash
# Build
npm run build

# Deploy pasta dist/
```

### Vercel

```bash
# Conectar repositório GitHub
# Deploy automático
```

## 📊 Performance

- ⚡ Carregamento rápido com Vite
- 🎯 Code splitting automático
- 🖼️ Lazy loading de imagens
- 📦 Bundle otimizado para produção

## 🎯 SEO

- Meta tags otimizadas
- Open Graph para redes sociais
- Structured data ready
- Sitemap-ready
- Semantic HTML5

## 📞 Contato

**Rayssa Narcizo**

- WhatsApp: (62) 98458-6610
- Instagram: [@nutrirayssanarcizo](https://www.instagram.com/nutrirayssanarcizo/)
- Email: <contato@rayssanarcizo.com.br>

---

## 👨‍💻 Desenvolvimento

Desenvolvido por [André Narcizo](https://dev-andrenarcizo.netlify.app)

## 📄 Licença

Este projeto é proprietário e desenvolvido exclusivamente para Rayssa Narcizo.
