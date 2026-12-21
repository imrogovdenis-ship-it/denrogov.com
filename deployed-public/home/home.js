import{mount,drag,project,cities,vec}from'./globe.js?v=3';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),rad=Math.PI/180;
const phone=matchMedia('(max-width:820px)');

/* ---------- Первый экран: горизонт, затем вся планета ---------- */
{
  const hero=$('.hero'),stage=$('.stage'),[left,right]=$$('.name span'),man=$('.denis'),shade=$('.shade'),intro=$('.intro'),scale=$('.scale'),pins=$$('.pins span');
  const nav=$('.top');let g;
  const spin={};
  const state=now=>{
    const w=stage.clientWidth,h=stage.clientHeight,small=phone.matches,still=g?.reduce.matches;
    const raw=still?0:-hero.getBoundingClientRect().top/h,p=ease(clamp(raw/.92));
    const R=mix(small?Math.max(w*.8,h*.42):Math.max(w*.45,h*.72),small?Math.min(w*.4,h*.27):Math.min(h*.36,w*.25),p);
    const top=mix(h*(small?.5:.585),0,0),cy=mix(top+R,h*(small?.42:.53),p),cx=w/2;
    /* В покое Буэнос-Айрес светится у горизонта, дальше планета проходит весь маршрут */
    const lift=clamp((cy-(top+h*(small?.055:.12)))/R,-.96,.96),rest=-34.6*rad-Math.asin(lift);
    const yaw=58.38*rad+p*4.25+Math.max(0,raw-.92)*1.6+(still?0:Math.sin(now/4000)*.035)+(spin.o?.yaw||0),tilt=mix(rest,.34,p);
    const out=clamp(p*2.1);
    left.style.transform=`translateX(${-p*62}vw)`;right.style.transform=`translateX(${p*62}vw)`;
    man.style.transform=`translateY(${p*46}%) scale(${1-p*.3})`;man.style.opacity=1-clamp((p-.28)/.34);
    shade.style.opacity=1-out;intro.style.opacity=1-clamp(p*3.4);intro.style.visibility=p>.3?'hidden':'';
    scale.style.opacity=clamp((p-.62)/.3);
    pins.forEach((el,i)=>{const v=project(cities[i],yaw,tilt),x=cx+v[0]*R,y=cy-v[1]*R;
      const show=(i===3?1:clamp((p-.6)/.25))*clamp((v[2]-.12)/.2)*(x<w-120?1:0);
      el.style.opacity=show;el.style.transform=`translate(${x+R*(i===3?.03:.02)+9}px,${y}px) translateY(-9px)`});
    return{cx,cy,R,yaw,tilt,hot:3,back:p>.5};
  };
  g=mount($('.planet'),state);
  spin.o=drag(g.canvas,()=>Math.min(500,innerWidth*.6),()=>g.wake());
  const bar=()=>nav.classList.toggle('on',hero.getBoundingClientRect().bottom<innerHeight*.98);
  addEventListener('scroll',bar,{passive:true});bar();
}

/* ---------- Маршрут: глобус поворачивается к месту действия ---------- */
{
  const orb=$('.orb'),here=$('.here'),steps=$$('.steps li');
  const pts=steps.map(li=>li.dataset.at.split(',').map(Number));
  let i=-1,yaw=-127*rad,tilt=.5,goal=[yaw,tilt],spin,g,prev=0;
  const pick=()=>{
    const line=innerHeight*(phone.matches?.68:.5);let best=0,d=1e9;
    steps.forEach((li,k)=>{const r=li.getBoundingClientRect(),m=Math.abs((r.top+r.bottom)/2-line);if(m<d){d=m;best=k}});
    if(best===i)return;i=best;
    steps.forEach((li,k)=>li.classList.toggle('on',k===i));
    here.textContent=steps[i].dataset.place;
    const[lat,lon]=pts[i];let y=-lon*rad;y+=Math.round((yaw-y)/(2*Math.PI))*2*Math.PI;goal=[y,lat*rad*.8];
    if(spin)spin.yaw=0;
  };
  g=mount($('canvas',orb),now=>{
    const w=orb.clientWidth,h=orb.clientHeight,dt=Math.min(.1,(now-prev)/1000);prev=now;
    const k=g?.reduce.matches?1:1-Math.exp(-dt*3.6);yaw+=(goal[0]-yaw)*k;tilt+=(goal[1]-tilt)*k;
    const R=Math.min(w*.34,h*.345),cx=w*.5,cy=h*(phone.matches?.56:.52),Y=yaw+(spin?.yaw||0),f=vec(...pts[Math.max(i,0)]);
    const v=project(f,Y,tilt);
    here.style.opacity=clamp((v[2]-.2)/.3);here.style.transform=`translate(${cx+v[0]*R}px,${cy-v[1]*R}px) translateY(-14px)`;
    const city=cities.findIndex(c=>c[0]*f[0]+c[1]*f[1]+c[2]*f[2]>.9995);
    return{cx,cy,R,yaw:Y,tilt,back:true,hot:city,focus:city<0?f:null};
  });
  spin=drag(g.canvas,()=>orb.clientWidth*.37,()=>g.wake());
  addEventListener('scroll',()=>{pick();g.wake()},{passive:true});pick();
}

