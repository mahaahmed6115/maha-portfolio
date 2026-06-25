/**
 * Maha Ahmed Mohamed - Portfolio Website Interaction Script
 * Features: Sticky Header, Mobile Navigation, Active Section Tracker, Scroll-Reveal, Form Validation,
 *           Bilingual (English & Arabic) Translation System, and Light/Dark Theme Switcher.
 */

// Global state for Typewriter
let typewriterTimeout = null;
let typewriterLang = 'en';

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initLanguageToggle(); // Calls setLanguage which will set default language and triggers Typewriter
    initStickyHeader();
    initMobileMenu();
    initScrollTracker();
    initScrollReveal();
    initBackToTop();
    initContactForm();
    initSparkles();
});

/* ==========================================================================
   TRANSLATION DICTIONARIES (i18n)
   ========================================================================== */
const translations = {
    en: {
        "nav-home": "Home",
        "nav-about": "About",
        "nav-skills": "Skills",
        "nav-experience": "Experience",
        "nav-projects": "Projects",
        "nav-education": "Education",
        "nav-contact": "Contact",
        "nav-hire": "Hire Me",
        
        "hero-badge": "Available for Projects",
        "hero-greet": "Hi, I'm",
        "hero-desc": "Specializing in building high-performance, scalable, and user-centric mobile applications using <strong>Flutter & Firebase</strong>. Bridging elegant UI/UX design with robust backends and AI-driven solutions.",
        "hero-loc": "Assiut, Egypt",
        "hero-btn-work": "View Featured Work",
        "hero-btn-contact": "Get In Touch",
        "badge-g-score": "200/200",
        "badge-g-label": "Graduation Project A+",
        "badge-cgpa": "3.65",
        "badge-cgpa-label": "CGPA Bachelor CS",
        
        "about-subtitle": "Get to Know Me",
        "about-title": "About Me",
        "about-header": "Building the Future of Mobile Application Development",
        "about-p1": "I am a dedicated <strong>Full-Stack Mobile Developer</strong> with an intense passion for crafting robust, high-performance, and visually captivating mobile applications using the Flutter framework.",
        "about-p2": "With a firm academic background in Computer Science and specialized certifications, I bridge the gap between pixel-perfect, interactive UI/UX designs and complex, scalable backend cloud architectures. I thrive on solving complex technical challenges, applying clean software patterns, and leveraging AI models to create smarter, highly optimized systems.",
        "about-obj-lbl": "Objective",
        "about-obj-desc": "Seeking to leverage strong architectural foundations, Flutter expertise, and AI-driven solutions to deliver high-quality, impactful business applications.",
        "stat-years": "2+",
        "stat-years-lbl": "Years Freelancing",
        "stat-camps": "4+",
        "stat-camps-lbl": "Major Bootcamps",
        "stat-project": "100%",
        "stat-project-lbl": "A+ Graduation Project",
        "stat-cgpa": "3.65",
        "stat-cgpa-lbl": "Cumulative GPA",
        "detail-name": "Name:",
        "detail-loc": "Location:",
        "detail-phone": "Phone:",
        "detail-lang": "Languages:",
        
        "skills-subtitle": "What I Bring to the Table",
        "skills-title": "Technical Skills",
        "skills-c1-title": "Mobile Development",
        "skills-c2-title": "Backend & Cloud",
        "skills-c3-title": "AI Integration",
        "skills-c4-title": "UI/UX Design",
        "skills-c5-title": "Architecture",
        "skills-c6-title": "Tools & Productivity",
        
        "exp-subtitle": "My Professional Path",
        "exp-title": "Work Experience",
        "exp-t1-date": "2026 - Present",
        "exp-t1-title": "Software Developer",
        "exp-t1-company": "Freelance Projects",
        "exp-t1-desc": "Delivering robust end-to-end mobile applications for global and local clients using the Flutter framework and Firebase services.",
        "exp-t1-bullet1": "Develop end-to-end mobile applications using Flutter and Firebase, ensuring seamless functionality and high-quality performance.",
        "exp-t1-bullet2": "Design and prototype intuitive user interfaces using Figma, translating visual concepts into high-fidelity mobile experiences.",
        "exp-t1-bullet3": "Integrate AI services, including the Gemini API, to enhance application intelligence, conversational agents, and user interaction.",
        "exp-t2-date": "2025 - 2026",
        "exp-t2-title": "Freelance Software Developer & UI/UX Designer",
        "exp-t2-company": "Independent Work",
        "exp-t2-desc": "Pioneered UI design and mobile structures for startup founders and business entities, bridging clean architecture with premium design concepts.",
        "exp-t2-bullet1": "Mobile Development: Build end-to-end mobile applications using Flutter and Firebase, ensuring scalable, high-performance codebases.",
        "exp-t2-bullet2": "UI/UX Design: Lead the design process from wireframing to high-fidelity prototyping in Figma, creating intuitive and user-centric interfaces.",
        
        "proj-subtitle": "Real-World Implementations",
        "proj-title": "Featured Projects",
        "proj-t1-meta": "Recruitment Platform",
        "proj-t1-title": "HireUp: AI-Powered Recruitment",
        "proj-t1-desc": "A comprehensive, smart recruitment platform tailored for job seekers and recruiters. Integrates advanced state management and secure communication channels.",
        "proj-t1-b1": "Developed a highly responsive and fluid UI for both recruiters and job seekers.",
        "proj-t1-b2": "Implemented complex state management and business logic to handle real-time data flow with the .NET backend.",
        "proj-t1-b3": "Designed and prototyped the entire high-fidelity user experience in Figma.",
        "proj-t1-b4": "Integrated RESTful APIs for authentication, job postings, and user profile operations.",
        "proj-link-repo": "View Repository",
        
        "proj-t2-meta": "Health & Fitness",
        "proj-t2-title": "BMI Calculator & Fitness Tracker",
        "proj-t2-desc": "A specialized fitness-tracking mobile app focusing on precise body index calculations, real-time suggestion feeds, and user-centric data persistence.",
        "proj-t2-b1": "Focuses on precise algorithmic calculations and instant real-time feedback.",
        "proj-t2-b2": "Designed a clean, engaging UI/UX in Figma using sleek health-centric styles.",
        "proj-t2-b3": "Calculates BMI, dynamic classifications, and displays personalized health suggestions.",
        "proj-t2-b4": "Utilized Provider & Riverpod for fluid state management and smooth interface responsiveness.",
        
        "proj-t3-meta": "Real-Time News",
        "proj-t3-title": "Global & Local News App",
        "proj-t3-desc": "A dynamic reader app fetching real-time global news articles directly from REST APIs. Highlights type-safe data parsing and multi-category layout filtering.",
        "proj-t3-b1": "Fetches up-to-date global and local news articles directly via HTTP network operations.",
        "proj-t3-b2": "Implemented HTTP network calls using Dio, handling type-safe Dart models.",
        "proj-t3-b3": "Designed an intuitive reader layout with multi-category tab filtering (politics, tech, business).",
        
        "edu-subtitle": "Academic Foundations",
        "edu-title": "Education",
        "edu-card-title": "Bachelor's Degree in Computer Science",
        "edu-card-org": "Egyptian E-Learning University (EELU)",
        "edu-card-date": "2022 – 2026",
        "edu-card-gpa": "GPA: 3.65 / 4.00",
        "edu-card-desc": "Specialization in Core Computing Sciences. Graduated with a high distinction and achieved full marks for the graduation thesis.",
        "edu-card-badge": "Graduation Project: Full Mark (200/200) - Grade: A+",
        
        "cert-subtitle": "Professional Growth",
        "cert-title": "Certifications & Training",
        "cert-c1-title": "UI/UX Design Certification",
        "cert-c1-provider": "DEPI (Digital Egypt Pioneers Initiative) | 2025",
        "cert-c1-desc": "Comprehensive training covering design systems, user research, wireframing, and high-fidelity prototyping using Figma.",
        "cert-c2-title": "Mobile Application Development (Kotlin)",
        "cert-c2-provider": "ITI (Information Technology Institute) | 2024",
        "cert-c2-desc": "Intensive native Android engineering covering architectural components, layout styling, and background thread execution.",
        "cert-c3-title": "Web Designer Certification",
        "cert-c3-provider": "NTI (National Telecommunication Institute) | 2024",
        "cert-c3-desc": "Focused on responsive web development layouts, media constraints, CSS styling paradigms, and layout systems.",
        "cert-c4-title": "Flutter Development Bootcamp",
        "cert-c4-provider": "Atomica | 2026",
        "cert-c4-desc": "Advanced cross-platform training, focusing on Riverpod/BLoC state management patterns, hooks, and clean architecture.",
        
        "contact-subtitle": "Let's Connect",
        "contact-title": "Contact Me",
        "contact-header": "Let's collaborate on your next mobile experience",
        "contact-p": "Whether you are looking to build a high-performance cross-platform application, integrate intelligence via Gemini API, or prototype premium user experiences, let's talk.",
        "contact-details-email": "Email Me",
        "contact-details-phone": "Call Me",
        "contact-details-loc": "Location",
        "contact-form-name": "Your Name",
        "contact-form-email": "Your Email",
        "contact-form-subject": "Subject",
        "contact-form-message": "Message",
        "contact-form-submit": "Send Message",
        "contact-error-name": "Please enter your name.",
        "contact-error-email": "Please enter a valid email address.",
        "contact-error-subject": "Please enter a subject.",
        "contact-error-message": "Please write a message.",
        
        "footer-desc": "Full-Stack Mobile Developer portfolio built with custom HTML, CSS, and JS.",
        "footer-nav-title": "Navigation",
        "footer-social-title": "Find Me Online",
        "footer-copy": "&copy; 2026 Maha Ahmed Mohamed. All rights reserved."
    },
    ar: {
        "nav-home": "الرئيسية",
        "nav-about": "من أنا",
        "nav-skills": "المهارات",
        "nav-experience": "الخبرة",
        "nav-projects": "المشاريع",
        "nav-education": "التعليم",
        "nav-contact": "اتصل بي",
        "nav-hire": "وظفني",
        
        "hero-badge": "متاحة للمشاريع الحرة",
        "hero-greet": "أهلاً، أنا",
        "hero-desc": "متخصصة في بناء تطبيقات جوال متكاملة وقوية وعالية الأداء وقابلة للتوسع باستخدام <strong>Flutter & Firebase</strong>. أربط بين تصميمات UI/UX التفاعلية الجذابة والبنى السحابية القوية وحلول الذكاء الاصطناعي.",
        "hero-loc": "أسيوط، مصر",
        "hero-btn-work": "عرض أعمالي",
        "hero-btn-contact": "تواصل معي",
        "badge-g-score": "200/200",
        "badge-g-label": "مشروع التخرج امتياز مرتفع A+",
        "badge-cgpa": "3.65",
        "badge-cgpa-label": "المعدل بكالوريوس حاسبات",
        
        "about-subtitle": "تعرف عليّ عن قرب",
        "about-title": "نبذة عني",
        "about-header": "بناء مستقبل تطوير تطبيقات الهاتف المحمول",
        "about-p1": "أنا مطورة تطبيقات هاتف متكاملة <strong>Full-Stack Mobile Developer</strong> أمتلك شغفاً كبيراً بتصميم وبرمجة تطبيقات هاتف جوال مرنة، عالية الأداء، وجذابة بصرياً باستخدام إطار العمل Flutter.",
        "about-p2": "من خلال خلفيتي الأكاديمية القوية في علوم الحاسب والشهادات المعتمدة، أستطيع الربط بين تصاميم واجهة المستخدم (UI/UX) التفاعلية والشبكات السحابية المعقدة وقواعد البيانات. أتميز بحل المشكلات البرمجية الصعبة وتطبيق معمارية الكود النظيف (Clean Architecture) ونماذج SOLID، بالإضافة إلى دمج حلول الذكاء الاصطناعي لخلق تطبيقات أذكى.",
        "about-obj-lbl": "الهدف المهني",
        "about-obj-desc": "أسعى لتوظيف الأسس البرمجية المتينة، وخبرتي الواسعة في Flutter، وحلول الذكاء الاصطناعي لتطوير تطبيقات تفاعلية مبتكرة تحقق تأثيراً إيجابياً وتلبي متطلبات الأعمال.",
        "stat-years": "2+",
        "stat-years-lbl": "سنوات العمل الحر",
        "stat-camps": "4+",
        "stat-camps-lbl": "دورات تدريبية كبرى",
        "stat-project": "100%",
        "stat-project-lbl": "مشروع تخرج A+",
        "stat-cgpa": "3.65",
        "stat-cgpa-lbl": "المعدل التراكمي",
        "detail-name": "الاسم:",
        "detail-loc": "الموقع:",
        "detail-phone": "الهاتف:",
        "detail-lang": "اللغات:",
        
        "skills-subtitle": "ما أتميز بتقديمه",
        "skills-title": "المهارات التقنية",
        "skills-c1-title": "تطوير تطبيقات الجوال",
        "skills-c2-title": "الباك إند والسحابية",
        "skills-c3-title": "دمج الذكاء الاصطناعي",
        "skills-c4-title": "تصميم واجهات UI/UX",
        "skills-c5-title": "معمارية البرمجيات",
        "skills-c6-title": "الأدوات والإنتاجية",
        
        "exp-subtitle": "مساري المهني",
        "exp-title": "الخبرة المهنية",
        "exp-t1-date": "2026 - الحالي",
        "exp-t1-title": "مطورة برمجيات",
        "exp-t1-company": "مشاريع مستقلة (Freelance)",
        "exp-t1-desc": "تطوير وتوفير تطبيقات جوال متكاملة للعملاء على المتاجر باستخدام Flutter وخدمات الويب وقواعد البيانات السحابية Firebase.",
        "exp-t1-bullet1": "بناء تطبيقات هاتف متكاملة وسلسة الأداء باستخدام Flutter و Firebase مع ضمان الاستجابة الفائقة.",
        "exp-t1-bullet2": "تصميم وبناء نماذج واجهات تفاعلية جذابة في Figma وتحويلها بدقة متناهية إلى تطبيقات حقيقية.",
        "exp-t1-bullet3": "دمج خدمات الذكاء الاصطناعي والنماذج اللغوية مثل Gemini API لإضفاء ذكاء اصطناعي تفاعلي داخل التطبيقات.",
        "exp-t2-date": "2025 - 2026",
        "exp-t2-title": "مطورة جوال ومصممة واجهات حرة",
        "exp-t2-company": "عمل حر مستقل",
        "exp-t2-desc": "تصميم واجهات وهيكلة تطبيقات متكاملة للشركات الناشئة ورواد الأعمال مع تطبيق معايير الأكواد النظيفة.",
        "exp-t2-bullet1": "تطوير التطبيقات: برمجة تطبيقات متكاملة وقابلة للتطوير باستخدام Flutter وسيرفرات Firebase.",
        "exp-t2-bullet2": "تصميم الواجهات: قيادة مرحلة التخطيط البصري بالكامل من رسم الهياكل (Wireframing) حتى النماذج التفاعلية عالية الجودة في Figma.",
        
        "proj-subtitle": "تطبيقات من أرض الواقع",
        "proj-title": "المشاريع المميزة",
        "proj-t1-meta": "منصة توظيف ذكية",
        "proj-t1-title": "HireUp: منصة توظيف تفاعلية بالذكاء الاصطناعي",
        "proj-t1-desc": "منصة توظيف متكاملة ومؤتمتة تخدم المتقدمين للوظائف والشركات مع إدارة الحالة والربط مع سيرفرات .NET الخارجية.",
        "proj-t1-b1": "تطوير واجهة مستخدم سريعة وعالية الاستجابة تناسب الشركات والمتقدمين للوظائف.",
        "proj-t1-b2": "تنفيذ كود قوي لإدارة الحالات وتدفق البيانات اللحظي بين التطبيق والباك إند المبني بـ .NET.",
        "proj-t1-b3": "تصميم رحلة وتجربة المستخدم بالكامل في Figma وتحويلها لكود حقيقي متطابق تماماً.",
        "proj-t1-b4": "ربط واجهات RESTful APIs للتعامل مع عمليات التوثيق وتدوين الوظائف وسير المتقدمين.",
        "proj-link-repo": "عرض الكود البرمجي",
        
        "proj-t2-meta": "الصحة والرياضة",
        "proj-t2-title": "BMI Calculator: تتبع مؤشر كتلة الجسم",
        "proj-t2-desc": "تطبيق صحي لحساب كتلة الجسم مع تقديم نصائح رياضية وغذائية فورية وتتبع السجلات والبيانات محلياً.",
        "proj-t2-b1": "الاعتماد على حساب خوارزمي دقيق وحفظ فوري للقياسات مع تعليق لحظي توجيهي.",
        "proj-t2-b2": "تصميم مريح وجذاب بصرياً في Figma يركز على سهولة الاستخدام وتجربة تصفح سلسة.",
        "proj-t2-b3": "معادلات برمجية مخصصة لحساب الـ BMI والتصنيف الفوري بناء على مدخلات الطول والوزن.",
        "proj-t2-b4": "توظيف تقنيات Provider/Riverpod لضمان استقرار حركة البيانات وتجاوب الشاشات الفوري.",
        
        "proj-t3-meta": "قراءة الأخبار اللحظية",
        "proj-t3-title": "News App: تطبيق الأخبار المباشر",
        "proj-t3-desc": "تطبيق إخباري ديناميكي لجلب أحدث المقالات والأخبار العالمية والمحلية مباشرة من واجهات REST APIs إخبارية خارجية.",
        "proj-t3-b1": "الاتصال بالإنترنت وجلب المقالات مباشرة وتحديثها لحظياً عبر بروتوكولات HTTP.",
        "proj-t3-b2": "استخدام مكتبة Dio لإجراء طلبات الاتصال الهيكلية وتحويل JSON لنماذج Dart آمنة التخصيص.",
        "proj-t3-b3": "تصميم واجهة قراءة مريحة مع تقسيم المقالات لعدة تصنيفات (سياسة، تكنولوجيا، أعمال، رياضة).",
        
        "edu-subtitle": "الأساس الأكاديمي",
        "edu-title": "التعليم",
        "edu-card-title": "بكالوريوس علوم الحاسب والمعلومات",
        "edu-card-org": "الجامعة المصرية للتعلم الإلكتروني الأهلية (EELU)",
        "edu-card-date": "2022 – 2026",
        "edu-card-gpa": "المعدل التراكمي: 3.65 / 4.00",
        "edu-card-desc": "التخصص في أساسيات علوم الحاسب وهندسة البرمجيات. تخرجت بمرتبة شرف وبدرجة كاملة في مناقشة مشروع التخرج العملي.",
        "edu-card-badge": "مشروع التخرج: الدرجة النهائية (200/200) - تقدير: امتياز مرتفع A+",
        
        "cert-subtitle": "الشهادات والتدريب",
        "cert-title": "الشهادات المهنية والتطوير",
        "cert-c1-title": "شهادة تصميم واجهات وتجربة المستخدم UI/UX",
        "cert-c1-provider": "وزارة الاتصالات - مبادرة رواد مصر الرقمية (DEPI) | 2025",
        "cert-c1-desc": "تدريب شامل يغطي أنظمة التصميم الاحترافية، أبحاث تجارب المستخدمين، التخطيط الهيكلي، والنماذج التفاعلية النهائية في Figma.",
        "cert-c2-title": "تطوير تطبيقات الأندرويد الأصلية بـ Kotlin",
        "cert-c2-provider": "معهد تكنولوجيا المعلومات (ITI) | 2024",
        "cert-c2-desc": "دراسة وتطبيق هندسة أندرويد الأصلية، تصميم واجهات المستخدم المتجاوبة، وإدارة استهلاك ذاكرة الهاتف والخلفيات.",
        "cert-c3-title": "شهادة مصمم مواقع متجاوبة",
        "cert-c3-provider": "المعهد القومي للاتصالات (NTI) | 2024",
        "cert-c3-desc": "التركيز على بناء وهيكلة صفحات الويب وتنسيق الأنماط الحديثة وتوافقها مع مقاسات الشاشات المختلفة.",
        "cert-c4-title": "معسكر التدريب المتكامل لتطوير تطبيقات Flutter",
        "cert-c4-provider": "أكاديمية أتوميكا (Atomica) | 2026",
        "cert-c4-desc": "معسكر متقدم لبناء تطبيقات الهواتف الهجينة، وإدارة الحالات المتقدمة (Riverpod, BLoC)، وهيكلة الأكواد بـ Clean Architecture.",
        
        "contact-subtitle": "تواصل معي",
        "contact-title": "اتصل بي",
        "contact-header": "دعنا نتعاون لبناء تطبيقك الهاتفي القادم بنجاح",
        "contact-p": "سواء كنت تبحث عن بناء تطبيق جوال فائق الأداء يعمل على نظامي أندرويد و iOS، أو دمج الذكاء الاصطناعي التوليدي عبر Gemini API، أو رسم واجهات مذهلة في Figma، لا تتردد بمراسلتي.",
        "contact-details-email": "راسلني عبر البريد",
        "contact-details-phone": "اتصل بهاتفي",
        "contact-details-loc": "الموقع الجغرافي",
        "contact-form-name": "الاسم الكريم",
        "contact-form-email": "البريد الإلكتروني",
        "contact-form-subject": "موضوع الرسالة",
        "contact-form-message": "نص الرسالة",
        "contact-form-submit": "إرسال الرسالة",
        "contact-error-name": "يرجى كتابة اسمك الكريم.",
        "contact-error-email": "يرجى كتابة بريد إلكتروني صحيح.",
        "contact-error-subject": "يرجى تحديد موضوع الرسالة.",
        "contact-error-message": "يرجى كتابة رسالتك.",
        
        "footer-desc": "معرض الأعمال البرمجية لمطورة التطبيقات المتكاملة، مبني يدوياً بـ HTML و CSS و JS.",
        "footer-nav-title": "أقسام الموقع",
        "footer-social-title": "تابعني على الإنترنت",
        "footer-copy": "&copy; 2026 مها أحمد محمد. جميع الحقوق محفوظة."
    }
};

