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
    contactMe: string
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
    institution: string
    degree: string
    faculty: string
    gpaLabel: string
    capstoneLabel: string
    capstone: string
    coursework: string[]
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
      contactMe: "Contact Me",
    },
    about: {
      index: "01",
      title: "About Me",
      subtitle: "A quick overview of my background, engineering mindset, and what I build.",
      bio: "Front-End Developer with 5 years of experience in building responsive and interactive web applications using modern JavaScript frameworks such as React.js and Vue.js. Dedicated to writing clean, maintainable code and delivering high-quality UI/UX through modern frameworks. Strong team player with an eye for detail and a drive for continuous improvement.",
      highlights: [
        { label: "Experience", value: "5+ Years" },
        { label: "Core Stack", value: "React · Vue · Next.js" },
        { label: "Focus", value: "Clean UI & DX" },
      ],
    },
    projects: {
      index: "02",
      title: "Projects",
      subtitle: "Selected production systems, web applications, and tools I have designed and engineered.",
      demo: "Demo",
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
      institution: "Princess of Naradhiwas University",
      degree: "Bachelor of Business Administration (B.B.A.) in Information Technology Management, Narathiwat",
      faculty: "Faculty of Management Science",
      gpaLabel: "GPA",
      capstoneLabel: "Capstone Project:",
      capstone: "E-commerce Application using Expo & Laravel",
      coursework: ["Web Programming", "Database Systems", "IT Project Management"],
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
      contactMe: "ติดต่อผม",
    },
    about: {
      index: "01",
      title: "เกี่ยวกับผม",
      subtitle: "ภาพรวมประสบการณ์ แนวคิดการทำงาน และเทคโนโลยีที่เชี่ยวชาญ",
      bio: "Front-End Developer ที่มีประสบการณ์กว่า 5 ปีในการพัฒนาเว็บแอปพลิเคชันที่รองรับทุกหน้าจอและโต้ตอบได้อย่างลื่นไหลด้วย React.js และ Vue.js ให้ความสำคัญกับการเขียนโค้ดที่สะอาด ดูแลรักษาง่าย และส่งมอบ UI/UX คุณภาพสูง ทำงานร่วมกับทีมได้ดี ใส่ใจรายละเอียด และพัฒนาตนเองอย่างต่อเนื่อง",
      highlights: [
        { label: "ประสบการณ์", value: "5+ ปี" },
        { label: "เทคโนโลยีหลัก", value: "React · Vue · Next.js" },
        { label: "จุดเน้น", value: "Clean UI & DX" },
      ],
    },
    projects: {
      index: "02",
      title: "ผลงาน",
      subtitle: "ระบบงานจริง เว็บแอปพลิเคชัน และโปรเจกต์ที่ออกแบบและพัฒนา",
      demo: "ดูตัวอย่าง",
      screenshotOf: (current, total) => `ภาพที่ ${current} จาก ${total}`,
      items: {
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
        "BodyCalc - Mini Project": {
          title: "BodyCalc - เครื่องคำนวณสุขภาพ (Mini Project)",
          description:
            "เว็บแอปสำหรับคำนวณค่าดัชนีสุขภาพสำคัญ ได้แก่ BMI, BMR และ TDEE โดยกรอกข้อมูลพื้นฐานอย่างน้ำหนัก ส่วนสูง อายุ เพศ และระดับกิจกรรม เพื่อช่วยวางแผนโภชนาการและการออกกำลังกายได้อย่างเหมาะสม",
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
        "Timesport Admin - Mini Project": {
          title: "Timesport Admin - ระบบจัดการจองรถตู้ (Mini Project)",
          description:
            "ระบบจัดการการจองที่นั่งรถตู้ออนไลน์ ช่วยให้ผู้ใช้สามารถจองที่นั่ง ตรวจสอบเวลารถออก และเช็กจำนวนที่นั่งว่างได้อย่างสะดวกและรวดเร็ว",
        },
        "SMC Admin - Mini Project": {
          title: "SMC Admin - ระบบนัดหมายคลินิก (Mini Project)",
          description:
            "ระบบบริหารจัดการตารางนัดหมายสำหรับผู้ป่วยและแพทย์ พร้อมระบบออกรายงานสรุปการนัดหมาย",
        },
        "Fruit Admin - Mini Project": {
          title: "Fruit Admin - ระบบจัดการร้านผลไม้ออนไลน์ (Mini Project)",
          description:
            "ระบบช่วยเกษตรกรและผู้ค้ารายย่อยในการจัดการสต็อกและจำหน่ายผลผลิตทางการเกษตรผ่านช่องทางออนไลน์",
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
          position: "Front-End Developer",
          location: "กรุงเทพมหานคร",
          period: "สิงหาคม 2022 – พฤษภาคม 2025",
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
          period: "กรกฎาคม 2020 – กรกฎาคม 2022",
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
          period: "สิงหาคม 2018 – ธันวาคม 2018",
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
      subtitle: "พื้นฐานการศึกษาด้านการจัดการเทคโนโลยีสารสนเทศและการพัฒนาซอฟต์แวร์",
      institution: "มหาวิทยาลัยนราธิวาสราชนครินทร์",
      degree: "บริหารธุรกิจบัณฑิต (บธ.บ.) สาขาการจัดการเทคโนโลยีสารสนเทศ, นราธิวาส",
      faculty: "คณะวิทยาการจัดการ",
      gpaLabel: "เกรดเฉลี่ย",
      capstoneLabel: "โปรเจกต์จบ:",
      capstone: "แอปพลิเคชันอีคอมเมิร์ซด้วย Expo และ Laravel",
      coursework: ["การเขียนโปรแกรมเว็บ", "ระบบฐานข้อมูล", "การบริหารโครงการไอที"],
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
