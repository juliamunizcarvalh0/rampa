# Laboratório de Rampas

**Quantos graus tem uma rampa acessível?** Um simulador com jogos para aprender seno, cosseno e tangente a partir de rampas reais — e descobrir por que meio grau pode separar uma rampa que acolhe de uma que exclui.

![Página inicial do Laboratório de Rampas: a pergunta em destaque e uma rampa desenhada como prancha de engenharia, com a ponta amarela para arrastar](assets/capturas/inicio.png)

**Experimente:** [https://juliamunizcarvalh0.github.io/rampa/](https://juliamunizcarvalh0.github.io/rampa/)

---

## Para quem é

- **Estudantes do 9º ano** do Ensino Fundamental, aprendendo razões trigonométricas no triângulo retângulo.
- **Professores e licenciandos** que querem uma aula no estilo do Ensino Exploratório: primeiro explorar, depois nomear.
- **Qualquer pessoa** curiosa sobre por que a norma de acessibilidade diz “1 para 12” e o pedreiro diz “uns 5 graus”.

Funciona no computador, no tablet e no celular, **sem instalar nada, sem cadastro e sem coletar dados**. A versão offline cabe num único arquivo.

## A ideia em 30 segundos

A norma brasileira de acessibilidade (ABNT NBR 9050:2020, Tabela 4) admite rampas de até **1 : 12**, ou 8,33%, em segmentos que vencem no máximo 80 cm de altura (rampas mais suaves podem vencer mais: 6,25% até 1,00 m, 5% até 1,50 m). O Laboratório adota 1 : 12 como limite, e todas as suas rampas ficam abaixo de 80 cm. No dia a dia, muita gente fala de inclinação em **graus**. Quem traduz uma linguagem na outra é a **tangente**. E para entender a tangente — e o seno e o cosseno — é preciso descobrir uma coisa surpreendente: **as razões entre os lados de um triângulo retângulo não dependem do tamanho, só do ângulo.**

O Laboratório foi feito para que essa descoberta aconteça nas mãos de quem usa.

## O que tem dentro

| | |
|---|---|
| ![Laboratório](assets/capturas/laboratorio.png) | **Laboratório.** Arraste a ponta amarela da rampa ou use os controles. Veja altura, chão e rampa, as três razões (que começam ocultas: primeiro você calcula), o limite da norma e o esforço para subir. Uma cadeira de rodas tenta subir a rampa: se ela for íngreme demais, não consegue sem ajuda. Oito desafios. |
| ![Descobrir](assets/capturas/descobrir.png) | **Descobrir.** Cinco perguntas curtas. Você testa na rampa, responde e recebe um retorno que faz pensar. Só no final os nomes seno, cosseno e tangente aparecem. |
| ![Rampa legal?](assets/capturas/rampa-legal.png) | **Jogos.** *Olho de engenheiro* (estime o ângulo), *Rampa legal?* (graus, porcentagem, razão ou seno: atende à norma?) e *Missões* (do jardim da escola à Grande Pirâmide). Seis insígnias e um certificado. |

![O Laboratório no celular](assets/capturas/celular.png)

## Como usar em sala

O passo a passo de cada tela, um roteiro de 15 minutos para explorar com a turma e as respostas dos jogos estão no **[Guia de uso](docs/GUIA-DE-USO.md)**. O Laboratório ainda não foi testado com estudantes; antes de usar com uma turma, faça o teste rápido do **[Roteiro de teste com estudantes](docs/TESTE-COM-ESTUDANTES.md)**.

Resumo da estação de 15 minutos:

1. Projete o QR code do site (está nos slides do seminário) e peça que as duplas o escaneiem.
2. **Laboratório (4 min):** o que não muda quando a rampa cresce? Qual é o ângulo da norma?
3. **Jogos (7 min):** Olho de engenheiro → Rampa legal? → Missões.
4. **Placar da turma (2 min):** cada dupla diz quantas estrelas fez nas Missões.
5. **Conversa final (2 min):** meio grau é pouco para quem?

## Publicar no GitHub Pages

1. O repositório é `juliamunizcarvalh0/rampa` (público).
2. Envie **todos** os arquivos e pastas deste projeto para a raiz (Add file → Upload files, arrastando o conteúdo da pasta).
3. Em **Settings → Pages**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** e salve.
4. Em alguns minutos o site estará em https://juliamunizcarvalh0.github.io/rampa/

Detalhes, imagens do caminho e problemas comuns: **[Como publicar](docs/COMO-PUBLICAR.md)**.

## Sem internet

O arquivo [`offline/laboratorio-de-rampas-offline.html`](offline/laboratorio-de-rampas-offline.html) tem tudo dentro (estilos, código e fontes). Envie por mensagem ou pendrive e abra em qualquer navegador. Só o VLibras precisa de internet.

Mudou o código? Gere o arquivo de novo com:

```bash
python3 ferramentas/empacotar.py
```

## Como o código está organizado

O projeto usa só HTML, CSS e JavaScript, sem frameworks e sem etapa de compilação. Os scripts são carregados em ordem e se comunicam pelo objeto global `LR`, o que permite abrir o `index.html` direto do computador.

```
rampa/
├── index.html              estrutura das quatro pranchas (telas) e dos diálogos
├── css/estilo.css          visual "prancheta de obra": cores, fontes, componentes
├── js/
│   ├── util.js             formatação, medidas da rampa, armazenamento local, sons, confete
│   ├── rampa.js            o desenho técnico da rampa (componente reutilizado em várias telas)
│   ├── acessibilidade.js   menu de acessibilidade e leitura em voz alta
│   ├── laboratorio.js      página inicial e laboratório (desafios, tabela, esforço)
│   ├── descobrir.js        sequência guiada em 5 passos
│   ├── jogos.js            três jogos, insígnias e certificado
│   └── app.js              navegação entre telas e inicialização
├── assets/                 fontes (SIL OFL), ícone, capturas de tela
├── offline/                versão em arquivo único
├── ferramentas/            empacotar.py (gera a versão offline) e testar.py
├── docs/                   guia de uso e guia de publicação
└── REGISTRO-OA-laboratorio-de-rampas.md   registro para reúso do objeto de aprendizagem
```

### Como adaptar

| Quero mudar… | Onde |
|---|---|
| Textos das telas | `index.html` |
| Perguntas do Descobrir | `js/descobrir.js`, lista `PASSOS` |
| Cartas do Rampa legal? | `js/jogos.js`, lista `BARALHO` |
| Missões | `js/jogos.js`, lista `MISSOES` |
| Limite da norma | `js/util.js`, `LR.NORMA` |
| Cores e fontes | `css/estilo.css`, seção “Tokens” |

## Acessibilidade e ética

Pensado desde o início com Desenho Universal, e não adaptado depois:

- **Menu de acessibilidade** sempre visível: tamanho da letra, alto contraste, inverter cores, mais espaçamento, fonte mais simples, pausar animações, sons opcionais e leitura em voz alta.
- **VLibras**, tradutor de Libras do governo federal (com internet).
- Fonte **Atkinson Hyperlegible**, criada pelo Braille Institute para pessoas com baixa visão.
- A rampa pode ser controlada pelo **teclado** (setas) e anuncia suas medidas para **leitores de tela**.
- Contraste de cores calculado (mínimo 5,6 : 1 no texto).
- **Sem pressão de tempo**: o cronômetro só existe no “modo relâmpago”, que a pessoa escolhe.
- **Sem ranking que exponha**: insígnias individuais e uma meta coletiva da turma.
- **Sem coleta de dados**: apelido, insígnias e preferências ficam só no aparelho e podem ser apagados.

## Base pedagógica

O Laboratório é parte da proposta didática *“Quantos graus tem uma rampa acessível?”*, elaborada no projeto extensionista da disciplina Tendências em Educação Matemática (2026). A primeira versão da proposta era para o 6º ano e tratava a rampa só como razão; na interlocução com a professora convidada, o grupo foi levado a reorientá-la para o 9º ano, porque falar de rampa pede ângulo — isto é, trigonometria.

- **Ensino Exploratório** (Ponte, 2005; Canavarro, 2011; Stein et al., 2008): as razões começam ocultas e os nomes chegam depois da descoberta.
- **Tecnologias Digitais** (Borba e Penteado, 2001): o simulador testa uma conjectura em muitos casos.
- **História da Matemática** (Eves, 2004; Maor, 1998): a missão da Grande Pirâmide usa o seked egípcio.
- **Educação Matemática Crítica** (Skovsmose, 2000): 1 : 12 é matemática que decide quem circula com autonomia.
- **Educação Matemática Inclusiva** (Fernandes e Healy, 2016) e Desenho Universal para a Aprendizagem.

O desenvolvimento seguiu princípios da **Metodologia Intera 2.0** (grupo Intera, UFABC): Desenho Universal desde o início, menu de acessibilidade, VLibras, desenho ético, tecnologias gratuitas e registro de reúso.

## Créditos e licença

- Autoria: **Julia Muniz Carvalho, Luana Selvino de Oliveira e Vitoria Ferreira Mazzaro**, projeto extensionista da disciplina Tendências em Educação Matemática, 2026.
- Código: licença **MIT** ([LICENSE](LICENSE)).
- Textos, imagens e atividades: **CC BY 4.0** ([LICENCA-CONTEUDO.md](LICENCA-CONTEUDO.md)) — copie, adapte e compartilhe, citando a fonte.
- Fontes Atkinson Hyperlegible (Braille Institute) e Barlow Condensed (The Barlow Project): SIL Open Font License.
- Libras: [VLibras](https://vlibras.gov.br), governo federal.
- Seked da Grande Pirâmide: Papiro de Rhind (problemas 56 a 60); Maor, *Trigonometric delights* (1998).