/* ==========================================================================
   THEME SWITCHING LOGIC (DARK / LIGHT)
   ========================================================================== */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-btn');
    if (!themeBtn) return;
    
    // Check saved theme or default to dark (since dark is default in CSS variables)
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
    
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('theme', theme);
    });
}

/* ==========================================================================
   LANGUAGE TRANSLATION LOGIC (EN / AR)
   ========================================================================== */
function initLanguageToggle() {
    const langBtn = document.getElementById('lang-btn');
    if (!langBtn) return;
    
    // Default to Arabic or English (based on system or localStorage)
    const savedLang = localStorage.getItem('lang') || 'en';
    setLanguage(savedLang);
    
    langBtn.addEventListener('click', () => {
        const currentLang = document.documentElement.getAttribute('lang') || 'en';
        const nextLang = currentLang === 'en' ? 'ar' : 'en';
        setLanguage(nextLang);
    });
}

function setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('lang', lang);
    
    // Toggle dir attribute and language button text
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.getElementById('lang-btn').textContent = 'English';
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.getElementById('lang-btn').textContent = 'العربية';
    }
    
    // Loop through elements and replace text content
    const translateElements = document.querySelectorAll('[data-i18n]');
    translateElements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key] !== undefined) {
            // If the element has strong or span inner elements, we swap innerHTML
            if (element.querySelector('strong') || element.querySelector('span')) {
                element.innerHTML = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update placeholders dynamically
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');
    
    if (nameInput) nameInput.placeholder = lang === 'ar' ? 'أحمد محمد' : 'John Doe';
    if (emailInput) emailInput.placeholder = lang === 'ar' ? 'email@example.com' : 'john@example.com';
    if (subjectInput) subjectInput.placeholder = lang === 'ar' ? 'تفاصيل المشروع' : 'Project Discussion';
    if (messageInput) messageInput.placeholder = lang === 'ar' ? 'اكتب لي عن فكرة تطبيقك ونطاق العمل المطلوب...' : 'Tell me about your project needs...';
    
    // Clear and restart typewriter with the correct language list
    reinitTypewriter(lang);
}

/* ==========================================================================
   STICKY HEADER ON SCROLL
   ========================================================================== */
function initStickyHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!menuToggle || !navMenu) return;
    
    // Toggle menu
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is active
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
    
    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Close menu on screen resize if open
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

