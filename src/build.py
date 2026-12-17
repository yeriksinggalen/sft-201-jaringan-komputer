from pathlib import Path
here=Path(__file__).resolve().parent
chunks=['globalThis.SFTModules=[];',*( (here/p).read_text() for p in ['modules-09-11.js','modules-12-15.js','app.js'])]
src=(here/'index.html').read_text()
target=here.parent/'SFT201-Simulasi-P09-P15.html'
target.write_text(src.replace('<!-- APP_SCRIPTS -->','<script>\n'+'\n'.join(chunks).replace('</script',r'<\/script')+'\n</script>'))
print(target)
