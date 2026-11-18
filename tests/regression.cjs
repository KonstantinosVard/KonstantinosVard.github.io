const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
// Run with: node tests/regression.cjs
const path=require('path');
const root=path.resolve(__dirname,'..')+path.sep;
const js=fs.readFileSync(root+'app.js','utf8');

// Exercise routing and cancellation across main tabs and subsections.
{
 const animations=[];const classList={remove(){},add(){},toggle(){}};
 const make=(id,count)=>({id,classList,querySelectorAll:()=>Array.from({length:count},()=>({animate(frames,options){const a={frames,options,cancel(){this.cancelled=true}};animations.push(a);return a}}))});
 const panels=[make('panel-medlab',2),make('panel-research-chemist',2),make('panel-masters-cs',7)];
 const els=Object.fromEntries(panels.map(p=>[p.id,p]));els.crumbs={};els.panels={scrollTo(){}};
 const context={LEGACY_ROUTES:{},PANEL_TO_SECTION:{medlab:'experience','research-chemist':'experience','masters-cs':'education'},SECTIONS:{experience:{items:[{},{}]},education:{items:[{},{}]}},panels,renderSide(){},stopWheelEasing(){},topLinks:[],document:{getElementById:id=>els[id],querySelector:()=>({classList})},history:{pushState(){}},location:{hash:''},getComputedStyle:()=>({overflowY:'auto'}),window:{scrollTo(){}},navLinks:{classList},toggle:{setAttribute(){}}};
 vm.createContext(context);
 const source=js.slice(js.indexOf('  function show(id, push)'),js.indexOf('  /* ---------- routing'));
 vm.runInContext('let current=null,panelAnimations=[],resetTerminal=null;'+source+';globalThis.show=show;',context);
 context.show('medlab',true);assert.equal(animations.length,2);const old=animations.slice();
 context.show('research-chemist',true);assert(old.every(a=>a.cancelled));
 context.show('masters-cs',true);assert.equal(animations.length,11);
 context.show('masters-cs',true);assert.equal(animations.length,11);
 assert(animations.every(a=>a.options.duration>0&&a.options.fill==='backwards'));
 const about=make('panel-about',3),aboutUnits=about.querySelectorAll();aboutUnits[2].id='terminal';
 about.querySelectorAll=()=>aboutUnits;panels.push(about);els['panel-about']=about;
 context.PANEL_TO_SECTION.about='about';context.SECTIONS.about={items:[{}]};
 context.show('about',true);
 assert.equal(animations.at(-1).options.duration,animations[0].options.duration);
 assert(animations.slice(-3,-1).every(a=>a.options.delay===0));
 assert.equal(animations.at(-1).options.delay,55);
 assert.equal(animations.at(-1).frames[0].transform,'translateY(10px)');
}

// Exercise terminal streaming, complete text, and skip-to-end.
{
 const timers=new Map();let next=0,finished=0;
 const context={termBody:{scrollHeight:100},linkify:s=>s,print:()=>({innerHTML:''}),setTimeout:(fn,ms)=>{assert(ms>0);timers.set(++next,fn);return next},clearTimeout:id=>timers.delete(id)};
 vm.createContext(context);
 vm.runInContext(js.slice(js.indexOf('    let typing = false, finishTyping = null;'),js.indexOf('    const PATHS ='))+';globalThis.test={typeOut,skip:()=>finishTyping()};',context);
 const text='One two three four, five six.\nSeven eight nine ten.';
 const line=context.test.typeOut(text,()=>finished++);
 assert(line.innerHTML.includes('stream-cursor'));
 assert(line.innerHTML.startsWith('One '));
 assert(!line.innerHTML.includes('ten.'));
 while(timers.size){const [id,fn]=timers.entries().next().value;timers.delete(id);fn();}
 assert.equal(line.innerHTML,text);assert.equal(finished,1);
 const second=context.test.typeOut('Another slightly longer answer');context.test.skip();assert.equal(second.innerHTML,'Another slightly longer answer');assert.equal(timers.size,0);
}

// Exercise carousel link/dot/image synchronization, autoplay, and arrow direction.
{
 class Element {
  constructor(tag='div'){this.tag=tag;this.children=[];this.attrs={};this.events={};this.dataset={};this.classes=new Set();this.style={setProperty(){}};this.classList={add:c=>this.classes.add(c),remove:c=>this.classes.delete(c),contains:c=>this.classes.has(c),toggle:(c,on)=>on?this.classes.add(c):this.classes.delete(c)}}
  get clientWidth(){return 250}
  animate(frames,timing){this.lastAnimation={frames,timing};return this.animation={cancel(){}}}
  append(...els){this.children.push(...els)}
  appendChild(el){this.append(el)}
  setAttribute(k,v){this.attrs[k]=v}
  addEventListener(k,fn){this.events[k]=fn}
  querySelectorAll(tag){return this.children.flatMap(c=>[...(c.tag===tag?[c]:[]),...c.querySelectorAll(tag)])}
 }
 const root=new Element();root.dataset.logos='medlab';root.classes.add('panel-head-carousel');
 const document={hidden:false,events:{},createElement:tag=>new Element(tag),querySelectorAll:()=>[root],addEventListener(k,fn){this.events[k]=fn}};
 const timers=new Map();let id=0,observer;
 const start=js.indexOf('  const LOGOS =');const end=js.indexOf('\n})();',start);
 vm.runInNewContext(js.slice(start,end),{document,setInterval:fn=>{timers.set(++id,fn);return id},clearInterval:id=>timers.delete(id),IntersectionObserver:class{constructor(fn){observer=fn}observe(){}}});
 const [prev,frame,next]=root.children,link=frame.children[0],dots=frame.children[1],imgs=link.querySelectorAll('img');
 assert.equal(link.children[0].className,'logo-viewport');
 function check(i){assert.equal(imgs.filter(e=>e.classes.has('on')).length,1);assert(imgs[i].classes.has('on'));assert(dots.children[i].classes.has('on'));assert.equal(link.attrs['aria-label'],imgs[i].alt)}
 check(0);observer([{isIntersecting:true,intersectionRatio:1}]);assert.equal(timers.size,1);
 [...timers.values()][0]();check(1);assert.equal(link.href,'https://forth.gr/en/home/');
 assert(imgs[0].classes.has('leaving'));imgs[0].animation.onfinish();assert(!imgs[0].classes.has('leaving'));
 root.events.mouseenter();assert.equal(timers.size,0);next.events.click();check(2);assert.equal(timers.size,0);
 next.events.click();check(0);assert.equal(imgs[0].lastAnimation.frames[0].transform,'translateX(250px)');
 const cancelled=imgs[2].animation;
 prev.events.click();check(2);assert.equal(cancelled.onfinish,null);assert.equal(imgs.filter(im=>im.classes.has('leaving')).length,1);assert.equal(imgs[2].lastAnimation.frames[0].transform,'translateX(-250px)');
 root.events.mouseleave();assert.equal(timers.size,1);document.hidden=true;document.events.visibilitychange();assert.equal(timers.size,0);
}
console.log('PASS: main/subsection routing, tab animation cancellation, terminal streaming/skip, carousel autoplay/arrows/link/dot synchronization.');
