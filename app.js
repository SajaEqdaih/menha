/* ============================================
   منحتي — Main JavaScript
   ============================================ */

// ===== DATA =====
let scholarships = [
  {
    id: 1,
    title: "المنحة التركية الحكومية",
    country: "تركيا",
    flag: "🇹🇷",
    type: "master",
    typeLabel: "ماجستير",
    field: "جميع التخصصات",
    deadline: "2025-02-20",
    cover: "full",
    desc: "منحة حكومية شاملة تغطي الرسوم الدراسية والسكن والمعيشة وتذاكر الطيران. تتيح للطلاب الدوليين الدراسة في أفضل الجامعات التركية.",
    link: "https://www.turkiyeburslari.gov.tr/",
    requirements: ["شهادة البكالوريوس", "معدل لا يقل عن 70%", "إجادة اللغة الإنجليزية أو التركية", "خطاب نية", "خطابا توصية", "جواز سفر ساري المفعول"],
    live: true
  },
  {
    id: 2,
    title: "منحة DAAD الألمانية",
    country: "ألمانيا",
    flag: "🇩🇪",
    type: "phd",
    typeLabel: "دكتوراه",
    field: "هندسة",
    deadline: "2025-10-15",
    cover: "full",
    desc: "منحة الخدمة الأكاديمية الألمانية من أرقى المنح العالمية، تغطي رسوم الدراسة وبدل معيشة شهري وتأمين صحي.",
    link: "https://www.daad.de/",
    requirements: ["درجة ماجستير معتمدة", "معدل ممتاز", "مستوى B2 في الألمانية أو C1 في الإنجليزية", "مشروع بحثي", "موافقة مشرف أكاديمي"],
    live: true
  },
  {
    id: 3,
    title: "المنحة الرومانية الحكومية",
    country: "رومانيا",
    flag: "🇷🇴",
    type: "bachelor",
    typeLabel: "بكالوريوس",
    field: "طب",
    deadline: "2025-03-31",
    cover: "full",
    desc: "منحة حكومية رومانية للطلاب العرب تشمل الإعفاء من الرسوم الدراسية ومبلغ شهري للمعيشة في جامعات رومانية مرموقة.",
    link: "https://www.gov.ro/",
    requirements: ["شهادة الثانوية العامة", "معدل لا يقل عن 80%", "وثائق مترجمة ومصدقة", "صور شخصية", "عقد إيجار محتمل"],
    live: true
  },
  {
    id: 4,
    title: "منح مجلس الدولة الصيني CSC",
    country: "الصين",
    flag: "🇨🇳",
    type: "master",
    typeLabel: "ماجستير",
    field: "علوم حاسوب",
    deadline: "2025-04-30",
    cover: "full",
    desc: "منحة مقدمة من الحكومة الصينية تغطي كامل الرسوم والسكن والمعيشة والتأمين الصحي في أفضل جامعات الصين.",
    link: "https://www.csc.edu.cn/",
    requirements: ["شهادة بكالوريوس", "عمر أقل من 35 عاماً", "صحة جيدة", "شهادة IELTS أو HSK", "خطابا توصية أكاديمية"],
    live: true
  },
  {
    id: 5,
    title: "منحة المجر الحكومية Stipendium",
    country: "المجر",
    flag: "🇭🇺",
    type: "bachelor",
    typeLabel: "بكالوريوس",
    field: "إدارة أعمال",
    deadline: "2025-01-15",
    cover: "partial",
    desc: "برنامج المنح الحكومية المجرية للطلاب الدوليين تشمل إعفاء من الرسوم ومبلغ معيشي شهري.",
    link: "https://stipendiumhungaricum.hu/",
    requirements: ["شهادة الثانوية", "معدل 75% فأكثر", "مستوى B2 إنجليزي", "خطاب نية"],
    live: false
  },
  {
    id: 6,
    title: "كورس Google IT Support الاحترافي",
    country: "أمريكا",
    flag: "🇺🇸",
    type: "course",
    typeLabel: "كورس مجاني",
    field: "علوم حاسوب",
    deadline: "2030-12-31",
    cover: "full",
    desc: "كورس احترافي معتمد من Google على منصة Coursera لتعلم دعم تقنية المعلومات، يمكنك الحصول على شهادة معترف بها دولياً.",
    link: "https://coursera.org/professional-certificates/google-it-support",
    requirements: ["لا يشترط خبرة سابقة", "اتصال إنترنت", "إنجليزية أساسية"],
    live: true
  },
  {
    id: 7,
    title: "منحة كندا للبحث العلمي Mitacs",
    country: "كندا",
    flag: "🇨🇦",
    type: "phd",
    typeLabel: "دكتوراه",
    field: "اقتصاد",
    deadline: "2025-06-01",
    cover: "partial",
    desc: "منحة بحثية كندية مشتركة بين الحكومة والقطاع الخاص، توفر مبلغاً شهرياً مع إمكانية العمل في الشركات الكندية.",
    link: "https://www.mitacs.ca/",
    requirements: ["قبول أكاديمي كندي", "مشروع بحثي محدد", "إشراف أستاذ", "إتقان الإنجليزية أو الفرنسية"],
    live: true
  },
  {
    id: 8,
    title: "منحة اليابان MEXT الحكومية",
    country: "اليابان",
    flag: "🇯🇵",
    type: "master",
    typeLabel: "ماجستير",
    field: "هندسة",
    deadline: "2025-05-31",
    cover: "full",
    desc: "منحة وزارة التعليم اليابانية من أهم المنح في آسيا، تغطي الرسوم والمعيشة والسفر وتأمين صحي كامل.",
    link: "https://www.mext.go.jp/",
    requirements: ["شهادة بكالوريوس", "معدل 65% فأكثر", "عمر أقل من 35 عاماً", "رسالة بحثية", "مستوى أساسي في اليابانية مفضل"],
    live: true
  }
];

