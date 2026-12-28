from pathlib import Path
import base64, json
here=Path(__file__).resolve().parent
images={int(p.stem[1:]):'data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode('ascii') for p in sorted((here/'panduan-assets').glob('p*.jpg'))}
chunks=['globalThis.SFTModules=[];', (here/'materi-awal-models.js').read_text(), 'globalThis.SFTFirstCases='+ (here/'materi-awal-cases.json').read_text()+';', (here/'foundation-adapter.js').read_text(), 'globalThis.SFTGuideImages='+json.dumps(images)+';',*((here/p).read_text() for p in ['modules-09-11.js','modules-12-15.js','app.js','guide-data.js','guide.js'])]
src=(here/'index.html').read_text()
target=here.parent/'SFT201-Simulasi-P09-P15.html'
target.write_text(src.replace('<!-- APP_SCRIPTS -->','<script>\n'+'\n'.join(chunks).replace('</script',r'<\/script')+'\n</script>'))
print(target)
