const labels={
  en:{home:'Home',selected:'Selected Work',reflections:'Reflections',bio:'Bio',
    equal:'# Contributed Equally', corresponding:'* Corresponding Author', filter:'Filter by year',
    Project:'Project',Code:'Code',Supplement:'Supplement',Data:'Data',Video:'Video',
    preprint:'preprint',review:'under review',coming:'coming soon',ieee:'IEEE Xplore',
    access:'The IEEE PDF viewer may require institutional access.'},
  zh:{home:'首页',selected:'精选作品',reflections:'学术与动态',bio:'个人履历',
    equal:'# 共同第一作者', corresponding:'* 通讯作者', filter:'按年份筛选',
    Project:'项目主页',Code:'代码',Supplement:'补充材料',Data:'数据',Video:'视频',
    preprint:'预印本',review:'审核中',coming:'即将发布',ieee:'IEEE Xplore',
    access:'IEEE 全文可能需要机构访问权限。'}
};
const menu=document.querySelector('#pub-menu'), toggle=document.querySelector('.pub-menu-toggle');
const years=[...new Set(PAPERS.map(p=>p.year))].sort((a,b)=>b-a);
let selectedYear=-1, lang='en';
function setMenu(open){
  menu.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
}
function externalLink(url,text){
  const a=document.createElement('a');
  a.href=url;
  a.target='_blank';
  a.rel='noopener';
  a.textContent=text;
  return a;
}
function paperResources(paper,name){
  const group=document.createElement('div');
  group.className='paper-resources';
  for(const {label,url,note} of paper.links){
    const link=externalLink(url,labels[lang][label] || label);
    if(note){
      const detail=document.createElement('span');
      detail.textContent=lang==='zh'?'（'+labels[lang][note]+'）':' ('+labels[lang][note]+')';
      link.append(detail);
      if(note==='ieee') link.title=labels[lang].access;
    }
    link.setAttribute('aria-label',link.textContent+' — '+name);
    group.append(link);
  }
  return group;
}
function paperVenue(paper){
  const venue=document.createElement('p');
  venue.className='paper-venue';
  const name=paper.venue.replace(/,?\s*\b\d{4}\s*$/,'').trim().replace(/[.。]$/,'');
  const isConference=/\b(Conference|Symposium|Workshop)\b|^ACM Multimedia\b/i.test(name);
  const acronym=isConference && name.match(/\(([^()]+)\)$/);
  if(acronym){
    const bold=document.createElement('strong');
    bold.textContent=acronym[1];
    venue.append(name.slice(0,acronym.index+1),bold,')');
  }else{
    venue.textContent=name;
  }
  venue.append(' '+paper.year);
  return venue;
}
function renderPapers(){
  const list=document.querySelector('.pub-list');
  list.replaceChildren();
  PAPERS.forEach(paper=>{
    if(selectedYear!==-1 && paper.year!==selectedYear)return;
    const row=document.createElement('article');row.className='paper-row';
    const name=lang==='zh'?(paper.zh||paper.title):paper.title;
    const primary=paper.article || paper.links[0].url;
    const thumb=externalLink(primary,'');
    thumb.className='paper-image';
    thumb.setAttribute('aria-label',name);
    if(paper.thumbnail){
      const img=document.createElement('img');
      img.src='assets/thumbnails/'+paper.thumbnail;
      img.alt='';img.width=100;img.height=100;img.loading='lazy';thumb.append(img);
    }else{
      thumb.classList.add('paper-journal');
      const journal=document.createElement('strong');
      journal.textContent=paper.coverLabel;
      const issue=document.createElement('span');
      issue.textContent='Vol. '+paper.volume+' · '+paper.year;
      thumb.append('IEEE',journal,issue);
    }
    const copy=document.createElement('div');copy.className='paper-copy';
    const title=document.createElement('h2');title.className='paper-title';
    title.append(externalLink(primary,name));
    const authors=document.createElement('p');authors.className='paper-authors';
    authors.textContent=paper.authors.replace(/，/g,', ').replace(/,\s*/g,', ').trim();
    copy.append(title,authors,paperVenue(paper),paperResources(paper,name));row.append(thumb,copy);list.append(row);
  });
}
function renderYears(){
  const bar=document.querySelector('.pub-years');bar.replaceChildren();
  bar.setAttribute('aria-label',labels[lang].filter);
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
