export type Locale = "zh" | "en";

export type LocalizedText = Record<Locale, string>;

export type SectionSlug = "education" | "campus" | "practice" | "skills" | "about-me";

export type SectionEntry = {
  period: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  tags: LocalizedText[];
  imageSrc?: string;
  imageAlt?: LocalizedText;
};

export type ProfileSection = {
  slug: SectionSlug;
  title: LocalizedText;
  eyebrow: string;
  summary: LocalizedText;
  detail: LocalizedText;
  accent: string;
  imageHint: LocalizedText;
  imageSrc?: string;
  imageAlt?: LocalizedText;
  entries: SectionEntry[];
};

export const ui = {
  zh: {
    home: "首页",
    experience: "经历",
    skills: "技能",
    about: "评价",
    contact: "联系我",
    contactMe: "联系我",
    viewDetails: "查看详细经历",
    basics: "基本信息",
    explore: "点击查看详情",
    enter: "进入详情",
    photo: "个人照片",
    photoLater: "后续可替换头像",
    contactTitle: "联系方式",
    optional: "可选",
    backHome: "返回首页",
    sectionFile: "个人档案",
    timeline: "时间轴 / 卡片内容",
    imageSlot: "图片预留位",
    backTop: "返回顶部",
    switchLanguage: "EN",
  },
  en: {
    home: "Home",
    experience: "Experience",
    skills: "Skills",
    about: "About",
    contact: "Contact",
    contactMe: "Contact Me",
    viewDetails: "View Details",
    basics: "Basic Info",
    explore: "Explore Sections",
    enter: "Open",
    photo: "Profile Photo",
    photoLater: "Replace later",
    contactTitle: "Contact",
    optional: "Optional",
    backHome: "Back Home",
    sectionFile: "Profile File",
    timeline: "Timeline / Cards",
    imageSlot: "Image Placeholder",
    backTop: "Back to Top",
    switchLanguage: "中文",
  },
};

export const profile = {
  name: {
    zh: "朱意轩",
    en: "Yixuan Zhu",
  },
  logo: "ZYX",
  headline: {
    zh: "朱意轩",
    en: "Yixuan Zhu",
  },
  subtitle: {
    zh: "香港大学英语研究硕士 | 英语教育与跨文化传播方向",
    en: "MA English Studies at The University of Hong Kong | English Education & Intercultural Communication",
  },
  intro: {
    zh: "具备英语语言文学与英语教育背景，拥有多段中小学英语教学实践、学生组织宣传统筹和线上语言课程经验，关注课堂设计、跨文化交流与清晰表达。",
    en: "An English studies graduate student with experience in English teaching, student publicity leadership, and online language instruction, focused on classroom design, intercultural communication, and clear expression.",
  },
  photoSrc: "/profile-photo.png",
  photoHint: {
    zh: "朱意轩个人照片",
    en: "Yixuan Zhu profile photo",
  },
  photoNote: {
    zh: "已使用你提供的证件照，可后续替换为更正式或更有风格的职业照。",
    en: "Using the portrait you provided. It can be replaced later with a more formal or stylized professional photo.",
  },
  basics: [
    { label: { zh: "学校", en: "School" }, value: { zh: "香港大学", en: "The University of Hong Kong" } },
    { label: { zh: "专业", en: "Major" }, value: { zh: "英语研究（硕士）", en: "English Studies (MA)" } },
    { label: { zh: "所在地", en: "Location" }, value: { zh: "重庆", en: "Chongqing" } },
    { label: { zh: "发展方向", en: "Focus" }, value: { zh: "英语教育/跨文化传播", en: "English Education / Intercultural Communication" } },
  ],
};