let articles = [
  {
    id: 1,
    title: "كيف تكتب Motivation Letter مقنعة في 7 خطوات",
    category: "كيفية كتابة Motivation Letter",
    excerpt: "خطاب النية هو مفتاح قبولك. تعلم كيف تبني قصتك بشكل يجعل لجنة القبول لا تستطيع رفضك.",
    emoji: "✍️"
  },
  {
    id: 2,
    title: "دليل شامل للتحضير لاختبار IELTS من الصفر",
    category: "تحضير للـ IELTS",
    excerpt: "من بند الاستماع حتى الكتابة، خطة دراسية مضغوطة لتحقيق Band 7 في 3 أشهر.",
    emoji: "📖"
  },
  {
    id: 3,
    title: "الحياة في تركيا كطالب عربي — دليل 2025",
    category: "الحياة في الخارج",
    excerpt: "السكن، التكاليف، الطعام، والمجتمع. كل ما تحتاج معرفته قبل السفر إلى تركيا.",
    emoji: "🏙️"
  }
];

let currentFilter = 'all';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderScholarships();
  renderArticles();
  animateCounters();
  initScrollEffects();
});

// ===== RENDER SCHOLARSHIPS =====
function renderScholarships() {
  const grid = document.getElementById('cardsGrid');
  const noRes = document.getElementById('noResults');
  const searchVal = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const countryVal = document.getElementById('countryFilter')?.value || 'all';
  const fieldVal = document.getElementById('fieldFilter')?.value || 'all';

  let filtered = scholarships.filter(s => {
    if (!s.live) return false;
    if (currentFilter !== 'all' && s.type !== currentFilter) return false;
    if (countryVal !== 'all' && s.country !== countryVal) return false;
    if (fieldVal !== 'all' && !s.field.includes(fieldVal)) return false;
    if (searchVal) {
      const haystack = (s.title + s.country + s.field + s.desc).toLowerCase();
      if (!haystack.includes(searchVal)) return false;
    }
    return true;
  });

  document.getElementById('resultsCount').textContent = `تعرض ${filtered.length} منح`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noRes.style.display = 'flex';
    noRes.style.flexDirection = 'column';
    noRes.style.alignItems = 'center';
  } else {
    noRes.style.display = 'none';
    grid.innerHTML = filtered.map((s, i) => createCard(s, i)).join('');
  }
}