/* ==========================================================================
   ACTIVE NAVIGATION LINK TRACKER
   ========================================================================== */
function initScrollTracker() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 220; // Offset for accuracy
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === currentSectionId) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
    const fadeElements = document.querySelectorAll('.scroll-fade');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.12
        };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        fadeElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        fadeElements.forEach(element => {
            element.classList.add('appear');
        });
    }
}

/* ==========================================================================
   BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
}

/* ==========================================================================
   CONTACT FORM VALIDATION & MOCK SUBMISSION
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');
    if (!form || !submitBtn || !formStatus) return;
    
    const fields = [
        { id: 'form-name', errorId: 'error-name', validator: val => val.trim().length > 0 },
        { id: 'form-email', errorId: 'error-email', validator: val => validateEmail(val) },
        { id: 'form-subject', errorId: 'error-subject', validator: val => val.trim().length > 0 },
        { id: 'form-message', errorId: 'error-message', validator: val => val.trim().length > 0 }
    ];
    
    // Clear error tags on key input
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        if (input) {
            input.addEventListener('input', () => {
                input.parentElement.classList.remove('error');
            });
        }
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const currentLang = document.documentElement.getAttribute('lang') || 'en';
        let isFormValid = true;
        
        // Validate all fields
        fields.forEach(field => {
            const input = document.getElementById(field.id);
            if (input) {
                const value = input.value;
                if (!field.validator(value)) {
                    input.parentElement.classList.add('error');
                    isFormValid = false;
                } else {
                    input.parentElement.classList.remove('error');
                }
            }
        });
        
        if (isFormValid) {
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            formStatus.style.display = 'none';
            formStatus.className = 'form-status';
            
            // Mock API delay (1.5 seconds)
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                
                formStatus.textContent = currentLang === 'ar' 
                    ? "شكراً لك! تم إرسال رسالتك بنجاح وسأتواصل معك قريباً جداً."
                    : "Thank you! Your message has been sent successfully. I'll get back to you soon.";
                formStatus.classList.add('success');
                
                form.reset();
                
                setTimeout(() => {
                    formStatus.style.display = 'none';
                    formStatus.className = 'form-status';
                }, 5000);
                
            }, 1500);
        } else {
            formStatus.textContent = currentLang === 'ar'
                ? "يرجى تصحيح الأخطاء الموضحة أعلاه."
                : "Please correct the errors in the fields above.";
            formStatus.className = "form-status error";
        }
    });
}

function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

/* ==========================================================================
   TYPEWRITER EFFECT WITH i18n
   ========================================================================== */
