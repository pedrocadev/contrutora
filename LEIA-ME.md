# Site RENOVA — Materiais de Construção

Site de apresentação (página única), responsivo, em HTML/CSS/JS puro (sem build). Todo o código é comentado em português — abra os arquivos e procure os comentários para saber onde alterar cada coisa.

## Estrutura
```
site/
├── index.html          Página completa (seções numeradas nos comentários)
├── _headers            Cabeçalhos de segurança (Netlify/Cloudflare)
├── vercel.json         Cabeçalhos de segurança (Vercel)
├── css/styles.css      Estilos, cores da marca e responsividade
├── js/main.js          Menu, animações, formulário → WhatsApp
└── assets/
    ├── og-image.png / favicon*    Marca e ícones
    └── produtos/                   Fotos dos produtos (cimento.jpg, tijolo.jpg, …)
```

## O que trocar
1. **WhatsApp (importante):** hoje está o número de EXEMPLO `5521999999999`. Troque pelo número real da loja:
   - no `js/main.js` (constante `WHATSAPP` no topo);
   - no `index.html` (procure por `5521999999999` — aparece nos botões, no menu, nos produtos, no contato e no rodapé).
2. **Preços e produtos:** são ilustrativos. Edite os cartões na seção PRODUTOS do `index.html` (título, descrição, preço) e troque as fotos em `assets/produtos/` mantendo o mesmo nome.
3. **Instagram / endereço:** já preenchidos com os dados do panfleto (@renovamatconstrucoes e Rua Kilvio Santos, 1111 – C. Soares).

## Publicar
Site estático — funciona em qualquer hospedagem:
- **Vercel:** importe o repositório do GitHub; framework "Other", sem build. O `vercel.json` aplica os cabeçalhos de segurança.
- **Netlify/Cloudflare Pages:** arraste a pasta `site/`; o `_headers` é aplicado automaticamente.

## Identidade visual
Cores da marca (em `:root` no CSS): `--amarelo #F7B500`, `--preto #111111`. Fontes: Oswald (títulos) e Inter (texto).

## Observações
- As fotos dos produtos são ilustrativas (bancos de imagem com licença de uso livre).
- Conteúdo funciona mesmo sem JavaScript; sem chaves/segredos no código; links externos com `rel="noopener noreferrer"`.
- Projeto separado do site MPS Tec: alterar um não afeta o outro.
