// node remeasure.mjs <домен> ... — контрольный замер скорости: десктоп два раза, медленный мобильный один раз.
// Числа для аудита и письма брать отсюда. Запускать, когда на сервере не работают параллельные агенты и сборки.
import os from 'os';import {launch,ctxOpt,COUNTER,go} from './common.mjs';
const ds=process.argv.slice(2);if(!ds.length){console.log('node remeasure.mjs <домен> ...');process.exit(1)}
const loadNow=()=>os.loadavg()[0];const limit=os.cpus().length/2;
if(loadNow()>limit)console.log(`ВНИМАНИЕ: сервер загружен (load ${loadNow().toFixed(1)} при ${os.cpus().length} ядрах), числа будут завышены. Лучше замерить позже.`);
const b=await launch();
async function run(d,mob,slow){const cx=await b.newContext(ctxOpt(mob));const p=await cx.newPage();await p.route('**/*',r=>COUNTER.test(r.request().url())?r.abort():r.continue());
 if(slow){const c=await cx.newCDPSession(p);await c.send('Network.enable');await c.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});await c.send('Emulation.setCPUThrottlingRate',{rate:4})}
 await p.addInitScript(()=>{window.__l=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__l=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch{}});
 try{await go(p,'https://'+d+'/',{waitUntil:'load',timeout:slow?120000:60000})}catch(e){await cx.close();return 'ERR '+String(e.message).slice(0,40)}await p.waitForTimeout(slow?6000:3000);
 const r=await p.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0]||{};return {lcp:+(window.__l/1000).toFixed(1),load:+((n.loadEventEnd||0)/1000).toFixed(1),n:performance.getEntriesByType('resource').length+1}}).catch(()=>({err:1}));await cx.close();return r}
for(const d of ds){const d1=await run(d,false,false);const d2=await run(d,false,false);const slowM=await run(d,true,true);console.log(d,JSON.stringify({d1,d2,slowM,load:+loadNow().toFixed(1)}))}
await b.close();