export const contacts = [
  { label: { zh: "电话", en: "Phone" }, value: { zh: "18223903707", en: "+86 18223903707" }, href: "tel:18223903707" },
  { label: { zh: "邮箱", en: "Email" }, value: { zh: "yxzhu2003@163.com", en: "yxzhu2003@163.com" }, href: "mailto:yxzhu2003@163.com" },
  { label: { zh: "地址", en: "Address" }, value: { zh: "香港特别行政区九龙红磡", en: "Hung Hom, Kowloon, Hong Kong" }, href: "#contact" },
  { label: { zh: "语言方向", en: "Language Focus" }, value: { zh: "英语教学 / 语言传播", en: "English Teaching / Communication" }, href: "#sections" },
  { label: { zh: "作品集", en: "Portfolio" }, value: { zh: "可后续补充", en: "To be added" }, href: "#contact" },
];

export const sections: ProfileSection[] = [
  {
    slug: "education",
    title: { zh: "教育背景", en: "Education" },
    eyebrow: "Education",
    summary: {
      zh: "香港大学英语研究硕士在读，东北大学英语本科毕业，具备语言学、跨文化交际与英语教学基础。",
      en: "MA English Studies student at HKU and English BA graduate from Northeastern University, with foundations in linguistics, intercultural communication, and English teaching.",
    },
    detail: {
      zh: "教育经历覆盖英语研究、语言学、跨文化交际、新媒体语言传播和英语教学法，为英语教育、语言服务与国际化沟通相关方向提供扎实支撑。",
      en: "Her academic background spans English studies, linguistics, intercultural communication, new media language communication, and English pedagogy.",
    },
    accent: "from-[#f7c873] to-[#f29f67]",
    imageSrc: "/education-hero.jpg",
    imageAlt: {
      zh: "东北大学毕业照片",
      en: "Graduation photo at Northeastern University",
    },
    imageHint: {
      zh: "后续可放校园照片、毕业照、证书或课程作品。",
      en: "Add campus photos, graduation photos, certificates, or course work later.",
    },
    entries: [
      {
        period: { zh: "2025.09 - 2026.11", en: "Sep 2025 - Nov 2026" },
        title: { zh: "香港大学 | 英语研究（硕士）", en: "The University of Hong Kong | MA English Studies" },
        description: {
          zh: "主修社会语言学研究、跨文化交际学、新媒体语言学传播，持续深化语言研究、文化沟通与媒介表达能力。",
          en: "Core courses include Sociolinguistics, Intercultural Communication, and New Media Language Communication.",
        },
        tags: [
          { zh: "英语研究", en: "English Studies" },
          { zh: "社会语言学", en: "Sociolinguistics" },
          { zh: "跨文化交际", en: "Intercultural Communication" },
          { zh: "新媒体语言", en: "New Media Language" },
        ],
        imageSrc: "/hku-logo.jpg",
        imageAlt: {
          zh: "香港大学校徽",
          en: "The University of Hong Kong crest",
        },
      },
      {
        period: { zh: "2021.09 - 2025.06", en: "Sep 2021 - Jun 2025" },
        title: { zh: "东北大学 | 英语（本科）", en: "Northeastern University | BA English" },
        description: {
          zh: "绩点 3.58/4.0。主修综合英语、教学法、英汉语言对比研究、英美文学、语言学导论、跨文化交际。",
          en: "GPA: 3.58/4.0. Courses included Integrated English, Pedagogy, English-Chinese Contrastive Studies, British and American Literature, Linguistics, and Intercultural Communication.",
        },
        tags: [
          { zh: "英语本科", en: "English BA" },
          { zh: "GPA 3.58/4.0", en: "GPA 3.58/4.0" },
          { zh: "教学法", en: "Pedagogy" },
          { zh: "语言学", en: "Linguistics" },
        ],
        imageSrc: "/neu-logo.jpg",
        imageAlt: {
          zh: "东北大学校徽",
          en: "Northeastern University logo",
        },
      },
    ],
  },
  {
    slug: "campus",
    title: { zh: "在校经历", en: "Campus Experience" },
    eyebrow: "Campus",
    summary: {
      zh: "曾任东北大学学生会宣传部部长，并参与语言实践项目，积累组织统筹、文案写作和线上英语教学经验。",
      en: "Served as Publicity Department Director of the Student Union and participated in language practice, building experience in coordination, writing, and online English teaching.",
    },
    detail: {
      zh: "在校经历体现了较强的沟通协调、文书表达、多任务管理和教学材料制作能力，也与英语教育和语言传播方向高度相关。",
      en: "Campus experiences demonstrate communication, writing, multitasking, teaching material preparation, and language education potential.",
    },
    accent: "from-[#7dd3fc] to-[#6ee7b7]",
    imageHint: {
      zh: "后续可放学生会活动照片、宣传物料、课程截图或团队合影。",
      en: "Add student union photos, publicity materials, class screenshots, or team photos later.",
    },
    entries: [
      {
        period: { zh: "2023.09 - 2024.06", en: "Sep 2023 - Jun 2024" },
        title: { zh: "东北大学学生会宣传部 | 部长", en: "Publicity Department, Student Union | Director" },
        description: {
          zh: "统筹部门日常管理与跨部门协作，对接各学院学生活动；撰写活动通知、对外沟通函件和宣传文案；协调团队完成多任务并行的宣传物料制作与进度跟进。",
          en: "Managed daily department operations and cross-department collaboration, coordinated student activities, wrote notices and publicity copy, and led multitask publicity production and progress tracking.",
        },
        tags: [
          { zh: "部门管理", en: "Team Management" },
          { zh: "宣传文案", en: "Copywriting" },
          { zh: "跨部门协作", en: "Cross-team Collaboration" },
          { zh: "进度统筹", en: "Progress Tracking" },
        ],
      },
      {
        period: { zh: "2022 - 2023 暑期", en: "Summer 2022 - 2023" },
        title: { zh: "《译国译民》语言实践", en: "Language Practice Program" },
        description: {
          zh: "独立讲授线上英语课程，覆盖词汇、阅读、口语训练；协助编写教案、制作课件、设计课堂练习，并翻译《经济学人》英文文章作为教学素材。",
          en: "Delivered online English classes covering vocabulary, reading, and speaking; assisted with lesson plans, slides, classroom exercises, and translated The Economist articles for teaching materials.",
        },
        tags: [
          { zh: "线上教学", en: "Online Teaching" },
          { zh: "教案制作", en: "Lesson Planning" },
          { zh: "英文翻译", en: "Translation" },
          { zh: "课程材料", en: "Course Materials" },
        ],
      },
    ],
  },
  {
    slug: "practice",
    title: { zh: "实践经历", en: "Practice Experience" },
    eyebrow: "Practice",
    summary: {
      zh: "拥有三段中小学英语教师实习经历，覆盖小学、初中和高中英语课堂教学、辅导、教研与班级管理。",
      en: "Completed three English teaching internships across primary, junior high, and senior high school contexts.",
    },
    detail: {
      zh: "实践经历集中体现了课堂教学、教案设计、作业批改、学情反馈、公开课教研、外语角活动和家校沟通等能力。",
      en: "Practice experience includes classroom teaching, lesson design, homework feedback, teaching research, English corner activities, and parent-school communication.",
    },
    accent: "from-[#c084fc] to-[#fb7185]",
    imageHint: {
      zh: "后续可放实习证明、课堂照片、课件截图或教学活动照片。",
      en: "Add internship certificates, classroom photos, slide screenshots, or teaching activity photos later.",
    },
    entries: [
      {
        period: { zh: "2025.12 - 2026.01", en: "Dec 2025 - Jan 2026" },
        title: { zh: "重庆市巫溪县田坝镇中心小学 | 英语教师实习生", en: "Tianba Town Central Primary School, Wuxi, Chongqing | English Teacher Intern" },
        description: {
          zh: "负责小学英语课堂教学、课后辅导、作业批改与学情反馈；协助期末命题、监考、阅卷，整理学生成绩与教学档案；设计趣味课堂游戏与小组任务，提升低年级学生英语学习兴趣。",
          en: "Taught primary English classes, provided tutoring and homework feedback, supported final exam preparation and grading, organized student records, and designed classroom games and group tasks.",
        },
        tags: [
          { zh: "小学英语", en: "Primary English" },
          { zh: "课堂游戏", en: "Classroom Games" },
          { zh: "学情反馈", en: "Learning Feedback" },
        ],
      },
      {
        period: { zh: "2024.11 - 2025.01", en: "Nov 2024 - Jan 2025" },
        title: { zh: "重庆市奉节县巴蜀中学 | 英语教师实习生", en: "Bashu Middle School, Fengjie, Chongqing | English Teacher Intern" },
        description: {
          zh: "独立完成初中 / 高中英语课堂授课，设计教学目标、教案与课堂活动；参与公开课与教研活动，根据反馈调整教学节奏；组织外语角与国际文化主题活动，提升学生口语表达与跨文化意识。",
          en: "Independently taught junior and senior high school English classes, designed lesson objectives and classroom activities, joined open-class and teaching research activities, and organized English corner and international culture activities.",
        },
        tags: [
          { zh: "中学英语", en: "Secondary English" },
          { zh: "公开课", en: "Open Class" },
          { zh: "外语角", en: "English Corner" },
          { zh: "跨文化意识", en: "Intercultural Awareness" },
        ],
      },
      {
        period: { zh: "2024.06 - 2024.07", en: "Jun 2024 - Jul 2024" },
        title: { zh: "重庆市奉节县永安中学 | 英语教师实习生", en: "Yong'an Middle School, Fengjie, Chongqing | English Teacher Intern" },
        description: {
          zh: "协助班主任进行班级管理、课堂秩序维护与家校沟通；开展一对一课后辅导，帮助学生纠正发音、夯实基础语法；参与家长会组织，协助反馈学生学习情况与提升建议。",
          en: "Supported class management, classroom discipline, and parent-school communication; provided one-on-one tutoring for pronunciation and grammar; assisted parent meetings and learning feedback.",
        },
        tags: [
          { zh: "班级管理", en: "Class Management" },
          { zh: "一对一辅导", en: "One-on-one Tutoring" },
          { zh: "家校沟通", en: "Parent Communication" },
        ],
      },
    ],
  },
  {
    slug: "skills",
    title: { zh: "专业技能", en: "Professional Skills" },
    eyebrow: "Skills",
    summary: {
      zh: "具备英语专业能力、教师资格、语言证书、教学设计和办公软件能力。",
      en: "Skilled in English language education, certified teaching, language proficiency, lesson design, and office productivity tools.",
    },
    detail: {
      zh: "技能板块整合证书、教学能力、语言能力和办公工具，便于后续根据具体求职方向调整关键词。",
      en: "This section combines certificates, teaching skills, language ability, and office tools for future tailoring to target roles.",
    },
    accent: "from-[#5eead4] to-[#38bdf8]",
    imageHint: {
      zh: "后续可放专四专八、雅思、教资、普通话等证书图片。",
      en: "Add certificate images such as TEM-4, TEM-8, IELTS, teaching certificate, or Mandarin certificate later.",
    },
    entries: [
      {
        period: { zh: "资格证书", en: "Certificates" },
        title: { zh: "英语与教师资格证书", en: "English and Teaching Certificates" },
        description: {
          zh: "英语专业八级、英语专业四级、雅思 7.5 分、高中英语教师资格证、普通话二甲证书、大学英语六级、大学英语四级。",
          en: "TEM-8, TEM-4, IELTS 7.5, Senior High School English Teacher Qualification Certificate, Mandarin Level 2A, CET-6, and CET-4.",
        },
        tags: [
          { zh: "英语专八", en: "TEM-8" },
          { zh: "雅思 7.5", en: "IELTS 7.5" },
          { zh: "高中英语教资", en: "Teaching Certificate" },
          { zh: "普通话二甲", en: "Mandarin 2A" },
        ],
      },
      {
        period: { zh: "教学能力", en: "Teaching" },
        title: { zh: "中小学英语教学与课堂设计", en: "English Teaching and Classroom Design" },
        description: {
          zh: "熟悉中小学英语教学流程，熟悉教案制作、课堂活动设计，擅长口语、阅读、写作教学。",
          en: "Familiar with primary and secondary English teaching processes, lesson planning, classroom activity design, and speaking, reading, and writing instruction.",
        },
        tags: [
          { zh: "教案制作", en: "Lesson Planning" },
          { zh: "课堂活动", en: "Class Activities" },
          { zh: "口语教学", en: "Speaking" },
          { zh: "阅读写作", en: "Reading & Writing" },
        ],
      },
      {
        period: { zh: "办公技能", en: "Office Tools" },
        title: { zh: "Office、Excel、PPT 与文档整理", en: "Office, Excel, PPT, and Documentation" },
        description: {
          zh: "熟练使用 Office，具备 Excel 数据统计、PPT 课件制作和文档整理能力。",
          en: "Proficient in Office, Excel data statistics, PPT courseware production, and document organization.",
        },
        tags: [
          { zh: "Office", en: "Office" },
          { zh: "Excel 数据统计", en: "Excel Statistics" },
          { zh: "PPT 课件", en: "PPT Courseware" },
          { zh: "文档整理", en: "Documentation" },
        ],
      },
    ],
  },
  {
    slug: "about-me",
    title: { zh: "自我评价", en: "Self Evaluation" },
    eyebrow: "About Me",
    summary: {
      zh: "简历中自我评价为空，目前根据已有经历生成一版可修改的初稿。",
      en: "The original resume has no self-evaluation text, so this is a draft based on the existing experience.",
    },
    detail: {
      zh: "这部分建议后续结合你的真实求职目标继续精修，让表达更具体、更有辨识度。",
      en: "This section should be refined later based on the exact target role to make it more specific and memorable.",
    },
    accent: "from-[#fde68a] to-[#f472b6]",
    imageHint: {
      zh: "后续可放生活照、课堂活动照或个人理念短句。",
      en: "Add a personal photo, teaching activity photo, or personal motto later.",
    },
    entries: [
      {
        period: { zh: "个人关键词", en: "Keywords" },
        title: { zh: "表达清晰、认真负责、适应力强", en: "Clear communicator, responsible, and adaptable" },
        description: {
          zh: "具备英语专业学习背景和多段教学实践经历，能够将语言知识转化为课堂活动、学习反馈和跨文化交流场景中的有效表达。",
          en: "With an English academic background and multiple teaching internships, she can translate language knowledge into classroom activities, learning feedback, and effective intercultural communication.",
        },
        tags: [
          { zh: "英语教育", en: "English Education" },
          { zh: "沟通表达", en: "Communication" },
          { zh: "责任心", en: "Responsibility" },
          { zh: "持续学习", en: "Continuous Learning" },
        ],
      },
      {
        period: { zh: "职业期待", en: "Career Direction" },
        title: { zh: "希望在英语教育与语言传播方向持续成长", en: "Growing in English education and language communication" },
        description: {
          zh: "期待将语言能力、教学实践、文案写作和跨文化理解结合起来，在教育、语言服务或国际化交流相关岗位中创造价值。",
          en: "Aims to combine language proficiency, teaching practice, writing ability, and intercultural understanding to create value in education, language services, or international communication roles.",
        },
        tags: [
          { zh: "教育方向", en: "Education" },
          { zh: "语言服务", en: "Language Services" },
          { zh: "跨文化交流", en: "Intercultural Communication" },
        ],
      },
    ],
  },
];

export function getSection(slug: string) {
  return sections.find((section) => section.slug === slug);
}
