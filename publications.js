const labels={
  en:{home:'Home',selected:'Selected Work',reflections:'Reflections',bio:'Bio'},
  zh:{home:'首页',selected:'精选作品',reflections:'学术与动态',bio:'个人履历'}
};
const menu=document.querySelector('#pub-menu'), toggle=document.querySelector('.pub-menu-toggle');
const years=[...new Set(PAPERS.map(p=>p.year))].sort((a,b)=>b-a);
let selectedYear=-1, lang='en';
function setMenu(open){
  menu.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
}
function renderPapers(){
  const list=document.querySelector('.pub-list');
  list.replaceChildren();
  PAPERS.forEach((paper,i)=>{
    if(selectedYear!==-1 && paper.year!==selectedYear)return;
    const row=document.createElement('article');row.className='paper-row';
    const primary=paper.links.find(l=>l.label.toLowerCase()==='pdf')||paper.links[0];
    const thumb=document.createElement(primary?'a':'span');thumb.className='paper-image';
    if(primary){thumb.href=primary.url;thumb.target='_blank';thumb.rel='noopener';thumb.setAttribute('aria-label',paper.title);}
    const img=document.createElement('img');
    img.src='assets/thumbnails/paper-'+String(i).padStart(2,'0')+'.webp';
    img.alt='';img.loading='lazy';thumb.append(img);
    const copy=document.createElement('div');copy.className='paper-copy';
    const title=document.createElement('h2');title.className='paper-title';
    const name=lang==='zh'?(paper.zh||paper.title):paper.title;
    if(primary){const a=document.createElement('a');a.href=primary.url;a.target='_blank';a.rel='noopener';a.textContent=name;title.append(a);}
    else title.textContent=name;
    const authors=document.createElement('p');authors.className='paper-authors';
    authors.textContent=paper.authors.replace(/，/g,', ').replace(/,\s*/g,', ').trim();
    const venue=document.createElement('p');venue.className='paper-venue';
    venue.textContent=paper.venue.replace(/,?\s*\b\d{4}\s*$/,'').trim().replace(/[.。]$/,'')+' '+paper.year;
    copy.append(title,authors,venue);row.append(thumb,copy);list.append(row);
  });
}
function renderYears(){
  const bar=document.querySelector('.pub-years');bar.replaceChildren();
  for(const year of [...years,-1]){
    const b=document.createElement('button');b.type='button';
    b.textContent=year===-1?(lang==='zh'?'全部':'All'):year;
    b.setAttribute('aria-pressed',String(year===selectedYear));
    b.addEventListener('click',()=>{selectedYear=year;renderYears();renderPapers();});
    bar.append(b);
  }
}
function setLanguage(value){
  lang=labels[value]?value:'en';
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-pub]').forEach(e=>e.textContent=labels[lang][e.dataset.pub]);
  document.querySelectorAll('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.lang===lang)));
  document.title=(lang==='zh'?'出版 · 劳奕臻':'Publication · Yizhen Lao');
  renderYears();renderPapers();
}
toggle.addEventListener('click',()=>setMenu(menu.hidden));
document.addEventListener('click',e=>{if(!e.target.closest('#pub-menu')&&!e.target.closest('.pub-menu-toggle'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);toggle.focus();}});
initSiteLanguage(setLanguage, { onSelect: () => setMenu(false) });
