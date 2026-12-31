import {chromium} from 'playwright-core';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const old=process.argv.includes('--before'), base=old?'https://arunkumarramanan.github.io/':'http://127.0.0.1:4784/';
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',chromiumSandbox:true});
const results=[],errors=[],external=new Set();
for(const width of [375,768,1024,1440]){
 const p=await b.newPage({viewport:{width,height:width===375?812:960},reducedMotion:'reduce'});
 if(old)await p.route('**/*',r=>/google-analytics|googletagmanager|maps.google|jetzt-drucken/.test(r.request().url())?r.abort():r.continue());
 const queue=new Set([base]);
 for(const url of queue){
 const res=await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(old?1800:120);
 if(!old)await p.evaluate(()=>document.fonts.ready);
 const name=new URL(url).pathname.replace(/[^a-z0-9]+/gi,'-');
 if(width===375||width===1440)await p.screenshot({path:`review/${old?'before':'after'}${name}${width}.jpg`,quality:85,fullPage:!old});
 if(old){console.log(url,width,await p.title());continue;}
 const data=await p.evaluate(()=>({h1:document.querySelectorAll('h1').length,title:document.title,overflow:document.documentElement.scrollWidth>innerWidth,links:[...document.links].map(a=>a.href),ids:[...document.querySelectorAll('[id]')].map(e=>e.id),schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent)['@type']),meta:['link[rel=canonical]','meta[name=description]','meta[property="og:image"]','meta[name="twitter:card"]'].every(x=>document.querySelector(x)),images:[...document.images].every(i=>i.hasAttribute('alt'))}));
 if(!res.ok()||data.h1!==1||data.overflow||!data.meta||!data.schema.length||!data.images)errors.push([url,width,data.title,data.h1,data.overflow,data.meta,data.schema]);
 for(const l of data.links){const a=new URL(l);if(l.startsWith(base)){if(a.pathname.endsWith('/')||a.pathname.endsWith('.html'))queue.add(base.slice(0,-1)+a.pathname);else if(width===375&&!((await p.request.get(l)).ok()))errors.push(['asset',l]);}else if(a.protocol==='https:')external.add(l);}
 await p.addScriptTag({content:fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8')});
 const issues=await p.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(x=>[x.id,x.impact,x.nodes.map(n=>n.target)]));
 if(issues.length)errors.push([url,width,issues]);
 const ax=await p.locator('body').ariaSnapshot();if(!ax.includes('main:')&&!ax.includes('main '))errors.push(['main',url]);
 await p.keyboard.press('Tab');const first=await p.evaluate(()=>document.activeElement.innerText);if(!/skip/i.test(first))errors.push([url,first]);
 results.push({url,width,issues,...data});
 }
 await p.close();
}
await b.close();if(!old){fs.writeFileSync('review/checks.json',JSON.stringify({results,errors,external:[...external]},null,2));console.log(results.length,errors.length,[...external],errors.slice(0,3));assert.equal(errors.length,0);}
