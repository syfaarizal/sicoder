import re, glob, os, json

OUT = r"E:\DEV\projects\SICODER\sicoder\shots\ref2"

def clean(html):
    h = re.sub(r"<script[\s\S]*?</script>", "", html)
    h = re.sub(r"<style[\s\S]*?</style>", "", h)
    return h

files = sorted(glob.glob(os.path.join(OUT, "dom-*.html")))
for f in files:
    s = open(f, encoding="utf-8", errors="replace").read()
    c = clean(s)
    # body content
    m = re.search(r"<body[^>]*>([\s\S]*)</body>", c)
    body = m.group(1) if m else c
    base = os.path.basename(f)
    open(os.path.join(OUT, "clean-" + base), "w", encoding="utf-8").write(body)
    print(base, len(body))
