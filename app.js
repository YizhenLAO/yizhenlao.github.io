const copy = {
  en: {
    name:'Yizhen Lao', brandSub:'Professor, School of Design, Hunan University', professor:'Professor', school:'School of Design, Hunan University', selected:'Selected Work', reflections:'Reflections',
    talks:'Invited Talks', awards:'Awards', academic:'Academic', publications:'Publications', about:'About',
    heroKicker:'Research at the intersection', heroTitle:'AI × Design',
    heroDescription:'Spatial computing, immersive interaction and digital cultural heritage.',
    explore:'Explore selected work', projectType:'Digital heritage · Design intelligence',
    projectTitle:'Weaving with AI', projectSubtitle:'织颜纺颂',
    projectDescription:'An intelligent design platform for Dong brocade that connects cultural knowledge, generative design and weaving practice.',
    viewProject:'View project',
    authorNote:'# denotes joint first authors. * denotes corresponding authors.',
    searchLabel:'Search publications', searchPlaceholder:'Search title, author or venue', yearLabel:'Year', allYears:'All years',
    noPapers:'No matching publications.', position:'Professor · Hunan University',
    aboutText:'I am a professor at the School of Design, Hunan University. My research connects computer vision and media computing with immersive perception, interaction design and the digital preservation of cultural heritage.',
    viewBio:'View bio', backTop:'Back to top ↑', bioTitle:'Biography',
    bioText:'I am a professor and doctoral supervisor at the School of Design, Hunan University. My research spans computer vision, media computing, immersive perception and interaction design, and the digitization of cultural heritage.',
    bioPast:'I previously worked as a postdoctoral researcher in the ComSee group at Institut Pascal, CNRS and Université Clermont Auvergne. I received my PhD from Université Clermont Auvergne, my master’s degree in Geo-information Science and Earth Observation from the University of Twente, and my bachelor’s degree in Spatial Informatics and Digitalized Technology from Wuhan University.',
    cv:'Download CV', university:'University profile', projectHeading:'Weaving with AI',
    projectBody:'The project brings together cultural databases, generative models and rules of weaving to support the preservation and contemporary design of Dong brocade. Designers and artisans can explore motifs, edit designs and adapt them to weaving processes.',
    projectTeam:'Developed by the School of Design, Hunan University and collaborating research laboratories.',
    visitProject:'Visit project website ↗',
    pdf:'PDF', code:'Code', supplement:'Supplement', close:'Close', pause:'Pause animation', play:'Play animation',
    skip:'Skip to content', nav:'Main navigation', language:'Language', controls:'Featured image controls', featured:'Featured research'
  },
  zh: {
    name:'劳奕臻', brandSub:'湖南大学设计艺术学院教授', professor:'教授', school:'湖南大学设计艺术学院', selected:'精选作品', reflections:'学术与动态',
    talks:'特邀报告', awards:'荣誉奖项', academic:'学术经历', publications:'学术论文', about:'关于我',
    heroKicker:'跨学科研究', heroTitle:'人工智能 × 设计',
    heroDescription:'空间计算、沉浸交互与文化遗产数字化。',
    explore:'浏览精选作品', projectType:'数字文化遗产 · 智能设计',
    projectTitle:'织颜纺颂', projectSubtitle:'非遗侗锦智能设计系统',
    projectDescription:'面向侗锦传承与创新的智能设计平台，将文化知识、生成式设计与织造实践连接起来。',
    viewProject:'查看项目',
    authorNote:'# 表示共同第一作者，* 表示通讯作者。',
    searchLabel:'搜索论文', searchPlaceholder:'搜索标题、作者或发表 venue', yearLabel:'年份', allYears:'全部年份',
    noPapers:'没有匹配的论文。', position:'湖南大学 · 教授',
    aboutText:'我是湖南大学设计艺术学院教授。研究关注计算机视觉、媒体计算与沉浸感知和交互设计的结合，并开展文化遗产数字化研究。',
    viewBio:'查看履历', backTop:'返回顶部 ↑', bioTitle:'个人履历',
    bioText:'我是湖南大学设计艺术学院教授、博士生导师。研究方向包括计算机视觉、媒体计算、沉浸感知与交互设计、文化遗产数字化。',
    bioPast:'曾在法国国家科学研究中心与克莱蒙奥弗涅大学所属的帕斯卡研究所 ComSee 团队从事博士后研究。博士毕业于克莱蒙奥弗涅大学，硕士毕业于荷兰特温特大学，研究方向为地理信息科学与地球观测，本科毕业于武汉大学空间信息与数字化技术专业。',
    cv:'下载简历', university:'学校个人主页', projectHeading:'织颜纺颂',
    projectBody:'项目将文化数据库、生成模型与织造规则结合，支持侗锦的传承与当代设计。设计师和织造者可以探索纹样、编辑设计，并将设计适配织造工艺。',
    projectTeam:'湖南大学设计艺术学院与合作科研实验室共同研发。',
    visitProject:'访问项目网站 ↗',
    pdf:'论文', code:'代码', supplement:'补充材料', close:'关闭', pause:'暂停动画', play:'播放动画',
    skip:'跳至正文', nav:'主导航', language:'语言', controls:'精选影像控制', featured:'精选研究'
  }
};
copy.zh.searchPlaceholder = '搜索标题、作者或期刊会议';
let lang='en';
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroImage=document.querySelector('#hero-image');
const dialog=document.querySelector('#detail-dialog');
let dialogKind='';
function t(key){return copy[lang][key] || key;}
function setLanguage(next){
  lang=next;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
  const paperSearch=document.querySelector('#paper-search');
  if(paperSearch) paperSearch.placeholder=t('searchPlaceholder');
  document.querySelector('.skip').textContent=t('skip');
  document.querySelector('.main-nav').setAttribute('aria-label',t('nav'));
  document.querySelector('.language').setAttribute('aria-label',t('language'));
  document.querySelector('.hero').setAttribute('aria-label',t('featured'));
  document.querySelector('.reel-controls').setAttribute('aria-label',t('controls'));
  document.querySelectorAll('.dialog-close').forEach(el=>el.setAttribute('aria-label',t('close')));
  document.title=t('name')+' · '+t('brandSub');
  updateSlide();
  if(dialog.open) renderDialog(dialogKind);
}
const slides=[
  {name:'hero-video3',duration:15000},
  {name:'hero-video2',duration:8200},
  {name:'hero-gfi',duration:12000}
];
let slideIndex=0, slideTimer;
function updateSlide(){
  clearTimeout(slideTimer);
  const ext=playing?'gif':'webp';
  const src='assets/'+slides[slideIndex].name+'.'+ext;
  if(heroImage.getAttribute('src')!==src) heroImage.src=src;
  document.querySelectorAll('[data-slide]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.slide)===slideIndex)));
  if(playing) slideTimer=setTimeout(()=>{slideIndex=(slideIndex+1)%slides.length;updateSlide();},slides[slideIndex].duration);
  const pause=document.querySelector('#reel-pause');
  pause.textContent=playing?'Ⅱ':'▶';
  pause.setAttribute('aria-label',t(playing?'pause':'play'));
}
document.querySelector('#reel-pause').addEventListener('click',()=>{playing=!playing;updateSlide();});
document.querySelectorAll('[data-slide]').forEach(button=>button.addEventListener('click',()=>{slideIndex=Number(button.dataset.slide);updateSlide();}));
function el(tag,cls,text){
  const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;
}
function renderDialog(kind){
  const content=document.querySelector('#dialog-content');content.replaceChildren();
  const inner=el('div','dialog-inner');
  if(kind==='project'){
    inner.append(el('p','eyebrow muted',t('projectType')),el('h2','dialog-title',t('projectHeading')));
    const img=el('img','dialog-image');img.src='assets/reel-1.webp';img.alt=t('projectHeading');inner.append(img);
    inner.append(el('p','',t('projectBody')),el('p','',t('projectTeam')));
    const link=el('a','',t('visitProject'));link.href='https://www.dong-ai.cn/';link.target='_blank';link.rel='noopener';inner.append(link);
  } else {
    inner.append(el('p','eyebrow muted',t('position')),el('h2','dialog-title',t('bioTitle')),
      el('p','',t('bioText')),el('p','',t('bioPast')));
    const list=el('div','paper-links');
    for(const [key,url] of [['cv','assets/CV.pdf'],['university','https://grzy.hnu.edu.cn/site/index/laoyizhen']]){
      const a=el('a','',t(key));a.href=url;a.target='_blank';a.rel='noopener';list.append(a);
    }
    inner.append(list);
  }
  content.append(inner);
}
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>{
  dialogKind=button.dataset.dialog;renderDialog(dialogKind);dialog.showModal();
}));
document.querySelector('#detail-dialog .dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
initSiteLanguage(setLanguage, { home: true });
