"""Gera offline/laboratorio-de-rampas-offline.html: um único arquivo com CSS,
JavaScript e fontes embutidos, para enviar por mensagem ou pendrive.
Uso (na pasta do projeto):  python3 ferramentas/empacotar.py"""
import base64, pathlib, re

raiz = pathlib.Path(__file__).resolve().parent.parent
html = (raiz / "index.html").read_text(encoding="utf-8")
css = (raiz / "css" / "estilo.css").read_text(encoding="utf-8")

def fonte(m):
    caminho = (raiz / "css" / m.group(1)).resolve()
    dados = base64.b64encode(caminho.read_bytes()).decode()
    return f'url("data:font/woff2;base64,{dados}")'
css = re.sub(r'url\("(\.\./assets/fonts/[^"]+)"\)', fonte, css)
html = html.replace('<link rel="stylesheet" href="css/estilo.css">', "<style>\n" + css + "\n</style>")

ico = base64.b64encode((raiz / "assets" / "favicon.svg").read_bytes()).decode()
html = html.replace('href="assets/favicon.svg"', f'href="data:image/svg+xml;base64,{ico}"')

def script(m):
    codigo = (raiz / m.group(1)).read_text(encoding="utf-8")
    return "<script>\n" + codigo.replace("</script", "<\\/script") + "\n</script>"
html = re.sub(r'<script src="(js/[^"]+)"></script>', script, html)

saida = raiz / "offline" / "laboratorio-de-rampas-offline.html"
saida.parent.mkdir(exist_ok=True)
saida.write_text(html, encoding="utf-8")
print(f"Gerado: {saida.relative_to(raiz)} ({saida.stat().st_size // 1024} KB)")
