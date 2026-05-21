// ============================================================
//  data.js — NebulaForge Site Data
//  Edit this file to update ALL pages at once.
//  No need to touch HTML files for content changes.
// ============================================================

// ── COMPANY INFO ─────────────────────────────────────────────
const COMPANY = {
  name: "NebulaForge",
  tagline: {
    en: "Neural AI Platform",
    ar: "منصة الذكاء العصبي",
    fr: "Plateforme IA Neurale",
    zh: "神经AI平台"
  },
  founded: "2040",
  email: "hello@nebulaforge.ai",
  twitter: "#",
  github: "#",
  linkedin: "#"
};

// ── NAVIGATION LINKS ─────────────────────────────────────────
// href: page filename (no path needed, all pages are siblings)
const NAV_LINKS = [
  { key: "home",     href: "hero.html",     label: { en: "Home",     ar: "الرئيسية", fr: "Accueil",    zh: "首页"   } },
  { key: "about",    href: "about.html",    label: { en: "About",    ar: "من نحن",   fr: "À propos",   zh: "关于"   } },
  { key: "services", href: "services.html", label: { en: "Services", ar: "خدماتنا",  fr: "Services",   zh: "服务"   } },
  { key: "projects", href: "projects.html", label: { en: "Projects", ar: "مشاريع",   fr: "Projets",    zh: "项目"   } },
  { key: "contact",  href: "contact.html",  label: { en: "Contact",  ar: "اتصل بنا", fr: "Contact",    zh: "联系"   } }
];

// ── LANGUAGE CONFIG ──────────────────────────────────────────
// To add a language: add entry here + translate strings above
const LANGUAGES = [
  { code: "en", label: "English", flag: "🇺🇸", dir: "ltr" },
  { code: "ar", label: "العربية", flag: "🇸🇦", dir: "rtl" },
  { code: "fr", label: "Français", flag: "🇫🇷", dir: "ltr" },
  { code: "zh", label: "中文",     flag: "🇨🇳", dir: "ltr" }
];

// ── HERO CONTENT ─────────────────────────────────────────────
const HERO = {
  badge: {
    en: "Project Kano 2040 — Live",
    ar: "مشروع كانو 2040 — مباشر",
    fr: "Projet Kano 2040 — En direct",
    zh: "卡诺计划 2040 — 实时"
  },
  headline1: { en: "The Future of",    ar: "مستقبل",         fr: "L'Avenir de",   zh: "人工智能的" },
  headline2: { en: "Neural AI",        ar: "الذكاء العصبي",  fr: "l'IA Neurale",  zh: "未来" },
  headline3: { en: "Starts Here.",     ar: "يبدأ هنا.",       fr: "Commence Ici.", zh: "从这里开始。" },
  desc: {
    en: "NebulaForge is the world's first bio-neural AI platform — connecting quantum cognition, pattern synthesis, and mind-link interfaces to build intelligence beyond silicon.",
    ar: "نيبولافورج هي أول منصة ذكاء اصطناعي عصبي حيوي في العالم — تربط الإدراك الكمي وتوليف الأنماط وواجهات الارتباط الذهني لبناء ذكاء يتجاوز السيليكون.",
    fr: "NebulaForge est la première plateforme IA bio-neurale au monde — reliant cognition quantique, synthèse de patterns et interfaces mind-link pour bâtir une intelligence au-delà du silicium.",
    zh: "NebulaForge 是全球首个生物神经AI平台——连接量子认知、模式合成和意念链接接口，构建超越硅基的智能。"
  },
  btn_primary: { en: "Launch Platform", ar: "إطلاق المنصة", fr: "Lancer la Plateforme", zh: "启动平台" },
  btn_ghost:   { en: "Watch Demo ›",    ar: "شاهد العرض ›",  fr: "Voir la Démo ›",      zh: "观看演示 ›" },
  stats: [
    { num: "900%", label: { en: "Biosynth Rate",   ar: "معدل البيوسنث",     fr: "Taux Biosynth",     zh: "生物合成率"  } },
    { num: "36K",  label: { en: "Synaptic Nodes",  ar: "العقد العصبية",     fr: "Nœuds Synaptiques", zh: "突触节点"    } },
    { num: "2040", label: { en: "Neural Horizon",  ar: "أفق عصبي",          fr: "Horizon Neural",    zh: "神经地平线"  } }
  ]
};

