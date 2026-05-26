# VideoArt - Portfólio de Editor de Vídeo

Um portfólio moderno e elegante para editor de vídeo, construído com **Next.js 15** e **Tailwind CSS**, otimizado para exibir reels do Instagram e vídeos profissionais.

## ✨ Características

- **Design Minimalista Cinematográfico**: Interface elegante com gradientes e animações suaves
- **Reprodução de Vídeos Nativa**: Player de vídeo integrado com controles de play/pause
- **Otimizado para Reels**: Proporção 9:16 para reels do Instagram
- **Filtro de Portfólio**: Categorize seus vídeos (Reels, Vlogs, Música, Marketing, etc.)
- **Responsivo**: Design mobile-first que funciona em qualquer dispositivo
- **Animações Suaves**: Powered by Framer Motion
- **Otimizado para SEO**: Metadados e Open Graph configurados
- **Performance**: Next.js 15 com otimizações automáticas

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

```bash
# 1. Clone o repositório
cd video-editor-portfolio

# 2. Instale as dependências
npm install
# ou
yarn install

# 3. Inicie o servidor de desenvolvimento
npm run dev
# ou
yarn dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver o resultado.

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página inicial
│   └── globals.css         # Estilos globais
├── components/
│   ├── Header.tsx          # Navegação
│   ├── Hero.tsx            # Seção hero
│   ├── Portfolio.tsx       # Galeria de vídeos
│   ├── VideoCard.tsx       # Card de vídeo
│   ├── Services.tsx        # Serviços oferecidos
│   ├── About.tsx           # Sobre o editor
│   ├── Contact.tsx         # Formulário e contato
│   └── index.ts            # Exportações
├── globals.css             # Estilos CSS customizados
└── next.config.js          # Configuração Next.js

tailwind.config.ts          # Configuração Tailwind
tsconfig.json               # Configuração TypeScript
package.json                # Dependências do projeto
```

## 🎨 Customização

### Adicionar seus Vídeos

Edite o array `VIDEOS` em `src/components/Portfolio.tsx`:

```typescript
const VIDEOS = [
  {
    id: '1',
    title: 'Seu Título',
    description: 'Descrição do vídeo',
    videoUrl: 'https://seu-link-video.com/video.mp4',
    thumbnail: 'https://seu-thumbnail.com/thumb.jpg',
    tags: ['Tag1', 'Tag2'],
    isReel: true, // true para reels, false para vídeos normais
  },
  // ... mais vídeos
]
```

### Alterar Cores

As cores estão definidas em `tailwind.config.ts`. As cores principais são:
- **Primária**: `from-pink-500 to-blue-500`
- **Fundo**: `bg-dark-950`
- **Texto**: `text-white/70`

```typescript
// tailwind.config.ts
colors: {
  dark: {
    50: '#f8f8f8',
    100: '#f0f0f0',
    900: '#0a0a0a',
    950: '#050505',
  },
}
```

### Modificar Informações de Contato

Edite `src/components/Contact.tsx`:
- Email: `contato@videoeditor.com`
- WhatsApp: `+55 (11) 9 9999-9999`
- Localização: `São Paulo, SP - Brasil`

### Personalizar Serviços

Edite o array `SERVICES` em `src/components/Services.tsx` para adicionar ou remover serviços.

### Textos e Conteúdo

Todos os textos podem ser facilmente customizados nos componentes:
- **Hero**: `src/components/Hero.tsx`
- **Serviços**: `src/components/Services.tsx`
- **Sobre**: `src/components/About.tsx`

## 🎬 Player de Vídeo

O player incluso suporta:
- ✅ Play/Pause automático
- ✅ Volume e controles
- ✅ Modo fullscreen
- ✅ Loop automático
- ✅ Compatível com mobile

### Formatos Suportados
- MP4 (recomendado)
- WebM
- Ogg

### URLs de Vídeo

Você pode usar:
- URLs diretas de servidores
- Google Drive (compartilhado)
- YouTube (embed)
- Servidor local

## 📱 Responsividade

O portfólio está totalmente responsivo:
- **Mobile**: Layout em coluna única com grid adaptativo
- **Tablet**: Grid 2 colunas
- **Desktop**: Grid 3 colunas para vídeos

## 🔧 Build para Produção

```bash
npm run build
npm run start
```

O arquivo será compilado em `.next` e pronto para deploy.

## 📦 Deploy

### Vercel (Recomendado)

1. Faça push do código para GitHub
2. Visite [vercel.com](https://vercel.com)
3. Importe seu repositório
4. Configure as variáveis de ambiente se necessário
5. Deploy automático ao fazer push

### Outras Plataformas

- **Netlify**: Compatible
- **AWS Amplify**: Compatible
- **Heroku**: Compatible
- **Self-hosted**: Configure Node.js 18+

## 🎯 Dicas para Melhor Performance

1. **Compresse seus vídeos** antes de fazer upload:
   ```bash
   ffmpeg -i video.mp4 -vcodec h264 -b:v 1000k video-compressed.mp4
   ```

2. **Use thumbnails**: Reduz o tempo de carregamento

3. **Hospede vídeos externamente**: Não sobrecarregue o servidor

4. **Lazy loading**: Habilitado por padrão no Next.js

## 🌟 Adicionar Novos Componentes

Para adicionar um novo componente:

1. Crie em `src/components/NovoComponente.tsx`
2. Exporte em `src/components/index.ts`
3. Importe em `src/app/layout.tsx`

## 📞 Suporte e Dúvidas

Para dúvidas sobre:
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Framer Motion**: [framer.com/motion](https://www.framer.com/motion)

## 📄 Licença

Este projeto é open source e está disponível para uso pessoal e comercial.

## 🎉 Próximos Passos

1. ✅ Instale as dependências
2. ✅ Customize o conteúdo
3. ✅ Adicione seus vídeos
4. ✅ Teste no navegador
5. ✅ Faça deploy

---

**Desenvolvido com ❤️ usando Next.js + Tailwind CSS**
