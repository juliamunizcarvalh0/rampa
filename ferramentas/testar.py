"""Testes automatizados do Laboratório de Rampas (opcional, para quem for alterar o código).
Requer Python 3 e Playwright:  pip install playwright && playwright install chromium
Uso (na pasta do projeto):  python3 ferramentas/testar.py"""
import asyncio, math, pathlib
from playwright.async_api import async_playwright

URL = (pathlib.Path(__file__).resolve().parent.parent / "index.html").as_uri()
ok = falhas = 0
def confere(nome, cond):
    global ok, falhas
    print(("  ok    " if cond else "  FALHA ") + nome); ok += cond; falhas += (not cond)

async def main():
    async with async_playwright() as p:
        nav = await p.chromium.launch(executable_path="/usr/bin/google-chrome") if pathlib.Path("/usr/bin/google-chrome").exists() else await p.chromium.launch(); pg = await nav.new_page()
        erros = []; pg.on("pageerror", lambda e: erros.append(str(e)))
        await pg.goto(URL + "#laboratorio")
        # cálculos
        m = await pg.evaluate("LR.medidas(LR.ANGULO_NORMA, 432)")
        confere("ângulo da norma ≈ 4,7636°", abs(await pg.evaluate("LR.ANGULO_NORMA") - math.degrees(math.atan(1/12))) < 1e-9)
        confere("rampa de 36 cm no limite: h = 36", abs(m["h"] - 36) < 1e-9)
        confere("r por Pitágoras = 433,5", abs(m["r"] - math.hypot(432, 36)) < 1e-9)
        confere("5° não atende (8,75%)", not (await pg.evaluate("LR.medidas(5,100).atende")))
        confere("sen 30° = 0,5", abs(await pg.evaluate("LR.medidas(30,321).sen") - 0.5) < 1e-12)
        confere("razões não dependem do tamanho", abs(await pg.evaluate("LR.medidas(37,80).cos - LR.medidas(37,700).cos")) < 1e-12)
        confere("número com vírgula é lido", await pg.evaluate("LR.numero('1,09')") == 1.09)
        # interface
        await pg.click("[data-preset='30,300']")
        confere("desafio h ÷ r = 0,5 é concluído", "feita" in (await pg.get_attribute("#desafiosLab .conquista:nth-child(2)", "class")))
        await pg.goto(URL + "#descobrir"); await pg.click("#passoDesc .opcao[data-i='2']")
        confere("Descobrir: resposta certa libera o próximo passo", await pg.query_selector("#btProx") is not None)
        # acessibilidade básica
        sem_alt = await pg.evaluate("[...document.images].filter(i=>!i.alt).length")
        confere("todas as imagens têm texto alternativo", sem_alt == 0)
        confere("idioma da página é pt-BR", await pg.evaluate("document.documentElement.lang") == "pt-BR")
        confere("nenhum erro de JavaScript", not erros)
        await nav.close()
    print(f"\n{ok} testes ok, {falhas} falhas")

asyncio.run(main())
