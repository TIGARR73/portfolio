import { Project, Testimonial, Service } from './types';

export const translations = {
  en: {
    name: "Mohamed Hassan",
    role: "Front-end Developer",
    statusBadge: "Available for Projects",
    heroDesc: "Specialized in building high-performance, user-centric web interfaces. Dedicated to clean code, pixel-perfect design, and seamless digital experiences.",
    hireBtn: "Hire for Projects",
    bookBtn: "Book a Consultation",
    projectsDelivered: "Projects Delivered",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navServices: "Services",
    bookTitle: "Schedule a Session",
    hireMe: "Hire Me",
    aboutTitlePrefix: "About ",
    aboutTitleSuffix: "Mohamed Hassan",
    aboutDesc: "I am a dedicated Front-End Developer with a profound passion for crafting clean, efficient, and user-centric digital solutions. My approach combines technical precision with a keen eye for aesthetics, ensuring that every line of code contributes to a seamless user experience. I thrive on solving complex interface challenges and staying at the forefront of modern web technologies.",
    statsDelivered: "Projects Delivered",
    statsCompleted: "Projects Completed",
    statsBugs: "Complex Bugs Solved",
    reliableTitle: "Reliable",
    reliableDesc: "Consistent delivery and high standards.",
    efficientTitle: "Efficient",
    efficientDesc: "Optimized code for fast performance.",
    expertiseTitle: "Technical Expertise & ",
    expertisePrecision: "Precision",
    expertiseDesc: "I leverage a powerful stack to build scalable, high-performance interfaces. Every project is an opportunity to refine the balance between aesthetics and functionality.",
    techModern: "Modern Tech",
    techModernDesc: "React, Next.js, and TypeScript for robust applications.",
    techUiux: "UI/UX Craft",
    techUiuxDesc: "Tailwind CSS and Framer Motion for sleek aesthetics.",
    techPerf: "Performance",
    techPerfDesc: "Optimized loading and SEO-first development.",
    techResp: "Responsive",
    techRespDesc: "Flawless experiences across all device sizes.",
    projectsPrefix: "Selected ",
    projectsSuffix: "Works",
    projectsSub: "Exploring the boundary between aesthetics and utility through digital projects.",
    viewAllProjects: "View All Projects",
    servicesPrefix: "Service & ",
    servicesSuffix: "Collaboration",
    servicesSub: "Tailored digital solutions to elevate your brand's technical presence.",
    testimonialsPrefix: "Client ",
    testimonialsSuffix: "Testimonials",
    testimonialsSub: "Feedback from professionals I've had the pleasure to work with.",
    footerCopy: "© 2026 Mohamed Hassan. Built with precision.",
    toastSuccessTitle: "Booking Confirmed!",
    toastSuccessDesc: "Your consultation session has been scheduled successfully. Check your email for details.",
    close: "Close",
    details: "Details",
    keyFeatures: "Key Project Features",
    impactMetrics: "Impact Metrics",
    interactiveShell: "Interactive Simulator",
    runSimulator: "Run Simulation",
    activeProject: "Viewing Live Spec",
    simulationRunning: "Simulating system environment...",
    simulationComplete: "All local test suites passed. Performance index optimized!",
    featuresTitle: "Core Features Included",
    codePreview: "Source Architecture Preview",
    bookingFormTitle: "Book a Consultation Session",
    bookingFormSub: "Select your preferred slot and input details. I will review and send access instructions within 24 hours.",
    formFullName: "Full Name",
    formEmail: "Email Address",
    formSubject: "Consultation Type",
    formDate: "Select Date",
    formTime: "Preferred Time Slot",
    formNotes: "Brief Project Brief / Consultation Goal",
    formSubmit: "Confirm Appointment Slot",
    bookingSummary: "Booking Summary Receipt",
    appointmentConfirmed: "Confirmed Appointment!",
    yourConsultant: "Your Consultant: Mohamed Hassan",
    locationDetail: "Google Meet link will be dispatched shortly.",
    servicesSelectPlaceholder: "Choose a service level...",
    serviceOption1: "Freelance Component Engineering",
    serviceOption2: "Technical Consultation & Audit"
  },
  ar: {
    name: "محمد حسن",
    role: "مطور واجهات أمامية",
    statusBadge: "متاح للمشاريع",
    heroDesc: "متخصص في بناء واجهات ويب عالية الأداء تركز على المستخدم. ملتزم بالكود النظيف والتصميم المثالي والتجارب الرقمية السلسة والفريدة.",
    hireBtn: "التوظيف للمشاريع",
    bookBtn: "احجز استشارة",
    projectsDelivered: "مشاريع تم تسليمها",
    navHome: "الرئيسية",
    navAbout: "من أنا",
    navProjects: "مشاريعي",
    navServices: "الخدمات",
    bookTitle: "جدولة جلسة",
    hireMe: "وظفني",
    aboutTitlePrefix: "حول ",
    aboutTitleSuffix: "محمد حسن",
    aboutDesc: "أنا مطور واجهات أمامية شغوف بصياغة حلول رقمية نظيفة وفعالة ترتكز على متطلبات المستخدم. يجمع نهجي بين الدقة البرمجية والحس الفني العالي، مما يضمن أن كل سطر من الكود البرمجي يرتقي بتجربة الاستخدام. أتميز بحل المشكلات المعقدة وتوظيف أحدث ما توصلت إليه تقنيات الويب المعاصرة.",
    statsDelivered: "مشاريع منجزة",
    statsCompleted: "مشاريع مكتملة",
    statsBugs: "مشكلة برمجية معقدة تم حلها",
    reliableTitle: "موثوقية فائقة",
    reliableDesc: "التزام كامل بمواعيد التسليم وبأرقى المعايير التقنية.",
    efficientTitle: "أداء فعال",
    efficientDesc: "أكواد برمجية محسنة لتحقيق سرعة خارقة ومثالية.",
    expertiseTitle: "الخبرة التقنية و ",
    expertisePrecision: "الدقة",
    expertiseDesc: "أستعين بمجموعة من أقوى التقنيات الحديثة لبناء واجهات برمجية تدعم التوسع والأداء العالي. كل مشروع فرصة حقيقية لصقل التوازن بين جمالية التصميم وكفاءة الأداء.",
    techModern: "تقنيات حديثة",
    techModernDesc: "تطبيقات قوية مبنية على React و Next.js و TypeScript.",
    techUiux: "صناعة وتصميم واجهات",
    techUiuxDesc: "تنسيق جمالي فريد باستعمال Tailwind CSS وحركات Framer Motion.",
    techPerf: "الأداء والسرعة",
    techPerfDesc: "تحميل محسّن وتطوير موجه بالدرجة الأولى لمحركات البحث (SEO).",
    techResp: "التجاوب الكامل",
    techRespDesc: "تجربة تصفح مثالية وسلسة على مختلف مقاسات الأجهزة والشاشات.",
    projectsPrefix: "أعمال ",
    projectsSuffix: "مختارة",
    projectsSub: "استكشاف المساحة الرابطة بين اللمسة الفنية والمنفعة العملية من خلال التصاميم الرقمية.",
    viewAllProjects: "عرض جميع المشاريع",
    servicesPrefix: "الخدمات و ",
    servicesSuffix: "التعاون المشترك",
    servicesSub: "حلول رقمية مفصلة خصيصاً للارتقاء بالحضور التقني لعلامتك التجارية وشركتك.",
    testimonialsPrefix: "آراء ",
    testimonialsSuffix: "العملاء الشركاء",
    testimonialsSub: "انطباعات وتقييمات من محترفين وخبراء تشرفت بالتعاون معهم لإنجاز مشاريعهم.",
    footerCopy: "© 2026 محمد حسن. صنع بشغف ودقة متناهية.",
    toastSuccessTitle: "تم تأكيد الحجز!",
    toastSuccessDesc: "تم حجز جلسة الاستشارة بنجاح. يرجى مراجعة بريدك الإلكتروني للحصول على التفاصيل الجلسة.",
    close: "إغلاق",
    details: "التفاصيل الكاملة",
    keyFeatures: "المزايا الرئيسية للمشروع",
    impactMetrics: "مؤشرات النجاح والأثر",
    interactiveShell: "محاكي تفاعلي للموقع",
    runSimulator: "تشغيل المحاكاة البرمجية",
    activeProject: "تصفح الخصائص النشطة للنموذج",
    simulationRunning: "يتم تشغيل بيئة المحاكاة الافتراضية...",
    simulationComplete: "مرت جميع اختبارات التشغيل بنجاح! الأداء في أعلى مستوياته.",
    featuresTitle: "المزايا المضمنة في الهيكل",
    codePreview: "معاينة جزء من كود البنية الأساسية",
    bookingFormTitle: "احجز جلسة استشارة تقنية",
    bookingFormSub: "اختر موعدك المفضل وأدخل البيانات المطلوبة. وسأقوم بمراجعتها وإرسال بيانات الاجتماع بالتفصيل في أقل من 24 ساعة.",
    formFullName: "الاسم الكامل",
    formEmail: "البريد الإلكتروني",
    formSubject: "نوع خدمة الاستشارة",
    formDate: "اختر التاريخ",
    formTime: "الفترة الزمنية المفضلة",
    formNotes: "نبذة عن المشروع أو الهدف من جلسة الاستشارة",
    formSubmit: "تأكيد واستكمال الحجز",
    bookingSummary: "إيصال ملخص الحجز بنجاح",
    appointmentConfirmed: "تم تأكيد موعدك!",
    yourConsultant: "المستشار التقني: محمد حسن",
    locationDetail: "سيتم إرسال رابط الاجتماع عبر Google Meet قريباً.",
    servicesSelectPlaceholder: "اختر مستوى الخدمة المطلوبة...",
    serviceOption1: "هندسة وبناء برمجيات React مخصصة",
    serviceOption2: "استشارية تقنية وتدقيق للأداء"
  }
};