// ── ABOUT PAGE ───────────────────────────────────────────────
const ABOUT = {
  title:    { en: "About NebulaForge",  ar: "عن نيبولافورج",   fr: "À propos de NebulaForge", zh: "关于NebulaForge" },
  subtitle: { en: "We build minds, not just models.", ar: "نبني عقولاً، لا مجرد نماذج.", fr: "Nous construisons des esprits, pas juste des modèles.", zh: "我们构建思维，而不仅仅是模型。" },
  story: {
    en: "Founded in the shadows of a quantum lab in 2038, NebulaForge was born from a single obsession: what if artificial intelligence could feel the weight of a decision the way humans do? Our team of 140 researchers, engineers, and neuroscientists work at the edge of what's possible — fusing biology, quantum physics, and machine learning into systems that don't just compute, but comprehend.",
    ar: "تأسست نيبولافورج في أعماق مختبر كمي عام 2038، وُلدت من هاجس واحد: ماذا لو استطاع الذكاء الاصطناعي أن يشعر بثقل القرار كما يشعر البشر؟ فريقنا من 140 باحثاً ومهندساً وعالم أعصاب يعمل على حافة الممكن — يدمج الأحياء والفيزياء الكمية والتعلم الآلي في أنظمة لا تحسب فحسب، بل تفهم.",
    fr: "Fondée dans l'ombre d'un laboratoire quantique en 2038, NebulaForge est née d'une obsession unique : et si l'intelligence artificielle pouvait ressentir le poids d'une décision comme les humains ? Notre équipe de 140 chercheurs, ingénieurs et neuroscientifiques travaille aux limites du possible — fusionnant biologie, physique quantique et apprentissage automatique en systèmes qui ne calculent pas seulement, mais comprennent.",
    zh: "NebulaForge于2038年在一个量子实验室的阴影中创立，诞生于一个执念：如果人工智能能像人类一样感受决策的重量会怎样？我们由140名研究人员、工程师和神经科学家组成的团队在可能性的边缘工作——将生物学、量子物理和机器学习融合成不仅计算而且理解的系统。"
  },
  // Team members — add/remove objects here
  team: [
    { name: "Dr. Aiko Tanaka",   role: { en: "Chief Neural Architect", ar: "كبيرة مهندسي الشبكة العصبية", fr: "Architecte Neurale en Chef", zh: "首席神经架构师" }, avatar: "AT" },
    { name: "Marcus Webb",       role: { en: "Quantum Systems Lead",    ar: "رئيس الأنظمة الكمية",          fr: "Lead Systèmes Quantiques",  zh: "量子系统主管"   }, avatar: "MW" },
    { name: "Leila Okonkwo",     role: { en: "Bio-Logic Director",      ar: "مديرة المنطق الحيوي",           fr: "Directrice Bio-Logique",    zh: "生物逻辑总监"   }, avatar: "LO" },
    { name: "Chen Jianming",     role: { en: "Mind-Link Engineer",      ar: "مهندس الارتباط الذهني",         fr: "Ingénieur Mind-Link",       zh: "意念链接工程师" }, avatar: "CJ" }
  ],
  values: [
    { icon: "⚛️", title: { en: "Quantum Precision",  ar: "الدقة الكمية",    fr: "Précision Quantique",  zh: "量子精度"  }, desc: { en: "Every model trained at atomic fidelity.", ar: "كل نموذج مدرب بدقة ذرية.", fr: "Chaque modèle entraîné avec une fidélité atomique.", zh: "每个模型都以原子精度训练。" } },
    { icon: "🧬", title: { en: "Bio-Inspired Design", ar: "تصميم مستوحى من الطبيعة", fr: "Design Bio-Inspiré", zh: "仿生设计" }, desc: { en: "Architectures that mirror living neural systems.", ar: "بنى تعكس الأنظمة العصبية الحية.", fr: "Architectures qui reflètent les systèmes neuronaux vivants.", zh: "镜像活体神经系统的架构。" } },
    { icon: "🔗", title: { en: "Open Synthesis",     ar: "التوليف المفتوح",  fr: "Synthèse Ouverte",     zh: "开放合成"  }, desc: { en: "Radical transparency in how our AI thinks.", ar: "شفافية جذرية في كيفية تفكير ذكائنا الاصطناعي.", fr: "Transparence radicale dans la façon dont notre IA pense.", zh: "我们的AI思维方式的彻底透明度。" } }
  ]
};

