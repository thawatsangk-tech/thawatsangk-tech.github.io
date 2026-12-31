/**
 * พอร์ทัลศูนย์รวมระบบเว็บแอปพลิเคชันและนวัตกรรมดิจิทัล (v2) — ครูธวัชชัย สังข์เทวฤทธิ์
 * โดเมนหลัก: https://thawatsangk-tech.github.io/
 * ครอบคลุมครบทั้ง 8 ระบบเว็บแอปพลิเคชันจาก My Drive & GitHub Pages พร้อมระบบตรวจพบโฟลเดอร์ใหม่อัตโนมัติ
 */

(function () {
  'use strict';

  const GITHUB_OWNER = 'thawatsangk-tech';
  const ROOT_DOMAIN_URL = 'https://thawatsangk-tech.github.io/';
  const CACHE_KEY = 'thawatsangk_pages_repos_v3';
  const VIEW_MODE_KEY = 'thawatsangk_portal_view_mode_v1';
  const CACHE_TTL_MS = 15 * 60 * 1000;

  const SVG_ICONS = {
    classroom:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6.5C2 5.4 2.9 4.5 4 4.5h6c1.4 0 2 .6 2 2v13c0-.8-.7-1.5-2-1.5H4c-1.1 0-2-.9-2-2v-9.5z"/><path d="M22 6.5c0-1.1-.9-2-2-2h-6c-1.4 0-2 .6-2 2v13c0-.8.7-1.5 2-1.5h6c1.1 0 2-.9 2-2v-9.5z"/></svg>',
    scout:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1.8 2.8 2.5 5.4 2 8.2 2.4-1.5 4.9-1.4 6.5.2 1.3 1.3 1.2 3.4-.3 4.6-1.4 1.1-3.5 1-5.2-.1-.1 2.4-.9 4.5-3 7.1-2.1-2.6-2.9-4.7-3-7.1-1.7 1.1-3.8 1.2-5.2.1-1.5-1.2-1.6-3.3-.3-4.6 1.6-1.6 4.1-1.7 6.5-.2-.5-2.8.2-5.4 2-8.2z"/><path d="M6.5 16.5h11"/></svg>',
    university:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 10v6"/></svg>',
    procurement:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 11h6"/><path d="M9 15h6"/></svg>',
    ledger:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',
    durian:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3"/><path d="M12 6c4.2 0 7.5 3.4 7.5 7.8 0 4.2-3.3 7.2-7.5 7.2s-7.5-3-7.5-7.2C4.5 9.4 7.8 6 12 6z"/><path d="M8.5 10.5l1.5-1.5 1.5 1.5"/><path d="M12.5 10.5L14 9l1.5 1.5"/><path d="M8.5 15l1.5-1.5 1.5 1.5"/><path d="M12.5 15L14 13.5l1.5 1.5"/></svg>',
    electric:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    personal:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
    webapp:
      '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/><path d="M8 14h8"/></svg>'
  };

  /**
   * ฐานข้อมูลระบบเว็บแอปพลิเคชันทั้ง 10 โฟลเดอร์ภายใต้ https://thawatsangk-tech.github.io/
   * (รวบรวมจากทั้ง GitHub Pages Repositories และโปรเจกต์เว็บแอปทั้งหมดใน Google Drive)
   */
  const CURATED_PROJECTS = [
    {
      slug: 'dpa-k3',
      shortName: 'เลื่อน ค.ศ.3 (DPA)',
      folderPath: '/dpa-k3/',
      driveSource: 'ทำเลื่อน คศ3 / DPA_คศ3_Assistant',
      url: ROOT_DOMAIN_URL + 'dpa-k3/',
      title: 'ศูนย์ปฏิบัติการเลื่อนวิทยฐานะ ค.ศ.3 (DPA) • ว32182',
      subtitle: 'แผน 60 นาที • 60 ตัวชี้วัดย่อย • สถิติ 36 คน • GAS • โรงเรียนบางสวรรค์วิทยาคม',
      category: 'learning',
      categoryLabel: 'วิทยฐานะ & การสอน',
      theme: 'theme-emerald',
      iconKey: 'classroom',
      description:
        'ศูนย์รวมพิมพ์เขียวระบบประเมิน DPA วิทยฐานะครูชำนาญการพิเศษ (ค.ศ.3) รายวิชา การออกแบบและเทคโนโลยี 2 (ว32182) ชั้น ม.5/2 (36 คน) ครบ 12 ตัวชี้วัด 60 ตัวชี้วัดย่อย นาฬิกาจับเวลาคิวสอน 60 นาที เครื่องคำนวณสถิติและบันทึกหลังสอน 2.1+2.2 จำลองคะแนน PA 4/ส และเชื่อม GAS DPA_คศ3_Assistant',
      features: [
        'ตารางวิเคราะห์ครบ 60 ตัวชี้วัดย่อย',
        'นาฬิกาคิวสอน 60 นาที & 8 กลุ่ม ม.5/2',
        'คำนวณสถิติ 36 คน & บันทึกหลังสอน',
        'จำลอง PA 4/ส Cap Rule & เช็ก 5 Red Flags'
      ],
      quickRoutes: [
        { label: 'คลังไฟล์ทำเลื่อน คศ3 (Drive)', url: 'https://drive.google.com/drive/folders/1b2FhK7ih3QrRZP0v2WiCdXPxY40SrHjl' },
        { label: 'เปิด GAS: DPA_คศ3_Assistant', url: 'https://script.google.com/d/1aJZj1Ufy1rkb3K1QU5GPNIqblRFJM3RZyG7dxp4UkZgvrY2FmaIZrneG/edit?usp=drivesdk' }
      ],
      updatedAt: '2026-12-31T11:55:00Z',
      keywords: 'dpa คศ3 วิทยฐานะ ชำนาญการพิเศษ ว32182 การออกแบบและเทคโนโลยี ม.5/2 60 ตัวชี้วัดย่อย gas บางสวรรค์วิทยาคม'
    },
    {
      slug: 'cms',
      legacyAliases: ['w32182-app'],
      shortName: 'จัดการเรียนรู้ CMS',
      folderPath: '/cms/',
      driveSource: '05_ระบบสอบออนไลน์_GoogleAppsScript',
      url: ROOT_DOMAIN_URL + 'cms/',
      title: 'ระบบจัดการการเรียนรู้ลักษณะคล้ายกับ Google Classroom',
      subtitle: 'ระบบจัดการเรียนรู้และวัดประเมินผลออนไลน์ (CMS) • โรงเรียนบางสวรรค์วิทยาคม',
      category: 'learning',
      categoryLabel: 'ห้องเรียน & สอบออนไลน์',
      theme: 'theme-emerald',
      iconKey: 'classroom',
      description:
        'ระบบจัดการการเรียนรู้และชั้นเรียนออนไลน์ลักษณะคล้ายกับ Google Classroom รองรับหลายรายวิชา (ว32182 / ว21282) บทเรียน-ใบงาน คลังข้อสอบอัตโนมัติ (ทดลองสอบ & สอบจริง) ตรวจข้อเขียนอัตโนมัติพร้อมระบบครูผู้สอนยืนยันคะแนน (Teacher Studio)',
      features: [
        'จัดการชั้นเรียนคล้าย Google Classroom',
        'บทเรียน ใบงาน & สลับได้หลายวิชา',
        'ทดลองสอบ & สอบจริงตรวจอัตโนมัติ',
        'โหมดครูผู้สอน (Teacher Studio)'
      ],
      quickRoutes: [],
      updatedAt: '2026-12-27T04:00:00Z',
      keywords: 'cms google classroom ระบบจัดการการเรียนรู้ ห้องเรียนออนไลน์ ว32182 ว21282 การออกแบบและเทคโนโลยี ข้อสอบ คะแนน โรงเรียนบางสวรรค์วิทยาคม'
    },
    {
      slug: 'scout-bsw-app',
      shortName: 'ลูกเสือ–เนตรนารี',
      folderPath: '/scout-bsw-app/',
      driveSource: 'ลูกเสือ / Scout_Photos_2026',
      url: ROOT_DOMAIN_URL + 'scout-bsw-app/',
      title: 'ระบบสารสนเทศกิจกรรมลูกเสือ–เนตรนารี สามัญรุ่นใหญ่',
      subtitle: 'กิจกรรมพัฒนาผู้เรียน • โรงเรียนบางสวรรค์วิทยาคม',
      category: 'learning',
      categoryLabel: 'กิจกรรมพัฒนาผู้เรียน',
      theme: 'theme-crimson',
      iconKey: 'scout',
      description:
        'พอร์ทัลหลักสูตรกิจกรรมลูกเสือ–เนตรนารี (ลูกเสือตรี โท เอก) แผนการจัดการเรียนรู้ 20 สัปดาห์ เกณฑ์การประเมินผล ผ/มผ. และระบบตรวจสอบผลการประเมินทักษะออนไลน์สำหรับนักเรียนและผู้ปกครอง',
      features: [
        'หลักสูตร 20 สัปดาห์ (ตรี-โท-เอก)',
        'เกณฑ์การประเมิน ผ / มผ.',
        'ตรวจผลทักษะออนไลน์',
        'สำหรับนักเรียนและผู้ปกครอง'
      ],
      quickRoutes: [],
      updatedAt: '2026-12-09T02:15:14Z',
      keywords: 'ลูกเสือ เนตรนารี scout bsw กิจกรรมพัฒนาผู้เรียน โรงเรียนบางสวรรค์วิทยาคม'
    },
    {
      slug: 'stou-exam',
      shortName: 'ซ้อมสอบ มสธ.',
      folderPath: '/stou-exam/',
      driveSource: 'มสธ / คู่มือและสรุปเรียน_2-2569',
      url: ROOT_DOMAIN_URL + 'stou-exam/',
      title: 'ศูนย์ซ้อมสอบจำลอง 3 ชุดวิชา & คำนวณแผนเรียนจบ 2–2.5 ปี',
      subtitle: 'นิเทศศาสตร์ มสธ. ภาค 2/2569 • ชุดวิชา 10151, 15231, 15232',
      category: 'learning',
      categoryLabel: 'คลังข้อสอบจำลอง',
      theme: 'theme-emerald',
      iconKey: 'university',
      description:
        'เว็บแอปพลิเคชันฝึกทำข้อสอบจำลองจับเวลาจริงครบ 3 ชุดวิชา (ไทยศึกษา 10151, หลักวิชาชีพนิเทศศาสตร์ 15231, แนวคิดและทฤษฎีการสื่อสาร 15232) พร้อมระบบวิเคราะห์หน่วยที่ต้องทบทวนและเครื่องคำนวณแผนเรียนจบ',
      features: [
        'ซ้อมสอบจำลอง 3 ชุดวิชา',
        'วิเคราะห์จุดอ่อนรายหน่วย',
        'คำนวณแผนเรียนจบ 2–2.5 ปี',
        'ทำงานเร็วบนเบราว์เซอร์ 100%'
      ],
      quickRoutes: [],
      updatedAt: '2026-12-10T02:35:06Z',
      keywords: 'มสธ stou ซ้อมสอบ นิเทศศาสตร์ 10151 15231 15232 ข้อสอบจำลอง แผนเรียน'
    },
    {
      slug: 'stou-webapp',
      shortName: 'เว็บแอป มสธ.',
      folderPath: '/stou-webapp/',
      driveSource: 'มสธ / WebApp (Google Apps Script)',
      url: ROOT_DOMAIN_URL + 'stou-webapp/',
      title: 'เว็บแอปการเรียน มสธ. (นิเทศศาสตร์)',
      subtitle: 'ระบบสนับสนุนการเรียน มสธ. • เชื่อมต่อ Google Apps Script',
      category: 'learning',
      categoryLabel: 'การเรียนรู้ มสธ.',
      theme: 'theme-emerald',
      iconKey: 'university',
      description:
        'หน้าเปิดใช้งานเว็บแอประบบสนับสนุนการเรียน มสธ. ที่ทำงานบน Google Apps Script โดยหน้านี้เก็บเฉพาะลิงก์สาธารณะ ไม่มีโค้ดหรือข้อมูลส่วนบุคคลบน GitHub',
      features: ['เปิดผ่านพอร์ทัลได้ทันที', 'ข้อมูลเก็บใน Google Sheets ส่วนตัว', 'มีปุ่มเปิดแบบเต็มจอ', 'รองรับมือถือ'],
      quickRoutes: [],
      updatedAt: '2026-12-27T18:00:00Z',
      keywords: 'มสธ stou webapp นิเทศศาสตร์ apps script เว็บแอป'
    },
    {
      slug: 'bsw-egp',
      shortName: 'พัสดุ BSW-EGP',
      folderPath: '/bsw-egp/',
      driveSource: '2569 / school-egp-cms',
      url: ROOT_DOMAIN_URL + 'bsw-egp/',
      title: 'ระบบบริหารงบประมาณ พัสดุ จัดซื้อจัดจ้าง และทรัพย์สิน (BSW-EGP)',
      subtitle: 'บริหารงานโรงเรียนตาม พ.ร.บ. พัสดุ 2560 • โรงเรียนบางสวรรค์วิทยาคม',
      category: 'admin',
      categoryLabel: 'บริหารงบประมาณ & พัสดุ',
      theme: 'theme-navy',
      iconKey: 'procurement',
      description:
        'ระบบบริหารงานพัสดุและงบประมาณสถานศึกษาครบ 10 ระบบย่อย ตั้งแต่คุมแผนงบประมาณ จัดซื้อจัดจ้าง (TOR/รายงานขอซื้อ) คลังวัสดุสิ้นเปลือง ทะเบียนครุภัณฑ์ อาคารสิ่งปลูกสร้าง ยืม-คืน ซ่อมบำรุง และตรวจสอบพัสดุประจำปี (โหมดสาธิตข้อมูลจำลองปลอดภัยตาม PDPA)',
      features: [
        'ครบ 10 ระบบย่อยงานพัสดุ-การเงิน',
        'อ้างอิงระเบียบ พ.ร.บ. พัสดุ 2560',
        'ทะเบียนครุภัณฑ์ & ตรวจประจำปี',
        'มีคู่มือการใช้งานฉบับสมบูรณ์'
      ],
      quickRoutes: [
        { label: 'เปิดคู่มือการใช้งานฉบับสมบูรณ์', url: ROOT_DOMAIN_URL + 'bsw-egp/manual.html' }
      ],
      updatedAt: '2026-12-21T12:56:22Z',
      keywords: 'พัสดุ bsw egp ครุภัณฑ์ งบประมาณ จัดซื้อจัดจ้าง คลังวัสดุ โรงเรียนบางสวรรค์วิทยาคม'
    },
    {
      slug: 'procurement-v8',
      shortName: 'พัสดุภาครัฐ v8.8',
      folderPath: '/procurement-v8/',
      driveSource: 'ระบบบริหารงานพัสดุ ภาครัฐ v3.0',
      url: ROOT_DOMAIN_URL + 'procurement-v8/',
      title: 'ระบบบริหารงานพัสดุภาครัฐ v8.8 (จัดซื้อจัดจ้าง & ราคากลาง ปร.)',
      subtitle: 'ระบบงานพัสดุภาครัฐอัตโนมัติ • รองรับ ว.119 และแบบ ปร. งานก่อสร้าง',
      category: 'admin',
      categoryLabel: 'ระบบพัสดุภาครัฐ',
      theme: 'theme-navy',
      iconKey: 'ledger',
      description:
        'โปรแกรมเว็บแอปจัดซื้อจัดจ้างภาครัฐแบบครบชุด รองรับทั้งจัดซื้อ/จ้างปกติ แบบ ว.119 (ตาราง 1–2) ดึงข้อมูลงบประมาณข้ามปี นำเข้าครุภัณฑ์จากไฟล์ Excel คำนวณราคากลางงานก่อสร้าง (ปร.4/ปร.5/ปร.6) และคำนวณค่าเสื่อมราคาต่อเนื่องทุกปี',
      features: [
        'จัดซื้อ/จ้างปกติ & ว.119',
        'ราคากลางงานก่อสร้าง แบบ ปร.',
        'นำเข้าครุภัณฑ์จาก Excel',
        'คำนวณค่าเสื่อมราคาต่อเนื่อง'
      ],
      quickRoutes: [],
      updatedAt: '2026-03-30T03:27:24Z',
      keywords: 'พัสดุภาครัฐ v8.8 ว119 ปร4 ปร5 ราคากลาง ครุภัณฑ์ ค่าเสื่อมราคา procurement'
    },
    {
      slug: 'durian-app',
      shortName: 'สวนทุเรียนโปร',
      folderPath: '/durian-app/',
      driveSource: '2569 / ปลูกทุเรียน',
      url: ROOT_DOMAIN_URL + 'durian-app/',
      title: 'ระบบจัดการสวนทุเรียนเชิงพาณิชย์ครบวงจร (สวนทุเรียนโปร)',
      subtitle: 'นวัตกรรมเกษตรดิจิทัล • แรกปลูกจนเก็บเกี่ยวมาตรฐาน มกษ. 3-2567',
      category: 'smartlife',
      categoryLabel: 'นวัตกรรมเกษตรอัจฉริยะ',
      theme: 'theme-brass',
      iconKey: 'durian',
      description:
        'เว็บแอปบริหารจัดการสวนทุเรียนเชิงพาณิชย์ มาพร้อมระบบดูใบเป็นหลักในการใส่ปุ๋ย 4 ระยะ (ปั้นใบใหญ่-ลำต้นกิ่งประธานใหญ่) วงจรจัดการสวน 1 ปี 8 ขั้นตอน คัดกรองปุ๋ย 11 สูตร คลังโรค-แมลง บันทึกงานถ่ายรูป และคำนวณวันตัดผล',
      features: [
        'ดูใบใส่ปุ๋ย 4 ระยะ (1 ระยะ = 1 สูตร)',
        'วงจรทุเรียน 1 ปี (8 ขั้นตอน)',
        'คลังโรค-แมลง & เทียบราคาสาร',
        'คำนวณวันตัดผล มกษ. 3-2567'
      ],
      quickRoutes: [
        { label: 'จำลองปุ๋ย-น้ำ-อายุต้น', url: ROOT_DOMAIN_URL + 'durian-app/simulator.html' },
        { label: 'ดูใบใส่ปุ๋ย & คู่มือ', url: ROOT_DOMAIN_URL + 'durian-app/?page=knowledge' },
        { label: 'คลังโรค-แมลง', url: ROOT_DOMAIN_URL + 'durian-app/?page=pests' },
        { label: 'คำนวณวันตัดผล', url: ROOT_DOMAIN_URL + 'durian-app/?page=harvest' }
      ],
      updatedAt: '2026-12-26T03:12:00Z',
      keywords: 'ทุเรียน durian เกษตร ปุ๋ย ดูใบใส่ปุ๋ย โรคทุเรียน หมอนทอง มกษ'
    },
    {
      slug: 'report-system',
      shortName: 'แจ้งเหตุไฟฟ้า',
      folderPath: '/report-system/',
      driveSource: 'Incident_Photos_KRN / แจ้งเหตุไฟดับ',
      url: ROOT_DOMAIN_URL + 'report-system/',
      title: 'ระบบแจ้งเหตุไฟฟ้าขัดข้องออนไลน์ (LINE LIFF & พิกัด GPS)',
      subtitle: 'นวัตกรรมบริการชุมชน • พื้นที่ กฟภ.คีรีรัฐนิคม',
      category: 'smartlife',
      categoryLabel: 'บริการชุมชนดิจิทัล',
      theme: 'theme-amber',
      iconKey: 'electric',
      description:
        'ระบบรับแจ้งเหตุไฟฟ้าดับ สายไฟชำรุด หรือกิ่งไม้ทับสายไฟผ่านสมาร์ตโฟน เชื่อมต่อข้อมูลผู้แจ้งผ่าน LINE LIFF SDK พร้อมดึงพิกัดภูมิศาสตร์ (GPS) จุดเกิดเหตุอัตโนมัติเพื่อความรวดเร็วในการเข้าแก้ไข',
      features: [
        'เชื่อมต่อ LINE LIFF อัตโนมัติ',
        'ดึงพิกัด GPS จุดเกิดเหตุ',
        'แจ้งไฟดับ / กิ่งไม้ทับสายไฟ',
        'ใช้งานง่ายบนสมาร์ตโฟน'
      ],
      quickRoutes: [],
      updatedAt: '2026-03-10T17:07:35Z',
      keywords: 'แจ้งเหตุไฟฟ้า ไฟดับ กฟภ คีรีรัฐนิคม line liff gps report system'
    },
    {
      slug: 'personal-os',
      shortName: 'จัดการตัวเอง OS',
      folderPath: '/personal-os/',
      driveSource: '2569 / THAWATTT',
      url: ROOT_DOMAIN_URL + 'personal-os/',
      title: 'ระบบจัดการตัวเอง (Personal Management OS)',
      subtitle: 'บริหารชีวิตและการเงินส่วนบุคคล • บันทึกส่วนตัวในเบราว์เซอร์',
      category: 'smartlife',
      categoryLabel: 'บริหารจัดการส่วนบุคคล',
      theme: 'theme-brass',
      iconKey: 'personal',
      description:
        'แดชบอร์ดบริหารจัดการชีวิตและการเงินครบวงจร ครอบคลุมตารางกิจวัตรประจำวัน บัญชีรายรับ-รายจ่าย ทะเบียนทรัพย์สิน หนี้สิน ลูกหนี้ พร้อมกราฟวิเคราะห์ความมั่งคั่งสุทธิและระบบสำรองข้อมูล JSON ส่วนตัวในเครื่อง',
      features: [
        'วิเคราะห์ความมั่งคั่งสุทธิ (Net Worth)',
        'กิจวัตร & ตารางงานประจำวัน',
        'รายรับ-รายจ่าย & กราฟแนวโน้ม',
        'สำรองข้อมูลส่วนตัว (JSON)'
      ],
      quickRoutes: [],
      updatedAt: '2026-12-19T05:32:10Z',
      keywords: 'จัดการตัวเอง personal os การเงิน รายรับรายจ่าย กิจวัตร ทรัพย์สิน หนี้สิน thawattt'
    }
  ];

  const STATE = {
    projects: CURATED_PROJECTS.slice(),
    activeCategory: 'all',
    searchQuery: '',
    viewMode: loadSavedViewMode(),
    activeModalUrl: ROOT_DOMAIN_URL,
    toastTimer: null
  };

  function loadSavedViewMode() {
    try {
      const saved = localStorage.getItem(VIEW_MODE_KEY);
      return saved === 'compact' ? 'compact' : 'card';
    } catch (e) {
      return 'card';
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatThaiDate(isoStr) {
    if (!isoStr) return 'ออนไลน์พร้อมใช้งาน';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return 'ออนไลน์พร้อมใช้งาน';
    const months = [
      'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
      'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
    ];
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + (d.getFullYear() + 543);
  }

  function showToast(message) {
    const el = document.getElementById('portalToast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    if (STATE.toastTimer) clearTimeout(STATE.toastTimer);
    STATE.toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2600);
  }

  function copyTextToClipboard(text, labelForToast) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast('คัดลอกลิงก์ ' + labelForToast + ' เรียบร้อยแล้ว');
        })
        .catch(function () {
          fallbackCopyText(text, labelForToast);
        });
      return;
    }
    fallbackCopyText(text, labelForToast);
  }

  function fallbackCopyText(text, labelForToast) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('คัดลอกลิงก์ ' + labelForToast + ' เรียบร้อยแล้ว');
    } catch (e) {
      showToast('ลิงก์: ' + text);
    }
    document.body.removeChild(ta);
  }

  /* ========================================================================
   * QR Code Modal (Projector-Ready Classroom & Workshop Sharing)
   * ======================================================================== */

  function openQrModal(title, subtitle, url) {
    const backdrop = document.getElementById('qrModalBackdrop');
    const titleEl = document.getElementById('qrModalTitle');
    const subEl = document.getElementById('qrModalSub');
    const urlEl = document.getElementById('qrModalUrlText');
    const openEl = document.getElementById('btnQrOpenLink');
    const boxEl = document.getElementById('qrCanvasContainer');
    if (!backdrop || !boxEl) return;

    STATE.activeModalUrl = url || ROOT_DOMAIN_URL;
    if (titleEl) titleEl.textContent = title || 'พอร์ทัลหลัก ครูธวัชชัย สังข์เทวฤทธิ์';
    if (subEl) subEl.textContent = subtitle || 'สแกนด้วยกล้องมือถือเพื่อเปิดเข้าใช้งานได้ทันที';
    if (urlEl) urlEl.textContent = STATE.activeModalUrl;
    if (openEl) openEl.href = STATE.activeModalUrl;

    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(STATE.activeModalUrl);
        qr.make();
        boxEl.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
      } catch (e) {
        boxEl.innerHTML = '<div style="font-size:0.85rem;color:var(--ink-muted);">พร้อมคัดลอกลิงก์ด้านล่าง</div>';
      }
    } else {
      boxEl.innerHTML = '<div style="font-size:0.85rem;color:var(--ink-muted);">คัดลอกลิงก์ด้านล่างเพื่อแชร์ทันที</div>';
    }

    backdrop.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeQrModal() {
    const backdrop = document.getElementById('qrModalBackdrop');
    if (backdrop) backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  /* ========================================================================
   * Filtering & Rendering
   * ======================================================================== */

  function getFilteredProjects() {
    const q = STATE.searchQuery.trim().toLowerCase();
    return STATE.projects.filter(function (item) {
      if (STATE.activeCategory !== 'all' && item.category !== STATE.activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.slug,
        item.shortName || '',
        item.folderPath,
        item.driveSource || '',
        item.title,
        item.subtitle,
        item.categoryLabel,
        item.description,
        item.keywords || '',
        (item.features || []).join(' ')
      ]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function updateCounters() {
    const total = STATE.projects.length;
    const learnCount = STATE.projects.filter(function (p) { return p.category === 'learning'; }).length;
    const adminCount = STATE.projects.filter(function (p) { return p.category === 'admin'; }).length;
    const lifeCount = STATE.projects.filter(function (p) { return p.category === 'smartlife'; }).length;

    const statTotal = document.getElementById('statTotalFolders');
    if (statTotal) statTotal.textContent = total + ' โฟลเดอร์ระบบ';

    const map = {
      countAll: total,
      countLearning: learnCount,
      countAdmin: adminCount,
      countSmartlife: lifeCount
    };
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.textContent = String(map[id]);
    });
  }

  function renderQuickDock() {
    const dock = document.getElementById('quickLaunchDock');
    if (!dock) return;

    dock.innerHTML =
      '<span class="quick-dock-label">เข้าด่วน 1 คลิก:</span>' +
      STATE.projects
        .map(function (proj, i) {
          const num = String(i + 1).padStart(2, '0');
          return (
            '<a class="quick-dock-item" href="' +
            escapeHtml(proj.url) +
            '" target="_blank" rel="noopener" title="' +
            escapeHtml(proj.title) +
            '">' +
            '<span class="quick-dock-num">' + num + '</span>' +
            '<span>' + escapeHtml(proj.shortName || proj.slug) + '</span>' +
            '</a>'
          );
        })
        .join('');
  }

  function renderProjectCards() {
    const grid = document.getElementById('appsGrid');
    const subtitle = document.getElementById('appsResultSummary');
    if (!grid) return;

    grid.classList.toggle('compact-mode', STATE.viewMode === 'compact');

    const filtered = getFilteredProjects();
    if (subtitle) {
      subtitle.textContent =
        filtered.length === STATE.projects.length
          ? 'แสดงครบทั้ง ' + STATE.projects.length + ' ระบบภายใต้ซับโดเมนนี้'
          : 'พบ ' + filtered.length + ' จาก ' + STATE.projects.length + ' ระบบ';
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-box" style="grid-column: 1 / -1;">' +
        '<p>ไม่พบระบบเว็บที่ตรงกับคำค้นหา "' + escapeHtml(STATE.searchQuery) + '"</p>' +
        '<button type="button" id="btnResetEmptyFilter" class="btn-icon-outline">แสดงระบบทั้งหมด</button>' +
        '</div>';
      const resetBtn = document.getElementById('btnResetEmptyFilter');
      if (resetBtn) resetBtn.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = filtered
      .map(function (proj) {
        const idx = STATE.projects.indexOf(proj) + 1;
        const numStr = String(idx).padStart(2, '0');
        const svgIcon = SVG_ICONS[proj.iconKey] || SVG_ICONS.webapp;
        const featuresHtml = (proj.features || [])
          .map(function (f) {
            return '<li class="feature-chip">' + escapeHtml(f) + '</li>';
          })
          .join('');

        const quickRoutesHtml =
          proj.quickRoutes && proj.quickRoutes.length
            ? '<div class="quick-routes">' +
              '<span class="quick-routes-label">ทางลัดเข้าหน้าย่อย:</span>' +
              proj.quickRoutes
                .map(function (qr) {
                  return (
                    '<a class="quick-route-link" href="' +
                    escapeHtml(qr.url) +
                    '" target="_blank" rel="noopener">' +
                    escapeHtml(qr.label) +
                    '</a>'
                  );
                })
                .join('') +
              '</div>'
            : '';

        return (
          '<article class="app-card" id="card-' + escapeHtml(proj.slug) + '">' +
            '<div class="card-head-block">' +
              '<div class="card-top">' +
                '<div class="emblem-wrap">' +
                  '<div class="emblem-box ' + escapeHtml(proj.theme || 'theme-emerald') + '">' +
                    svgIcon +
                  '</div>' +
                  '<span class="index-num">#' + numStr + '</span>' +
                '</div>' +
                '<div class="card-badges">' +
                  '<span class="category-tag">' + escapeHtml(proj.categoryLabel) + '</span>' +
                  '<span class="folder-badge" title="โฟลเดอร์ภายใต้ thawatsangk-tech.github.io">' + escapeHtml(proj.folderPath) + '</span>' +
                '</div>' +
              '</div>' +
              '<div style="margin-top:10px;">' +
                '<div class="card-org">' + escapeHtml(proj.subtitle) + '</div>' +
                '<h3 class="card-title">' +
                  '<a href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener">' +
                    escapeHtml(proj.title) +
                  '</a>' +
                '</h3>' +
              '</div>' +
            '</div>' +
            '<p class="card-desc">' + escapeHtml(proj.description) + '</p>' +
            (featuresHtml ? '<ul class="feature-list" aria-label="จุดเด่นของระบบ">' + featuresHtml + '</ul>' : '') +
            quickRoutesHtml +
            '<div class="card-footer">' +
              '<div class="card-actions">' +
                '<a id="btnLaunch-' + escapeHtml(proj.slug) + '" class="btn-launch" href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener">' +
                  '<span>เปิดเว็บไซต์</span>' +
                  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>' +
                '</a>' +
                '<button type="button" id="btnCopy-' + escapeHtml(proj.slug) + '" class="btn-icon-outline js-copy-btn" data-url="' + escapeHtml(proj.url) + '" data-label="' + escapeHtml(proj.folderPath) + '" title="คัดลอกลิงก์">' +
                  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
                  '<span>คัดลอก</span>' +
                '</button>' +
                '<button type="button" id="btnQr-' + escapeHtml(proj.slug) + '" class="btn-icon-outline js-qr-btn" data-url="' + escapeHtml(proj.url) + '" data-title="' + escapeHtml(proj.title) + '" data-sub="' + escapeHtml(proj.subtitle) + '" title="แสดง QR Code สำหรับสแกนเข้าเว็บ">' +
                  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M19 19h2v2h-2z"/><path d="M19 14h2v2h-2z"/><path d="M14 19h2v2h-2z"/></svg>' +
                  '<span>QR</span>' +
                '</button>' +
              '</div>' +
              '<span class="updated-stamp">อัปเดต ' + escapeHtml(formatThaiDate(proj.updatedAt)) + '</span>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    grid.querySelectorAll('.js-copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyTextToClipboard(
          btn.getAttribute('data-url') || ROOT_DOMAIN_URL,
          btn.getAttribute('data-label') || ''
        );
      });
    });

    grid.querySelectorAll('.js-qr-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openQrModal(
          btn.getAttribute('data-title') || '',
          btn.getAttribute('data-sub') || '',
          btn.getAttribute('data-url') || ROOT_DOMAIN_URL
        );
      });
    });
  }

  function renderDirectoryTable() {
    const tbody = document.getElementById('directoryTableBody');
    if (!tbody) return;

    tbody.innerHTML = STATE.projects
      .map(function (proj, idx) {
        return (
          '<tr>' +
            '<td>' + (idx + 1) + '</td>' +
            '<td><span class="dir-path">' + escapeHtml(proj.folderPath) + '</span></td>' +
            '<td><strong>' + escapeHtml(proj.title) + '</strong><br><span style="font-size:0.79rem;color:var(--ink-muted);">ต้นทาง My Drive: ' + escapeHtml(proj.driveSource || 'GitHub Pages') + '</span></td>' +
            '<td><a class="dir-url-link" href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener">' + escapeHtml(proj.url) + '</a></td>' +
            '<td><span class="status-online"><span class="status-dot-static" aria-hidden="true"></span>ออนไลน์</span></td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function syncViewModeButtons() {
    const btnCard = document.getElementById('btnViewCard');
    const btnCompact = document.getElementById('btnViewCompact');
    if (btnCard) btnCard.classList.toggle('active', STATE.viewMode === 'card');
    if (btnCompact) btnCompact.classList.toggle('active', STATE.viewMode === 'compact');
  }

  function setViewMode(mode) {
    STATE.viewMode = mode === 'compact' ? 'compact' : 'card';
    try {
      localStorage.setItem(VIEW_MODE_KEY, STATE.viewMode);
    } catch (e) {}
    syncViewModeButtons();
    renderProjectCards();
  }

  function renderAll() {
    updateCounters();
    renderQuickDock();
    syncViewModeButtons();
    renderProjectCards();
    renderDirectoryTable();
  }

  /* ========================================================================
   * Live Auto-Discovery of New GitHub Pages Repositories
   * ======================================================================== */

  function mergeGitHubRepos(repos) {
    if (!Array.isArray(repos)) return;
    const bySlug = {};
    STATE.projects.forEach(function (p) {
      bySlug[p.slug.toLowerCase()] = p;
      (p.legacyAliases || []).forEach(function (alias) {
        bySlug[String(alias).toLowerCase()] = p;
      });
    });

    let changed = false;
    repos.forEach(function (repo) {
      if (!repo || !repo.name || !repo.has_pages) return;
      const slug = String(repo.name).trim();
      if (!slug || slug.toLowerCase() === (GITHUB_OWNER + '.github.io').toLowerCase()) {
        return;
      }

      const existing = bySlug[slug.toLowerCase()];
      if (existing) {
        if (repo.pushed_at || repo.updated_at) {
          const liveDate = repo.pushed_at || repo.updated_at;
          if (liveDate > (existing.updatedAt || '')) {
            existing.updatedAt = liveDate;
            changed = true;
          }
        }
      } else {
        const newProj = {
          slug: slug,
          shortName: slug,
          folderPath: '/' + slug + '/',
          driveSource: 'GitHub Pages Repository',
          url: ROOT_DOMAIN_URL + slug + '/',
          title: repo.description ? String(repo.description) : ('ระบบเว็บแอปพลิเคชัน (' + slug + ')'),
          subtitle: 'เว็บแอปพลิเคชันภายใต้พอร์ทัล ครูธวัชชัย สังข์เทวฤทธิ์',
          category: 'smartlife',
          categoryLabel: 'เว็บแอปพลิเคชัน',
          theme: 'theme-emerald',
          iconKey: 'webapp',
          description:
            repo.description ||
            'ระบบเว็บแอปพลิเคชันที่เผยแพร่ผ่าน GitHub Pages ภายใต้โดเมน thawatsangk-tech.github.io/' + slug + '/',
          features: ['GitHub Pages', 'รองรับมือถือและคอมพิวเตอร์'],
          quickRoutes: [],
          updatedAt: repo.pushed_at || repo.updated_at || '',
          keywords: slug + ' ' + (repo.description || '')
        };
        STATE.projects.push(newProj);
        bySlug[slug.toLowerCase()] = newProj;
        changed = true;
      }
    });

    if (changed) {
      renderAll();
    }
  }

  function syncLiveGitHubPages() {
    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const parsed = JSON.parse(cachedRaw);
        if (parsed && Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
          mergeGitHubRepos(parsed.repos);
          return;
        }
      }
    } catch (e) {}

    fetch('https://api.github.com/users/' + GITHUB_OWNER + '/repos?per_page=100&sort=updated', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (repos) {
        if (!Array.isArray(repos)) return;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: repos }));
        } catch (e) {}
        mergeGitHubRepos(repos);
      })
      .catch(function () {});
  }

  /* ========================================================================
   * Event Listeners
   * ======================================================================== */

  function setCategory(cat) {
    STATE.activeCategory = cat;
    document.querySelectorAll('.filter-tab').forEach(function (btn) {
      const isMatch = btn.getAttribute('data-category') === cat;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
    renderProjectCards();
  }

  function resetFilters() {
    STATE.activeCategory = 'all';
    STATE.searchQuery = '';
    const input = document.getElementById('searchAppsInput');
    const clearBtn = document.getElementById('btnClearSearch');
    if (input) input.value = '';
    if (clearBtn) clearBtn.classList.remove('visible');
    setCategory('all');
  }

  function sharePortal() {
    const shareData = {
      title: 'พอร์ทัลระบบเว็บแอปพลิเคชัน — ครูธวัชชัย สังข์เทวฤทธิ์',
      text: 'ศูนย์รวมระบบห้องเรียนออนไลน์ งานพัสดุโรงเรียน นวัตกรรมเกษตรดิจิทัล และบริการชุมชน โดย ครูธวัชชัย สังข์เทวฤทธิ์',
      url: ROOT_DOMAIN_URL
    };
    if (navigator.share) {
      navigator.share(shareData).catch(function () {});
      return;
    }
    openQrModal(
      'พอร์ทัลหลัก ครูธวัชชัย สังข์เทวฤทธิ์',
      'สแกน QR Code หรือคัดลอกลิงก์เพื่อเปิดศูนย์รวมเว็บแอปทั้ง ' + STATE.projects.length + ' ระบบ',
      ROOT_DOMAIN_URL
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderAll();
    syncLiveGitHubPages();

    document.querySelectorAll('.filter-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setCategory(btn.getAttribute('data-category') || 'all');
      });
    });

    const btnCard = document.getElementById('btnViewCard');
    const btnCompact = document.getElementById('btnViewCompact');
    if (btnCard) btnCard.addEventListener('click', function () { setViewMode('card'); });
    if (btnCompact) btnCompact.addEventListener('click', function () { setViewMode('compact'); });

    const searchInput = document.getElementById('searchAppsInput');
    const clearBtn = document.getElementById('btnClearSearch');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        STATE.searchQuery = searchInput.value || '';
        if (clearBtn) clearBtn.classList.toggle('visible', STATE.searchQuery.trim().length > 0);
        renderProjectCards();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        STATE.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        clearBtn.classList.remove('visible');
        renderProjectCards();
      });
    }

    const btnCopyRoot = document.getElementById('btnCopyRootUrl');
    if (btnCopyRoot) {
      btnCopyRoot.addEventListener('click', function () {
        copyTextToClipboard(ROOT_DOMAIN_URL, 'thawatsangk-tech.github.io');
      });
    }

    const btnRootQr = document.getElementById('btnOpenRootQr');
    if (btnRootQr) {
      btnRootQr.addEventListener('click', function () {
        openQrModal(
          'พอร์ทัลหลัก ครูธวัชชัย สังข์เทวฤทธิ์',
          'สแกนด้วยกล้องสมาร์ตโฟนเพื่อเข้าถึงทุกระบบเว็บแอปพลิเคชัน',
          ROOT_DOMAIN_URL
        );
      });
    }

    const btnShare = document.getElementById('btnSharePortal');
    if (btnShare) btnShare.addEventListener('click', sharePortal);

    const btnQrClose = document.getElementById('btnCloseQrModal');
    if (btnQrClose) btnQrClose.addEventListener('click', closeQrModal);

    const btnQrCopy = document.getElementById('btnQrCopyLink');
    if (btnQrCopy) {
      btnQrCopy.addEventListener('click', function () {
        copyTextToClipboard(STATE.activeModalUrl, 'จากหน้าต่าง QR');
      });
    }

    const backdrop = document.getElementById('qrModalBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (ev) {
        if (ev.target === backdrop) closeQrModal();
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        if (backdrop && backdrop.classList.contains('open')) {
          closeQrModal();
          return;
        }
        if (document.activeElement === searchInput && STATE.searchQuery) {
          STATE.searchQuery = '';
          searchInput.value = '';
          if (clearBtn) clearBtn.classList.remove('visible');
          renderProjectCards();
        }
      } else if (ev.key === '/' && document.activeElement !== searchInput) {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          ev.preventDefault();
          if (searchInput) searchInput.focus();
        }
      }
    });
  });
})();