export const projectsData: Project[] = [
  {
    id: "proj1",
    titleEn: "Modern E-commerce Platform",
    titleAr: "منصة تجارة إلكترونية حديثة",
    descEn: "A high-conversion boutique storefront with seamless checkout and inventory sync.",
    descAr: "متجر فريد من نوعه عالي التحويل مع ميزات إتمام الشراء الأنيقة والمزامنة اللحظية للمخزون.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLtGuq8hIvXDs8MMoYTJSQH1KUqXF7OQYO2ux_xdo-MYR6ABS28b4pD_ckz6dUY9rKHGtAaXyn5PSx3OazMkcmcporvrVcnl5enUJq7aAZjXWmg1yBi2KCHjRAhbodoJZoZTcYTbXrMJil0cxMN-azHZkJXiaApid8IlRGgI3i_fz2KXcOwi-kAeH_OOOLEs-LsralDJQOFbPAbWqGpfQfjJVLsCEqs3lAoPnuG-xyr6Nhiq14q83QaIpg",
    tags: ["React", "Stripe", "Next.js", "Tailwind"],
    featuresEn: [
      "Stripe Elements integrations offering flawless multi-currency payments.",
      "Static generation with dynamic incremental hydration for extremely brisk loading.",
      "Real-time reactive global state to maintain item counts and coupon computations.",
      "Rich accessibility compliance adhering strictly to WCAG modern specifications."
    ],
    featuresAr: [
      "مكاملة بوابات الدفع Stripe مع دعم العملات المتعددة لتسهيل الشراء.",
      "توليد صفحات ثابتة مع تفاعل ديناميكي تدريجي لضمان التحميل الخاطف.",
      "نظام إدارة حالة شامل ولحظي لمزامنة السلة وتطبيق الكوبونات التبادلية.",
      "توافق متكامل مع معايير الوصول الفني (WCAG) لتسهيل تصفح ذوي الهمم."
    ],
    statsEn: [
      { label: "Page Speed Score", value: "99/100" },
      { label: "Conversion Lift", value: "+34%" },
      { label: "Time-to-Interactive", value: "0.8s" }
    ],
    statsAr: [
      { label: "سرعة تحميل الصفحة", value: "99/100" },
      { label: "زيادة معدل التحويل", value: "+34%" },
      { label: "زمن بدء التفاعل البشري", value: "0.8 ثانية" }
    ],
    codeSample: `// Advanced Stripe Checkout Hydration Session
const initiateSecureCheckout = async (cartItems: CartItem[]) => {
  const stripe = await getStripeClient();
  const session = await fetch("/api/checkout/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: cartItems, currency: "USD" }),
  }).then(r => r.json());

  await stripe.redirectToCheckout({ sessionId: session.id });
};`
  },
  {
    id: "proj2",
    titleEn: "Dashboard UI Kit",
    titleAr: "مجموعة واجهات لوحة القيادة",
    descEn: "Comprehensive data visualization suite for enterprise analytics and tracking.",
    descAr: "مجموعة أدوات برمجية متكاملة للرسوم البيانية وتصور البيانات لتحليلات الشركات والمؤسسات الضخمة.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLukUKMW886NWBPQFyIrMesYQVXQKRMZnGdhz8Gv-bOOPkSNpSTWK0u3Cs5wSmlyAxc9iQxgeMpGpQ4dj1kUqN4VuHjK02LvFBxBIr09zRh6km1g099p5ED5ZJezeQXwENAVNA0JP-Xmv5bi9p8lTOudcFOxTiomiVnL890MBAhUfBOXL26GpxdzPupjcLYuLj430j5JzcRyae6WaF4L00DoSDYkr5A5CeaVl0UoWNwPGmsCxMTcoBWgYKc",
    tags: ["Next.js", "Chart.js", "Tailwind", "TypeScript"],
    featuresEn: [
      "Custom responsive charting engines using vectorized canvas render configurations.",
      "Integrated secure authentication tokens with cookie-based automatic session renews.",
      "Export capabilities supporting dynamic PDF, CSV formatting on the fly.",
      "Dark mode visual styling syncing perfectly with system hardware preferences."
    ],
    featuresAr: [
      "محركات رسوم بيانية تفاعلية تستخدم حسابات متجهة متجاوبة بالكامل.",
      "مصادقة هوية آمنة ومحمية بالكامل مع تجديد تلقائي آمن للجلسات.",
      "ميزة تصدير البيانات والتقارير بصيغ ملفات CSV و PDF بشكل فوري.",
      "مظهر مرئي ليلي مميز يتكيف تلقائياً مع تفضيلات نظام التشغيل العميل."
    ],
    statsEn: [
      { label: "Active Enterprise Users", value: "14,000+" },
      { label: "Data Pipeline Delay", value: "< 250ms" },
      { label: "User Satisfaction Metric", value: "98.2%" }
    ],
    statsAr: [
      { label: "المستخدمين النشطين شهرياً", value: "14,000+" },
      { label: "معدل تأخير تدفق البيانات", value: "< 250 مللي ثانية" },
      { label: "مؤشر الرضا العام", value: "98.2%" }
    ],
    codeSample: `// Vectorized Responsive Canvas Resizing Handler
const useFitContainerSize = (canvasRef: RefObject<HTMLCanvasElement>) => {
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        adjustCanvasPixelScale(canvasRef.current, width, height);
      }
    });
    if (canvasRef.current?.parentElement) {
      observer.observe(canvasRef.current.parentElement);
    }
    return () => observer.disconnect();
  }, [canvasRef]);
};`
  },
  {
    id: "proj3",
    titleEn: "Architectural Showcase",
    titleAr: "المعرض المعماري الفاخر",
    descEn: "A minimalist portfolio designed for architects, focusing on high-fidelity imagery.",
    descAr: "بوابة فنية مصغرة وبسيطة مصممة للعقارات والمهندسين المعماريين ترتكز على تجسيد الصور بأبعادها الدقيقة والخلابة.",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLtKWDsjV7zUa-dqOA5Ye1wt7oGKoGmR0dyoOawZsUXSlRfi0OLyMw5ngAkwxufE2OFfUqfCKoxwI3Ul7Jo5dVjc2QJLUmwA_C_3ymjJpLeyz_0SdYpiDvJMzIu_kXZ_b-D9MJwIvtr6Nw5jY-Uo3JK1lEm7risGH5KVDbUHevn64BdtMULONsOApA3KbP3GOw3erX8IL9nOuKakwmYE0UoCkYbTx2uXPDuSBfEjUaFL7mk0A2SyF8aEBXo",
    tags: ["Tailwind", "Framer", "React", "motion"],
    featuresEn: [
      "Advanced motion layout transitions rendering physics-based content reveal.",
      "Optimized imagery with dynamic WebP delivery and placeholders to stop content shift.",
      "Scroll-tied animation coordinates creating beautiful focal parallax layouts.",
      "Custom spatial asset filters ensuring instantaneous gallery reshuffles."
    ],
    featuresAr: [
      "انتقالات حركية فيزيائية تضفي تأثيراً ساحراً عند تصفح وعرض عناصر المعرض.",
      "تحسين جودة الصور عبر تشفير WebP الديناميكي وتدشين صور نائبة لمنع التزحزح.",
      "تسلسل حركي معتمد على تتبع التمرير لخلق تجربة بارالاكس رائعة ومريحة.",
      "تصنيفات تفاعلية فورية تقدم تجربة تصفح سريعة ومنظمة للأعمال الهندسية."
    ],
    statsEn: [
      { label: "Average Session Duration", value: "4m 12s" },
      { label: "First Contentful Paint", value: "0.4s" },
      { label: "Interaction Fidelity Score", value: "100%" }
    ],
    statsAr: [
      { label: "متوسط فترة بقاء الزائر", value: "4 دقائق و 12 ثانية" },
      { label: "زمن رسم المحتوى الأولي", value: "0.4 ثانية" },
      { label: "مؤشر الرضا عن سلاسة الحركة", value: "100%" }
    ],
    codeSample: `// Framer Motion Keyframe Scroll Coordinate Binding
export const viewportEnterEffect = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      mass: 0.8
    }
  }
};`
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test1",
    stars: 5,
    textEn: "Mohamed's technical skills are exceptional. He turned our complex designs into a lightning-fast React application with zero issues. His reliability is unmatched.",
    textAr: "مهارات محمد التقنية استثنائية للغاية. لقد حول هياكل التصاميم المعقدة التي زوّدناه بها إلى تطبيق React فائق السرعة وبخلو تام من المشاكل. موثوقيته استثنائية وجديرة بالثناء.",
    authorEn: "Sarah J.",
    authorAr: "سارة الجاسم",
    roleEn: "Product Manager",
    roleAr: "مديرة تطوير المنتج"
  },
  {
    id: "test2",
    stars: 5,
    textEn: "Working with Mohamed was a game-changer for our startup. He solved bugs we'd been struggling with for weeks in just a couple of days. Highly recommended.",
    textAr: "التعاون مع المطور محمد غيّر قواعد اللعبة لشركتنا الناشئة. لقد حل مشكلات وأخطاء تقنية تسببت في عرقلتنا لأسابيع خلال يومين فقط. يوصى وبشدة بالعمل والتعامل معه.",
    authorEn: "Alex R.",
    authorAr: "أليكس رودريغيز",
    roleEn: "Startup Founder",
    roleAr: "المؤسس التنفيذي للشركة"
  },
  {
    id: "test3",
    stars: 5,
    textEn: "A true professional who understands both code and design. Mohamed delivered a pixel-perfect portfolio that exceeded all our expectations.",
    textAr: "محترف حقيقي يفهم العلاقة الوطيدة بين هندسة البرمجيات وفلسفة التصميم الجمالي. سلمنا محمد عملاً متكاملاً خالياً من أي عيوب وفاق توقعاتنا بكثير.",
    authorEn: "Michael T.",
    authorAr: "مايكل تومسون",
    roleEn: "Creative Director",
    roleAr: "المدير الإبداعي والفني"
  }
];

