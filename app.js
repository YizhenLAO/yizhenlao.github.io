const copy = {
  en: {
    name:'Yizhen Lao', brandSub:'Professor, School of Design, Hunan University', professor:'Professor', school:'School of Design, Hunan University', selected:'Selected Work', reflections:'Reflections',
    talks:'Invited Talks', awards:'Awards', academic:'Academic', publications:'Publications', about:'About',
    heroKicker:'Research at the intersection', heroTitle:'AI × Design',
    heroDescription:'Spatial computing, immersive interaction and digital cultural heritage.',
    projectTitle:'Weaving with AI', viewProject:'View project',
    authorNote:'# denotes joint first authors. * denotes corresponding authors.',
    searchLabel:'Search publications', searchPlaceholder:'Search title, author or venue', yearLabel:'Year', allYears:'All years',
    noPapers:'No matching publications.', position:'Professor · Hunan University',
    aboutText:'I am a professor at the School of Design, Hunan University. My research connects computer vision and media computing with immersive perception, interaction design and the digital preservation of cultural heritage.',
    viewBio:'View bio', backTop:'Back to top ↑', bioTitle:'Biography',
    affiliations:'Affiliations', hnu:'Hunan University', ycii:'Yuelushan Center for Industrial Innovation',
    lushan:'Lushan Design Innovation Lab', dcid:'Key Laboratory of Digital Culture Intelligent Design, Ministry of Culture and Tourism',
    bioText:'I am a professor and doctoral supervisor at the School of Design, Hunan University. My research spans computer vision, media computing, immersive perception and interaction design, and the digitization of cultural heritage.',
    bioPast:'I previously worked as a postdoctoral researcher in the ComSee group at Institut Pascal, CNRS and Université Clermont Auvergne. I received my PhD from Université Clermont Auvergne, my master’s degree in Geo-information Science and Earth Observation from the University of Twente, and my bachelor’s degree in Spatial Informatics and Digitalized Technology from Wuhan University.',
    cv:'Download CV', university:'University profile',
    pdf:'PDF', code:'Code', supplement:'Supplement', close:'Close', pause:'Pause video', play:'Play video',
    skip:'Skip to content', nav:'Main navigation', language:'Language', controls:'Featured video controls', featured:'Featured research'
  },
  zh: {
    name:'劳奕臻', brandSub:'湖南大学设计艺术学院教授', professor:'教授', school:'湖南大学设计艺术学院', selected:'精选作品', reflections:'学术与动态',
    talks:'特邀报告', awards:'荣誉奖项', academic:'学术经历', publications:'学术论文', about:'关于我',
    heroKicker:'跨学科研究', heroTitle:'人工智能 × 设计',
    heroDescription:'空间计算、沉浸交互与文化遗产数字化。',
    projectTitle:'织颜纺颂', viewProject:'查看项目',
    authorNote:'# 表示共同第一作者，* 表示通讯作者。',
    searchLabel:'搜索论文', searchPlaceholder:'搜索标题、作者或发表 venue', yearLabel:'年份', allYears:'全部年份',
    noPapers:'没有匹配的论文。', position:'湖南大学 · 教授',
    aboutText:'我是湖南大学设计艺术学院教授。研究关注计算机视觉、媒体计算与沉浸感知和交互设计的结合，并开展文化遗产数字化研究。',
    viewBio:'查看履历', backTop:'返回顶部 ↑', bioTitle:'个人履历',
    affiliations:'学术机构', hnu:'湖南大学', ycii:'岳麓山工业创新中心',
    lushan:'麓山实验室', dcid:'数字文化创意智能设计技术文化和旅游部重点实验室',
    bioText:'我是湖南大学设计艺术学院教授、博士生导师。研究方向包括计算机视觉、媒体计算、沉浸感知与交互设计、文化遗产数字化。',
    bioPast:'曾在法国国家科学研究中心与克莱蒙奥弗涅大学所属的帕斯卡研究所 ComSee 团队从事博士后研究。博士毕业于克莱蒙奥弗涅大学，硕士毕业于荷兰特温特大学，研究方向为地理信息科学与地球观测，本科毕业于武汉大学空间信息与数字化技术专业。',
    cv:'下载简历', university:'学校个人主页',
    pdf:'论文', code:'代码', supplement:'补充材料', close:'关闭', pause:'暂停视频', play:'播放视频',
    skip:'跳至正文', nav:'主导航', language:'语言', controls:'精选影像控制', featured:'精选研究'
  }
};
copy.zh.searchPlaceholder = '搜索标题、作者或期刊会议';
let lang='en';
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const slides=[...document.querySelectorAll('.hero-media video')];
const slideButtons=[...document.querySelectorAll('[data-slide]')];
const pauseButton=document.querySelector('#reel-pause');
let playing=!reducedMotion.matches;
let slideIndex=0;
let inView=false;
function t(key){return copy[lang][key] || key;}
function setLanguage(next){
  lang=next;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll('[data-i18n-alt]').forEach(img=>{img.alt=t(img.dataset.i18nAlt);});
  document.querySelector('.affiliations').setAttribute('aria-label',t('affiliations'));
  document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
  const paperSearch=document.querySelector('#paper-search');
  if(paperSearch) paperSearch.placeholder=t('searchPlaceholder');
  document.querySelector('.skip').textContent=t('skip');
  document.querySelector('.main-nav').setAttribute('aria-label',t('nav'));
  document.querySelector('.language').setAttribute('aria-label',t('language'));
  document.querySelector('.hero').setAttribute('aria-label',t('featured'));
  document.querySelector('.reel-controls').setAttribute('aria-label',t('controls'));
  document.title=t('name')+' · '+t('brandSub');
  slideButtons.forEach((button,i)=>{
    button.setAttribute('aria-label',lang==='zh' ? `第 ${i+1} 段视频，共 ${slides.length} 段` : `Video ${i+1} of ${slides.length}`);
  });
  updateControls();
}
function updateControls(){
  slideButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===slideIndex)));
  pauseButton.textContent=playing?'Ⅱ':'▶';
  pauseButton.setAttribute('aria-label',t(playing?'pause':'play'));
}
function syncPlayback(){
  const video=slides[slideIndex];
  if(!playing || !inView || document.hidden){
    video.pause();
    return;
  }
  video.play().catch(error=>{
    // Leave the poster and a working play button when autoplay is blocked.
    if(error.name==='AbortError' || video!==slides[slideIndex]) return;
    playing=false;
    updateControls();
  });
}
function selectSlide(index){
  if(index!==slideIndex){
    const previous=slides[slideIndex];
    previous.pause();
    previous.hidden=true;
    slideIndex=index;
    const video=slides[index];
    video.hidden=false;
    if(video.currentTime>0) video.currentTime=0;
  }
  updateControls();
  syncPlayback();
}
slides.forEach((video,index)=>{
  video.muted=true;
  const next=(index+1)%slides.length;
  // Use the original frames, including all 40 seconds of the 15-second tour.
  video.addEventListener('loadedmetadata',()=>{
    video.defaultPlaybackRate=video.playbackRate=video.duration/Number(video.dataset.seconds);
  });
  video.addEventListener('timeupdate',()=>{
    if(video.paused || index!==slideIndex || navigator.connection?.saveData) return;
    if((video.duration-video.currentTime)/video.playbackRate<6 && slides[next].preload==='none'){
      slides[next].preload='auto';
    }
  });
  video.addEventListener('ended',()=>{
    if(index===slideIndex && playing) selectSlide(next);
  });
  slideButtons[index].addEventListener('click',()=>selectSlide(index));
});
pauseButton.addEventListener('click',()=>{
  playing=!playing;
  updateControls();
  syncPlayback();
});
reducedMotion.addEventListener('change',event=>{
  playing=!event.matches;
  updateControls();
  syncPlayback();
});
document.addEventListener('visibilitychange',syncPlayback);
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  syncPlayback();
}).observe(document.querySelector('.hero'));
initSiteLanguage(setLanguage, { home: true });