function createCard(s, index) {
  const deadlineInfo = getDeadlineInfo(s.deadline);
  const typeColors = {
    bachelor: 'بكالوريوس', master: 'ماجستير', phd: 'دكتوراه',
    short: 'قصيرة المدى', course: 'كورس مجاني'
  };
  return `
    <div class="scholarship-card" style="animation-delay:${index * 0.07}s" onclick="openScholarshipDetail(${s.id})">
      <div class="card-header">
        <div class="card-flag">${s.flag}</div>
        <div class="card-badges">
          <span class="badge badge-type">${s.typeLabel}</span>
          <span class="badge badge-cover ${s.cover === 'partial' ? 'partial' : ''}">
            ${s.cover === 'full' ? '✅ تغطية كاملة' : '⚡ جزئية'}
          </span>
        </div>
      </div>
      <div class="card-title">${s.title}</div>
      <div class="card-meta">
        <span>🌍 ${s.country}</span>
        <span>🎓 ${s.field}</span>
      </div>
      <div class="card-deadline">
        <div>
          <div class="deadline-text">آخر موعد للتقديم</div>
          <div class="deadline-date ${deadlineInfo.cls}">${deadlineInfo.label}</div>
        </div>
        <button class="card-btn" onclick="event.stopPropagation(); openScholarshipDetail(${s.id})">التفاصيل ←</button>
      </div>
    </div>
  `;
}

function getDeadlineInfo(dateStr) {
  if (dateStr === '2030-12-31') return { label: 'مستمرة', cls: '' };
  const d = new Date(dateStr);
  const now = new Date();
  const diff = Math.ceil((d - now) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { label: 'انتهت', cls: 'expired' };
  if (diff <= 30) return { label: `متبقي ${diff} يوم`, cls: 'soon' };
  return { label: d.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }), cls: '' };
}

// ===== FILTER FUNCTIONS =====
function filterScholarships() { renderScholarships(); }

