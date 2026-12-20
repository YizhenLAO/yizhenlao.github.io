const bioCopy = {
  en: {
    name:'Yizhen Lao', home:'Home', selected:'Selected Work', reflections:'Reflections', about:'About',
    cv:'Download CV', publications:'Publications',
    intro:'Yizhen Lao is a professor and doctoral supervisor at the <a href="https://design.hnu.edu.cn/" target="_blank" rel="noopener">School of Design, Hunan University</a>. His research connects computer vision and media computing with immersive perception, interaction design and the digitization of cultural heritage.',
    research:'His work explores how spatial computing and artificial intelligence can support new forms of human interaction and cultural expression. His interests include <em>3D reconstruction</em>, <em>neural rendering</em>, immersive displays and the digital preservation of traditional crafts.',
    career:'He previously worked as a postdoctoral researcher in the ComSee group at Institut Pascal, CNRS and Université Clermont Auvergne. He received his PhD from Université Clermont Auvergne, his master’s degree in Geo-information Science and Earth Observation from the University of Twente, and his bachelor’s degree in Spatial Informatics and Digitalized Technology from Wuhan University.',
  },
  zh: {
    name:'劳奕臻', home:'首页', selected:'精选作品', reflections:'学术与动态', about:'关于我',
    cv:'下载简历', publications:'学术论文',
    intro:'劳奕臻，湖南大学<a href="https://design.hnu.edu.cn/" target="_blank" rel="noopener">设计艺术学院</a>教授、博士生导师。研究方向涵盖计算机视觉、媒体计算、沉浸感知与交互设计以及文化遗产数字化。',
    research:'他的研究关注空间计算与人工智能如何支持新的交互方式和文化表达，涉及<em>三维重建</em>、<em>神经渲染</em>、沉浸显示及传统工艺的数字化保护。',
    career:'曾在法国国家科学研究中心与克莱蒙奥弗涅大学所属的帕斯卡研究所 ComSee 团队从事博士后研究。博士毕业于克莱蒙奥弗涅大学，硕士毕业于荷兰特温特大学，本科毕业于武汉大学。',
  }
};
const menuButton=document.querySelector('.bio-menu-toggle'), menu=document.querySelector('#bio-menu');
function setMenu(open){
  menu.hidden=!open; menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');
}
function setBioLanguage(lang){
  if(!bioCopy[lang])lang='en';
  document.documentElement.lang=lang;
  const copy=bioCopy[lang];
  document.querySelectorAll('[data-bio]').forEach(el=>el.textContent=copy[el.dataset.bio]);
  document.querySelectorAll('[data-bio-html]').forEach(el=>el.innerHTML=copy[el.dataset.bioHtml]);
  document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
  document.title=copy.name+' · '+(lang==='zh'?'个人履历':'Biography');
}
menuButton.addEventListener('click',()=>setMenu(menu.hidden));
document.addEventListener('click',e=>{if(!e.target.closest('.bio-menu')&&!e.target.closest('.bio-menu-toggle'))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);menuButton.focus();}});
initSiteLanguage(setBioLanguage, { onSelect: () => setMenu(false) });
