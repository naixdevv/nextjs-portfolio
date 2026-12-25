import type { Locale } from "@/types/portfolio"

export interface LocalizedText {
  nav: Record<string, string>
  hero: {
    greeting: string
    name: string
    role: string
    location: string
    tagline: string
    downloadCv: string
    viewCv: string
    contactMe: string
  }
  cv: {
    backToPortfolio: string
    printOrSavePdf: string
    summary: string
    experience: string
    skills: string
    projects: string
    education: string
    frontend: string
    styling: string
    backendTools: string
  }
  about: {
    index: string
    title: string
    subtitle: string
    bio: string
    highlights: { label: string; value: string }[]
  }
  projects: {
    index: string
    title: string
    subtitle: string
    demo: string
    code: string
    viewScreens: string
    filters: {
      all: string
      web: string
      mobile: string
    }
    screenshotOf: (current: number, total: number) => string
    items: Record<string, { title: string; description: string }>
  }
  skills: {
    index: string
    title: string
    subtitle: string
  }
  experience: {
    index: string
    title: string
    subtitle: string
    items: {
      position: string
      location: string
      period: string
      responsibilities: string[]
    }[]
  }
  education: {
    index: string
    title: string
    subtitle: string
    items: {
      logo?: string
      institution: string
      degree: string
      faculty?: string
      period: string
      gpaLabel?: string
      gpa?: string
      capstoneLabel?: string
      capstone?: string
      coursework?: string[]
    }[]
  }
  contact: {
    index: string
    title: string
    subtitle: string
    description: string
    sendEmail: string
    copied: string
    location: string
  }
  footer: {
    builtWith: string
    backToTop: string
  }
}

const BIRTH_YEAR = 1997
const CURRENT_AGE = new Date().getFullYear() - BIRTH_YEAR

