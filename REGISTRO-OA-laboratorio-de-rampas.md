# Registro do objeto de aprendizagem — Laboratório de Rampas

Registro de reúso no formato sugerido pela Metodologia Intera 2.0 (grupo Intera, UFABC), para que outra pessoa consiga reutilizar, adaptar ou reproduzir o objeto.

## 1. Identificação
- **Título:** Laboratório de Rampas — quantos graus tem uma rampa acessível?
- **Tipo:** simulação com jogos educacionais (HTML5).
- **Autoria:** Julia Muniz Carvalho, Luana Selvino de Oliveira e Vitoria Ferreira Mazzaro — projeto extensionista da disciplina Tendências em Educação Matemática.
- **Versão:** 3.2 · dezembro de 2026.
- **Licença:** código MIT; conteúdo CC BY 4.0.

## 2. Resumo pedagógico
- **Público:** estudantes do 9º ano do Ensino Fundamental (14 e 15 anos) e licenciandos em Matemática.
- **Problema pedagógico:** seno, cosseno e tangente costumam ser decorados como fórmulas, sem a compreensão de que as razões dependem só do ângulo.
- **Objetivos:** reconhecer a invariância das razões em triângulos retângulos semelhantes; nomear tangente, seno e cosseno; relacionar inclinação em graus e em porcentagem; usar as razões para resolver problemas; analisar criticamente o limite de acessibilidade.
- **Conteúdos:** semelhança de triângulos, razões trigonométricas, teorema de Pitágoras, porcentagem.
- **Abordagem:** Ensino Exploratório (explorar antes de nomear), com Tecnologias Digitais, História da Matemática, Educação Matemática Crítica e Inclusiva.
- **Cenário de uso:** Aula 3 da proposta didática (laboratório digital) e estação de exploração no seminário da disciplina.

## 3. Escopo
- **Inclui:** simulador com rampa arrastável, sequência Descobrir, três jogos (com a missão do seked egípcio), insígnias, certificado, menu de acessibilidade, VLibras, versão offline.
- **Não inclui:** linha do tempo histórica e modo seminário (retirados na versão 3.1, a pedido do grupo; o QR code ficou nos slides), contas de usuário, envio de dados, placar entre aparelhos, vídeos em Libras com intérprete (o VLibras é tradução automática).
- **Requisitos não atendidos:** vídeos com intérprete de Libras — exigem gravação com profissional; registrado como melhoria futura.

## 4. Esboço
Quatro telas desenhadas como pranchas de engenharia: Início (00), Laboratório (01), Descobrir (02) e Jogos (03).

## 5. Protótipo
- Versão 1: simulador simples (ângulo, tamanho, razões, tabela, desafios).
- Versão 2: abas, três jogos, história e QR code.
- Versão 3: redesenho visual, rampa arrastável, cadeira de rodas e esforço, sequência Descobrir, insígnias sem ranking, meta coletiva, menu de acessibilidade completo, VLibras, código organizado para GitHub.
- **A completar:** rodadas de teste com a professora da disciplina e com estudantes (roteiro em `docs/TESTE-COM-ESTUDANTES.md`), e data de aprovação.

