# 💌 Nossa História — Guia completo

Site de aniversário de namoro de **Lorrayne e Lucas**. É um site simples (HTML + CSS + JavaScript), sem servidor e sem banco de dados, fácil de publicar de graça.

---

## 📁 O que tem em cada pasta

```
nossa-historia/
├── index.html          ← estrutura da página (não precisa mexer)
├── css/style.css       ← cores, fontes e visual (opcional)
├── js/
│   ├── content.js      ← ✏️ TEXTOS, DATAS, LEGENDAS (é aqui que você edita)
│   └── script.js       ← lógica do site (não precisa mexer)
├── images/             ← 📷 suas fotos
│   ├── capa.jpg        (foto da tela inicial)
│   ├── foto-01.jpg … foto-08.jpg   (galeria)
│   └── momento-01.jpg … momento-06.jpg (linha do tempo)
└── music/
    └── nossa-musica.mp3 ← 🎵 sua música
```

Os arquivos que já vêm nas pastas `images` e `music` são **exemplos** (corações rosa e uma musiquinha de caixa de música criada especialmente para este projeto). Basta substituí-los.

---

## 📷 Como colocar as fotos de vocês

**Jeito mais fácil: substituir mantendo o mesmo nome.**

1. Escolha as fotos no celular/computador.
2. Renomeie cada uma para o nome do arquivo que você quer substituir (ex.: `foto-01.jpg`).
3. Cole na pasta `images`, confirmando a substituição.

Dicas:
- Use **.jpg**. Se sua foto for .png ou .jpeg, ou tiver outro nome, ajuste o caminho em `js/content.js` (ex.: `"images/minha-foto.png"`).
- Fotos **quadradas ou quase quadradas** ficam melhores (o site recorta no formato polaroid). Fotos de celular funcionam, mas **reduza o tamanho** para o site abrir rápido no 4G: ideal até **~300 KB cada** (você pode usar o site gratuito squoosh.app).
- Quer mais fotos na galeria? Em `content.js`, copie uma linha `{ foto: "...", legenda: "..." },` e cole embaixo com a nova foto.
- Quer tirar a foto de algum momento da linha do tempo? Apague a linha `foto: "..."` daquele momento.
- Se uma foto estiver com o nome errado, o site mostra um coraçãozinho rosa no lugar, então nunca aparece imagem quebrada.

---

## 🎵 Como colocar a música

1. Pegue o arquivo **.mp3** da música que vocês gostam.
2. Renomeie para `nossa-musica.mp3` e coloque na pasta `music` (substituindo o de exemplo).
   - Ou use outro nome e ajuste `arquivo:` na seção `musica` de `js/content.js`.
3. Pronto: o botão de play do site já toca o seu arquivo.

⚠️ **Direitos autorais:** músicas comerciais são protegidas. Para um presente **privado** enviado só para o Lucas o risco é baixo, mas publicar um link aberto com música de artista pode, em tese, gerar reclamação ao provedor. Opções seguras:
- Uma **gravação sua** (você cantando ou tocando, ou um áudio de voz dizendo algo para ele — fica lindo!).
- Músicas **livres de direitos** (ex.: Pixabay Music, YouTube Audio Library, Free Music Archive).
- Manter a música de exemplo que já vem no projeto (original, sem restrições).

Observações técnicas: o site **não toca sozinho** (navegadores bloqueiam isso); o Lucas precisa tocar no play. Prefira arquivos de **até ~5 MB** (um mp3 de 3 minutos em 128 kbps tem ~3 MB).

---

## ✏️ Como mudar textos, cartas e datas

Abra **`js/content.js`** com o Bloco de Notas (Windows), TextEdit em modo texto (Mac), ou um editor como o VS Code. Tudo está comentado em português.

| O que mudar | Onde em `content.js` |
|---|---|
| Data de início do namoro | `casal.inicio` (formato `AAAA-MM-DDTHH:MM:SS`) |
| Título, frase e botão da capa | `capa` |
| Legendas das polaroids | `galeria` → `legenda` |
| Momentos da linha do tempo (datas, títulos, textos) | `linhaDoTempo` |
| **Carta de amor** | `carta.paragrafos` (um parágrafo por linha) |
| Mensagens dos envelopes | `envelopes` (adicione ou remova blocos) |
| Nome/descrição da música | `musica` |
| Declaração da surpresa final | `surpresa` |

**Regras para não quebrar o arquivo:**
- Mantenha as **aspas** `" "` em volta de cada texto e a **vírgula** no fim de cada linha (menos na última de cada lista).
- Para usar aspas dentro do texto, use aspas simples: `'assim'`.
- Salve o arquivo (Ctrl+S) e **atualize a página** no navegador para ver o resultado.

### 💡 Sobre a carta
Escrevi uma **base** em primeira pessoa, no seu nome, para o Lucas. Ela é carinhosa, mas só você conhece a história de vocês. Para ficar **realmente pessoal**, troque trechos por coisas reais, por exemplo:
- o **apelido** que vocês usam;
- uma **piada interna** ou uma frase que ele sempre fala;
- um **lugar** ou **dia específico** que marcou;
- algo que ele fez por você e que você nunca esqueceu.
Três ou quatro detalhes assim transformam o texto.

