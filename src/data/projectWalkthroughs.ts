import type { Locale } from "@/types/portfolio"

export interface WalkthroughScreen {
  id: string
  image: string
  tag: Record<Locale, string>
  title: Record<Locale, string>
  description: Record<Locale, string>
  highlights: Record<Locale, string[]>
}

export interface ProjectWalkthrough {
  slug: "hafiz-flow" | "fit-for-them"
  name: string
  subtitle: Record<Locale, string>
  summary: Record<Locale, string>
  badges: string[]
  screens: WalkthroughScreen[]
}

export const PROJECT_WALKTHROUGHS: Record<"hafiz-flow" | "fit-for-them", ProjectWalkthrough> = {
  "hafiz-flow": {
    slug: "hafiz-flow",
    name: "Hafiz Flow",
    subtitle: {
      en: "Quran Memorization, Prayer Times & Apple Watch Companion",
      th: "แอพฝึกอ่าน ฟังเสียง ท่องจำอัลกุรอาน & ปฏิบัติศาสนกิจประจำวัน",
    },
    summary: {
      en: "An offline-first Flutter mobile application paired with a native watchOS companion app and WidgetKit complications, crafted in an emerald-jade sanctuary theme.",
      th: "แอพพลิเคชัน Flutter แบบ Offline-first พร้อม Apple Watch Companion App และ WidgetKit ออกแบบด้วยโทนสีเขียวมรกต-หยกที่สงบและอ่านสบายตา",
    },
    badges: ["Flutter", "SQLite", "Swift / watchOS", "WidgetKit", "114 Surahs", "Offline-First"],
    screens: [
      {
        id: "home-dashboard",
        image: "/portfolio/hafiz-flow/IMG_0700.PNG",
        tag: { en: "Home", th: "หน้าหลัก" },
        title: {
          en: "Home Dashboard & Prayer Countdown",
          th: "หน้าหลัก & นับถอยหลังเวลาละหมาด",
        },
        description: {
          en: "Displays daily memorization streak, progress stats (memorized, learning, reviewing), live countdown to the next prayer time, quick-access Islamic tools, and popular Surahs.",
          th: "แสดงสถิติความต่อเนื่อง (Streak), จำนวนอายะฮ์ที่ท่องจำแล้ว/กำลังฝึก/กำลังทบทวน, เวลานับถอยหลังสู่เวลาละหมาดถัดไปแบบเรียลไทม์, เมนูทางลัด และซูเราะฮ์ยอดนิยม",
        },
        highlights: {
          en: ["Offline GPS prayer calculation", "Daily streak tracker", "5-icon quick menu"],
          th: ["คำนวณเวลาละหมาดออฟไลน์", "ตัวนับ Streak รายวัน", "เมนูทางลัด 5 หมวด"],
        },
      },
      {
        id: "jade-tasbih",
        image: "/portfolio/hafiz-flow/IMG_0701.PNG",
        tag: { en: "Tasbih", th: "ตัสเบียะฮ์" },
        title: {
          en: "Digital Jade Tasbih Counter",
          th: "ตัสเบียะฮ์ดิจิทัลสายลูกประคำหยก",
        },
        description: {
          en: "Interactive digital dhikr counter featuring a 3D jade bead chain, tap-anywhere counting, 7 dhikr presets with independent saved totals, target modes (33, 99, 100, ∞), and Arabic audio.",
          th: "ตัวนับซิกรุลลอฮ์พร้อมลูกประคำหินหยก 3 มิติ แตะที่ใดก็ได้เพื่อนับ แยกเก็บยอดรวม 7 บทซิกรุลลอฮ์ ตั้งเป้าหมายได้ (33, 99, 100, ∞) พร้อมเสียงอ่านภาษาอาหรับ",
        },
        highlights: {
          en: ["7 Dhikr categories", "Target presets (33/99/100/∞)", "Native Arabic MP3 audio"],
          th: ["7 หมวดซิกรุลลอฮ์", "ตั้งเป้า 33/99/100/∞", "เสียงอ่านอาหรับ MP3"],
        },
      },
      {
        id: "dua-library",
        image: "/portfolio/hafiz-flow/IMG_0702.PNG",
        tag: { en: "Dua", th: "ดูอาอฺ" },
        title: {
          en: "Daily Dua Library & Audio",
          th: "คลังบทดูอาอฺประจำวันพร้อมเสียงอ่าน",
        },
        description: {
          en: "Searchable collection of authentic daily supplications categorized by topic, complete with Arabic script, Rumi transliteration, Thai translation, Hadith source, and audio playback.",
          th: "รวมบทดูอาอฺประจำวันพร้อมช่องค้นหาและตัวกรองหมวดหมู่ แสดงตัวอักษรอาหรับ คำอ่านรูมี คำแปลภาษาไทย แหล่งอ้างอิงหะดีษ และปุ่มฟังเสียงอ่าน",
        },
        highlights: {
          en: ["Instant keyword search", "Arabic + Rumi + Thai", "Authentic Hadith sources"],
          th: ["ค้นหาบทดูอาอฺทันที", "อาหรับ + รูมี + ไทย", "ระบุที่มาหะดีษชัดเจน"],
        },
      },
      {
        id: "memorization-hub",
        image: "/portfolio/hafiz-flow/IMG_0703.PNG",
        tag: { en: "Memorization", th: "ท่องจำ" },
        title: {
          en: "Hafiz Memorization Progress Hub",
          th: "ศูนย์ติดตามการท่องจำอัลกุรอาน",
        },
        description: {
          en: "Tracks overall memorization progress across all 6,236 Ayahs, separates memorized, reviewing, and learning states, and links directly to Hijaiyah drills and starter Surahs.",
          th: "ติดตามความคืบหน้าการท่องจำครบทั้ง 6,236 อายะฮ์ แยกสถานะท่องจำแล้ว/กำลังทบทวน/กำลังฝึกท่อง พร้อมทางลัดฝึกอักษรฮิญาอียะฮ์และซูเราะฮ์แนะนำ",
        },
        highlights: {
          en: ["6,236 Ayahs progress bar", "3-state spaced review", "Recommended starter Surahs"],
          th: ["เกจวัด 6,236 อายะฮ์", "แยกสถานะฝึกและทบทวน", "แนะนำซูเราะฮ์เริ่มต้น"],
        },
      },
      {
        id: "surah-directory",
        image: "/portfolio/hafiz-flow/IMG_0704.PNG",
        tag: { en: "Surahs", th: "ซูเราะฮ์" },
        title: {
          en: "Complete 114 Surahs Directory",
          th: "รายชื่อซูเราะฮ์ครบทั้ง 114 ซูเราะฮ์",
        },
        description: {
          en: "Full index of all 114 Surahs with instant search by name, meaning, or number, displaying Makkiyah/Madaniyah classification, Ayah count, and Arabic calligraphy.",
          th: "รายการซูเราะฮ์ทั้งหมด 114 ซูเราะฮ์ ค้นหาได้จากชื่อ ความหมาย หรือลำดับ พร้อมป้ายกำกับมักกียะฮ์/มะดะนียะฮ์ จำนวนอายะฮ์ และอักษรอาหรับ",
        },
        highlights: {
          en: ["114 Surahs offline", "Multi-language search", "Makkiyah / Madaniyah tags"],
          th: ["ข้อมูลครบ 114 ซูเราะฮ์", "ค้นหาได้หลายภาษา", "ระบุมักกียะฮ์/มะดะนียะฮ์"],
        },
      },
      {
        id: "qibla-compass",
        image: "/portfolio/hafiz-flow/IMG_0705.PNG",
        tag: { en: "Qibla", th: "ทิศกิบลัต" },
        title: {
          en: "3D Luxury Qibla Compass",
          th: "เข็มทิศทิศกิบลัต 3 มิติ",
        },
        description: {
          en: "Real-time compass featuring a Kaaba vector needle, live turn-left/turn-right degree guidance, haptic feedback when aligned, GPS coordinates, and distance to Makkah.",
          th: "เข็มทิศแบบเรียลไทม์พร้อมไอคอนกะอ์บะฮ์ บอกองศาที่ต้องหมุนซ้าย/ขวา สั่นเตือนเมื่อตรงทิศ แสดงพิกัด GPS ปัจจุบัน และระยะทางสู่มักกะฮ์",
        },
        highlights: {
          en: ["Live turn guidance", "Haptic alignment alert", "Distance to Makkah (km)"],
          th: ["บอกองศาหมุนซ้าย/ขวา", "สั่นเตือนเมื่อตรงทิศ", "คำนวณระยะทางสู่มักกะฮ์"],
        },
      },
      {
        id: "islamic-calendar",
        image: "/portfolio/hafiz-flow/IMG_0706.PNG",
        tag: { en: "Calendar", th: "ปฏิทินอิสลาม" },
        title: {
          en: "Hijri & Buddhist Era Calendar",
          th: "ปฏิทินอิสลามเทียบปฏิทินไทย (พ.ศ.)",
        },
        description: {
          en: "Dual Hijri and Thai Buddhist Era monthly calendar highlighting Sunnah fasting days (Ayyamul Bidh, Mondays/Thursdays) and major Islamic events such as Ramadan and Eid.",
          th: "ปฏิทินรายเดือนแสดงวันที่ฮิจเราะห์คู่กับ พ.ศ. ไฮไลต์วันสุนนะฮ์ถือศีลอด (วันขาว/จันทร์-พฤหัสบดี) และวันสำคัญทางศาสนาพร้อมรายละเอียดอีเวนต์",
        },
        highlights: {
          en: ["Hijri + Thai BE sync", "Fasting day indicators", "Daily Islamic events"],
          th: ["เทียบฮิจเราะห์กับ พ.ศ.", "จุดแจ้งเตือนวันถือศีลอด", "รายละเอียดวันสำคัญ"],
        },
      },
      {
        id: "hijaiyah-grid",
        image: "/portfolio/hafiz-flow/IMG_0707.PNG",
        tag: { en: "Hijaiyah", th: "ฮิญาอียะฮ์" },
        title: {
          en: "29 Hijaiyah Letters Overview",
          th: "ตารางอักษรฮิญาอียะฮ์ครบ 29 ตัว",
        },
        description: {
          en: "Clean grid of all 29 Arabic alphabet letters from Alif to Ya with Thai and Rumi pronunciation labels, designed for beginners learning to read the Quran.",
          th: "แสดงพยัญชนะอาหรับครบทั้ง 29 ตัว ตั้งแต่อะลิฟถึงยาอฺ พร้อมคำอ่านภาษาไทยและรูมี เพื่อปูพื้นฐานการอ่านอัลกุรอานอย่างถูกต้อง",
        },
        highlights: {
          en: ["All 29 Arabic letters", "Thai & Rumi phonetics", "One-tap drill mode"],
          th: ["ครบ 29 ตัวอักษรอาหรับ", "คำอ่านไทยและรูมี", "เข้าโหมดฝึกทีละตัวได้ทันที"],
        },
      },
      {
        id: "hijaiyah-drill",
        image: "/portfolio/hafiz-flow/IMG_0708.PNG",
        tag: { en: "Practice", th: "ฝึกท่องจำ" },
        title: {
          en: "Interactive Letter Drill & Repetitions",
          th: "โหมดฝึกท่องจำอักษรพร้อมตัวนับรอบ",
        },
        description: {
          en: "Focused flashcard view for each Hijaiyah letter with real audio pronunciation, configurable repetition goals (3x, 5x, 10x), and previous/next navigation.",
          th: "หน้าฝึกทีละตัวอักษรแบบโฟกัส พร้อมปุ่มฟังเสียงอ่านจริง ตั้งเป้าหมายจำนวนรอบการท่องซ้ำ (3x, 5x, 10x) และปุ่มเลื่อนก่อนหน้า/ถัดไป",
        },
        highlights: {
          en: ["Real pronunciation audio", "3x / 5x / 10x rep goals", "Hidden memorization mode"],
          th: ["เสียงอ่านจริงของแต่ละตัว", "ตั้งรอบซ้ำ 3x / 5x / 10x", "สลับหน้าจอลื่นไหล"],
        },
      },
      {
        id: "quran-player",
        image: "/portfolio/hafiz-flow/IMG_0709.PNG",
        tag: { en: "Audio", th: "เครื่องเล่นเสียง" },
        title: {
          en: "Ayah-by-Ayah Quran Audio Player",
          th: "เครื่องเล่นเสียงอัลกุรอานรายอายะฮ์",
        },
        description: {
          en: "Synchronized Ayah pills, Arabic verse, Rumi transliteration, and Thai translation paired with background audio controls, playback speed (1.0x), and auto-shuffle next Surah.",
          th: "แสดงอายะฮ์ที่กำลังเล่นแบบซิงก์อัตโนมัติ พร้อมคำอ่านรูมีและคำแปลไทย รองรับการเล่นต่อเนื่องเบื้องหลัง ปรับความเร็ว (1.0x) และเล่นซูเราะฮ์ถัดไปอัตโนมัติ",
        },
        highlights: {
          en: ["Auto-sync Ayah pills", "Background & Lock Screen audio", "Variable playback speed"],
          th: ["เลื่อนตามอายะฮ์อัตโนมัติ", "เล่นเบื้องหลัง & Lock Screen", "ปรับความเร็วเสียงอ่านได้"],
        },
      },
      {
        id: "app-settings",
        image: "/portfolio/hafiz-flow/IMG_0710.PNG",
        tag: { en: "Settings", th: "ตั้งค่า" },
        title: {
          en: "Typography, Notifications & Localization",
          th: "ตั้งค่าขนาดอักษร การแจ้งเตือน และภาษา",
        },
        description: {
          en: "Live Arabic font size preview slider, 5-time prayer and Adhan sound notification toggles, 3-language support (Thai, English, Arabic RTL), and selectable Thai Quran translation sources.",
          th: "ปรับขนาดตัวอักษรอาหรับพร้อมตัวอย่างแบบเรียลไทม์ เปิด/ปิดแจ้งเตือนละหมาด 5 เวลาและเสียงอาซาน รองรับ 3 ภาษา (ไทย/อังกฤษ/อาหรับ) และเลือกแหล่งคำแปลมาตรฐาน",
        },
        highlights: {
          en: ["Live Arabic font slider", "Adhan notification toggles", "TH / EN / AR (RTL) support"],
          th: ["ปรับขนาดอักษรเรียลไทม์", "แจ้งเตือนละหมาด & อาซาน", "รองรับ ไทย / อังกฤษ / อาหรับ"],
        },
      },
    ],
  },
  "fit-for-them": {
    slug: "fit-for-them",
    name: "FitForThem",
    subtitle: {
      en: "Offline-First Fat Loss & Strength Training Tracker for Parents",
      th: "แอพบันทึกการลดไขมันและเวทเทรนนิ่งสำหรับคุณพ่อคุณแม่",
    },
    summary: {
      en: "Built with Flutter and local SQLite in a monochromatic minimalist aesthetic, combining Mifflin-St Jeor calorie science, 7-day moving average weight trends, and anatomical exercise guides.",
      th: "พัฒนาด้วย Flutter และ Local SQLite ในดีไซน์ Monochromatic Minimalist ผสานการคำนวณพลังงาน BMR/TDEE, กราฟแนวโน้มน้ำหนักเฉลี่ย 7 วัน และคลังท่าฝึกกายวิภาค",
    },
    badges: ["Flutter", "SQLite", "FL Chart", "Apple Health", "Offline-First", "JSON Backup"],
    screens: [
      {
        id: "family-home",
        image: "/portfolio/fit-for-them/IMG_0689.PNG",
        tag: { en: "Dashboard", th: "หน้าหลัก" },
        title: {
          en: "Family-Driven Home Dashboard",
          th: "แดชบอร์ดภารกิจฟิตเพื่อลูกรัก",
        },
        description: {
          en: "Centers around a personal family motivation card, target weight progress, 3 quick-log shortcuts (Food, Workout, Weigh-in), synced smartwatch activity (Steps, Burned kcal, Heart Rate), and remaining daily calories.",
          th: "ชูการ์ดแรงบันดาลใจเพื่อครอบครัว เป้าหมายน้ำหนัก ปุ่มลัดบันทึกอาหาร/เวท/ชั่งน้ำหนัก พร้อมซิงก์ข้อมูลก้าวเดิน แคลอรี่เผาผลาญ และชีพจรจาก Smartwatch รวมถึงงบแคลอรี่คงเหลือ",
        },
        highlights: {
          en: ["Family mission banner", "Smartwatch health sync", "1-tap quick logging"],
          th: ["การ์ดภารกิจเพื่อครอบครัว", "ซิงก์ก้าวเดิน & ชีพจร", "ปุ่มลัดบันทึกในแตะเดียว"],
        },
      },
      {
        id: "nutrition-tracker",
        image: "/portfolio/fit-for-them/IMG_0690.PNG",
        tag: { en: "Nutrition", th: "สารอาหาร" },
        title: {
          en: "Daily Calorie & Macro Budget",
          th: "ติดตามแคลอรี่และสารอาหารประจำวัน",
        },
        description: {
          en: "Tracks daily calorie budget and real-time Protein, Carbs, and Fat intake with meal filter pills (All, Breakfast, Lunch, Dinner, Snacks) and quick meal entry.",
          th: "แสดงงบพลังงานคงเหลือต่อวันพร้อมเกจวัดโปรตีน คาร์บ และไขมันแบบเรียลไทม์ มีแถบกรองตามมื้ออาหาร (ทั้งหมด/เช้า/กลางวัน/เย็น) และเพิ่มรายการอาหารได้ทันที",
        },
        highlights: {
          en: ["Color-coded P / C / F bars", "Meal filter toggle", "Daily history navigation"],
          th: ["แถบวัดโปรตีน/คาร์บ/ไขมัน", "กรองดูเฉพาะมื้ออาหาร", "ดูย้อนหลังรายวันได้"],
        },
      },
      {
        id: "workout-split",
        image: "/portfolio/fit-for-them/IMG_0691.PNG",
        tag: { en: "Workouts", th: "ตารางเวท" },
        title: {
          en: "Weekly Split, Volume & Check-In",
          th: "ตารางฝึกประจำสัปดาห์ & Volume สะสม",
        },
        description: {
          en: "Tracks total sessions and cumulative lifted volume (tons), visualizes a 7-day Push/Pull/Leg/Upper/Lower schedule with Rest days, and includes one-tap daily check-ins and live workout timing.",
          th: "สรุปจำนวนครั้งที่ฝึกและ Volume ยกสะสม (ตัน) แสดงตารางฝึก 7 วัน (Push/Pull/Leg/Upper/Lower/Rest) พร้อมปุ่มเช็กอินรายวันและทางลัดจับเวลาฝึก",
        },
        highlights: {
          en: ["Cumulative volume (tons)", "7-day split & check-in", "Cardio Runner mini-game"],
          th: ["คำนวณ Volume ยกสะสม", "ตาราง 7 วัน & เช็กอิน", "โหมดจับเวลา & คาร์ดิโอ"],
        },
      },
      {
        id: "weight-trend",
        image: "/portfolio/fit-for-them/IMG_0692.PNG",
        tag: { en: "Analytics", th: "น้ำหนัก 7 วัน" },
        title: {
          en: "Weight & 7-Day Moving Average",
          th: "กราฟน้ำหนัก & ค่าเฉลี่ยเคลื่อนที่ 7 วัน",
        },
        description: {
          en: "Compares latest weight against the 7-day moving average to smooth out daily water fluctuations, shows remaining gap to goal, and renders interactive FL Chart ranges (1M, 3M, 1Y, All).",
          th: "เปรียบเทียบน้ำหนักล่าสุดกับค่าเฉลี่ย 7 วันเพื่อตัดความแปรปรวนจากน้ำในร่างกาย แสดงระยะห่างจากเป้าหมาย พร้อมกราฟแนวโน้มเลือกช่วงเวลาได้ (1 เดือน / 3 เดือน / 1 ปี / ทั้งหมด)",
        },
        highlights: {
          en: ["7-day moving average", "Noise-free fat-loss trend", "1M / 3M / 1Y / Custom ranges"],
          th: ["คำนวณค่าเฉลี่ย 7 วันอัตโนมัติ", "เห็นแนวโน้มลดไขมันชัดเจน", "กราฟเลือกช่วงเวลาได้"],
        },
      },
      {
        id: "profile-bmr",
        image: "/portfolio/fit-for-them/IMG_0693.PNG",
        tag: { en: "Metabolism", th: "BMR & TDEE" },
        title: {
          en: "BMR, TDEE & Macro Calculator",
          th: "โปรไฟล์ & คำนวณพลังงาน BMR / TDEE",
        },
        description: {
          en: "Automatically computes Mifflin-St Jeor BMR, activity-adjusted TDEE, a safe calorie deficit target for sustainable fat loss, and optimal daily Protein, Carbs, and Fat grams.",
          th: "คำนวณอัตราการเผาผลาญพื้นฐาน (BMR), พลังงานที่ใช้จริง (TDEE), เป้าหมายแคลอรี่ลดไขมันอย่างปลอดภัยไม่เสียกล้ามเนื้อ และสัดส่วนสารอาหารเป้าหมายอัตโนมัติ",
        },
        highlights: {
          en: ["Mifflin-St Jeor BMR", "Safe calorie deficit", "Auto macro distribution"],
          th: ["คำนวณ BMR & TDEE จริง", "กำหนด Deficit ที่ปลอดภัย", "จัดสัดส่วน P/C/F อัตโนมัติ"],
        },
      },
      {
        id: "food-search",
        image: "/portfolio/fit-for-them/IMG_0694.PNG",
        tag: { en: "Food Log", th: "ค้นหาอาหาร" },
        title: {
          en: "Food Search & One-Tap Re-Log",
          th: "ค้นหาอาหาร & บันทึกซ้ำจากประวัติ",
        },
        description: {
          en: "Quickly search the food database, browse recent meal history or custom favorites, scan barcodes, and re-log frequently eaten meals with a single tap.",
          th: "ค้นหาอาหารจากคลังข้อมูล สลับดูประวัติการกินหรือรายการโปรด สแกนบาร์โค้ด และกด '+ บันทึกซ้ำ' มื้อที่กินประจำได้ทันทีพร้อมป้ายแคลอรี่และ P/C/F",
        },
        highlights: {
          en: ["1-tap meal re-logging", "History & custom foods", "Barcode scanner ready"],
          th: ["กดบันทึกซ้ำได้ในคลิกเดียว", "แยกแท็บคลัง/ประวัติ/ของฉัน", "รองรับสแกนบาร์โค้ด"],
        },
      },
      {
        id: "timer-setup",
        image: "/portfolio/fit-for-them/IMG_0695.PNG",
        tag: { en: "Activity", th: "เลือกกิจกรรม" },
        title: {
          en: "Multi-Sport Workout Timer Setup",
          th: "ตั้งค่าจับเวลาออกกำลังกาย 9 ประเภท",
        },
        description: {
          en: "Supports 9 activity modes (Weight Training, Running, Walking, Cycling, HIIT, Swimming, Yoga, Treadmill) with Live Activity, background tracking, and calorie estimation.",
          th: "รองรับการจับเวลา 9 กิจกรรม (เวทเทรนนิ่ง, วิ่ง, เดิน, ปั่นจักรยาน, HIIT, ว่ายน้ำ, โยคะ, ลู่วิ่งไฟฟ้า) พร้อมระบบ Live Activity และทำงานเบื้องหลัง",
        },
        highlights: {
          en: ["9 workout types", "Live Activity support", "Background timer"],
          th: ["9 ประเภทการออกกำลังกาย", "รองรับ Live Activity", "จับเวลาต่อเนื่องเบื้องหลัง"],
        },
      },
      {
        id: "active-timer",
        image: "/portfolio/fit-for-them/IMG_0696.PNG",
        tag: { en: "Live Timer", th: "จับเวลาสด" },
        title: {
          en: "Active Session & Inter-Set Rest Timer",
          th: "จับเวลาฝึกสด & นับถอยหลังพักระหว่างเซ็ต",
        },
        description: {
          en: "High-contrast session timer with instant rest countdown presets (30s, 60s, 90s, 120s), current set badge, and clean Pause / End / Cancel controls.",
          th: "หน้าจอจับเวลาแบบคอนทราสต์สูงอ่านง่ายระหว่างฝึก พร้อมปุ่มจับเวลาพักระหว่างเซ็ต (30, 60, 90, 120 วินาที), ตัวนับเซ็ต และปุ่มหยุดชั่วคราว/สิ้นสุด",
        },
        highlights: {
          en: ["30s / 60s / 90s / 120s rest", "High-contrast typography", "Set counter badge"],
          th: ["ปุ่มพัก 30/60/90/120 วินาที", "ตัวเลขใหญ่ชัดเจน", "แสดงลำดับเซ็ตปัจจุบัน"],
        },
      },
      {
        id: "health-backup",
        image: "/portfolio/fit-for-them/IMG_0697.PNG",
        tag: { en: "Sync & Backup", th: "ซิงก์ & สำรอง" },
        title: {
          en: "Apple Health, Smartwatch & JSON Backup",
          th: "เชื่อมต่อ Smartwatch & สำรองข้อมูล JSON",
        },
        description: {
          en: "Integrates with Apple Health, Amazfit (Zepp), and Garmin to sync steps, calories, and heart rate, while offering offline SQLite JSON export/import for effortless device migration.",
          th: "เชื่อมต่อ Apple Health, Amazfit (Zepp) และ Garmin เพื่อดึงข้อมูลสุขภาพอัตโนมัติ พร้อมระบบ Export/Import ไฟล์สำรอง .json สำหรับย้ายเครื่องโดยไม่ต้องพึ่ง Cloud",
        },
        highlights: {
          en: ["Apple Health & Zepp sync", "Offline SQLite storage", "Full .json backup/restore"],
          th: ["เชื่อม Apple Health / Zepp", "ฐานข้อมูล SQLite ในเครื่อง", "สำรองและกู้คืนไฟล์ .json"],
        },
      },
      {
        id: "exercise-library",
        image: "/portfolio/fit-for-them/IMG_0698.PNG",
        tag: { en: "Exercises", th: "คลังท่าฝึก" },
        title: {
          en: "Exercise & Muscle Filter Catalog",
          th: "คลังท่าฝึก & กรองตามกลุ่มกล้ามเนื้อ",
        },
        description: {
          en: "Searchable library of strength exercises filterable by muscle group (Chest, Back, Legs, Shoulders, Arms), showing target muscle badges and GIF demonstration availability.",
          th: "คลังท่าฝึกเวทเทรนนิ่งที่ค้นหาและกรองตามส่วนของร่างกายได้ (อก, หลัง, ขา, ไหล่, แขน) พร้อมป้ายระบุกล้ามเนื้อเป้าหมายและตัวอย่างภาพเคลื่อนไหว",
        },
        highlights: {
          en: ["Muscle group filter pills", "GIF demo indicators", "Instant exercise search"],
          th: ["กรองตามมัดกล้ามเนื้อ", "มีภาพตัวอย่างท่าฝึก", "ค้นหาชื่อท่าได้รวดเร็ว"],
        },
      },
      {
        id: "muscle-anatomy",
        image: "/portfolio/fit-for-them/IMG_0699.PNG",
        tag: { en: "Anatomy", th: "กายวิภาค" },
        title: {
          en: "Interactive Muscle Anatomy Breakdown",
          th: "แผนภาพกายวิภาค & เทคนิคการฝึก",
        },
        description: {
          en: "Interactive anatomical view with Front/Back and Male/Female toggles, highlighting primary (red) and secondary (amber) muscles worked along with proper form cues.",
          th: "แสดงแผนภาพกล้ามเนื้อแบบโต้ตอบ สลับมุมมองด้านหน้า/หลัง และชาย/หญิง ไฮไลต์กล้ามเนื้อหลัก (สีแดง) และกล้ามเนื้อรอง (สีส้ม) พร้อมคำแนะนำเทคนิคการฝึกที่ถูกต้อง",
        },
        highlights: {
          en: ["Front / Back & Gender toggle", "Primary & secondary muscles", "Step-by-step form cues"],
          th: ["สลับหน้า/หลัง & ชาย/หญิง", "แยกมัดกล้ามเนื้อหลัก/รอง", "แนะนำเทคนิคและข้อควรจำ"],
        },
      },
    ],
  },
}
