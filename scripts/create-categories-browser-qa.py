"""Local-only fixtures using actual standalone code; never publish this directory."""
from pathlib import Path
import subprocess,sys,tempfile
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]) if len(sys.argv)>1 else Path(tempfile.mkdtemp(prefix='crosspoke-categories-qa-'))
out.mkdir(parents=True,exist_ok=True)
html=(root/'index.html').read_text()
preview=html.replace('crosspoke-standalone-v1','crosspoke-categories-browser-qa-v1')
(out/'index.html').write_text(preview)
(out/'large.html').write_text(preview.replace('</style>','html{font-size:200%}</style>',1).replace('crosspoke-categories-browser-qa-v1','crosspoke-categories-large-browser-qa-v1'))
if not (out/'assets').exists():(out/'assets').symlink_to(root/'site/dist/assets',target_is_directory=True)
old=subprocess.check_output(['git','show','270763e5e3dfe4e5ae928d0a895098ff4d57e9da:index.html'],cwd=root,text=True)
def core(source,name):
 a=source.index("(()=>{'use strict';const modules=");b=source.index('const DATA=',a)
 return source[a:b]+'window.'+name+'=C;})();'
script=core(old,'OldCore')+core(html,'TestCore')+'const DATA='+(root/'questions-v0.9.json').read_text()+';'+(root/'scripts/check-categories.cjs').read_text()
runner="""let n=0;document.querySelector('button').onclick=async()=>{try{const result=await runCategoryTests(window.TestCore,window.OldCore,DATA,()=>window.TestCore.IndexedDbStorage.open('crosspoke-category-contract-'+Date.now()+'-'+(++n)));document.querySelector('pre').textContent=result.results.join('\\n')+'\\nTOTAL '+result.passed+' PASS – real IndexedDB';}catch(e){document.querySelector('pre').textContent='FAIL '+e.stack;}};"""
(out/'qa-categories.html').write_text('<meta charset="utf-8"><h1>Crosspoke Kategorien – echte IndexedDB</h1><button>Tests starten</button><pre>Bereit</pre><script>'+script+runner+'</script>')
print('Local-only category QA fixtures:',out)
