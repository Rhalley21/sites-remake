# Site G&R DEVS

Site estático (Next.js, TypeScript, Tailwind, Framer Motion, Three.js) com os modos NORMAL e 3D. Sem backend nem banco de dados.

## Antes de publicar
Preencha `lib/site.ts`: `whatsapp` (55 + DDD + número), `instagram` e `email`.
Sem o número, os botões de WhatsApp abrem o app **sem destinatário** e você não recebe os pedidos.

## Rodar e publicar
Requer Node 22 ou superior.

    npm install
    npm run dev        # http://localhost:3000
    npm test           # mensagem e validação do WhatsApp
    npm run build      # gera a pasta out/

Publique a pasta `out/` na Vercel, Netlify, Cloudflare Pages ou outra hospedagem estática, na raiz do domínio.

## Onde mexer
- `lib/site.ts`: textos (serviços, planos, perguntas) e contatos
- `components/Scene.tsx`: cena 3D
- `components/Sections.tsx`, `Hero.tsx`, `BeforeAfter.tsx`, `Contact.tsx`: seções
- `app/globals.css`: cores e estilos
