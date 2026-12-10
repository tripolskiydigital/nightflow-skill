// node shot.mjs <url> <out.jpg> <d|m> [selector|Y-число|full] — снимок экрана; счётчики заблокированы.
import {launch,ctxOpt,COUNTER,go} from './common.mjs';
const [u,out,vp,where]=process.argv.slice(2);const b=await launch();const cx=await b.newContext(ctxOpt(vp==='m'));const p=await cx.newPage();await p.route('**/*',r=>COUNTER.test(r.request().url())?r.abort():r.continue());
await go(p,u,{waitUntil:'domcontentloaded',timeout:45000});await p.waitForTimeout(4500);
if(where==='full'){await p.screenshot({path:out,type:'jpeg',quality:55,fullPage:true})}
else{if(where&&/^\d+$/.test(where)){await p.evaluate(y=>window.scrollTo(0,y),+where)}else if(where){const l=p.locator(where).first();await l.scrollIntoViewIfNeeded({timeout:8000});await l.evaluate(e=>e.scrollIntoView({block:'center'}))}await p.waitForTimeout(1500);await p.screenshot({path:out,type:'jpeg',quality:60})}
await b.close();console.log('ok',out);
