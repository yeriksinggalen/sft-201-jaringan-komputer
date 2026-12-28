from pathlib import Path
# Compatibility link: native common lab renderer is built by build.py.
here=Path(__file__).resolve().parent
(here.parent/'materi-awal.html').write_text('''<!doctype html><html lang="id"><meta charset="utf-8"><title>SFT 201 · Jaringan Komputer</title><script>location.replace('./index.html'+(/^#p(?:0[1-7]|09|1[0-5])$/i.test(location.hash)?location.hash.toLowerCase():'#p01'));</script><p><a href="./index.html#p01">Buka simulator SFT 201</a></p></html>''')