### 📅 Datas
- O contador usa `casal.inicio`. Com `2025-12-18T00:00:00`, ele conta desde o começo do dia 18/12/2025 (horário de Brasília). **Ele completa exatamente 365 dias em 18/12/2026 às 00:00**, e nesse dia aparece a mensagem "Hoje fazemos 1 ano juntos!".
- Nos momentos da linha do tempo, "data" é um texto livre (ex.: `"12 de março de 2025"`).

---

## 🌐 Como publicar de graça e gerar o link

Escolha **um** dos caminhos. O **Netlify Drop** é o mais rápido (cerca de 2 minutos, sem instalar nada).

### Opção A — Netlify Drop (mais fácil)

1. **Antes**, confira se o site funciona abrindo `index.html` no navegador do computador.
2. Acesse **app.netlify.com/drop** (crie uma conta gratuita se pedir; dá para entrar com Google).
3. **Arraste a pasta `nossa-historia` inteira** (a pasta que contém o `index.html`) para a área indicada na página.
   - Se você recebeu o projeto em .zip, **extraia primeiro** e arraste a pasta extraída.
4. Em alguns segundos o Netlify mostra um link tipo `https://nome-aleatorio-123.netlify.app`.
5. Para trocar o nome: **Site configuration → Change site name** e escolha algo como `lorrayne-e-lucas` → `https://lorrayne-e-lucas.netlify.app`.
6. Abra o link **no seu celular** para testar e envie pelo WhatsApp.

**Para atualizar depois** (trocou foto ou texto): no painel do site, vá em **Deploys** e arraste a pasta de novo.

> Se você usar o Drop sem fazer login, o site pode ficar disponível por tempo limitado. **Crie/entre na conta** para o link ficar permanente.

### Opção B — GitHub Pages

1. Crie uma conta gratuita em **github.com**.
2. Clique em **+ → New repository**. Nome: `nossa-historia`. Marque **Public** e **Create repository**.
   - (Repositório público é exigido no plano gratuito do Pages. Qualquer pessoa com o link verá o site; só não aparece no Google, pois a página tem `noindex`. Se quiser algo realmente restrito, use outro método.)
3. Na página do repositório, clique em **uploading an existing file**.
4. **Extraia o .zip** e arraste para lá **o conteúdo da pasta** (`index.html`, `css`, `js`, `images`, `music`), não a pasta que as contém. O `index.html` precisa ficar na raiz.
5. Clique em **Commit changes**.
6. Vá em **Settings → Pages**. Em *Build and deployment*, escolha **Source: Deploy from a branch**, **Branch: main**, pasta **/(root)**, e clique **Save**.
7. Espere 1 a 3 minutos e atualize. O link aparece no topo: `https://SEU-USUARIO.github.io/nossa-historia/`.
8. Envie esse link pelo WhatsApp.

**Para atualizar:** abra o arquivo no GitHub → ícone de lápis ✏️ (editar) ou **Add file → Upload files** para trocar fotos → **Commit changes**. O site atualiza sozinho em ~1 minuto.

---

## 📲 Dicas para enviar ao Lucas pelo WhatsApp

- Mande o link com uma mensagem curta, tipo: *"Feliz 1 ano, meu amor 💗 Preparei uma coisa pra você, abre com calma e com o som ligado"*.
- Peça para ele abrir com **som ligado** e, se possível, com **tela cheia no celular**.
- Teste o link antes **no seu celular, no 4G (sem Wi-Fi)** para ter certeza de que carrega bem.
- O WhatsApp pode tentar mostrar uma prévia; é normal. O site funciona ao tocar no link.

---

## 🧰 Testando no computador

- **Mais simples:** dê dois cliques em `index.html`. Funciona direto.
- Se algo não aparecer (alguns navegadores bloqueiam certos recursos em arquivos locais), rode um servidor local: abra o terminal dentro da pasta e use `python3 -m http.server 8000`, depois acesse `http://localhost:8000`.

---

## 🎨 Quer mudar o visual?

Em `css/style.css`, no começo do arquivo, as cores estão em variáveis (`--rosa`, `--creme`, `--marrom`...). Mude ali e o site inteiro acompanha.

## ❓ Problemas comuns

| Problema | Solução |
|---|---|
| Aparece "Sua foto aqui" no lugar da foto | O nome do arquivo em `images` não bate com o de `content.js` (maiúsculas e minúsculas importam: `Foto-01.JPG` ≠ `foto-01.jpg`). |
| O site ficou sem textos/em branco | Erro de digitação em `content.js` (falta de aspas ou vírgula). Compare com o original. |
| Música não toca | Confira o nome em `music/` e em `content.js`; no iPhone, o som sai se o modo silencioso estiver desativado. |
| Alterei e não mudou | Atualize a página com força (Ctrl+F5 / puxar para baixo e recarregar no celular) e confirme que enviou os arquivos novos ao publicar. |

Que esse presente seja lindo. 💗