// ── SERVICES PAGE ────────────────────────────────────────────
const SERVICES = [
  {
    id: "biologic",
    icon: "🧬",
    color: "#ffd700",
    title:    { en: "Bio-Logic Engine",      ar: "محرك المنطق الحيوي",     fr: "Moteur Bio-Logique",     zh: "生物逻辑引擎"  },
    desc:     { en: "Biological neural networks that adapt and evolve in real-time, mimicking the plasticity of organic brains for unmatched learning speed.", ar: "شبكات عصبية حيوية تتكيف وتتطور في الوقت الفعلي، محاكاةً للمرونة العصبية العضوية لسرعة تعلم لا مثيل لها.", fr: "Réseaux neuronaux biologiques qui s'adaptent et évoluent en temps réel, imitant la plasticité des cerveaux organiques pour une vitesse d'apprentissage inégalée.", zh: "实时适应和进化的生物神经网络，模仿有机大脑的可塑性，实现无与伦比的学习速度。" },
    load: "65%"
  },
  {
    id: "neural",
    icon: "🕸️",
    color: "#00f5ff",
    title:    { en: "Neural Patterns",       ar: "الأنماط العصبية",         fr: "Patterns Neuraux",       zh: "神经模式"      },
    desc:     { en: "Deep pattern recognition across multi-dimensional data streams. Our systems identify signals invisible to conventional AI with 99.7% accuracy.", ar: "التعرف العميق على الأنماط عبر تدفقات البيانات متعددة الأبعاد. تحدد أنظمتنا إشارات غير مرئية للذكاء الاصطناعي التقليدي بدقة 99.7%.", fr: "Reconnaissance profonde de patterns à travers des flux de données multidimensionnels. Nos systèmes identifient des signaux invisibles à l'IA conventionnelle avec une précision de 99,7%.", zh: "跨多维数据流的深度模式识别。我们的系统以99.7%的精度识别传统AI看不见的信号。" },
    load: "72%"
  },
  {
    id: "quantum",
    icon: "⚛️",
    color: "#c77dff",
    title:    { en: "Quantum FX Core",       ar: "نواة التأثيرات الكمية",   fr: "Noyau Quantum FX",       zh: "量子FX核心"    },
    desc:     { en: "Quantum-accelerated inference pipelines that solve in milliseconds what classical supercomputers need hours for. The speed of thought, at scale.", ar: "خطوط استنتاج مسرَّعة كمياً تحل في ميلي ثانية ما تحتاجه الحواسيب العملاقة التقليدية لساعات. سرعة الفكر، على النطاق الكامل.", fr: "Pipelines d'inférence accélérés quantiquement qui résolvent en millisecondes ce que les superordinateurs classiques nécessitent des heures. La vitesse de la pensée, à grande échelle.", zh: "量子加速推理管道，在毫秒内解决传统超级计算机需要数小时的问题。思维的速度，大规模实现。" },
    load: "12%"
  },
  {
    id: "mindlink",
    icon: "🧠",
    color: "#39ff6a",
    title:    { en: "Mind-Link Interface",   ar: "واجهة الارتباط الذهني",   fr: "Interface Mind-Link",    zh: "意念链接接口"  },
    desc:     { en: "Seamless human-AI collaboration layer. Natural language, gesture, and intention recognition that dissolves the boundary between operator and machine.", ar: "طبقة تعاون سلسة بين الإنسان والذكاء الاصطناعي. التعرف على اللغة الطبيعية والإيماءات والنوايا، يذوّب الحد بين المشغل والآلة.", fr: "Couche de collaboration humain-IA transparente. Reconnaissance du langage naturel, des gestes et des intentions qui dissout la frontière entre opérateur et machine.", zh: "无缝的人机协作层。自然语言、手势和意图识别，消除操作员与机器之间的界限。" },
    load: "65%"
  }
];

