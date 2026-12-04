import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
const mode=process.argv.includes('--capture');
const url='http://127.0.0.1:5143';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5143','--strictPort'],{stdio:'inherit'});
let browser;
try{
 for(let i=0;i<60;i++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,150))}
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || undefined,args:['--no-sandbox']});
 const p=await browser.newPage({viewport:{width:1280,height:769},reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url,{waitUntil:'networkidle'});
 assert.match(await p.title(),/Brassday Coffee/);
 assert.match(await p.locator('h1').innerText(),/A little\s+brighter\./);
 if(mode)await p.screenshot({path:'media/brassday-desktop.png'});
 const orchard=p.getByRole('button',{name:/Orchard Light/});
 await orchard.click();
 assert.equal(await orchard.getAttribute('aria-pressed'),'true');
 assert.equal(await p.getByRole('img',{name:'Illustrated Brassday Orchard Light coffee bag'}).count(),1);
 assert.match(await p.locator('.roast-notes').innerText(),/Stone fruit/);
 await p.getByRole('button',{name:/After Hours/}).click();
 assert.match(await p.locator('.roast-notes').innerText(),/Walnut/);
 const m=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 m.on('pageerror',e=>errors.push(e.message));
 await m.goto(url,{waitUntil:'networkidle'});
 assert.equal(await m.evaluate(()=>document.body.scrollWidth),390);
 const menu=m.getByRole('button',{name:'Menu'});
 await menu.click();assert.equal(await m.getByRole('button',{name:'Close'}).getAttribute('aria-expanded'),'true');
 await m.keyboard.press('Escape'); assert.equal(await menu.getAttribute('aria-expanded'),'false');
 assert.equal(await menu.evaluate(e=>document.activeElement===e),true);
 await menu.click();await m.getByRole('link',{name:'The roasts',exact:true}).click();
 assert.equal(await menu.getAttribute('aria-expanded'),'false');
 assert.match(m.url(),/#roasts$/);
 await m.evaluate(()=>window.scrollTo(0,0));
 if(mode){await m.screenshot({path:'media/mobile-capture.png'});const c=await browser.newPage({viewport:{width:1280,height:769}});await c.goto(url+'/media/mobile-case-study.html',{waitUntil:'networkidle'});await c.screenshot({path:'media/brassday-mobile.png'});}
 assert.deepEqual(errors,[]);
 console.log('PASS: desktop roast selection, phone layout, mobile navigation, keyboard close and focus, no JS errors.');
}finally{if(browser)await browser.close();server.kill()}
