(() => {
  'use strict';
  const content=window.CARLOS_CONTENT || {};
  const safeUrl=value=>{try{const u=new URL(value);return u.protocol==='https:'?u.href:'';}catch{return '';}};
  if(typeof content.about==='string' && content.about.trim()) document.querySelector('#about-text').textContent=content.about;
  for(const name of ['YouTube','TikTok','Instagram','LinkedIn','GitHub']) {
    const url=safeUrl(content.socials?.[name]);if(!url)continue;
    const a=document.createElement('a');a.href=url;a.textContent=name;a.target='_blank';a.rel='noopener noreferrer';document.querySelector('#social-links').append(a);
  }
  const videoList=document.querySelector('#videos');
  const videoTemplates=[...videoList.querySelectorAll('.video-card')];
  videoList.replaceChildren();
  (Array.isArray(content.videos)?content.videos:[]).forEach((item,index)=>{
    const card=videoTemplates[index%videoTemplates.length].cloneNode(true);
    card.dataset.platform=['YouTube','TikTok','Instagram'].includes(item.platform)?item.platform:'YouTube';
    card.dataset.title=item.title || 'Vídeo'; card.dataset.desc=item.description || '';
    card.dataset.url=safeUrl(item.url);
    card.querySelector('.card-meta').textContent=card.dataset.platform+(card.dataset.url?'':' · Exemplo');
    card.querySelector('strong').textContent=card.dataset.title;
    const cover=safeUrl(item.cover);
    if(cover){const img=document.createElement('img');img.src=cover;img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';card.querySelector('.cover').prepend(img);}
    videoList.append(card);
  });
  if(!videoList.children.length) document.querySelector('#content-note').textContent='Nenhuma publicação por enquanto.';
  const projectList=document.querySelector('.project-list');
  const projectTemplate=projectList.querySelector('.project-row');
  projectList.replaceChildren();
  (Array.isArray(content.projects)?content.projects:[]).forEach((item,index)=>{
    const row=projectTemplate.cloneNode(true);
    row.dataset.title=item.title || 'Projeto';row.dataset.desc=item.description || '';row.dataset.url=safeUrl(item.url);
    row.querySelector('.row-num').textContent=String(index+1).padStart(2,'0');
    row.querySelector('strong').textContent=row.dataset.title;
    row.querySelector('small').textContent=(item.category || 'Projeto')+(row.dataset.url?'':' · Exemplo');
    projectList.append(row);
  });
  if(!projectList.children.length) {const p=document.createElement('p');p.textContent='Nenhum projeto publicado por enquanto.';projectList.append(p);}
  const root = document.documentElement;
  root.classList.add('js');
  const main = document.querySelector('main');
  const svg = document.querySelector('#journey-svg');
  const track = document.querySelector('#track');
  const drawn = document.querySelector('#drawn');
  const cursor = document.querySelector('#cursor');
  const sections = [...document.querySelectorAll('main section[data-section]')];
  const navLinks = [...document.querySelectorAll('nav a')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let length = 0, height = 0, scheduled = false;

  function buildPath() {
    const width = main.clientWidth;
    height = main.offsetHeight;
    const hero = sections[0].offsetHeight;
    const mobile = width <= 760;
    const x = n => Math.round(width * n);
    const y = n => Math.round(n);
    let d;
    if (mobile) {
      d = `M ${x(.87)} 8 C ${x(.97)} ${y(hero*.17)} ${x(.99)} ${y(hero*.38)} ${x(.94)} ${y(hero*.52)}`;
    } else {
      d = `M ${x(.78)} 12 C ${x(.96)} ${y(hero*.10)} ${x(.99)} ${y(hero*.24)} ${x(.89)} ${y(hero*.37)} C ${x(.77)} ${y(hero*.53)} ${x(.73)} ${y(hero*.60)} ${x(.83)} ${y(hero*.72)} C ${x(.91)} ${y(hero*.82)} ${x(.96)} ${y(hero*.87)} ${x(.94)} ${hero}`;
    }
    let start = mobile ? hero*.52 : hero;
    const remaining = height - start;
    const segments = Math.max(1, Math.ceil(remaining / 560));
    for (let i=0;i<segments;i++) {
      const end = start + remaining/segments;
      const side = i%2 ? .91 : .985;
      d += ` C ${x(side)} ${y(start+(end-start)*.34)} ${x(side)} ${y(start+(end-start)*.66)} ${x(.94)} ${y(end)}`;
      start=end;
    }
    svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
    track.setAttribute('d',d);
    drawn.setAttribute('d',d);
    const strands=document.querySelector('#strands');
    strands.replaceChildren();
    const clip=document.querySelector('#hero-clip-rect');
    clip.setAttribute('width',width); clip.setAttribute('height',hero);
    const mask=document.querySelector('#mask-rect');
    mask.setAttribute('width',width); mask.setAttribute('height',hero);
    if(!mobile) for(let i=1;i<=5;i++) {
      const strand=document.createElementNS('http://www.w3.org/2000/svg','path');
      strand.setAttribute('d',d);
      strand.setAttribute('transform',`translate(${-i*width*.009} 0)`);
      strand.setAttribute('class','strand');
      strands.append(strand);
    }
    length=drawn.getTotalLength();
    drawn.style.strokeDasharray=`${length} ${length}`;
    update();
  }
  function update() {
    scheduled=false;
    if (!length) return;
    const rect=main.getBoundingClientRect();
    const target=Math.max(0,Math.min(height,window.innerHeight*.48-rect.top));
    document.querySelector('#strands').setAttribute('transform',`translate(${reduced.matches?0:Math.min(12,window.scrollY*.025)} 0)`);
    let low=0, high=length;
    for(let i=0;i<15;i++) {
      const mid=(low+high)/2;
      if(drawn.getPointAtLength(mid).y<target) low=mid; else high=mid;
    }
    const at=(low+high)/2;
    drawn.style.strokeDashoffset=String(reduced.matches ? 0 : length-at);
    const p=drawn.getPointAtLength(at);
    const q=drawn.getPointAtLength(Math.min(length,at+3));
    const angle=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
    cursor.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${angle})`);
    let active=sections[0];
    for(const section of sections) {
      if(section.getBoundingClientRect().top<=window.innerHeight*.40) active=section;
    }
    navLinks.forEach(link=>{
      if(link.hash===`#${active.id}`) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function requestUpdate() {
    if(!scheduled) { scheduled=true; requestAnimationFrame(update); }
  }
  addEventListener('scroll',requestUpdate,{passive:true});
  addEventListener('resize',buildPath);
  reduced.addEventListener('change',requestUpdate);
  if('ResizeObserver' in window) new ResizeObserver(buildPath).observe(main);
  buildPath();

  if('IntersectionObserver' in window && !reduced.matches) {
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting) {entry.target.classList.add('visible');observer.unobserve(entry.target);}
      });
    },{threshold:.08,rootMargin:'0px 0px -24px 0px'});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));

  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('nav');
  function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');}
  toggle.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);
  });
  navLinks.forEach(link=>link.addEventListener('click',closeMenu));
  addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

  document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
    const filter=button.dataset.filter;
    document.querySelectorAll('.filter').forEach(b=>{
      const selected=b===button;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));
    });
    document.querySelectorAll('.video-card').forEach(card=>{card.hidden=filter!=='Todos'&&card.dataset.platform!==filter;});
    buildPath();
  }));
  const dialog=document.querySelector('#detail');
  document.querySelectorAll('.video-card,.project-row').forEach(button=>button.addEventListener('click',()=>{
    document.querySelector('#detail-type').textContent=button.dataset.platform || 'PROJETO';
    document.querySelector('#detail-title').textContent=button.dataset.title;
    document.querySelector('#detail-desc').textContent=button.dataset.desc;
    const link=document.querySelector('#detail-link');
    link.hidden=!button.dataset.url;
    if(button.dataset.url) link.href=button.dataset.url; else link.removeAttribute('href');
    link.textContent=button.classList.contains('video-card')?'Assistir na rede':'Visitar projeto';
    document.querySelector('#detail-note').hidden=!!button.dataset.url;
    dialog.showModal();
  }));
  document.querySelector('#close-detail').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  root.classList.add('ready');
})();
