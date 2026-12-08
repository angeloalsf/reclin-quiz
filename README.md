# RECLin-PT · Simulado da banca

Site estático de perguntas e respostas para preparar a defesa do TCC.
Não tem dependências nem etapa de build: é HTML, CSS e JavaScript puros.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Estrutura da página |
| `style.css` | Visual (azul-marinho e neutros) |
| `app.js` | Lógica do quiz |
| `perguntas.js` | Banco de perguntas, organizado por tema |
| `.nojekyll` | Faz o GitHub Pages servir os arquivos como estão |

## Testar localmente

Abra `index.html` no navegador (duplo clique). Ou, na pasta:

```bash
python -m http.server 8000
# http://localhost:8000
```

## Publicar no GitHub Pages

O repositório do RECLin-PT é privado. No plano gratuito do GitHub, o Pages só
funciona em repositório **público**, e um site do Pages fica visível para
qualquer pessoa com o link.
Por isso, o caminho mais simples é um repositório público só para o quiz:

1. Crie um repositório público no GitHub (por exemplo, `reclin-pt-quiz`).
2. Envie para a raiz dele o conteúdo desta pasta (`index.html`, `style.css`,
   `app.js`, `perguntas.js`, `.nojekyll`).
3. No repositório: **Settings → Pages → Build and deployment → Source: Deploy
   from a branch**, branch `main`, pasta `/ (root)` → **Save**.
4. Em um ou dois minutos o site fica em
   `https://<seu-usuario>.github.io/reclin-pt-quiz/`.

Alternativa: se preferir manter o quiz no próprio repositório (e ele puder ter o
Pages ativo), copie esta pasta para `docs/` na raiz e escolha a pasta `/docs` no
passo 3.

## Adicionar ou editar perguntas

Em `perguntas.js`, cada pergunta segue o formato:

```js
{
  cat: "resultados",               // uma das chaves de CATEGORIAS
  q: "Enunciado da pergunta?",
  opcoes: [
    "Resposta CORRETA (sempre a primeira)",
    "Alternativa errada",
    "Alternativa errada",
    "Alternativa errada",
  ],
  exp: "Explicação mostrada depois da resposta.",
}
```

A primeira opção é sempre a correta; o site embaralha a ordem na tela.
Texto entre crases (`` `negation_of` ``) aparece formatado como código.

