/* Dari/English language switcher — English is the default. */
(function () {
  'use strict';
  var dict = {
  "Skip to content": "رفتن به محتوای صفحه",
  "Primary": "منوی اصلی",
  "About": "درباره من",
  "Skills": "مهارت‌ها",
  "Experience": "تجربه کاری",
  "Projects": "پروژه‌ها",
  "Education": "تحصیلات",
  "Awards": "افتخارات",
  "Contact": "تماس",
  "Download CV": "دانلود خلص سوانح",
  "Resume": "خلص سوانح",
  "Available for software engineering roles": "آماده همکاری در بخش انجنیری نرم‌افزار",
  "Hi, I'm": "سلام، من",
  "Software Engineer": "انجنیر نرم‌افزار",
  "Computer Science graduate who ": "فارغ‌التحصیل علوم کمپیوتر که ",
  "ranked first in every semester": "در تمام سمسترها مقام اول را کسب کرده‌ام",
  " at Aria University.": " در پوهنتون آریا.",
  "I build well-structured software — from database design to clean, responsive web": "من نرم‌افزارهای منظم و ساختاریافته می‌سازم؛ از طراحی دیتابیس تا رابط‌های وب واکنش‌گرا",
  "interfaces — with an engineer's discipline for precision, planning and documentation.": "با دقت، برنامه‌ریزی و مستندسازی یک انجنیر.",
  "View my work": "مشاهده پروژه‌ها",
  "Mazar-i-Sharif, Afghanistan": "مزارشریف، افغانستان",
  "#1 Ranked": "رتبه اول",
  "Computer Science": "علوم کمپیوتر",
  "Dual Bachelor's": "دو سند لیسانس",
  "CS & Engineering": "علوم کمپیوتر و انجنیری",
  "Bachelor's degrees": "اسناد لیسانس",
  "Rank in CS, every semester": "رتبه اول در هر سمستر",
  "Years of work experience": "سال تجربه کاری",
  "Certifications": "گواهی‌نامه‌ها",
  "Languages spoken": "زبان‌ها",
  "About me": "درباره من",
  "Engineering mindset, ": "دیدگاه انجنیری، ",
  "software focus": "تمرکز بر نرم‌افزار",
  "I'm a software engineer from ": "من انجنیر نرم‌افزار از ",
  "holding two Bachelor's degrees —": "دارای دو سند لیسانس می‌باشم —",
  " from Aria University and ": " از پوهنتون آریا و ",
  " from Balkh University — completed simultaneously.": " از پوهنتون بلخ که هم‌زمان تکمیل شده‌اند.",
  "My computer science training covers programming and object-oriented design, data structures and": "آموزش علوم کمپیوتر من شامل برنامه‌نویسی و طراحی شی‌گرا، ساختمان داده‌ها و",
  "algorithms, web and software development, database design with SQL, computer networks, operating": "الگوریتم‌ها، توسعه وب و نرم‌افزار، طراحی دیتابیس با SQL، شبکه‌های کمپیوتر، سیستم‌های عامل و",
  "systems and cybersecurity fundamentals. For my final-year project I designed and built a": "مبانی امنیت سایبری است. در پروژه نهایی، یک سیستم",
  "that digitalizes inter-provincial transport services.": "مدیریت ترانسپورت برای دیجیتالی‌سازی خدمات ترانسپورتی بین‌ولایتی طراحی و ایجاد کردم.",
  "My engineering background gives me a habit of careful calculation, structured planning and clear technical": "پیشینه انجنیری باعث شده است به محاسبات دقیق، برنامه‌ریزی منظم و گزارش‌دهی تخنیکی روشن توجه داشته باشم؛",
  "reporting — qualities I bring to every codebase. I've also taught computer science to high-school students": "ویژگی‌هایی که در هر پروژه نرم‌افزاری به‌کار می‌برم. همچنان علوم کمپیوتر را به شاگردان لیسه تدریس کرده‌ام",
  "and spent five years on WHO public-health campaigns, which shaped how I communicate, work in teams and": "و پنج سال در کمپاین‌های صحت عامه سازمان جهانی صحت کار کرده‌ام؛ تجربه‌ای که مهارت ارتباطی، کار تیمی و",
  "keep accurate records.": "ثبت دقیق معلومات را در من تقویت کرده است.",
  "Location": "آدرس",
  "Email": "ایمیل",
  "Languages": "زبان‌ها",
  "Status": "حالت",
  "Open to opportunities": "آماده پذیرش فرصت‌های کاری",
  "Technical ": "تخنیکی ",
  "toolkit": "ابزارهای تخنیکی",
  "What I studied, practiced and delivered across computer science, IT and engineering.": "آنچه در بخش علوم کمپیوتر، تکنالوژی معلوماتی و انجنیری آموخته و عملی کرده‌ام.",
  "Software Development": "انکشاف نرم‌افزار",
  "Designing and writing maintainable programs with solid computer-science fundamentals.": "طراحی و نوشتن برنامه‌های قابل نگهداری بر بنیاد اصول اساسی علوم کمپیوتر.",
  "Programming": "برنامه‌نویسی",
  "Object-Oriented Programming": "برنامه‌نویسی شی‌گرا",
  "Data Structures": "ساختمان داده‌ها",
  "Algorithms": "الگوریتم‌ها",
  "Web Development": "انکشاف وب",
  "Building responsive, accessible interfaces for the web.": "ساخت رابط‌های وب واکنش‌گرا و قابل دسترس.",
  "Responsive Design": "طراحی واکنش‌گرا",
  "Web Applications": "برنامه‌های کاربردی وب",
  "Databases & Data": "پایگاه داده و معلومات",
  "Modeling data, writing queries and turning records into insight.": "مدل‌سازی معلومات، نوشتن پرس‌وجوها و استخراج بینش از داده‌ها.",
  "Database Design": "طراحی پایگاه داده",
  "Database Management": "مدیریت پایگاه داده",
  "Data Analysis": "تحلیل معلومات",
  "Systems & Networks": "سیستم‌ها و شبکه‌ها",
  "Understanding how software runs — from the OS to the network.": "درک چگونگی اجرای نرم‌افزار؛ از سیستم‌عامل تا شبکه.",
  "Computer Networks": "شبکه‌های کمپیوتر",
  "Operating Systems": "سیستم‌های عامل",
  "Cybersecurity Fundamentals": "مبانی امنیت سایبری",
  "IT Support": "حمایت تخنیکی IT",
  "Keeping machines and users productive with hands-on troubleshooting.": "حل عملی مشکلات تخنیکی برای حفظ کارایی سیستم‌ها و کاربران.",
  "Hardware Troubleshooting": "رفع مشکلات سخت‌افزاری",
  "Software Troubleshooting": "رفع مشکلات نرم‌افزاری",
  "Microsoft Office Suite": "مجموعه مایکروسافت آفیس",
  "Documentation & Delivery": "مستندسازی و ارائه",
  "Clear specs, reports and plans that keep projects on track.": "تهیه مشخصات، گزارش‌ها و برنامه‌های روشن برای پیشبرد درست پروژه‌ها.",
  "Technical Documentation": "مستندسازی تخنیکی",
  "Digital Record Keeping": "ثبت دیجیتالی سوابق",
  "Report Writing": "گزارش‌نویسی",
  "Project Planning": "برنامه‌ریزی پروژه",
  "Hydro-Technical Engineering": "انجنیری هایدروتخنیک",
  "A second discipline that sharpens analytical and design thinking.": "رشته دومی که توانایی تحلیل و طراحی را تقویت می‌کند.",
  "Hydraulic Engineering": "انجنیری هایدرولیک",
  "Hydrology": "هایدرولوژی",
  "Water Resources Management": "مدیریت منابع آب",
  "Hydraulic Structures": "سازه‌های هایدرولیکی",
  "Structural Analysis": "تحلیل سازه‌ها",
  "Engineering Design": "طراحی انجنیری",
  "Engineering Drawing": "رسم انجنیری",
  "Quantity Estimation": "تخمین مقادیر",
  "Project Management": "مدیریت پروژه",
  "Personal & Professional": "فردی و مسلکی",
  "The skills that make teams work well together.": "مهارت‌هایی برای همکاری مؤثر در گروه‌ها.",
  "Communication": "ارتباطات",
  "Teamwork": "کار تیمی",
  "Problem Solving": "حل مسئله",
  "Time Management": "مدیریت زمان",
  "Teaching & Mentoring": "تدریس و راهنمایی",
  "Continuous Learning": "یادگیری مداوم",
  "Where I've ": "محل‌هایی که در آن ",
  "worked": "کار کرده‌ام",
  "Computer Teacher": "استاد کمپیوتر",
  "Vaccinator": "واکسیناتور",
  "Taught computer science and information technology subjects to students at different educational levels.": "تدریس مضامین علوم کمپیوتر و تکنالوژی معلوماتی به شاگردان در سطوح مختلف آموزشی.",
  "Prepared and delivered lessons, explaining computer concepts and practical skills.": "تهیه و ارائه درس‌ها و توضیح مفاهیم کمپیوتر و مهارت‌های عملی.",
  "Supported students in developing their digital literacy and technical abilities.": "حمایت از شاگردان برای رشد سواد دیجیتالی و توانایی‌های تخنیکی.",
  "Assessed learning progress, provided guidance and feedback, and maintained a positive, engaging learning environment.": "ارزیابی پیشرفت آموزشی، ارائه رهنمود و بازخورد و ایجاد فضای مثبت آموزشی.",
  "Teaching": "تدریس",
  "Mentoring": "راهنمایی",
  "Participated in seasonal and campaign-based immunization programs, including Polio, Measles and COVID-19 vaccination campaigns.": "اشتراک در برنامه‌های واکسیناسیون موسمی و کمپاینی، به‌شمول کمپاین‌های پولیو، سرخکان و کووید-۱۹.",
  "Administered vaccines according to established protocols.": "تطبیق واکسین‌ها مطابق طرزالعمل‌های تعیین‌شده.",
  "Educated communities on vaccination and disease prevention and supported public-health awareness activities.": "آگاهی‌دهی به مردم درباره واکسیناسیون و پیشگیری از بیماری‌ها و حمایت از فعالیت‌های آگاهی‌دهی صحت عامه.",
  "Maintained accurate records and worked on project-based assignments during assigned campaigns.": "حفظ سوابق دقیق و اجرای وظایف پروژه‌محور در جریان کمپاین‌های مربوطه.",
  "Record Keeping": "ثبت سوابق",
  "Community Outreach": "ارتباط با جامعه",
  "Protocols": "طرزالعمل‌ها",
  "Things I've ": "کارهایی که ",
  "built & researched": "ساخته و پژوهش کرده‌ام",
  "Featured · Final-year project": "پروژه برجسته · پروژه نهایی",
  "A management platform that digitalizes transportation services between provinces. It gives transport": "یک پلتفرم مدیریتی برای دیجیتالی‌سازی خدمات ترانسپورتی بین ولایت‌ها. این سیستم به شرکت‌های ترانسپورتی امکان می‌دهد",
  "companies one place to run their entire operation — from selling tickets to tracking vehicles — improving": "تمام فعالیت‌های خود را از فروش تکت تا پیگیری وسایط در یک محل مدیریت کنند و از این طریق",
  "operational efficiency, simplifying transport processes and enabling better service management.": "کارایی عملیاتی را افزایش داده، روندهای ترانسپورتی را ساده و مدیریت خدمات را بهتر سازند.",
  "Research · 2025": "پژوهش · ۲۰۲۵",
  "An academic research study at Aria University examining how ChatGPT and other artificial-intelligence tools": "یک پژوهش علمی در پوهنتون آریا درباره بررسی تأثیر ChatGPT و ابزارهای هوش مصنوعی",
  "affect the quality of scientific research — including their role in improving research efficiency,": "بر کیفیت تحقیقات علمی؛ به‌شمول نقش آن‌ها در افزایش مؤثریت پژوهش،",
  "supporting academic activities and influencing the quality of scientific outputs.": "حمایت از فعالیت‌های اکادمیک و تأثیرگذاری بر کیفیت دستاوردهای علمی.",
  "Exhibition · 2025": "نمایشگاه · ۲۰۲۵",
  "Took part in the Aria Technology Exhibition (ATX), Aria University's technology showcase, and was": "در نمایشگاه تکنالوژی آریا (ATX)، نمایشگاه تکنالوژی پوهنتون آریا، اشتراک کردم و",
  "awarded a Certificate of Participation.": "تصدیق‌نامه اشتراک دریافت نمودم.",
  "Technology": "تکنالوژی",
  "Presentation": "ارائه",
  "Innovation": "نوآوری",
  "Learning · 2025": "یادگیری · ۲۰۲۵",
  "Completed SoloLearn's HTML, CSS and JavaScript track — the same front-end stack used to build this": "دوره HTML، CSS و JavaScript پلتفرم SoloLearn را تکمیل کردم؛ همان ابزارهای فرانت‌اند که برای ساخت این",
  "portfolio: semantic markup, modern responsive layouts and interactive behaviour.": "پورتفولیو استفاده شده‌اند: ساختار معنایی، طرح‌بندی واکنش‌گرا و قابلیت‌های تعاملی.",
  "Academic ": "اکادمیک ",
  "background": "پیشینه",
  "Bachelor of Computer Science": "لیسانس علوم کمپیوتر",
  "Bachelor of Hydro-Technical Engineering": "لیسانس انجنیری هایدروتخنیک",
  "High School Diploma": "دیپلوم لیسه",
  "Ranked #1": "مقام اول",
  "Engineering": "انجنیری",
  "Top-ranked graduate": "فارغ‌التحصیل ممتاز",
  "Native": "زبان مادری",
  "Mother tongue": "زبان مادری",
  "Independent user — listening, reading, speaking, writing": "کاربر مستقل — شنیدن، خواندن، صحبت کردن و نوشتن",
  "Basic user — listening, reading, speaking, writing": "کاربر ابتدایی — شنیدن، خواندن، صحبت کردن و نوشتن",
  "Recognition": "افتخارات",
  "Honours, awards & ": "افتخارات، جوایز و ",
  "certifications": "گواهی‌نامه‌ها",
  "Academic Excellence in Computer Science": "برتری اکادمیک در علوم کمپیوتر",
  "Ranked first in the Computer Science program throughout all semesters for outstanding academic performance.": "به‌دلیل عملکرد برجسته تحصیلی، در تمام سمسترهای برنامه علوم کمپیوتر مقام اول را کسب کردم.",
  "Dual Bachelor's Degree Achievement": "دستاورد دریافت دو مدرک لیسانس",
  "Successfully completed two Bachelor's degrees simultaneously in Computer Science and Hydro-Technical Engineering.": "دو مدرک لیسانس در رشته‌های علوم کمپیوتر و انجنیری هایدروتخنیک را به‌گونه هم‌زمان تکمیل کردم.",
  "High School Academic Achievement": "دستاوردهای تحصیلی دوره لیسه",
  "Graduated as the top-ranked student, achieving outstanding academic performance.": "دوره لیسه را به‌عنوان شاگرد اول با عملکرد تحصیلی برجسته به پایان رساندم.",
  "Let's build something ": "بیایید باهم چیزی ",
  "together": "بسازیم",
  "I'm open to software engineering roles, internships, freelance projects and collaborations.": "برای وظایف مهندسی نرم‌افزار، کارآموزی، پروژه‌های آزادکاری و همکاری آماده هستم.",
  "Whether you have a question or an opportunity, my inbox is always open.": "اگر پرسشی یا فرصتی دارید، همیشه می‌توانید با من در تماس شوید.",
  "Send a message": "ارسال پیام",
  "Your name": "نام شما",
  "Your email": "ایمیل شما",
  "Subject": "موضوع",
  "Message": "پیام",
  "Send message": "ارسال پیام",
  "This opens your email app with the message ready to send.": "این گزینه برنامه ایمیل شما را با پیام آماده ارسال باز می‌کند.",
  "Designed & built with ": "طراحی و ساخته‌شده با ",
  "love": "علاقه",
  "Back to top": "بازگشت به بالا"
};
  var btn = document.getElementById('language-toggle');
  if (!btn) return;
  var original = new Map();
  var attrs = ['placeholder','aria-label','title'];
  function translateText(lang) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (!original.has(node)) original.set(node, node.nodeValue);
      var value = original.get(node);
      if (lang === 'en') { node.nodeValue = value; return; }
      Object.keys(dict).sort(function(a,b){return b.length-a.length;}).forEach(function(key) {
        if (value.indexOf(key) !== -1) value = value.split(key).join(dict[key]);
      });
      node.nodeValue = value;
    });
    document.querySelectorAll('input,textarea,button,a,[aria-label],[title]').forEach(function(el){
      attrs.forEach(function(attr){
        if (!el.hasAttribute(attr)) return;
        var key = 'data-original-' + attr;
        if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(attr));
        var val = el.getAttribute(key);
        if (lang === 'en') el.setAttribute(attr,val);
        else Object.keys(dict).sort(function(a,b){return b.length-a.length;}).forEach(function(k){val=val.split(k).join(dict[k]);}), el.setAttribute(attr,val);
      });
    });
  }
  function updatePhoneNumbers(dari) {
    var persianDigits = '۰۱۲۳۴۵۶۷۸۹';

    document.querySelectorAll('.phone-link, .phone-number, .phone-local-number, .phone-country-code').forEach(function (el) {
      el.setAttribute('dir', 'ltr');
      el.style.setProperty('direction', 'ltr', 'important');
      el.style.setProperty('unicode-bidi', 'isolate', 'important');
      el.style.setProperty('writing-mode', 'horizontal-tb', 'important');
    });

    document.querySelectorAll('.phone-country-code, .phone-local-number').forEach(function (el) {
      var number = el.getAttribute('data-number') || '';
      el.textContent = dari
        ? number.replace(/[0-9]/g, function (digit) { return persianDigits[Number(digit)]; })
        : number;
    });
  }

  function setLanguage(lang) {
    var dari = lang === 'fa';
    document.documentElement.lang = dari ? 'fa-AF' : 'en';
    document.documentElement.dir = dari ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('lang-fa', dari);
    translateText(dari ? 'fa' : 'en');
    updatePhoneNumbers(dari);
    btn.textContent = dari ? 'EN' : 'دری';
    btn.setAttribute('aria-label', dari ? 'Switch language to English' : 'تغییر زبان به دری');
    btn.title = dari ? 'English' : 'دری';
    document.title = dari ? 'الهام‌الحق حقیق — انجنیر نرم‌افزار' : 'Elhamulhaq Haqiq — Software Engineer';
    var description = document.querySelector('meta[name="description"]');
    if (description) description.content = dari ? 'الهام‌الحق حقیق — انجنیر نرم‌افزار و فارغ علوم کمپیوتر از مزارشریف، افغانستان.' : 'Elhamulhaq Haqiq — Software Engineer and Computer Science graduate from Mazar-i-Sharif, Afghanistan.';
    document.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: { language: dari ? 'fa' : 'en' } }));
    try { localStorage.setItem('portfolio-language', dari ? 'fa' : 'en'); } catch(e) {}
  }
  btn.addEventListener('click', function(){
    setLanguage(document.documentElement.lang === 'fa-AF' ? 'en' : 'fa');
  });
  var style = document.createElement('style');
  style.textContent = '.language-toggle{min-width:42px;padding:0 10px;font-weight:700;font-size:13px}.lang-fa body{direction:rtl}.lang-fa .nav__links,.lang-fa .hero__meta,.lang-fa .about__facts,.lang-fa .contact__list{ text-align:right}.lang-fa .hero__content,.lang-fa .about__text,.lang-fa .contact__info,.lang-fa .contact__form{ text-align:right}.lang-fa .section__head{text-align:right}.lang-fa .timeline__card,.lang-fa .skill-card,.lang-fa .project-card,.lang-fa .edu-card,.lang-fa .award,.lang-fa .cert{text-align:right}.lang-fa .chips{direction:rtl}.lang-fa .eyebrow .mono{direction:ltr;display:inline-block}.lang-fa .hero__cta{justify-content:flex-start}.lang-fa .field{text-align:right}.lang-fa input,.lang-fa textarea{direction:rtl;text-align:right}.lang-fa .mock__body{direction:ltr}.lang-fa .logo{direction:ltr}.phone-number{direction:ltr;unicode-bidi:isolate;display:inline-block;white-space:nowrap}.phone-link{direction:ltr;unicode-bidi:isolate}';
  document.head.appendChild(style);
  var saved = 'en';
  try { saved = localStorage.getItem('portfolio-language') || 'en'; } catch(e) {}
  setLanguage(saved === 'fa' ? 'fa' : 'en');
})();