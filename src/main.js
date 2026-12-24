const h=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k.flat().filter(Boolean));return e};
const link=(u,t,c)=>{const e=h('a',c,t);e.href=u;e.target='_blank';e.rel='noopener';return e};
const sec=(id,title,...k)=>{const s=document.getElementById(id);s.className='section reveal';s.append(h('h2','title',title),...k)};

(async()=>{
  const d=await(await fetch('src/data/portfolio.json')).json();
  document.body.prepend(h('div','progress'));
  document.getElementById('hero').append(
    h('p','eyebrow',d.location),h('h1','',d.name),h('h2','role',d.role),h('p','lead',d.tagline),
    h('div','cta',link(d.links.linkedin,'LinkedIn','btn'),link(d.links.github,'GitHub','btn ghost')),
    h('div','stats',d.stats.map(s=>h('div','stat',h('strong','',s.value),h('span','',s.label))))
  );
  sec('about','About',...d.about.map(t=>h('p','',t)));
  sec('experience','Experience',h('div','timeline',d.experience.map(x=>h('article','card',h('h3','',x.role+' \u00b7 '+x.org),h('small','',x.period),x.summary?h('p','',x.summary):null,x.points?h('ul','',x.points.map(p=>h('li','',p))):null))));
  sec('featured',d.featured.title,h('div','grid',d.featured.items.map(i=>h('div','card',h('h4','',i.label),h('p','',i.text)))));
  sec('skills','Skills',h('div','grid',d.skills.map(s=>h('div','card',h('h4','',s.area),h('div','chips',s.items.map(i=>h('span','chip',i)))))));
  sec('projects','Projects',h('div','grid',d.projects.map(p=>h('div','card',h('h4','',p.name),h('p','',p.desc),p.url?link(p.url,'View on GitHub \u2192','more'):h('small','',p.status||'')))));
  if(d.gallery.length){
    sec('gallery','Photography',h('div','gallery',d.gallery.map(g=>{
      const i=h('img');i.src=g.src;i.alt=g.alt;i.loading='lazy';
      i.onerror=()=>{i.remove();if(!document.querySelector('.gallery img'))document.getElementById('gallery')?.remove()};
      return i;
    })));
  }else{document.getElementById('gallery').remove()}
  sec('beyond','Beyond work',h('div','grid',d.beyond.map(b=>h('div','card',h('h4','',b.title),h('p','',b.text)))));
  document.getElementById('contact').append(h('span','',`\u00a9 ${new Date().getFullYear()} ${d.name}`),link(d.links.linkedin,'LinkedIn'),link(d.links.github,'GitHub'));
  const nav=document.getElementById('nav');
  [['about','About'],['experience','Experience'],['projects','Projects'],['gallery','Photos'],['beyond','Beyond']].forEach(([i,t])=>{if(!document.getElementById(i))return;const a=h('a','',t);a.href='#'+i;nav.append(a)});
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
})();