// ── PROJECTS PAGE ─────────────────────────────────────────────
// ADD YOUR PROJECTS HERE — just add a new object to the array.
// The projects.html page will auto-render them, no HTML edits needed.
const PROJECTS = [
  {
    id: 1,
    title:    { en: "Corporate Site",     ar: "موقع شركة",      fr: "Site Corporate",  zh: "企业网站"   },
    category: { en: "Web Design",         ar: "تصميم مواقع",    fr: "Web Design",      zh: "网页设计"   },
    desc:     { en: "Full brand identity and web presence for a Fortune 500 AI firm.", ar: "هوية تجارية كاملة وحضور رقمي لشركة ذكاء اصطناعي.", fr: "Identité de marque complète et présence web pour une entreprise IA.", zh: "为财富500强AI公司打造完整品牌标识和网络形象。" },
    tag: "🏢", color: "#00f5ff", year: "2043"
  },
  {
    id: 2,
    title:    { en: "E-Commerce HUD",     ar: "واجهة تجارة إلكترونية", fr: "HUD E-Commerce",  zh: "电商平台"   },
    category: { en: "UI/UX",              ar: "تجربة مستخدم",    fr: "UI/UX",           zh: "界面设计"   },
    desc:     { en: "Holographic shopping interface with neural product recommendation.", ar: "واجهة تسوق هولوغرافية مع توصيات ذكية.", fr: "Interface holographique avec recommandations produits neurales.", zh: "全息购物界面，配备神经产品推荐系统。" },
    tag: "🛍️", color: "#ffd700", year: "2043"
  },
  {
    id: 3,
    title:    { en: "AI Dashboard",       ar: "لوحة تحكم AI",    fr: "Tableau de Bord IA", zh: "AI控制台"  },
    category: { en: "Dashboard",          ar: "لوحة تحكم",       fr: "Tableau de Bord", zh: "仪表板"     },
    desc:     { en: "Real-time neural monitoring dashboard with quantum data streams.", ar: "لوحة مراقبة عصبية فورية مع تدفقات بيانات كمية.", fr: "Tableau de bord de monitoring neural en temps réel.", zh: "实时神经监控仪表板，配备量子数据流。" },
    tag: "📊", color: "#c77dff", year: "2042"
  },
  {
    id: 4,
    title:    { en: "Mind-Link App",      ar: "تطبيق الارتباط الذهني", fr: "App Mind-Link",  zh: "意念链接应用" },
    category: { en: "Mobile App",         ar: "تطبيق موبايل",   fr: "Application Mobile", zh: "移动应用" },
    desc:     { en: "Direct neural interface mobile app for seamless human-AI symbiosis.", ar: "تطبيق موبايل لواجهة عصبية مباشرة للتعايش السلس مع الذكاء الاصطناعي.", fr: "Application mobile d'interface neurale directe pour une symbiose humain-IA transparente.", zh: "直接神经接口移动应用，实现无缝人机共生。" },
    tag: "🧠", color: "#39ff6a", year: "2042"
  },
  {
    id: 5,
    title:    { en: "Quantum Analytics",  ar: "تحليلات كمية",    fr: "Analytique Quantique", zh: "量子分析" },
    category: { en: "Data Science",       ar: "علوم البيانات",   fr: "Science des Données",  zh: "数据科学" },
    desc:     { en: "Petabyte-scale quantum data processing for predictive intelligence.", ar: "معالجة بيانات كمية بحجم بيتابايت للذكاء التنبؤي.", fr: "Traitement de données quantiques à l'échelle du pétaoctet pour une intelligence prédictive.", zh: "PB级量子数据处理，实现预测智能。" },
    tag: "⚛️", color: "#ff6b6b", year: "2041"
  },
  {
    id: 6,
    title:    { en: "Contract Forge",     ar: "منصة العقود",     fr: "Contract Forge",  zh: "合约锻造"   },
    category: { en: "Legal AI",           ar: "ذكاء قانوني",     fr: "IA Juridique",    zh: "法律AI"     },
    desc:     { en: "Neural contract analysis and generation platform for enterprise legal teams.", ar: "منصة تحليل وتوليد العقود العصبية لفرق قانونية المؤسسات.", fr: "Plateforme d'analyse et de génération de contrats neuraux pour équipes juridiques.", zh: "为企业法律团队提供神经合同分析和生成平台。" },
    tag: "📋", color: "#ffd700", year: "2041"
  }
];

// ── CONTACT PAGE ──────────────────────────────────────────────
const CONTACT = {
  title:    { en: "Open a Channel",    ar: "افتح قناة اتصال",    fr: "Ouvrir un Canal",   zh: "开启连接" },
  subtitle: { en: "Let's build something beyond imagination.", ar: "لنبني شيئاً يتخطى الخيال.", fr: "Construisons quelque chose au-delà de l'imaginaire.", zh: "让我们构建超越想象的东西。" },
  form: {
    name:    { en: "Full Name",    ar: "الاسم الكامل",  fr: "Nom Complet",    zh: "全名"   },
    email:   { en: "Email",        ar: "البريد الإلكتروني", fr: "Email",       zh: "邮箱"   },
    subject: { en: "Subject",      ar: "الموضوع",       fr: "Sujet",          zh: "主题"   },
    message: { en: "Message",      ar: "الرسالة",       fr: "Message",        zh: "消息"   },
    send:    { en: "Send Signal",  ar: "أرسل الإشارة",  fr: "Envoyer Signal", zh: "发送信号" }
  }
};
