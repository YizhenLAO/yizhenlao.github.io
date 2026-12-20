const academicCopy = {
  en: {
    name:'Yizhen Lao', about:'About', reflections:'Reflections', selected:'Selected Work',
    title:'Academic', education:'Education', experience:'Professional Experience', skip:'Skip to academic history',
    open:'Open menu', close:'Close menu', project:'Weaving with AI', bio:'Bio',
    talks:'Invited Talks', awards:'Awards', publications:'Publications',
    educationEntries:[
      ['May 2016 – May 2019', 'Université Clermont Auvergne', 'PhD in Electronics and Systems'],
      ['Sep 2014 – Mar 2016', 'University of Twente', 'MSc in Geo-information Science and Earth Observation · Faculty ITC'],
      ['Sep 2010 – Jun 2014', 'Wuhan University', 'BEng in Spatial Information and Digital Technology']
    ],
    experienceEntries:[
      ['Jul 2025 – Present', 'Hunan University', 'School of Design', 'Professor'],
      ['Apr 2020 – Jun 2025', 'Hunan University', 'School of Information Science and Engineering', 'Associate Professor'],
      ['May 2019 – Jan 2020', 'CNRS, France', 'Institut Pascal', 'Postdoctoral Researcher']
    ]
  },
  zh: {
    name:'劳奕臻', about:'关于我', reflections:'学术与动态', selected:'精选作品',
    title:'学术经历', education:'学习经历', experience:'工作经历', skip:'跳至学术经历',
    open:'打开菜单', close:'关闭菜单', project:'织颜纺颂', bio:'个人履历',
    talks:'特邀报告', awards:'荣誉奖项', publications:'学术论文',
    educationEntries:[
      ['2016年5月—2019年5月', '克莱蒙奥弗涅大学（Université Clermont Auvergne）', '哲学博士 · 电子与系统'],
      ['2014年9月—2016年3月', '特文特大学（University of Twente）', '理学硕士 · 地理信息科学与地球观测 · Faculty ITC'],
      ['2010年9月—2014年6月', '武汉大学', '工学学士 · 空间信息与数字技术']
    ],
    experienceEntries:[
      ['2025年7月—至今', '湖南大学', '设计艺术学院', '教授'],
      ['2020年4月—2025年6月', '湖南大学', '信息科学与工程学院', '副教授'],
      ['2019年5月—2020年1月', '法国国家科学研究中心', '帕斯卡研究所', '博士后']
    ]
  }
};

const menu = document.querySelector('#academic-menu');
const openMenu = document.querySelector('.academic-header .academic-toggle');
const closeMenu = menu.querySelector('.academic-toggle');
const reflectionLinks = document.querySelector('.academic-reflections nav').children;
document.querySelector('#academic-menu-reflections').append(
  ...Array.from(reflectionLinks, link => link.cloneNode(true))
);
openMenu.addEventListener('click', () => {
  menu.showModal();
  openMenu.setAttribute('aria-expanded','true');
});
closeMenu.addEventListener('click', () => menu.close());
menu.addEventListener('close', () => openMenu.setAttribute('aria-expanded','false'));
menu.addEventListener('click', event => {
  if (event.target.closest('a')) menu.close();
});

function academicEntry([date, institution, program, role]) {
  const entry = document.createElement('article');
  entry.className = 'academic-entry';
  const heading = document.createElement('h3');
  heading.className = 'academic-date';
  heading.textContent = date;
  const details = document.createElement('div');
  details.className = 'academic-details';
  if (role) {
    const label = document.createElement('div');
    label.className = 'academic-role';
    label.textContent = role;
    details.append(label);
  }
  const description = document.createElement('p');
  description.className = 'academic-description';
  const title = document.createElement('strong');
  title.className = 'academic-institution';
  title.textContent = institution;
  const detail = document.createElement('small');
  detail.className = 'academic-program';
  detail.textContent = program;
  description.append(title, ' ', detail);
  details.append(description);
  entry.append(heading, details);
  return entry;
}

// The talks and awards lists keep the English text in HTML for direct visits.
const bilingualText = Array.from(document.querySelectorAll('[data-zh]'), node => ({
  node, en: node.textContent, zh: node.dataset.zh
}));
const cover = document.querySelector('.academic-cover img');
const coverLabels = { en: cover.alt, zh: cover.dataset.altZh || cover.alt };

function renderAcademic(lang) {
  const copy = academicCopy[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-ac]').forEach(el => el.textContent = copy[el.dataset.ac]);
  bilingualText.forEach(item => item.node.textContent = item[lang]);
  document.title = document.querySelector('h1').textContent + ' · ' + copy.name;
  openMenu.setAttribute('aria-label', copy.open);
  closeMenu.setAttribute('aria-label', copy.close);
  cover.alt = coverLabels[lang];
  document.querySelector('#experience-entries')?.replaceChildren(...copy.experienceEntries.map(academicEntry));
  document.querySelector('#education-entries')?.replaceChildren(...copy.educationEntries.map(academicEntry));
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
}
initSiteLanguage(renderAcademic, { onSelect: () => menu.close() });
