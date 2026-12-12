import re, json, gzip, base64, os

SRC = r"C:\Users\syifa\Downloads\SICODER — Redesign Modul (Tema Gelap) (1).html"
OUT = r"E:\DEV\projects\SICODER\sicoder\shots\ref2"

s = open(SRC, encoding="utf-8", errors="replace").read()
m = re.search(r'<script type="__bundler/manifest">(.*?)</script>', s, re.S)
manifest = json.loads(m.group(1))
po = json.loads(re.search(r'<script type="__bundler/page_order">(.*?)</script>', s, re.S).group(1))
os.makedirs(OUT, exist_ok=True)

for i, key in enumerate(po):
    val = manifest[key]
    text = gzip.decompress(base64.b64decode(val["data"])).decode("utf-8", errors="replace")
    with open(os.path.join(OUT, f"{i:02d}.html"), "w", encoding="utf-8") as f:
        f.write(text)
    # extract visible body markup between </helmet> and </x-dc>
    m2 = re.search(r'</helmet>(.*?)</x-dc>', text, re.S)
    body = m2.group(1) if m2 else ""
    with open(os.path.join(OUT, f"{i:02d}-body.html"), "w", encoding="utf-8") as f:
        f.write(body)
    print(i, len(text), len(body))
