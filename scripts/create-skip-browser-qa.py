"""Local-only fixtures for Skip001. Never publish generated pages or their test storage."""
from pathlib import Path
import json,subprocess,sys,tempfile
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]) if len(sys.argv)>1 else Path(tempfile.mkdtemp(prefix='crosspoke-skip-qa-'))
out.mkdir(parents=True,exist_ok=True)
html=(root/'index.html').read_text();preview=html.replace('crosspoke-standalone-v1','crosspoke-skip-browser-qa-v1')
(out/'index.html').write_text(preview)
if not (out/'assets').exists():(out/'assets').symlink_to(root/'site/dist/assets',target_is_directory=True)
data=json.loads((root/'questions-v0.9.json').read_text());a=html.index('const DATA=');_,end=json.JSONDecoder().raw_decode(html[a+11:]);end+=a+11
for qid,name in [('ENT-0008','image'),('HUM-0013','long')]:
 ds=dict(data);ds['questions']=[q for q in data['questions'] if q['id']==qid]
 page=html[:a]+'const DATA='+json.dumps(ds,ensure_ascii=False)+html[end:]
 page=page.replace('crosspoke-standalone-v1','crosspoke-skip-'+name+'-browser-qa-v1')
 if name=='long':page=page.replace('</style>','html{font-size:200%}</style>',1)
 (out/(name+'.html')).write_text(page)
old=subprocess.check_output(['git','show','270763e5e3dfe4e5ae928d0a895098ff4d57e9da:index.html'],cwd=root,text=True)
def core(h,n):
 a=h.index("(()=>{'use strict';const modules=");b=h.index('const DATA=',a)
 return h[a:b]+'window.'+n+'=C;})();'
script=core(old,'OldCore')+core(html,'TestCore')+'const DATA='+(root/'questions-v0.9.json').read_text()+';'+(root/'scripts/check-skip.cjs').read_text()
runner="""let n=0;document.querySelector('button').onclick=async()=>{try{const result=await runSkipTests(window.TestCore,DATA,()=>window.TestCore.IndexedDbStorage.open('crosspoke-skip-contract-'+Date.now()+'-'+(++n)),window.OldCore);document.querySelector('pre').textContent=result.results.join('\\n')+'\\nTOTAL '+result.passed+' PASS – real IndexedDB';}catch(e){document.querySelector('pre').textContent='FAIL '+e.stack;}};"""
(out/'qa-skip.html').write_text('<meta charset="utf-8"><h1>Crosspoke Skip – echte IndexedDB</h1><button>Tests starten</button><pre>Bereit</pre><script>'+script+runner+'</script>')
print('Local-only skip QA fixtures:',out)