export const TRANSLATIONS: Record<Locale, LocalizedText> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Supanai",
      role: "Front-End Developer",
      location: "Bangkok, Thailand",
      tagline: "Crafting fast, accessible, and pixel-perfect web experiences with modern JavaScript frameworks.",
      downloadCv: "Download CV",
      viewCv: "View CV",
      contactMe: "Contact Me",
    },
    cv: {
      backToPortfolio: "Back to Portfolio",
      printOrSavePdf: "Print / Save PDF",
      summary: "Professional Summary",
      experience: "Work Experience",
      skills: "Technical Skills",
      projects: "Key Projects",
      education: "Education",
      frontend: "Frontend & Mobile",
      styling: "Styling & UI",
      backendTools: "Backend, Cloud & Tools",
    },
    about: {
      index: "01",
      title: "About Me",
      subtitle: "A quick overview of my background, engineering mindset, and what I build.",
      bio: "Front-End & Flutter Mobile Developer with 7 years of experience in building responsive web and cross-platform mobile applications using Flutter, React.js, and Vue.js. Dedicated to writing clean, maintainable code and delivering high-quality UI/UX through modern frameworks. Strong team player with an eye for detail and a drive for continuous improvement.",
      highlights: [
        { label: "Experience", value: "7+ Years" },
        { label: "Born / Age", value: `${BIRTH_YEAR} · ${CURRENT_AGE} yrs` },
        { label: "Core Stack", value: "Flutter · React · Vue" },
        { label: "Focus", value: "Clean UI & DX" },
      ],
    },
    projects: {
      index: "02",
      title: "Projects",
      subtitle: "Selected production systems, web applications, and tools I have designed and engineered.",
      demo: "Demo",
      code: "Code",
      viewScreens: "Explore Screens",
      filters: {
        all: "All",
        web: "Web",
        mobile: "Mobile",
      },
      screenshotOf: (current, total) => `Screenshot ${current} of ${total}`,
      items: {},
    },
    skills: {
      index: "03",
      title: "Skills & Stack",
      subtitle: "Technologies and tools I use to bring products from design to production.",
    },
    experience: {
      index: "04",
      title: "Experience",
      subtitle: "My professional journey building scalable web and mobile applications.",
      items: [],
    },
    education: {
      index: "05",
      title: "Education",
      subtitle: "Academic foundation in Information Technology Management and software engineering.",
      items: [
        {
          logo: "/file/pnu.png",
          institution: "Princess of Naradhiwas University",
          degree: "Bachelor of Business Administration (B.B.A.) in Information Technology Management, Narathiwat",
          faculty: "Faculty of Management Science",
          period: "2015 – 2019",
          gpaLabel: "GPA",
          gpa: "3.02",
          capstoneLabel: "Capstone Project:",
          capstone: "E-commerce Application using Expo & Laravel",
          coursework: ["Web Programming", "Database Systems", "IT Project Management"],
        },
        {
          institution: "Naradhiwas School",
          degree: "Junior & Senior High School (Grades 7 – 12)",
          faculty: "Mueang Narathiwat, Narathiwat",
          period: "2009 – 2015",
        },
        {
          institution: "Suansawan Wittaya School",
          degree: "Primary Education (Grades 1 – 6)",
          faculty: "Mueang Narathiwat, Narathiwat",
          period: "2003 – 2009",
        },
      ],
    },
    contact: {
      index: "06",
      title: "Contact",
      subtitle: "Open to new opportunities, collaborations, or a friendly tech chat.",
      description:
        "Whether you're looking for a Front-End Developer, have a project in mind, or simply want to connect, feel free to reach out anytime.",
      sendEmail: "Send Email",
      copied: "Copied!",
      location: "Bangkok, Thailand",
    },
    footer: {
      builtWith: "Built with Next.js & Tailwind CSS.",
      backToTop: "Back to top",
    },
  },
  th: {
    nav: {
      home: "หน้าแรก",
      about: "เกี่ยวกับ",
      projects: "ผลงาน",
      skills: "ทักษะ",
      experience: "ประสบการณ์",
      education: "การศึกษา",
      contact: "ติดต่อ",
    },
    hero: {
      greeting: "สวัสดีครับ ผม",
      name: "ศุภนัย",
      role: "Front-End Developer",
      location: "กรุงเทพมหานคร, ประเทศไทย",
      tagline: "พัฒนาเว็บแอปพลิเคชันที่รวดเร็ว ใช้งานง่าย และใส่ใจทุกรายละเอียดของ UI/UX ด้วย JavaScript Frameworks สมัยใหม่",
      downloadCv: "ดาวน์โหลด CV",
      viewCv: "ดู CV ออนไลน์",
      contactMe: "ติดต่อผม",
    },
    cv: {
      backToPortfolio: "กลับหน้า Portfolio",
      printOrSavePdf: "พิมพ์ / บันทึกเป็น PDF",
      summary: "ข้อมูลสรุป",
      experience: "ประสบการณ์ทำงาน",
      skills: "ทักษะทางเทคนิค",
      projects: "ผลงานเด่น",
      education: "ประวัติการศึกษา",
      frontend: "Frontend & Mobile",
      styling: "Styling & UI",
      backendTools: "Backend, Cloud & Tools",
    },
    about: {
      index: "01",
      title: "เกี่ยวกับผม",
      subtitle: "ภาพรวมประสบการณ์ แนวคิดการทำงาน และเทคโนโลยีที่เชี่ยวชาญ",
      bio: "Front-End & Flutter Mobile Developer ที่มีประสบการณ์กว่า 7 ปีในการพัฒนาเว็บแอปพลิเคชันและโมบายแอปพลิเคชัน (iOS/Android) ด้วย Flutter, React.js และ Vue.js ให้ความสำคัญกับการเขียนโค้ดที่สะอาด ดูแลรักษาง่าย และส่งมอบ UI/UX คุณภาพสูง ทำงานร่วมกับทีมได้ดี ใส่ใจรายละเอียด และพัฒนาตนเองอย่างต่อเนื่อง",
      highlights: [
        { label: "ประสบการณ์", value: "7+ ปี" },
        { label: "ปีเกิด / อายุ", value: `${BIRTH_YEAR + 543} · ${CURRENT_AGE} ปี` },
        { label: "เทคโนโลยีหลัก", value: "Flutter · React · Vue" },
        { label: "จุดเน้น", value: "Clean UI & DX" },
      ],
    },
    projects: {
      index: "02",
      title: "ผลงาน",
      subtitle: "ระบบงานจริง เว็บแอปพลิเคชัน และโปรเจกต์ที่ออกแบบและพัฒนา",
      demo: "ดูตัวอย่าง",
      code: "โค้ด",
      viewScreens: "ดูรายละเอียดหน้าจอ",
      filters: {
        all: "ทั้งหมด",
        web: "เว็บ",
        mobile: "โมบาย",
      },
      screenshotOf: (current, total) => `ภาพที่ ${current} จาก ${total}`,
      items: {
        "Hafiz Flow": {
          title: "Hafiz Flow (ฮาฟิซ โฟลว์)",
          description:
            "แอพพลิเคชัน Flutter แบบ Offline-first พร้อม Apple Watch Companion App & WidgetKit สำหรับการฝึกอ่าน ฟังเสียง ท่องจำอัลกุรอาน และปฏิบัติศาสนกิจประจำวัน\n- ครบ 114 ซูเราะฮ์ พร้อมภาษาไทย อังกฤษ อาหรับ และคำอ่านรูมี\n- เวลาละหมาดแบบออฟไลน์ แจ้งเตือนอาซาน และเข็มทิศกิบลัต 3 มิติ\n- เครื่องเล่นเสียงอัลกุรอานและตัสเบียะฮ์ดิจิทัล\n- รองรับ watchOS และ WidgetKit ผ่าน WatchConnectivity",
        },
        "FitForThem": {
          title: "FitForThem (ฟิตเพื่อลูก)",
          description:
            "แอพพลิเคชัน Flutter แบบ Offline-first สำหรับบันทึกการลดไขมันและเวทเทรนนิ่ง ออกแบบเพื่อคุณพ่อคุณแม่ด้วยดีไซน์ Monochromatic Minimalist (Light/Dark Mode)\n- คำนวณ BMR, TDEE, แคลอรี่ลดไขมัน และสัดส่วนสารอาหารแบบ Real-time\n- บันทึกสารอาหารรายวันและตารางเวทพร้อมคำนวณ Total Volume\n- กราฟแนวโน้มน้ำหนัก 7-Day Moving Average และบันทึกสัดส่วนร่างกาย\n- จัดเก็บข้อมูลใน SQLite พร้อม Export/Import ไฟล์สำรอง .json",
        },
        "Dealer Management System (DMS)": {
          title: "ระบบจัดการตัวแทนจำหน่ายรถยนต์ (DMS)",
          description:
            "ระบบจัดการการขายรถยนต์มือสองแบบครบวงจร ตั้งแต่การจัดการสต็อกรถ การประมูล การเปิดใช้งานประกันอะไหล่ การจดทะเบียน พ.ร.บ. การจัดไฟแนนซ์ ไปจนถึงการออกรายงานสรุปผล",
        },
        "Sneaker Shop Application - Capstone Project": {
          title: "แอปพลิเคชันร้านขายรองเท้า (โปรเจกต์จบ)",
          description:
            "แอปพลิเคชันอีคอมเมิร์ซสำหรับขายรองเท้าออนไลน์แบบครบวงจร\n- พัฒนาด้วย Expo และ Laravel\n- ระบบตะกร้าสินค้า\n- ระบบจัดการคำสั่งซื้อ\n- รองรับเก็บเงินปลายทางและชำระออนไลน์ผ่าน Omise (Developer Mode)\n- ระบบรีวิวสินค้า\n- ระบบจัดการหน้าร้านออนไลน์และรายการสินค้าสำหรับเจ้าของร้าน",
        },
        "Halal Insight": {
          title: "Halal Insight",
          description:
            "แอปพลิเคชันแนะนำสถานที่ทั่วประเทศไทย ทั้งห้องประชุม มัสยิด ร้านอาหาร และศูนย์วัฒนธรรม เพื่อช่วยให้ผู้ใช้ค้นหาและเดินทางไปยังสถานที่ที่สนใจได้สะดวกยิ่งขึ้น",
        },
        "Student Class - Mini Project": {
          title: "ระบบจัดการห้องเรียนออนไลน์ (Mini Project)",
          description:
            "ระบบสนับสนุนการเรียนการสอนในห้องเรียน รองรับการสร้างห้องเรียน ตั้งค่าคอร์สเรียน การจัดกลุ่ม การมอบหมายและส่งการบ้าน รวมถึงเครื่องมือให้คะแนนสำหรับผู้สอน",
        },
      },
    },
    skills: {
      index: "03",
      title: "ทักษะและเทคโนโลยี",
      subtitle: "เทคโนโลยีและเครื่องมือที่ใช้ในการเปลี่ยนงานออกแบบให้เป็นระบบที่ใช้งานได้จริง",
    },
    experience: {
      index: "04",
      title: "ประสบการณ์ทำงาน",
      subtitle: "เส้นทางการทำงานด้านการพัฒนาเว็บและโมบายแอปพลิเคชัน",
      items: [
        {
          position: "Flutter Mobile Developer",
          location: "เทพารักษ์, สมุทรปราการ",
          period: "8 ธันวาคม 2568 – ปัจจุบัน",
          responsibilities: [
            "พัฒนาและดูแลโมบายแอปพลิเคชันแบบ Cross-Platform (iOS และ Android) ด้วย Flutter",
            "ออกแบบและพัฒนา UI/UX ให้รองรับทุกขนาดหน้าจอ พร้อมเชื่อมต่อ RESTful APIs และระบบจัดเก็บข้อมูลในเครื่อง",
            "ทำงานร่วมกับทีมพัฒนาและฝ่ายต่างๆ เพื่อส่งมอบฟีเจอร์ใหม่และปรับปรุงประสิทธิภาพของแอปพลิเคชัน",
          ],
        },
        {
          position: "Front-End Developer",
          location: "กรุงเทพมหานคร",
          period: "สิงหาคม 2565 – พฤษภาคม 2568",
          responsibilities: [
            "แปลงงานออกแบบ UI จาก Figma เป็นโค้ด Front-End ที่แม่นยำและใช้งานได้จริง",
            "พัฒนาและดูแลระบบ CRM และ CMS ด้วย Vue.js, Nuxt.js, TailwindCSS และ PrimeVue",
            "ออกแบบและปรับการแสดงผลให้รองรับทุกขนาดหน้าจอ (Responsive Design)",
            "พัฒนาฟีเจอร์ใหม่และปรับปรุงระบบตามความต้องการของลูกค้าและทีม Product",
            "ดูแลโค้ดให้สะอาด มีโครงสร้างที่ดี และติดตามประสิทธิภาพของระบบ",
            "ทำงานร่วมกับ Product Manager, QA, Backend Developer และ UX/UI Designer อย่างใกล้ชิด",
            "ให้คำแนะนำและดูแลนักศึกษาฝึกงานในการทำงานโปรเจกต์",
          ],
        },
        {
          position: "Full-Stack Developer",
          location: "กรุงเทพมหานคร",
          period: "กรกฎาคม 2563 – กรกฎาคม 2565",
          responsibilities: [
            "พัฒนาเว็บและโมบายแอปพลิเคชันตามแบบ Figma อย่างแม่นยำและรองรับทุกหน้าจอ",
            "สร้างและดูแลแพลตฟอร์มโซเชียลมีเดียและความบันเทิงที่รองรับคอนเทนต์วิดีโอและรูปภาพ",
            "พัฒนาระบบด้วย Next.js, Expo, Laravel, Tailwind CSS, Socket.io และ Node.js",
            "พัฒนาฟีเจอร์ใหม่และปรับปรุงระบบตามความต้องการและผลตอบรับจากผู้ใช้งาน",
            "ตรวจสอบและปรับปรุง Responsive Design ให้ใช้งานได้ราบรื่นทุกอุปกรณ์",
            "ทำงานแบบ Remote 100% และประสานงานกับทีมได้อย่างมีประสิทธิภาพ",
          ],
        },
        {
          position: "Front-End Developer (สหกิจศึกษา)",
          location: "ยะลา",
          period: "สิงหาคม 2561 – ธันวาคม 2561",
          responsibilities: [
            "พัฒนาเว็บแอปพลิเคชันแบบ Responsive ด้วย React.js, Redux และ Bootstrap",
            "ออกแบบและพัฒนา UI สำหรับระบบตะกร้าสินค้า",
            "ออกแบบและพัฒนา UI สำหรับระบบจัดการคำสั่งซื้อ",
            "ออกแบบและพัฒนา UI สำหรับระบบรีวิวสินค้า",
            "ทำงานร่วมกับทีมดีไซน์อย่างใกล้ชิดเพื่อความสอดคล้องและใช้งานง่าย",
          ],
        },
      ],
    },
    education: {
      index: "05",
      title: "การศึกษา",
      subtitle: "ประวัติการศึกษาตั้งแต่ระดับประถมศึกษา มัธยมศึกษา จนถึงระดับอุดมศึกษา",
      items: [
        {
          logo: "/file/pnu.png",
          institution: "มหาวิทยาลัยนราธิวาสราชนครินทร์",
          degree: "บริหารธุรกิจบัณฑิต (บธ.บ.) สาขาการจัดการเทคโนโลยีสารสนเทศ, นราธิวาส",
          faculty: "คณะวิทยาการจัดการ",
          period: "2558 – 2562",
          gpaLabel: "เกรดเฉลี่ย",
          gpa: "3.02",
          capstoneLabel: "โปรเจกต์จบ:",
          capstone: "แอปพลิเคชันอีคอมเมิร์ซด้วย Expo และ Laravel",
          coursework: ["การเขียนโปรแกรมเว็บ", "ระบบฐานข้อมูล", "การบริหารโครงการไอที"],
        },
        {
          institution: "โรงเรียนนราธิวาส",
          degree: "มัธยมศึกษาตอนต้น และมัธยมศึกษาตอนปลาย (ม.1 – ม.6)",
          faculty: "อำเภอเมือง จังหวัดนราธิวาส",
          period: "2552 – 2558",
        },
        {
          institution: "โรงเรียนสวนสวรรค์วิทยา",
          degree: "ประถมศึกษา (ป.1 – ป.6)",
          faculty: "อำเภอเมือง จังหวัดนราธิวาส",
          period: "2546 – 2552",
        },
      ],
    },
    contact: {
      index: "06",
      title: "ติดต่อ",
      subtitle: "เปิดรับโอกาสการทำงานใหม่ๆ ความร่วมมือ หรือพูดคุยแลกเปลี่ยนด้านเทคโนโลยี",
      description:
        "หากคุณกำลังมองหา Front-End Developer มีโปรเจกต์ที่อยากร่วมพัฒนา หรือต้องการพูดคุยแลกเปลี่ยน สามารถติดต่อได้ตลอดเวลาครับ",
      sendEmail: "ส่งอีเมล",
      copied: "คัดลอกแล้ว!",
      location: "กรุงเทพมหานคร, ประเทศไทย",
    },
    footer: {
      builtWith: "พัฒนาด้วย Next.js & Tailwind CSS",
      backToTop: "กลับขึ้นด้านบน",
    },
  },
}