function setFilter(type, btn) {
  currentFilter = type;
  document.querySelectorAll('.qf-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderScholarships();
}

// ===== SCHOLARSHIP DETAIL MODAL =====
function openScholarshipDetail(id) {
  const s = scholarships.find(x => x.id === id);
  if (!s) return;
  const deadlineInfo = getDeadlineInfo(s.deadline);
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-header">
      <div class="detail-flag">${s.flag}</div>
      <div>
        <h2>${s.title}</h2>
        <div class="detail-badges">
          <span class="badge badge-type">${s.typeLabel}</span>
          <span class="badge badge-cover ${s.cover === 'partial' ? 'partial' : ''}">
            ${s.cover === 'full' ? '✅ تغطية كاملة' : '⚡ جزئية'}
          </span>
        </div>
      </div>
    </div>
    <div class="detail-section">
      <h4>عن المنحة</h4>
      <p>${s.desc}</p>
    </div>
    <div class="detail-section">
      <h4>المعلومات الأساسية</h4>
      <p>🌍 الدولة: <strong>${s.country}</strong> &nbsp;|&nbsp; 🎓 التخصص: <strong>${s.field}</strong> &nbsp;|&nbsp; 📅 آخر تقديم: <strong class="deadline-date ${deadlineInfo.cls}">${deadlineInfo.label}</strong></p>
    </div>
    <div class="detail-section">
      <h4>المتطلبات والأوراق المطلوبة</h4>
      <ul class="requirements-list">
        ${s.requirements.map(r => `<li>${r}</li>`).join('')}
      </ul>
    </div>
    <a href="${s.link}" target="_blank" rel="noopener" class="btn-apply-now">قدّم الآن على الموقع الرسمي ←</a>
  `;
  openModal('scholarshipModal');
}

// ===== ROADMAP MODAL =====
const roadmaps = {
  turkey: {
    title: '🇹🇷 خريطة طريق المنحة التركية الحكومية',
    steps: [
      { num: 1, title: 'إنشاء حساب على بوابة Türkiye Bursları', desc: 'ادخل على الموقع الرسمي وأنشئ حساباً جديداً باستخدام بريدك الإلكتروني. احتفظ ببياناتك في مكان آمن.' },
      { num: 2, title: 'اختيار الجامعة والتخصص', desc: 'حدد 12 خياراً مرتبة من المفضل للأقل تفضيلاً. ابحث عن التخصصات المتاحة بالإنجليزية أو التركية.' },
      { num: 3, title: 'رفع الوثائق المطلوبة', desc: 'الشهادات الأكاديمية، كشف الدرجات، صورة الهوية، خطاب النية، خطابا التوصية، وصورة شخصية رسمية. تأكد من ترجمة الوثائق للإنجليزية أو التركية.' },
      { num: 4, title: 'تقديم الطلب قبل الموعد', desc: 'راجع طلبك أكثر من مرة قبل الإرسال. الموعد النهائي عادةً في فبراير. لا يمكن التعديل بعد الإرسال.' },
      { num: 5, title: 'المقابلة الشخصية (إن طُلبت)', desc: 'قد تُجرى مقابلة بالفيديو. حضّر نفسك للإجابة على أسئلة تخصصك وسبب اختيارك تركيا.' },
      { num: 6, title: 'انتظار النتيجة والقبول', desc: 'تُعلن النتائج في يونيو - يوليو. في حال القبول ستحصل على رسالة القبول وتوجيهات تأشيرة الدراسة.' }
    ]
  },
  romania: {
    title: '🇷🇴 خريطة طريق المنحة الرومانية',
    steps: [
      { num: 1, title: 'التحقق من المقاعد المخصصة لبلدك', desc: 'تواصل مع سفارة رومانيا في بلدك لمعرفة عدد المقاعد المتاحة والتخصصات المفتوحة.' },
      { num: 2, title: 'تجهيز الوثائق ومصادقتها', desc: 'شهادة الثانوية مترجمة ومصدقة، جواز السفر، صور شخصية، شهادة الميلاد، صحيفة الحالة الجنائية.' },
      { num: 3, title: 'تقديم الطلب عبر السفارة', desc: 'يتم التقديم عادةً عبر السفارة الرومانية وليس مباشرة. تأكد من إرسال الملف الكامل قبل الموعد.' },
      { num: 4, title: 'انتظار قرار الوزارة', desc: 'تبت وزارة التعليم الرومانية في الطلبات خلال شهرين. القبول يشمل الجامعة والتخصص.' },
      { num: 5, title: 'استكمال إجراءات التأشيرة', desc: 'بعد القبول، تقدّم بطلب تأشيرة الدراسة D مع رسالة القبول ووثائق السفارة.' }
    ]
  },
  daad: {
    title: '🇩🇪 خريطة طريق منحة DAAD الألمانية',
    steps: [
      { num: 1, title: 'تحديد برنامج DAAD المناسب', desc: 'DAAD لديها عشرات البرامج. حدد إن كنت تريد ماجستير، دكتوراه، أو بحثاً قصيراً، واختر البرنامج المناسب.' },
      { num: 2, title: 'التواصل مع أستاذ في ألمانيا', desc: 'لبرامج الدكتوراه، الحصول على موافقة مشرف أكاديمي في جامعة ألمانية يُقوي طلبك بشكل كبير.' },
      { num: 3, title: 'إثبات مستوى اللغة', desc: 'مستوى C1 في الإنجليزية (IELTS 7.0+) أو B2 في الألمانية (TestDaF). سجّل للاختبار مبكراً.' },
      { num: 4, title: 'إعداد ملف متكامل', desc: 'السيرة الذاتية، المقترح البحثي، خطاب الدوافع، خطابا توصية، الشهادات الأكاديمية.' },
      { num: 5, title: 'التقديم على البوابة الإلكترونية', desc: 'استخدم بوابة DAAD الرسمية لرفع طلبك. المواعيد تختلف حسب البرنامج - عادةً أكتوبر أو نوفمبر.' },
      { num: 6, title: 'مقابلة الاختيار', desc: 'المرشحون المختارون يُدعون لمقابلة باللغة الإنجليزية أو الألمانية. جهّز نفسك لشرح مشروعك البحثي.' }
    ]
  }
};

function openRoadmap(key) {
  const rmap = roadmaps[key];
  if (!rmap) return;
  document.getElementById('roadmapContent').innerHTML = `
    <h2 style="font-size:1.3rem;font-weight:900;margin-bottom:28px;padding-left:40px;">${rmap.title}</h2>
    <div class="roadmap-steps">
      ${rmap.steps.map(step => `
        <div class="roadmap-step">
          <div class="step-num">${step.num}</div>
          <div class="step-body">
            <h4>${step.title}</h4>
            <p>${step.desc}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  openModal('roadmapModal');
}

// ===== ARTICLES =====
function renderArticles() {
  document.getElementById('articlesGrid').innerHTML = articles.map(a => `
    <div class="article-card">
      <div class="article-thumb">${a.emoji}</div>
      <div class="article-body">
        <div class="article-cat">${a.category}</div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <span class="article-read-more">اقرأ المزيد ←</span>
      </div>
    </div>
  `).join('');
}

// ===== ALERT MODAL =====
function openAlertModal() { openModal('alertModal'); }

function activateAlert() {
  const email = document.getElementById('alertEmail').value;
  const field = document.getElementById('alertField').value;
  const country = document.getElementById('alertCountry').value;
  if (!email || !email.includes('@')) {
    showToast('⚠️ الرجاء إدخال بريد إلكتروني صحيح');
    return;
  }
  closeModal('alertModal');
  showToast(`✦ تم تفعيل التنبيه! سنُعلمك عن منح ${field || 'جديدة'}`);
}

// ===== DOWNLOAD TOOLS =====
function downloadTool(type) {
  const names = {
    cv: 'قالب السيرة الذاتية — منحتي',
    motivation: 'قالب خطاب النية — منحتي',
    recommendation: 'قالب خطاب التوصية — منحتي',
    tracker: 'جدول تتبع التقديم — منحتي'
  };
  showToast(`⬇ جاري تحميل: ${names[type]}`);
}

// ===== ADMIN PANEL =====
function openAdminPanel() { openModal('adminModal'); }

function adminLogin() {
  const pass = document.getElementById('adminPassword').value;
  if (pass === 'منحتي2025') {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    renderAdminList();
  } else {
    showToast('⚠️ كلمة المرور غير صحيحة');
    document.getElementById('adminPassword').style.borderColor = '#ef4444';
    setTimeout(() => {
      document.getElementById('adminPassword').style.borderColor = '';
    }, 2000);
  }
}

function switchAdminTab(tab, btn) {
  document.querySelectorAll('.atab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tabAdd').style.display = 'none';
  document.getElementById('tabManage').style.display = 'none';
  document.getElementById('tabArticle').style.display = 'none';
  if (tab === 'add') document.getElementById('tabAdd').style.display = 'block';
  if (tab === 'manage') { document.getElementById('tabManage').style.display = 'block'; renderAdminList(); }
  if (tab === 'article') document.getElementById('tabArticle').style.display = 'block';
}

function addScholarship() {
  const title = document.getElementById('aTitle').value.trim();
  const country = document.getElementById('aCountry').value;
  const type = document.getElementById('aType').value;
  const field = document.getElementById('aField').value.trim();
  const deadline = document.getElementById('aDeadline').value;
  const desc = document.getElementById('aDesc').value.trim();
  const link = document.getElementById('aLink').value.trim();
  const cover = document.getElementById('aCover').value;

  if (!title || !country || !type || !field) {
    showToast('⚠️ يرجى تعبئة الحقول الأساسية');
    return;
  }

  const typeLabels = { bachelor: 'بكالوريوس', master: 'ماجستير', phd: 'دكتوراه', short: 'قصيرة المدى', course: 'كورس مجاني' };
  const flags = { تركيا: '🇹🇷', ألمانيا: '🇩🇪', رومانيا: '🇷🇴', الصين: '🇨🇳', المجر: '🇭🇺', كندا: '🇨🇦', أمريكا: '🇺🇸', اليابان: '🇯🇵' };

  const newScholarship = {
    id: Date.now(),
    title, country,
    flag: flags[country] || '🌍',
    type, typeLabel: typeLabels[type] || type,
    field,
    deadline: deadline || '2025-12-31',
    cover,
    desc: desc || 'لا يوجد وصف متاح حالياً.',
    link: link || '#',
    requirements: ['راجع الموقع الرسمي للمتطلبات التفصيلية'],
    live: true
  };

  scholarships.push(newScholarship);
  renderScholarships();
  updateAdminCount();

  // Reset form
  ['aTitle','aField','aDeadline','aDesc','aLink'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('aCountry').value = '';
  document.getElementById('aType').value = '';

  showToast(`✦ تم نشر المنحة: ${title}`);
}

function renderAdminList() {
  const list = document.getElementById('adminScholarList');
  list.innerHTML = scholarships.map(s => `
    <div class="admin-list-item" id="ali-${s.id}">
      <div class="ali-info">
        <div class="ali-title">${s.flag} ${s.title}</div>
        <div class="ali-meta">${s.country} · ${s.typeLabel} · ${s.live ? '🟢 مباشر' : '🔴 مخفي'}</div>
      </div>
      <div class="ali-actions">
        <label class="toggle">
          <input type="checkbox" ${s.live ? 'checked' : ''} onchange="toggleScholarship(${s.id}, this.checked)">
          <span class="slider"></span>
        </label>
        <button class="btn-del" onclick="deleteScholarship(${s.id})">حذف</button>
      </div>
    </div>
  `).join('');
}

function toggleScholarship(id, val) {
  const s = scholarships.find(x => x.id === id);
  if (s) { s.live = val; renderScholarships(); showToast(`${val ? '🟢 تم إظهار' : '🔴 تم إخفاء'}: ${s.title}`); }
}

function deleteScholarship(id) {
  const s = scholarships.find(x => x.id === id);
  if (!s) return;
  if (!confirm(`هل تريد حذف "${s.title}"؟`)) return;
  scholarships = scholarships.filter(x => x.id !== id);
  renderAdminList();
  renderScholarships();
  updateAdminCount();
  showToast(`🗑 تم حذف: ${s.title}`);
}

function updateAdminCount() {
  const el = document.getElementById('adminScholarCount');
  if (el) el.textContent = scholarships.filter(s => s.live).length;
}

function addArticle() {
  const title = document.getElementById('artTitle').value.trim();
  const category = document.getElementById('artCategory').value;
  const content = document.getElementById('artContent').value.trim();
  if (!title || !content) { showToast('⚠️ يرجى تعبئة جميع الحقول'); return; }
  articles.push({ id: Date.now(), title, category, excerpt: content.substring(0, 120) + '...', emoji: '📝' });
  renderArticles();
  document.getElementById('artTitle').value = '';
  document.getElementById('artContent').value = '';
  showToast(`✦ تم نشر المقال: ${title}`);
}

// ===== MODAL HELPERS =====
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['scholarshipModal', 'roadmapModal', 'alertModal', 'adminModal'].forEach(closeModal);
  }
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const target = +entry.target.getAttribute('data-target');
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        entry.target.textContent = current >= 1000 ? (current / 1000).toFixed(1) + 'k' : current;
        if (current >= target) {
          entry.target.textContent = target >= 1000 ? (target / 1000).toFixed(1) + 'k' : target;
          clearInterval(timer);
        }
      }, 25);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ===== HAMBURGER MENU =====
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== AI ASSISTANT =====
const aiKnowledge = {
  "منحة تركية": { answer: "🇹🇷 المنحة التركية الحكومية (Türkiye Bursları) من أشهر المنح للطلاب العرب. تغطي: رسوم دراسية كاملة، سكن مجاني، مصروف شهري ~700 دولار، تذاكر طيران ذهاباً وإياباً. الموعد عادةً فبراير. تحتاج: معدل 70%+، خطاب نية، خطابا توصية، جواز سفر ساري." },
  "motivation letter": { answer: "✍️ Motivation Letter ناجح يحتاج:\n\n1️⃣ مقدمة قوية: ابدأ بقصة أو موقف غيّر حياتك\n2️⃣ لماذا هذا التخصص: ربطه بأحداث حقيقية\n3️⃣ إنجازاتك: أرقام وحقائق لا كلام عام\n4️⃣ لماذا هذه الجامعة/الدولة: كن محدداً\n5️⃣ خطتك المستقبلية: كيف ستفيد مجتمعك\n\nالطول المثالي: صفحة واحدة بدقيقة ونصف قراءة." },
  "ألمانيا": { answer: "🇩🇪 منحة DAAD الألمانية من أرقى منح العالم. تشمل: بدل معيشي 861 يورو/شهر للماجستير، تأمين صحي، دورة لغة ألمانية مجانية. الشرط الأساسي: مستوى C1 إنجليزي أو B2 ألماني. التقديم أكتوبر-نوفمبر." },
  "بكالوريوس": { answer: "🎓 أفضل منح البكالوريوس المتاحة الآن:\n\n🇹🇷 تركيا: تغطية كاملة للعرب\n🇷🇴 رومانيا: إعفاء رسوم + مصروف شهري\n🇨🇳 الصين CSC: كاملة مع سكن\n🇭🇺 المجر Stipendium: إعفاء رسوم\n\nالمشترك بينها: معدل 75%+ وجواز سفر ساري." },
  "هندسة": { answer: "🔧 أفضل منح الهندسة لك:\n\n🥇 DAAD ألمانيا: دكتوراه/ماجستير هندسة\n🥈 MEXT اليابان: ماجستير هندسة تغطية كاملة\n🥉 CSC الصين: ماجستير تقني\n🇹🇷 تركيا: جميع التخصصات الهندسية\n\nنصيحة: احضّر portfolio مشاريعك!" },
  "رومانيا": { answer: "🇷🇴 المنحة الرومانية مناسبة للطب خصوصاً!\n\nالمميزات: إعفاء كامل من الرسوم + مبلغ شهري. التقديم عبر السفارة الرومانية في بلدك. المطلوب: شهادة الثانوية مترجمة ومصدقة، معدل 80%+، جواز ساري. الموعد عادةً مارس." },
  "صين": { answer: "🇨🇳 منحة CSC الصينية شاملة جداً:\n\n✅ رسوم كاملة\n✅ سكن في الحرم الجامعي\n✅ مصروف شهري 3000-3500 يوان\n✅ تأمين صحي\n\nشرط مهم: عمر أقل من 35 سنة. المستوى الإنجليزي مطلوب أو HSK للدراسة بالصيني. الموعد أبريل." },
  "وثائق": { answer: "📁 الوثائق الأساسية لأي منحة:\n\n1. جواز سفر ساري المفعول\n2. شهادة آخر مرحلة دراسية (مترجمة)\n3. كشف درجات رسمي\n4. خطاب نية (Motivation Letter)\n5. خطابا توصية أكاديميين\n6. صور شخصية رسمية\n7. شهادة لغة (IELTS/TOEFL)\n\nاحتفظ بنسخ مُوثّقة من كل شيء!" },
  "ايلتس": { answer: "📖 للتحضير لـ IELTS في 3 أشهر:\n\n🎯 الهدف: Band 7+\n\nالأسبوع 1-4: Listening + Reading يومياً\nالأسبوع 5-8: Writing Tasks 1&2 مع تصحيح\nالأسبوع 9-12: Speaking + مراجعة شاملة\n\n📱 أفضل تطبيقات: Magoosh, British Council, IELTS Prep App. الممارسة اليومية 2 ساعة أهم من كثرة المصادر." },
  "اليابان": { answer: "🇯🇵 منحة MEXT اليابانية رائعة!\n\nتغطي: رسوم + 117,000 ين/شهر + تذاكر + تأمين. الشرط: معدل 65%+ وعمر أقل من 35. اللغة: الإنجليزية كافية، اليابانية ميزة. التقديم مايو-يونيو عبر سفارة اليابان.\n\nميزة خاصة: دورة لغة يابانية مجانية عند الوصول!" },
  "كندا": { answer: "🇨🇦 منحة Mitacs الكندية للبحث:\n\nمناسبة للدكتوراه والماجستير. تتعاون مع شركات كندية كبرى. المبلغ: ~10,000 دولار كندي/4 أشهر. شرط أساسي: قبول أكاديمي كندي مسبق وإشراف أستاذ. ممتازة لمن يريد الإقامة الكندية لاحقاً." }
};

function findAIAnswer(question) {
  const q = question.toLowerCase();
  for (const [key, val] of Object.entries(aiKnowledge)) {
    if (q.includes(key)) return val.answer;
  }
  // Generic helpful response
  if (q.includes('متطلب') || q.includes('شروط')) return "📋 المتطلبات الأساسية لمعظم المنح:\n\n✦ معدل دراسي 70%+ (بعضها 80%)\n✦ جواز سفر ساري المفعول\n✦ شهادة لغة (IELTS 6.5+ أو ما يعادلها)\n✦ خطاب نية مقنع\n✦ خطابا توصية أكاديميين\n✦ كشف الدرجات الرسمي\n\nحدد المنحة اللي تريدها وسأعطيك متطلباتها الدقيقة!";
  if (q.includes('افضل') || q.includes('أفضل')) return "🏆 أفضل المنح للطلاب العرب 2025:\n\n1️⃣ المنحة التركية — تغطية كاملة + مجتمع عربي كبير\n2️⃣ DAAD ألمانيا — أرقى منح أوروبا\n3️⃣ CSC الصين — سهولة القبول + تغطية ممتازة\n4️⃣ MEXT اليابان — ثقافة مختلفة + راتب ممتاز\n5️⃣ رومانيا — مثالية للطب\n\nاخبرني عن تخصصك وسأحدد الأنسب لك!";
  return "شكراً على سؤالك! 😊 يمكنني مساعدتك في:\n\n🎓 اختيار المنحة المناسبة\n📋 معرفة المتطلبات\n✍️ تحضير الوثائق\n🌍 مقارنة الدول\n\nجرّب تسألني بشكل أكثر تحديداً مثل: \"ما متطلبات المنحة التركية؟\" أو \"أفضل منح الهندسة؟\"";
}

function addAIMessage(text, isBot) {
  const messages = document.getElementById('aiMessages');
  const div = document.createElement('div');
  div.className = `ai-msg ${isBot ? 'ai-msg-bot' : 'ai-msg-user'}`;
  div.innerHTML = `<div class="ai-msg-bubble">${text.replace(/\n/g, '<br>')}</div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function addTypingIndicator() {
  const messages = document.getElementById('aiMessages');
  const div = document.createElement('div');
  div.className = 'ai-msg ai-msg-bot ai-typing';
  div.id = 'aiTyping';
  div.innerHTML = '<div class="ai-msg-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>';
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function removeTypingIndicator() {
  const el = document.getElementById('aiTyping');
  if (el) el.remove();
}

function sendAI() {
  const input = document.getElementById('aiInput');
  const question = input.value.trim();
  if (!question) return;
  input.value = '';
  addAIMessage(question, false);
  addTypingIndicator();
  const btn = document.getElementById('aiSendIcon');
  if (btn) btn.textContent = '...';
  setTimeout(() => {
    removeTypingIndicator();
    const answer = findAIAnswer(question);
    addAIMessage(answer, true);
    if (btn) btn.textContent = 'إرسال ←';
  }, 1200 + Math.random() * 600);
}

function askAI(question) {
  document.getElementById('aiInput').value = question;
  sendAI();
  document.getElementById('ai-assistant')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