export const servicesData: Service[] = [
  {
    id: "serv1",
    badgeEn: "Available Now",
    badgeAr: "متاح للحجز الفوري",
    titleEn: "Freelance Development",
    titleAr: "بناء وتطوير البرمجيات بحرية كاملة",
    descEn: "I specialize in building bespoke websites and web applications from the ground up. Whether you have a design or need one created, I'll bring your vision to life with modern tech.",
    descAr: "متخصص في بناء وتصميم المواقع وتطبيقات الويب المخصصة من الصفر لتتناسب مع أهدافك. سواء كان لديك نموذج مسبق أو احتجت لبنائه، سأجسد فكرتك بأقوى التقنيات.",
    itemsEn: [
      "Custom React Applications",
      "Landing Page Optimization",
      "API & Headless CMS Integration"
    ],
    itemsAr: [
      "بناء وتطوير تطبيقات ويب مخصصة لبيئة React",
      "تهيئة وتحسين صفحات الهبوط ومعدلات التحويل",
      "ربط واجهات API وإدارة أنظمة المحتوى اللارأسية Headless CMS"
    ],
    ctaEn: "Hire me for your next project",
    ctaAr: "وظفني وجسّد فكرتك لمشروعك القادم",
    theme: "primary",
    icon: "rocket"
  },
  {
    id: "serv2",
    badgeEn: "Technical Expert",
    badgeAr: "دعم وخبرة تقنية حكيمة",
    titleEn: "Technical Consultation",
    titleAr: "جلسات الاستشارة والتدقيق التقني",
    descEn: "Struggling with a technical hurdle? I provide expert guidance on architectural decisions, performance audits, and modern front-end best practices to get your project back on track.",
    descAr: "هل تعاني من عقبة برمجية أو انخفاض في أداء تطبيقك؟ أقدم لك استشارات وخريطة طريق برمجية متطورة، بالإضافة إلى تدقيق كود الواجهة الأمامية وإصلاح العيوب بأسرع وقت.",
    itemsEn: [
      "Code Reviews & Refactoring",
      "Performance & Accessibility Audits",
      "Frontend Roadmap Planning"
    ],
    itemsAr: [
      "مراجعة الأكواد وإعادة هيكلتها وفق أفضل الممارسات الدولية",
      "تدقيق الجودة وإمكانية الوصول والأداء الشامل للتطبيق",
      "تخطيط وهندسة مسار عمل واجهات المستخدم المستقبلية"
    ],
    ctaEn: "Let's solve your technical challenges",
    ctaAr: "دعنا نتجاوز التحديات التقنية معاً",
    theme: "secondary",
    icon: "message"
  }
];
