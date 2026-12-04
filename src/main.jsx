import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const roasts=[
 {name:'Daybreak Blend', type:'Medium roast', notes:'Cacao · Orange peel · Caramel', code:'01', color:'#e8a977',copy:'An easygoing morning cup with caramel sweetness, bright orange peel, and a soft cocoa finish.'},
 {name:'Orchard Light', type:'Light roast', notes:'Stone fruit · Honey · Jasmine', code:'02',color:'#e6c56f',copy:'A bright and fragrant cup with stone fruit, honey, and just enough floral lift.'},
 {name:'After Hours', type:'Dark roast', notes:'Baker’s chocolate · Fig · Walnut', code:'03',color:'#bc8a80',copy:'A round, deeply toasted cup with dark chocolate, dried fig, and a finish that lingers.'}
];
function Arrow({down=false}){return <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={down?'M12 4v15m-6-6 6 6 6-6':'M5 19 19 5m-10 0h10v10'}/></svg>}
function Spark(){return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/></svg>}
function Brand(){return <a className="brand" href="#home" aria-label="Brassday Coffee home"><span className="logo" aria-hidden="true"><Spark/></span>BRASSDAY <small>COFFEE CO.</small></a>}
function RoastArt({roast}){
 return <div className="hero-art" style={{'--accent':roast.color}} role="img" aria-label={'Illustrated Brassday '+roast.name+' coffee bag'}>
   <span className="art-index">THE ROAST SERIES <b>/ NO. {roast.code}</b></span><span className="art-corner" aria-hidden="true"><Arrow/></span>
   <svg className="rays" viewBox="0 0 540 530" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><pattern id="grain" width="6" height="8" patternUnits="userSpaceOnUse"><path d="M1 1h1m2 4h1m-4 2h1" stroke="#eee2d4" opacity=".1"/></pattern></defs>
    <path d="M-50 458 Q310 260 580 477 M-50 479 Q300 278 580 499 M-50 498 Q305 294 580 520 M-50 518 Q305 315 580 540 M-50 537 Q305 334 580 560" fill="none" stroke="#ecc9a2" strokeWidth="1" opacity=".31"/>
    <circle cx="272" cy="243" r="143" fill="none" stroke="#ecc9a2" opacity=".43" /><circle cx="272" cy="243" r="122" fill="none" stroke="#ecc9a2" strokeDasharray="1 5" opacity=".44" />
    <circle cx="272" cy="243" r="93" fill="currentColor" opacity=".14" />
    <path d="M61 155h22m-11-11v22M441 143h30m-15-15v30M412 316h18m-9-9v18M104 314h16m-8-8v16" stroke="#f6c49d" opacity=".69"/>
    <rect width="540" height="530" fill="url(#grain)"/>
   </svg>
   <div className="bag" aria-hidden="true"><div className="fold"></div><div className="bag-face"><div className="bag-mark"><Spark/></div><b>BRASSDAY</b><small>SMALL BATCH COFFEE</small><div className="label"><div className="label-mountain">◒</div><span>{roast.type}</span><strong>{roast.name}</strong><small>WHOLE BEAN&nbsp; / &nbsp;250 G</small></div></div></div>
   <div className="art-bottom" aria-hidden="true"><span>01 — 03 / THE COFFEE EDIT</span><span>250 G&nbsp; • &nbsp;WHOLE BEAN</span></div>
 </div>
}
function App(){
 const [choice,setChoice]=useState(0),[menu,setMenu]=useState(false);
 const toggle=useRef(null);
 useEffect(()=>{function close(e){if(e.key==='Escape'&&menu){setMenu(false);toggle.current?.focus()}}document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[menu]);
 const roast=roasts[choice];
 return <div id="home"><header><div className="shell nav"><Brand/><button className="menu-button" type="button" ref={toggle} onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="main-nav">{menu?'Close':'Menu'} <span aria-hidden="true">{menu?'×':'≡'}</span></button><nav id="main-nav" className={menu?'open':''} aria-label="Main navigation"><a onClick={()=>setMenu(false)} href="#roasts">The roasts</a><a onClick={()=>setMenu(false)} href="#approach">Our approach</a></nav><a className="nav-cta" href="#roasts">Explore the roasts <Arrow/></a></div></header>
 <main>
  <section className="shell hero" aria-labelledby="hero-heading">
   <div className="hero-copy"><p className="eyebrow"><span></span> THE MORNING, MADE BETTER.</p><h1 id="hero-heading">A little<br/> <em>brighter.</em></h1><p className="lead">Small-batch coffee for slow mornings, good company, and the very first sip.</p><a className="primary" href="#roasts">Find your roast <Arrow down/></a>
   <div className="hero-note"><span aria-hidden="true"><Spark/></span><div><b>Three roasts. No wrong choice.</b><small>From bright and floral to deep and toasty.</small></div></div></div>
   <RoastArt roast={roast}/>
  </section>
  <section className="shell chooser" id="roasts" aria-labelledby="roast-heading"><div className="section-label"><p className="eyebrow">01 / THE ROASTS</p><h2 id="roast-heading">Pick your cup.</h2></div><div className="roast-group" aria-label="Choose a roast">{roasts.map((item,index)=><button type="button" key={item.code} aria-pressed={index===choice} className={'chip '+ (index===choice?'selected':'')} onClick={()=>setChoice(index)}><span>{item.code}</span><div><b>{item.name}</b><small>{item.type}</small></div></button>)}</div><div className="roast-notes" aria-live="polite"><b>{roast.notes}</b><p>{roast.copy}</p></div></section>
  <section id="approach" className="approach"><div className="shell"><p className="eyebrow">02 / OUR APPROACH</p><h2>Good coffee, without the guesswork.</h2><p>Start with flavors you already love. Browse the roast notes, choose a profile, and make it your own with your favorite brew method.</p></div></section>
 </main><footer><div className="shell"><Brand/><p>Independent portfolio concept · Not an online store.</p></div></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>);