## 6. Decisões de projeto
- **Razões ocultas e nomes depois:** coerência com o Ensino Exploratório; entregar os nomes no início reduziria a exigência cognitiva da tarefa.
- **Insígnias individuais e meta coletiva no lugar de ranking:** evita expor quem ficou por último.
- **Cronômetro só no “modo relâmpago”:** evita pressão de tempo como padrão.
- **Cadeira de rodas que não sobe rampa íngreme:** torna visível a consequência da norma; o texto fala da rampa, nunca da pessoa.
- **Scripts clássicos (sem módulos ES):** o projeto abre direto do computador (file://).
- **Versão offline em arquivo único:** escolas sem internet.

## 7. Tecnologias
| Item | Versão | Licença |
|---|---|---|
| HTML5, CSS3, JavaScript (ES2017) | — | — |
| Atkinson Hyperlegible (Braille Institute) | via @fontsource | SIL OFL 1.1 |
| Barlow Condensed (The Barlow Project) | via @fontsource | SIL OFL 1.1 |
| VLibras (governo federal) | widget oficial, carregado de vlibras.gov.br | serviço público gratuito |
| Python 3 (empacotar.py) e Playwright (testar.py) | opcionais | PSF / Apache 2.0 |

## 8. Estrutura de arquivos
Ver a seção “Como o código está organizado” no README.

## 9. Como executar
- **Online:** publicar no GitHub Pages (docs/COMO-PUBLICAR.md).
- **No computador:** abrir `index.html` no navegador.
- **Arquivo único:** `python3 ferramentas/empacotar.py` gera `offline/laboratorio-de-rampas-offline.html`.
- **SCORM:** não gerado nesta versão; o arquivo único pode ser empacotado como SCORM para AVAs, se necessário.

## 10. Curadoria e recursos de terceiros
- Norma: ABNT NBR 9050:2020, Tabela 4 (inclinação até 5% com segmentos de até 1,50 m; até 6,25% com até 1,00 m; até 8,33%, ou 1 : 12, com até 0,80 m e no máximo 15 segmentos) e Tabela 5 (8,33% a 12,5% só em reformas). O OA adota 1 : 12 como limite e mantém todas as rampas abaixo de 80 cm.
- História: Papiro de Rhind (problemas 56 a 60, seked); MacTutor History of Mathematics, “The trigonometric functions” (Universidade de St Andrews); Encyclopaedia Britannica, “Trigonometry: India and the Islamic world”; Maor, *Trigonometric delights* (Princeton, 1998); Eves, *Introdução à história da matemática* (Unicamp, 2004).
- Nenhuma imagem de terceiros: todos os desenhos são SVG feitos para o projeto.
- **A conferir pelo grupo/professora:** todas as informações históricas, antes do uso em sala.

## 11. Acessibilidade (Desenho Universal)
| Dimensão | Recursos |
|---|---|
| Visão | Fonte Atkinson Hyperlegible; aumento de letra sem quebrar a tela; alto contraste; inverter cores; contraste mínimo de 5,6 : 1 no texto; leitura em voz alta; descrições para leitores de tela; nenhuma informação só por cor (sempre há texto). |
| Audição | Nenhuma informação depende de som; sons desligados por padrão; VLibras. |
| Movimento | Rampa controlável por teclado (setas) e por controles deslizantes, além do arrasto; botões grandes. |
| Cognição e aprendizagem | Passos curtos; retorno que orienta; mais espaçamento; fonte mais simples; sem pressão de tempo por padrão. |
| Sensibilidade a estímulos | Pausar animações; respeita a preferência do sistema por menos movimento; sem piscar. |
| Contexto de uso | Funciona em celular, tablet e computador; versão offline. |
- **Pendente:** testes com pessoas com deficiência e com leitores de tela reais (NVDA, TalkBack, VoiceOver).

## 12. Ética e dados
Nenhum dado é coletado ou enviado. Apelido, insígnias e preferências ficam no armazenamento local do navegador e podem ser apagados pelo botão “Apagar meus dados deste aparelho”. O VLibras é um serviço externo, citado no aviso de privacidade.

## 13. Testes
- **Técnicos e de corretude (automatizados, `ferramentas/testar.py`):** cálculos da norma, Pitágoras, invariância das razões, leitura de vírgula, desafios, fluxo do Descobrir, texto alternativo, idioma da página, ausência de erros de JavaScript — 12 de 12 aprovados.
- **Navegação completa (automatizada):** todas as telas, os três jogos até o resultado, certificado, alto contraste e tela de celular, sem erros.
- **A completar:** testes com a professora da disciplina, com estudantes e com pessoas com deficiência; parecer e decisão de apto ou não apto.

## 14. Como adaptar
Ver a tabela “Como adaptar” no README. Tamanho do grão: cada tela funciona sozinha (por exemplo, só o jogo Rampa legal? pode ser usado numa revisão), e o componente `LR.Rampa` pode ser reaproveitado em outros projetos.

## 15. Histórico de versões
- 1.0 — simulador básico.
- 2.0 — jogos, história, QR code.
- 3.0 — redesenho completo, Descobrir, acessibilidade ampliada, VLibras, código organizado, versão offline.
- 3.2 — contexto da Tabela 4 da NBR 9050 (aviso acima de 80 cm), esforço em kgf e N com as simplificações explícitas, retorno do Olho de engenheiro com o cálculo pela tangente, roteiro de teste com estudantes.
- 3.1 — retiradas as telas História e Seminário; site publicado em https://juliamunizcarvalh0.github.io/rampa/