/* ---------- AI Class: подбор программы ---------- */
{
  const tabs=$$('[role=tab]');
  const show=(t,user)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
    if(user){window.umami?.track('ai-class-pick',{option:t.id.slice(2)});goal('aiclass_pick',{option:t.id.slice(2)})}};
  tabs.forEach((t,n)=>{
    t.addEventListener('click',()=>{show(t,true);
      if(phone.matches){const r=document.getElementById(t.getAttribute('aria-controls')).getBoundingClientRect();if(r.top>innerHeight*.62)scrollBy({top:r.top-innerHeight*.3})}});
    t.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const x=tabs[(n+d+tabs.length)%tabs.length];show(x,true);x.focus()});
  });
}
function goal(name,params){try{window.ym?.(window.mainMetrikaId||97124704,'reachGoal',name,params)}catch{}}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-aic]');if(a)goal('aiclass_click',{place:a.dataset.aic});
  const b=e.target.closest('[data-goal]');if(b)goal(b.dataset.goal);
});

/* ---------- Снимок проекта следует за строкой ---------- */
{
  const rows=$$('.firms li'),pics=$$('.view img');
  const set=n=>pics.forEach((p,k)=>p.classList.toggle('on',k===n));
  rows.forEach((r,n)=>r.addEventListener('pointerenter',()=>set(n)));
  let was=-1;
  addEventListener('scroll',()=>{if(phone.matches)return;const n=rows.findIndex(r=>r.getBoundingClientRect().bottom>innerHeight*.28);if(n>-1&&n!==was)set(was=n)},{passive:true});
}

/* ---------- Меню и WeChat ---------- */
{
  const menu=$('.menu'),qr=$('.qr');
  $('[data-menu]').addEventListener('click',()=>menu.showModal());
  menu.addEventListener('click',e=>{if(e.target.closest('a,[data-close]'))menu.close()});
  const openQr=()=>{if(!qr.open)qr.showModal()};
  $('[data-qr]').addEventListener('click',openQr);if(location.hash==='#wechat')openQr();
  qr.addEventListener('click',e=>{if(e.target===qr||e.target.closest('[data-close]'))qr.close()});
}

/* ---------- Кнопка AI Class на телефоне ---------- */
{
  const dock=$('.dock'),key='aic-dock',seen=new Set();let off=false;
  try{off=sessionStorage.getItem(key)==='0'}catch{}
  const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));dock.classList.toggle('on',!off&&!seen.size)});
  ['.hero','.dawn','.door-b'].forEach(s=>io.observe($(s)));
  $('button',dock).addEventListener('click',()=>{off=true;dock.classList.remove('on');try{sessionStorage.setItem(key,'0')}catch{}});
}

/* ---------- Живая аудитория, тот же источник, что у страницы /audience/ ---------- */
fetch('/audience-data/audience.json',{credentials:'same-origin',cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject()).then(d=>{
  const f=new Intl.NumberFormat('ru-RU'),ok=a=>['ok','stale'].includes(a.status)&&Number.isSafeInteger(a.followers);
  $$('[data-count]').forEach(el=>{const a=d.accounts.find(a=>a.kind==='personal'&&a.platform.toLowerCase()===el.dataset.count&&ok(a));if(a)el.textContent=f.format(a.followers)});
  if(Number.isSafeInteger(d.totals?.followers)&&d.totals.followers>0){$('[data-total]').textContent=f.format(d.totals.followers);$('.total').hidden=false;$('.nototal').hidden=true}
}).catch(()=>{});
