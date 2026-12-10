import fs from 'fs';import os from 'os';import path from 'path';import {fileURLToPath} from 'url';import { chromium } from 'playwright-core';
// Настройки рабочей папки: nightflow.json в корне (скрипты лежат в <корень>/shared/tools). Переменные окружения важнее файла.
export const ROOT=process.env.NIGHTFLOW_ROOT||path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const readCfg=()=>{try{return JSON.parse(fs.readFileSync(path.join(ROOT,'nightflow.json'),'utf8'))}catch{return {}}};
export const cfg=readCfg();
export const STUDIO=process.env.STUDIO_NAME||cfg.studio||'';
export const STAGE_ORIGIN=(process.env.STAGE_ORIGIN||cfg.stage_origin||'').replace(/\/$/,'');
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// Плашка «Демо-концепция от <студия>»: без названия студии в настройках проверяем только начало фразы.
export const PLAQUE=new RegExp('Демо-концепция от '+(STUDIO?esc(STUDIO):''));
// Браузер: CHROME_PATH, иначе самый новый полный Chromium из ~/.cache/ms-playwright. Его ревизия может не совпадать с той, что ждёт playwright-core.
const findChrome=()=>{if(process.env.CHROME_PATH)return process.env.CHROME_PATH;const c=path.join(os.homedir(),'.cache/ms-playwright');if(!fs.existsSync(c))return null;const v=fs.readdirSync(c).filter(d=>/^chromium-\d+$/.test(d)).sort((a,b)=>+b.split('-')[1]-+a.split('-')[1]);for(const d of v){const f=path.join(c,d,'chrome-linux64/chrome');if(fs.existsSync(f))return f}return null};
export const launch=()=>{const f=findChrome();return chromium.launch({...(f?{executablePath:f}:{channel:'chromium'}),args:['--no-sandbox']})};
export const UA={d:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',m:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'};
export const ctxOpt=(mob)=>({viewport:mob?{width:390,height:844}:{width:1440,height:900},isMobile:mob,hasTouch:mob,locale:'ru-RU',ignoreHTTPSErrors:true,userAgent:mob?UA.m:UA.d});
// Счётчики блокируем, чтобы наши заходы не попадали в статистику клиента. Сам запрос при этом виден в отчёте.
export const COUNTER=/mc\.yandex|metrika|google-analytics|googletagmanager|calltouch|comagic|callibri|roistat|top-fwz|vk\.com\/rtrg|top-mail|facebook\.net|connect\.facebook|tiktok|jivosite|jivo\.ru|bitrix24|envybox|mango-office|uiscom|callkeeper|carrotquest|pixel/i;
export const FOREIGN=/google|gstatic|doubleclick|youtube|ytimg|facebook|fbcdn|instagram|cloudflare|jsdelivr|unpkg|twitter|tiktok|hotjar|intercom|tawk|crisp\.chat|amazonaws|fontawesome|hubspot/i;
export const scroll=async p=>{await p.evaluate(async()=>{const H=Math.min(document.documentElement.scrollHeight,12000);for(let y=0;y<H;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}window.scrollTo(0,0)}).catch(()=>{});await p.waitForTimeout(500)};
// Chromium на сервере с Docker иногда теряет сеть при перестроении сетей, поэтому такие ошибки повторяем.
export const go=async(p,u,o)=>{for(let i=0;;i++){try{return await p.goto(u,o)}catch(e){if(i>=4||!/ERR_NETWORK_CHANGED|ERR_NETWORK_IO_SUSPENDED|ERR_INTERNET_DISCONNECTED|ERR_CONNECTION_RESET/.test(e.message))throw e;await new Promise(r=>setTimeout(r,2500))}}};
