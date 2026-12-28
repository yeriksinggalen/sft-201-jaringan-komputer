from pathlib import Path
import json
here=Path(__file__).resolve().parent
template=(here/'materi-awal-template.html').read_text()
models=(here/'materi-awal-models.js').read_text()
cases='globalThis.SFTFirstCases='+json.dumps(json.loads((here/'materi-awal-cases.json').read_text()),ensure_ascii=False)+';'
ui=(here/'materi-awal-ui.js').read_text()
out=template.replace('/* MODELS HERE */',models).replace('/* CASES HERE */',cases).replace('<script src="./src/materi-awal-ui.js"></script>','<script>\n'+ui+'\n</script>')
(here.parent/'materi-awal.html').write_text(out)
