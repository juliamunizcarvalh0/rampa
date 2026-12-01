# Como publicar no GitHub Pages

O site fica no repositório **juliamunizcarvalh0/rampa** e é publicado de graça pelo GitHub Pages em:

**https://juliamunizcarvalh0.github.io/rampa/**

> No plano gratuito do GitHub, o repositório precisa ser **público**.

## Enviar os arquivos (pelo navegador)

1. Abra https://github.com/juliamunizcarvalh0/rampa (com login na conta).
2. Clique em **Add file → Upload files** (no repositório vazio: **uploading an existing file**).
3. No computador, abra a pasta do projeto, **selecione tudo o que está dentro dela** (index.html, as pastas css, js, assets, docs, offline, ferramentas e os arquivos .md) e arraste para a página. O GitHub mantém as pastas.
4. Clique em **Commit changes** e espere o envio terminar.

## Ligar o GitHub Pages

1. No repositório, clique em **Settings → Pages**.
2. Em *Build and deployment*: **Source** = **Deploy from a branch**; **Branch** = **main** e **/ (root)**. Clique em **Save**.
3. Espere de 1 a 5 minutos e abra https://juliamunizcarvalh0.github.io/rampa/

Confira: o `index.html` precisa estar **na raiz** do repositório, e não dentro de outra pasta.

## QR code

O QR code que aponta para https://juliamunizcarvalh0.github.io/rampa/ já está na prancha 18 dos slides do seminário e no arquivo `docs/qrcode-rampa.png`. Teste com dois celulares antes da apresentação.

## Atualizar o site

Envie de novo os arquivos alterados: arquivos com o mesmo nome são substituídos. Se o celular mostrar a versão antiga, recarregue a página.

## Problemas comuns

| O que acontece | O que fazer |
|---|---|
| Erro 404 ao abrir o endereço | Confira se o repositório é público, se o `index.html` está na raiz e se o Pages está em *main / (root)*. Espere alguns minutos. |
| A página abre sem cores e sem fontes | As pastas `css` e `assets` não foram enviadas, ou foram enviadas dentro de outra pasta. Envie de novo mantendo a estrutura. |
| O botão do VLibras não aparece | O VLibras só carrega com internet e no site publicado. |
| A internet da sala caiu | Use o arquivo `offline/laboratorio-de-rampas-offline.html`: funciona sem internet, inclusive no celular. |

## Sugestão: compartilhar como recurso educacional aberto

O grupo Intera, da UFABC, mantém um repositório de objetos de aprendizagem de docentes no GitHub (organização `intera-repositorio-docente`). Para incluir o Laboratório, peça a inclusão do repositório na organização ou escreva para iemtec@ufabc.edu.br.