function initTypewriter() {
    typewriterLang = document.documentElement.getAttribute('lang') || 'en';
    runTypewriterLoop();
}

function reinitTypewriter(lang) {
    if (typewriterLang === lang) return; // Keep running if lang hasn't changed
    typewriterLang = lang;
    if (typewriterTimeout) {
        clearTimeout(typewriterTimeout);
    }
    const textSpan = document.getElementById('typewriter');
    if (textSpan) textSpan.textContent = '';
    runTypewriterLoop();
}

function runTypewriterLoop() {
    const textSpan = document.getElementById('typewriter');
    if (!textSpan) return;
    
    const wordsEN = [
        "Full-Stack Mobile Developer",
        "Flutter & Firebase Expert",
        "UI/UX Designer & Prototyper",
        "AI Integration Enthusiast"
    ];
    
    const wordsAR = [
        "مطورة تطبيقات جوال متكاملة",
        "خبيرة في Flutter & Firebase",
        "مصممة واجهات ونماذج تفاعلية",
        "مهتمة بدمج الذكاء الاصطناعي"
    ];
    
    const words = typewriterLang === 'ar' ? wordsAR : wordsEN;
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentWord = words[wordIndex];
        if (!currentWord) return;
        
        if (isDeleting) {
            textSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = 100;
        
        if (isDeleting) {
            typeSpeed /= 2; // Delete faster
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at typed word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before typing next
        }
        
        typewriterTimeout = setTimeout(type, typeSpeed);
    }
    
    typewriterTimeout = setTimeout(type, 500);
}

/* ==========================================================================
   FLOATING SPARKLES GENERATOR
   ========================================================================== */
function initSparkles() {
    const container = document.getElementById('sparkles-container');
    if (!container) return;
    
    const sparkleColors = ['#ff4d80', '#ff758f', '#b5179e', '#7209b7', '#dec9e9'];
    
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        
        const size = Math.random() * 8 + 4;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 40 + 50}%`;
        
        const delay = Math.random() * 5;
        const duration = Math.random() * 4 + 4;
        sparkle.style.animationDelay = `${delay}s`;
        sparkle.style.animationDuration = `${duration}s`;
        
        const randomColor = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
        sparkle.style.background = `radial-gradient(circle, ${randomColor} 0%, rgba(0,0,0,0) 70%)`;
        
        container.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, (delay + duration) * 1000);
    }
    
    for (let i = 0; i < 20; i++) {
        createSparkle();
    }
    
    setInterval(createSparkle, 300);
}
