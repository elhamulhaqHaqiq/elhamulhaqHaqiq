/* Dari/English language switcher — English is the default. */
(function () {
  'use strict';
  var dict = {
  "Skip to content": "رفتن به محتوای اصلی",
  "Primary": "منوی اصلی",
  "About": "درباره من",
  "Skills": "مهارت‌ها",
  "Experience": "تجربه کاری",
  "Projects": "پروژه‌ها",
  "Education": "تحصیلات",
  "Awards": "افتخارات",
  "Contact": "تماس با من",
  "Download CV": "دانلود خلص سوانح",
  "Resume": "خلص سوانح",
  "Available for software engineering roles": "برای کار در بخش انجنیری نرم‌افزار آماده هستم",
  "Hi, I'm": "سلام، من",
  "Software Engineer": "انجنیر نرم‌افزار",
  "Computer Science graduate who ": "فارغ علوم کمپیوتر که ",
  "ranked first in every semester": "در تمام سمسترها مقام اول را کسب کرده‌ام",
  " at Aria University.": " در پوهنتون آریا.",
  "I build well-structured software — from database design to clean, responsive web": "من نرم‌افزارهای منظم و ساختاریافته می‌سازم؛ از طراحی پایگاه داده تا رابط‌های وب واکنش‌گرا",
  "interfaces — with an engineer's discipline for precision, planning and documentation.": "با دقت، برنامه‌ریزی و مستندسازی یک انجنیر.",
  "View my work": "دیدن پروژه‌ها",
  "Mazar-i-Sharif, Afghanistan": "مزارشریف، افغانستان",
  "#1 Ranked": "رتبه اول",
  "Computer Science": "علوم کمپیوتر",
  "Dual Bachelor's": "دو سند لیسانس",
  "CS & Engineering": "علوم کمپیوتر و انجنیری",
  "Bachelor's degrees": "اسناد لیسانس",
  "Rank in CS, every semester": "مقام اول در تمام سمسترها",
  "Years of work experience": "سال تجربه کاری",
  "Certifications": "تصدیق‌نامه‌ها",
  "Languages spoken": "زبان‌های مورد استفاده",
  "About me": "درباره من",
  "Engineering mindset, ": "دیدگاه انجنیری، ",
  "software focus": "تمرکز بر نرم‌افزار",
  "I'm a software engineer from ": "من انجنیر نرم‌افزار از ",
  "holding two Bachelor's degrees —": "دارای دو سند لیسانس می‌باشم —",
  " from Aria University and ": " از پوهنتون آریا و ",
  " from Balkh University — completed simultaneously.": " از پوهنتون بلخ که هم‌زمان تکمیل شده‌اند.",
  "My computer science training covers programming and object-oriented design, data structures and": "آموزش علوم کمپیوتر من شامل برنامه‌نویسی و طراحی شی‌گرا، ساختمان داده‌ها و",
  "algorithms, web and software development, database design with SQL, computer networks, operating": "الگوریتم‌ها، انکشاف وب و نرم‌افزار، طراحی پایگاه داده با SQL، شبکه‌های کمپیوتر، سیستم‌عامل‌ها و",
  "systems and cybersecurity fundamentals. For my final-year project I designed and built a": "مبانی امنیت سایبری است. در پروژه نهایی، یک سیستم",
  "that digitalizes inter-provincial transport services.": "مدیریت ترانسپورت برای دیجیتالی‌سازی خدمات ترانسپورتی بین‌ولایتی طراحی و ایجاد کردم.",
  "My engineering background gives me a habit of careful calculation, structured planning and clear technical": "پیشینه انجنیری باعث شده است به محاسبات دقیق، برنامه‌ریزی منظم و گزارش‌دهی تخنیکی روشن توجه داشته باشم؛",
  "reporting — qualities I bring to every codebase. I've also taught computer science to high-school students": "ویژگی‌هایی که در هر پروژه نرم‌افزاری به‌کار می‌برم. همچنان علوم کمپیوتر را به شاگردان لیسه تدریس کرده‌ام",
  "and spent five years on WHO public-health campaigns, which shaped how I communicate, work in teams and": "و پنج سال در کمپاین‌های صحت عامه سازمان جهانی صحت کار کرده‌ام؛ تجربه‌ای که مهارت ارتباطی، کار تیمی و",
  "keep accurate records.": "ثبت دقیق معلومات را در من تقویت کرده است.",
  "Location": "موقعیت",
  "Email": "ایمیل",
  "Languages": "زبان‌ها",
  "Status": "وضعیت",
  "Open to opportunities": "آمادهٔ پذیرش فرصت‌های کاری",
  "Technical ": "تخنیکی ",
  "toolkit": "ابزارهای تخنیکی",
  "What I studied, practiced and delivered across computer science, IT and engineering.": "آنچه را در بخش علوم کمپیوتر، تکنالوژی معلوماتی و انجنیری آموخته، تمرین و عملی کرده‌ام.",
  "Software Development": "انکشاف نرم‌افزار",
  "Designing and writing maintainable programs with solid computer-science fundamentals.": "طراحی و نوشتن برنامه‌هایی که بر بنیاد اصول اساسی علوم کمپیوتر، به‌آسانی قابل نگهداری باشند.",
  "Programming": "برنامه‌نویسی",
  "Object-Oriented Programming": "برنامه‌نویسی شی‌گرا",
  "Data Structures": "ساختمان داده‌ها",
  "Algorithms": "الگوریتم‌ها",
  "Web Development": "انکشاف وب",
  "Building responsive, accessible interfaces for the web.": "ساختن رابط‌های وب واکنش‌گرا و قابل استفاده برای همه.",
  "Responsive Design": "طراحی واکنش‌گرا",
  "Web Applications": "برنامه‌های کاربردی وب",
  "Databases & Data": "پایگاه داده و معلومات",
  "Modeling data, writing queries and turning records into insight.": "مدل‌سازی معلومات، نوشتن پرس‌وجوها و تبدیل داده‌ها به یافته‌های مفید.",
  "Database Design": "طراحی پایگاه داده",
  "Database Management": "مدیریت پایگاه داده",
  "Data Analysis": "تحلیل معلومات",
  "Systems & Networks": "سیستم‌ها و شبکه‌ها",
  "Understanding how software runs — from the OS to the network.": "آشنایی با چگونگی اجرای نرم‌افزار؛ از سیستم‌عامل تا شبکه.",
  "Computer Networks": "شبکه‌های کمپیوتر",
  "Operating Systems": "سیستم‌های عامل",
  "Cybersecurity Fundamentals": "مبانی امنیت سایبری",
  "IT Support": "حمایت تخنیکی IT",
  "Keeping machines and users productive with hands-on troubleshooting.": "حل عملی مشکلات برای حفظ کارایی کمپیوترها و کاربران.",
  "Hardware Troubleshooting": "رفع مشکلات سخت‌افزاری",
  "Software Troubleshooting": "رفع مشکلات نرم‌افزاری",
  "Microsoft Office Suite": "مجموعه برنامه‌های مایکروسافت آفیس",
  "Documentation & Delivery": "مستندسازی و ارائه",
  "Clear specs, reports and plans that keep projects on track.": "تهیه مشخصات، گزارش‌ها و برنامه‌های روشن برای پیشبرد منظم پروژه‌ها.",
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
  "Personal & Professional": "مهارت‌های فردی و مسلکی",
  "The skills that make teams work well together.": "مهارت‌هایی که همکاری مؤثر در یک گروه را ممکن می‌سازند.",
  "Communication": "ارتباطات",
  "Teamwork": "کار گروهی",
  "Problem Solving": "حل مشکل",
  "Time Management": "مدیریت زمان",
  "Teaching & Mentoring": "تدریس و رهنمایی",
  "Continuous Learning": "یادگیری پیوسته",
  "Where I've ": "محل‌هایی که در آن ",
  "worked": "کار کرده‌ام",
  "Computer Teacher": "استاد کمپیوتر",
  "Vaccinator": "واکسیناتور",
  "Taught computer science and information technology subjects to students at different educational levels.": "مضامین علوم کمپیوتر و تکنالوژی معلوماتی را برای شاگردان در سطح‌های مختلف آموزشی تدریس کردم.",
  "Prepared and delivered lessons, explaining computer concepts and practical skills.": "درس‌ها را آماده و ارائه کردم و مفاهیم کمپیوتر و مهارت‌های عملی را توضیح دادم.",
  "Supported students in developing their digital literacy and technical abilities.": "شاگردان را در رشد سواد دیجیتالی و توانایی‌های تخنیکی‌شان همکاری کردم.",
  "Assessed learning progress, provided guidance and feedback, and maintained a positive, engaging learning environment.": "پیشرفت درسی شاگردان را ارزیابی کردم، برای‌شان رهنمود و بازخورد دادم و محیط آموزشی مثبت و فعال را حفظ کردم.",
  "Teaching": "تدریس",
  "Mentoring": "راهنمایی",
  "Participated in seasonal and campaign-based immunization programs, including Polio, Measles and COVID-19 vaccination campaigns.": "در برنامه‌های واکسیناسیون موسمی و کمپاینی، به‌شمول کمپاین‌های پولیو، سرخکان و کووید-۱۹ اشتراک کردم.",
  "Administered vaccines according to established protocols.": "واکسین‌ها را مطابق طرزالعمل‌های تعیین‌شده تطبیق کردم.",
  "Educated communities on vaccination and disease prevention and supported public-health awareness activities.": "در مورد واکسیناسیون و پیشگیری از بیماری‌ها به مردم آگاهی دادم و از فعالیت‌های آگاهی‌دهی صحت عامه پشتیبانی کردم.",
  "Maintained accurate records and worked on project-based assignments during assigned campaigns.": "سوابق را به‌گونه دقیق ثبت کردم و در جریان کمپاین‌های مربوط، وظایف تعیین‌شده را انجام دادم.",
  "Record Keeping": "ثبت سوابق",
  "Community Outreach": "ارتباط با جامعه",
  "Protocols": "طرزالعمل‌ها",
  "Things I've ": "کارهایی که ",
  "built & researched": "ساخته و تحقیق کرده‌ام",
  "Featured · Final-year project": "پروژه برجسته · پروژه سال آخر",
  "A management platform that digitalizes transportation services between provinces. It gives transport": "یک سیستم مدیریتی برای دیجیتالی‌سازی خدمات ترانسپورتی میان ولایت‌ها است. این سیستم به شرکت‌های ترانسپورتی امکان می‌دهد",
  "companies one place to run their entire operation — from selling tickets to tracking vehicles — improving": "تمام فعالیت‌های خود را، از فروش تکت تا پیگیری وسایط، در یک محل مدیریت کنند و از این طریق",
  "operational efficiency, simplifying transport processes and enabling better service management.": "کارایی کاری را افزایش دهند، روندهای ترانسپورتی را ساده سازند و مدیریت خدمات را بهبود بخشند.",
  "Research · 2025": "تحقیق · ۲۰۲۵",
  "An academic research study at Aria University examining how ChatGPT and other artificial-intelligence tools": "یک تحقیق علمی در پوهنتون آریا که بررسی می‌کند ChatGPT و دیگر ابزارهای هوش مصنوعی چگونه",
  "affect the quality of scientific research — including their role in improving research efficiency,": "بر کیفیت تحقیقات علمی تأثیر می‌گذارند؛ از جمله نقش آن‌ها در افزایش مؤثریت تحقیق،",
  "supporting academic activities and influencing the quality of scientific outputs.": "پشتیبانی از فعالیت‌های اکادمیک و اثرگذاری بر کیفیت دستاوردهای علمی.",
  "Exhibition · 2025": "نمایشگاه · ۲۰۲۵",
  "Took part in the Aria Technology Exhibition (ATX), Aria University's technology showcase, and was": "در نمایشگاه تکنالوژی آریا (ATX)، نمایشگاه دستاوردهای تکنالوژیکی پوهنتون آریا، اشتراک کردم و",
  "awarded a Certificate of Participation.": "تصدیق‌نامه اشتراک دریافت کردم.",
  "Technology": "تکنالوژی",
  "Presentation": "ارائه",
  "Innovation": "نوآوری",
  "Learning · 2025": "یادگیری · ۲۰۲۵",
  "Completed SoloLearn's HTML, CSS and JavaScript track — the same front-end stack used to build this": "دوره HTML، CSS و JavaScript در SoloLearn را تکمیل کردم؛ همان ابزارهای فرانت‌اندی که برای ساخت این",
  "portfolio: semantic markup, modern responsive layouts and interactive behaviour.": "نمونه‌کار استفاده شده‌اند؛ شامل ساختار معنایی، طرح‌بندی واکنش‌گرا و قابلیت‌های تعاملی.",
  "Academic ": "اکادمیک ",
  "background": "سابقه تحصیلی",
  "Bachelor of Computer Science": "لیسانس علوم کمپیوتر",
  "Bachelor of Hydro-Technical Engineering": "لیسانس انجنیری هایدروتخنیک",
  "High School Diploma": "دیپلوم فراغت از لیسه",
  "Ranked #1": "دارنده مقام اول",
  "Engineering": "انجنیری",
  "Top-ranked graduate": "فارغ ممتاز",
  "Native": "مسلط در حد زبان مادری",
  "Mother tongue": "زبان مادری",
  "Independent user — listening, reading, speaking, writing": "کاربر مستقل؛ در مهارت‌های شنیدن، خواندن، صحبت‌کردن و نوشتن",
  "Basic user — listening, reading, speaking, writing": "کاربر ابتدایی؛ در مهارت‌های شنیدن، خواندن، صحبت‌کردن و نوشتن",
  "Recognition": "افتخارات",
  "Honours, awards & ": "افتخارات، جوایز و ",
  "certifications": "تصدیق‌نامه‌ها",
  "Academic Excellence in Computer Science": "برتری اکادمیک در علوم کمپیوتر",
  "Ranked first in the Computer Science program throughout all semesters for outstanding academic performance.": "به‌دلیل عملکرد برجسته تحصیلی، در تمام سمسترهای برنامه علوم کمپیوتر مقام اول را کسب کردم.",
  "Dual Bachelor's Degree Achievement": "دستاورد تکمیل دو سند لیسانس",
  "Successfully completed two Bachelor's degrees simultaneously in Computer Science and Hydro-Technical Engineering.": "دو سند لیسانس در رشته‌های علوم کمپیوتر و انجنیری هایدروتخنیک را به‌گونه هم‌زمان تکمیل کردم.",
  "High School Academic Achievement": "دستاوردهای تحصیلی دوره لیسه",
  "Graduated as the top-ranked student, achieving outstanding academic performance.": "دوره لیسه را به‌عنوان شاگرد اول با عملکرد تحصیلی برجسته به پایان رساندم.",
  "Let's build something ": "بیایید باهم چیزی ",
  "together": "بسازیم",
  "I'm open to software engineering roles, internships, freelance projects and collaborations.": "برای فرصت‌های کاری در بخش انجنیری نرم‌افزار، کارآموزی، پروژه‌های آزادکاری و همکاری آماده هستم.",
  "Whether you have a question or an opportunity, my inbox is always open.": "اگر پرسشی دارید یا با فرصت همکاری روبه‌رو هستید، می‌توانید با من در تماس شوید.",
  "Send a message": "فرستادن پیام",
  "Your name": "نام شما",
  "Your email": "نشانی ایمیل شما",
  "Subject": "موضوع",
  "Message": "پیام",
  "Send message": "فرستادن پیام",
  "This opens your email app with the message ready to send.": "با انتخاب این گزینه، برنامهٔ ایمیل شما با پیام آمادهٔ فرستادن باز می‌شود.",
  "Designed & built with ": "طراحی و ساخته‌شده با ",
  "love": "علاقه",
  "Back to top": "بازگشت به بالا",
  "Web Developer": "انکشاف‌دهندهٔ وب",
  "Database Designer": "طراح پایگاه داده",
  "Problem Solver": "حل‌کنندهٔ مشکل",
  "Switch to light theme": "تغییر به حالت روشن",
  "Switch to dark theme": "تغییر به حالت تاریک",
  "Close menu": "بستن فهرست",
  "Open menu": "بازکردن فهرست",
  "Copy email address": "کاپی‌کردن نشانی ایمیل",
  "Email address copied to clipboard": "نشانی ایمیل کاپی شد",
  "Please fill in all fields with a valid email address.": "لطفاً تمام خانه‌ها را با معلومات لازم و نشانی معتبر ایمیل خانه‌پُری کنید.",
  "Opening your email app… Thank you for reaching out!": "برنامهٔ ایمیل شما باز می‌شود؛ از تماس‌تان سپاس‌گزارم!",
  "John Doe": "نام شما را بنویسید",
  "john@example.com": "name@example.com",
  "Job opportunity / Project inquiry": "فرصت کاری / درخواست همکاری در پروژه",
  "Tell me about your project or role…": "دربارهٔ پروژه یا فرصت کاری‌تان معلومات بنویسید…",
  "Highlights": "نکات برجسته",
  "Rah-e-Noor Private High School": "لیسه خصوصی راه نور",
  "Dec 2025 — Jun 2026": "دسمبر ۲۰۲۵ — جون ۲۰۲۶",
  "Jul 2020 — Jul 2025": "جولای ۲۰۲۰ — جولای ۲۰۲۵",
  "World Health Organization (WHO)": "سازمان جهانی صحت (WHO)",
  "Transport Management System": "سیستم مدیریت ترانسپورت",
  "Jun 2025 — Dec 2025": "جون ۲۰۲۵ — دسمبر ۲۰۲۵",
  "Ticket booking": "رزرو تکت",
  "Passenger registration": "ثبت مسافران",
  "Driver records": "سوابق رانندگان",
  "Travel routes": "مسیرهای سفر",
  "Departure & arrival schedules": "زمان‌بندی حرکت و رسیدن",
  "Vehicle tracking": "پیگیری وسایط",
  "User role management": "مدیریت صلاحیت‌های کاربران",
  "System Design": "طراحی سیستم",
  "Role-Based Access": "دسترسی بر اساس نقش کاربر",
  "tms / dashboard": "سیستم مدیریت ترانسپورت / داشبورد",
  "Dashboard": "داشبورد",
  "Bookings": "رزروها",
  "Passengers": "مسافران",
  "Drivers": "رانندگان",
  "Routes": "مسیرها",
  "Schedules": "برنامه‌های زمانی",
  "Vehicles": "وسایط",
  "Reports": "گزارش‌ها",
  "Settings": "تنظیمات",
  "Tickets": "تکت‌ها",
  "Trips": "سفرها",
  "Route": "مسیر",
  "Departure": "حرکت",
  "On time": "به‌موقع",
  "Boarding": "سوارشدن مسافران",
  "Scheduled": "زمان‌بندی‌شده",
  "Impact of ChatGPT & AI Tools on Scientific Research Quality": "تأثیر ChatGPT و ابزارهای هوش مصنوعی بر کیفیت تحقیقات علمی",
  "Sep 2025 — Nov 2025 · Aria University": "سپتمبر ۲۰۲۵ — نوامبر ۲۰۲۵ · پوهنتون آریا",
  "Artificial Intelligence": "هوش مصنوعی",
  "Research Methodology": "روش تحقیق",
  "Aria Technology Exhibition (ATX)": "نمایشگاه تکنالوژی آریا (ATX)",
  "Dec 2025 · Aria University": "دسمبر ۲۰۲۵ · پوهنتون آریا",
  "Front-End Web Foundations": "مبانی فرانت‌اند وب",
  "Jul 2025 · SoloLearn": "جولای ۲۰۲۵ · SoloLearn",
  "Mar 2022 — Dec 2025": "مارچ ۲۰۲۲ — دسمبر ۲۰۲۵",
  "Sep 2022 — Jul 2026": "سپتمبر ۲۰۲۲ — جولای ۲۰۲۶",
  "Mazar-i-Sharif": "مزارشریف",
  "EQF Level 6": "سطح ششم چارچوب اروپایی صلاحیت‌ها",
  "EQF Level 4": "سطح چهارم چارچوب اروپایی صلاحیت‌ها",
  "Data Structures & Algorithms": "ساختمان داده‌ها و الگوریتم‌ها",
  "Water Resources": "منابع آب",
  "Dams & Hydraulic Structures": "بندها و سازه‌های هایدرولیکی",
  "Canals & Conveyance Systems": "کانال‌ها و سیستم‌های انتقال آب",
  "Construction Supervision": "نظارت ساختمانی",
  "Wazir Mohammad Akbar Khan Boys High School": "لیسه پسرانه وزیر محمد اکبر خان",
  "2008 — 2020": "۲۰۰۸ — ۲۰۲۰",
  "Mathematics": "ریاضیات",
  "Natural Sciences": "علوم طبیعی",
  "Social Sciences": "علوم اجتماعی",
  "English Language": "زبان انگلیسی",
  "Computer Studies": "مطالعات کمپیوتر",
  "Languages & Literature": "زبان‌ها و ادبیات",
  "Persian": "دری",
  "B1": "B1",
  "A2": "A2",
  "Jul 2026 · Aria & Balkh University": "جولای ۲۰۲۶ · پوهنتون‌های آریا و بلخ",
  "Dec 2020 · Wazir Mohammad Akbar Khan High School": "دسمبر ۲۰۲۰ · لیسه وزیر محمد اکبر خان",
  "Certificate of Completion in HTML, CSS and JavaScript": "تصدیق‌نامه تکمیل دوره HTML، CSS و JavaScript",
  "SoloLearn · Jul 2025": "SoloLearn · جولای ۲۰۲۵",
  "Certificate of Participation — Aria Technology Exhibition (ATX)": "تصدیق‌نامه اشتراک در نمایشگاه تکنالوژی آریا (ATX)",
  "Aria University · Dec 2025": "پوهنتون آریا · دسمبر ۲۰۲۵",
  "Certificate of Research Participation": "تصدیق‌نامه اشتراک در پژوهش",
  "Aria University · Nov 2025": "پوهنتون آریا · نوامبر ۲۰۲۵",
  "Certificate of Participation — Research Methodology Workshop": "تصدیق‌نامه اشتراک در کارگاه روش تحقیق",
  "Aria University · Sep 2025": "پوهنتون آریا · سپتمبر ۲۰۲۵",
  "Certificate of Recognition for Essay Writing": "تصدیق‌نامه تقدیر از مقاله‌نویسی",
  "Wazir Mohammad Akbar Khan High School · Dec 2019": "لیسه وزیر محمد اکبر خان · دسمبر ۲۰۱۹",
  "Certificate of Appreciation for Academic & Classroom Activities": "تصدیق‌نامه تقدیر از فعالیت‌های علمی و صنفی",
  "Wazir Mohammad Akbar Khan High School · Jul 2019": "لیسه وزیر محمد اکبر خان · جولای ۲۰۱۹",
  "Phone": "شماره تماس",
  "from Aria University and ": " از پوهنتون آریا و ",
  "from Balkh University — completed simultaneously.": " از پوهنتون بلخ که به‌گونهٔ هم‌زمان تکمیل شده‌اند.",
  "Elhamulhaq Haqiq": "الهام الحق حقیق",
  "Elhamulhaq": "الهام الحق حقیق",
  "Elhamulhaq Haqiq — home": "الهام الحق حقیق — صفحهٔ اصلی",
  "Portrait of Elhamulhaq Haqiq": "تصویر الهام الحق حقیق",
  "Switch language to Dari": "تغییر زبان به دری",
  "Scroll to About section": "رفتن به بخش درباره من",
  "Reporting": "گزارش‌دهی",
  "Cybersecurity": "امنیت سایبری",
  "Aria University": "پوهنتون آریا",
  "Balkh University": "پوهنتون بلخ",
  "English": "انگلیسی",
  "Pashto": "پشتو",
  "Technical": "تخنیکی",
  "Academic": "اکادمیک",
  "Hydro-Technical Engineer": "انجنیر هایدروتخنیک",
  "Let's build something together": "بیایید باهم چیزی بسازیم",
  "I'm a software engineer from": "من انجنیر نرم‌افزار از",
  "Mazar → Kabul": "مزارشریف به کابل",
  "Mazar → Herat": "مزارشریف به هرات",
  "Mazar → Kunduz": "مزارشریف به کندز",
  "Switch language to English": "تغییر زبان به انگلیسی",
  "Elhamulhaq Haqiq — Software Engineer": "الهام الحق حقیق — انجنیر نرم‌افزار",
};
  var btn = document.getElementById('language-toggle');
  if (!btn) return;
  var original = new Map();
  var attrs = ['placeholder','aria-label','title','alt'];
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
    document.querySelectorAll('input,textarea,button,a,[aria-label],[title],[alt]').forEach(function(el){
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
  function updateContactDetails(dari) {
    // Keep the email and phone display identical in both language modes.
    var email = document.querySelector('.contact__list a[href^="mailto:"]');
    var labels = document.querySelectorAll('.contact__list li:nth-child(-n+2)>div>small');
    var country = document.querySelector('.contact__list .phone-country-code');
    var local = document.querySelector('.contact__list .phone-local-number');
    var phone = document.querySelector('.contact__list .phone-number');
    labels.forEach(function (el) {
      el.setAttribute('dir', dari ? 'rtl' : 'ltr');
      el.style.setProperty('direction', dari ? 'rtl' : 'ltr', 'important');
      el.style.setProperty('text-align', dari ? 'right' : 'left', 'important');
      el.style.setProperty('align-self', 'stretch', 'important');
      el.style.setProperty('width', '100%', 'important');
      el.style.setProperty('unicode-bidi', 'isolate', 'important');
    });
    [email, country, local, phone].forEach(function (el) {
      if (!el) return;
      el.setAttribute('dir', 'ltr');
      el.style.setProperty('direction', 'ltr', 'important');
      el.style.setProperty('text-align', 'left', 'important');
      el.style.setProperty('unicode-bidi', 'isolate', 'important');
      el.style.setProperty('writing-mode', 'horizontal-tb', 'important');
    });
    if (email) email.textContent = 'elhamulhaq2002@gmail.com';
    if (country) country.textContent = '+93';
    if (local) local.textContent = '711645700';
  }

  function setLanguage(lang) {
    var dari = lang === 'fa';
    document.documentElement.lang = dari ? 'fa-AF' : 'en';
    document.documentElement.dir = dari ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('lang-fa', dari);
    translateText(dari ? 'fa' : 'en');
    updateContactDetails(dari);
    btn.textContent = dari ? 'EN' : 'دری';
    btn.setAttribute('aria-label', dari ? 'Switch language to English' : 'تغییر زبان به دری');
    btn.title = dari ? 'English' : 'دری';
    document.title = dari ? 'الهام الحق حقیق — انجنیر نرم‌افزار' : 'Elhamulhaq Haqiq — Software Engineer';
    var description = document.querySelector('meta[name="description"]');
    if (description) description.content = dari ? 'الهام الحق حقیق — انجنیر نرم‌افزار و فارغ رشتهٔ علوم کمپیوتر از مزارشریف، افغانستان.' : 'Elhamulhaq Haqiq — Software Engineer and Computer Science graduate from Mazar-i-Sharif, Afghanistan.';
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = dari ? 'الهام الحق حقیق — انجنیر نرم‌افزار' : 'Elhamulhaq Haqiq — Software Engineer';
    var ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = dari ? 'فارغ رشتهٔ علوم کمپیوتر از پوهنتون آریا؛ دارندهٔ مقام اول در تمام سمسترها. سازندهٔ نرم‌افزارهای منظم و قابل اعتماد.' : 'Computer Science graduate ranked first in every semester at Aria University. Building reliable, well-structured software.';
    document.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: { language: dari ? 'fa' : 'en' } }));
    try { localStorage.setItem('portfolio-language', dari ? 'fa' : 'en'); } catch(e) {}
  }
  btn.addEventListener('click', function(){
    setLanguage(document.documentElement.lang === 'fa-AF' ? 'en' : 'fa');
  });
  var style = document.createElement('style');
  style.textContent = '.language-toggle{min-width:42px;padding:0 10px;font-weight:700;font-size:13px}.lang-fa body{direction:rtl}.lang-fa .nav__links,.lang-fa .hero__meta,.lang-fa .about__facts,.lang-fa .contact__list{ text-align:right}.lang-fa .hero__content,.lang-fa .about__text,.lang-fa .contact__info,.lang-fa .contact__form{ text-align:right}.lang-fa .section__head{text-align:right}.lang-fa .timeline__card,.lang-fa .skill-card,.lang-fa .project-card,.lang-fa .edu-card,.lang-fa .award,.lang-fa .cert{text-align:right}.lang-fa .chips{direction:rtl}.lang-fa .eyebrow .mono{direction:ltr;display:inline-block}.lang-fa .hero__cta{justify-content:flex-start}.lang-fa .field{text-align:right}.lang-fa input,.lang-fa textarea{direction:rtl;text-align:right}.lang-fa .mock__body{direction:ltr}.lang-fa .logo{direction:ltr}.phone-number{direction:ltr;unicode-bidi:isolate;display:inline-block;white-space:nowrap}.phone-link{direction:ltr;unicode-bidi:isolate}.contact__list li:nth-child(-n+2)>div{text-align:left!important;direction:ltr!important;align-items:flex-start}.lang-fa .contact__list li:nth-child(-n+2)>div>small{align-self:stretch!important;direction:rtl!important;text-align:right!important}.lang-fa .contact__list li:nth-child(-n+2)>div>a{direction:ltr!important;text-align:left!important}.contact__list li:nth-child(-n+2)>div>small{align-self:stretch!important;direction:ltr!important;text-align:left!important}.contact__list li:nth-child(-n+2)>div>a{align-self:flex-start!important;direction:ltr!important;text-align:left!important;unicode-bidi:isolate;display:inline-block;white-space:nowrap}';
  document.head.appendChild(style);
  function refreshDynamicLabels() {
    var dari = document.documentElement.lang === 'fa-AF';
    var theme = document.getElementById('theme-toggle');
    var nav = document.getElementById('nav-toggle');
    if (theme) theme.setAttribute('aria-label', dari
      ? (document.documentElement.getAttribute('data-theme') === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک')
      : (document.documentElement.getAttribute('data-theme') === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'));
    if (nav) nav.setAttribute('aria-label', dari
      ? (document.body.classList.contains('nav-open') ? 'بستن فهرست' : 'بازکردن فهرست')
      : (document.body.classList.contains('nav-open') ? 'Close menu' : 'Open menu'));
  }
  var themeButton = document.getElementById('theme-toggle');
  var navButton = document.getElementById('nav-toggle');
  if (themeButton) themeButton.addEventListener('click', function () { window.setTimeout(refreshDynamicLabels, 0); });
  if (navButton) navButton.addEventListener('click', function () { window.setTimeout(refreshDynamicLabels, 0); });

  var saved = 'en';
  try { saved = localStorage.getItem('portfolio-language') || 'en'; } catch(e) {}
  setLanguage(saved === 'fa' ? 'fa' : 'en');
})();