/**
 * พอร์ทัลศูนย์รวมระบบเว็บแอปพลิเคชันและนวัตกรรมดิจิทัล — ครูธวัชชัย สังข์เทวฤทธิ์
 * โดเมนหลัก: https://thawatsangk-tech.github.io/
 * รองรับการแสดงผลทั้ง 4 โฟลเดอร์ปัจจุบัน และตรวจพบโฟลเดอร์ GitHub Pages ใหม่อัตโนมัติผ่าน GitHub Public API
 */

(function () {
  'use strict';

  const GITHUB_OWNER = 'thawatsangk-tech';
  const ROOT_DOMAIN_URL = 'https://thawatsangk-tech.github.io/';
  const CACHE_KEY = 'thawatsangk_pages_repos_v1';
  const CACHE_TTL_MS = 15 * 60 * 1000; // 15 นาที

  const SVG_ICONS = {
    classroom:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6.5C2 5.4 2.9 4.5 4 4.5h6c1.4 0 2 .6 2 2v13c0-.8-.7-1.5-2-1.5H4c-1.1 0-2-.9-2-2v-9.5z"/><path d="M22 6.5c0-1.1-.9-2-2-2h-6c-1.4 0-2 .6-2 2v13c0-.8.7-1.5 2-1.5h6c1.1 0 2-.9 2-2v-9.5z"/></svg>',
    scout:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1.8 2.8 2.5 5.4 2 8.2 2.4-1.5 4.9-1.4 6.5.2 1.3 1.3 1.2 3.4-.3 4.6-1.4 1.1-3.5 1-5.2-.1-.1 2.4-.9 4.5-3 7.1-2.1-2.6-2.9-4.7-3-7.1-1.7 1.1-3.8 1.2-5.2.1-1.5-1.2-1.6-3.3-.3-4.6 1.6-1.6 4.1-1.7 6.5-.2-.5-2.8.2-5.4 2-8.2z"/><path d="M6.5 16.5h11"/></svg>',
    durian:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3"/><path d="M12 6c4.2 0 7.5 3.4 7.5 7.8 0 4.2-3.3 7.2-7.5 7.2s-7.5-3-7.5-7.2C4.5 9.4 7.8 6 12 6z"/><path d="M8.5 10.5l1.5-1.5 1.5 1.5"/><path d="M12.5 10.5L14 9l1.5 1.5"/><path d="M8.5 15l1.5-1.5 1.5 1.5"/><path d="M12.5 15L14 13.5l1.5 1.5"/></svg>',
    electric:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    webapp:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/><path d="M8 14h8"/></svg>'
  };

  /**
   * ฐานข้อมูลคัดสรรของทั้ง 4 โฟลเดอร์ภายใต้ https://thawatsangk-tech.github.io/
   */
  const CURATED_PROJECTS = [
    {
      slug: 'w32182-app',
      folderPath: '/w32182-app/',
      url: ROOT_DOMAIN_URL + 'w32182-app/',
      title: 'ระบบห้องเรียนออนไลน์และวัดประเมินผล รายวิชา ว32182',
      subtitle: 'การออกแบบและเทคโนโลยี 2 • โรงเรียนบางสวรรค์วิทยาคม',
      category: 'education',
      categoryLabel: 'การจัดการเรียนรู้',
      theme: 'theme-emerald',
      iconKey: 'classroom',
      description:
        'ระบบจัดการเรียนการสอนออนไลน์ (LMS) และระบบสอบดิจิทัล รองรับทั้งโหมดทดลองสอบเพื่อฝึกซ้อมและโหมดสอบจริง ตรวจข้อสอบปรนัย-เขียนตอบอัตโนมัติพร้อมระบบครูผู้สอนยืนยันคะแนนและ Teacher Studio',
      features: [
        'ห้องเรียนออนไลน์ ว32182',
        'ทดลองสอบ & สอบจริง',
        'ตารางคะแนนเรียลไทม์',
        'โหมดครูผู้สอน (Teacher Studio)'
      ],
      quickRoutes: [],
      updatedAt: '2026-12-08T17:59:47Z',
      keywords: 'ว32182 w32182 การออกแบบและเทคโนโลยี ห้องเรียนออนไลน์ ข้อสอบ คะแนน โรงเรียนบางสวรรค์วิทยาคม'
    },
    {
      slug: 'scout-bsw-app',
      folderPath: '/scout-bsw-app/',
      url: ROOT_DOMAIN_URL + 'scout-bsw-app/',
      title: 'ระบบสารสนเทศกิจกรรมลูกเสือ–เนตรนารี สามัญรุ่นใหญ่',
      subtitle: 'กิจกรรมพัฒนาผู้เรียน • โรงเรียนบางสวรรค์วิทยาคม',
      category: 'education',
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
      slug: 'durian-app',
      folderPath: '/durian-app/',
      url: ROOT_DOMAIN_URL + 'durian-app/',
      title: 'ระบบจัดการสวนทุเรียนเชิงพาณิชย์ครบวงจร',
      subtitle: 'นวัตกรรมเกษตรดิจิทัล • แรกปลูกจนเก็บเกี่ยวมาตรฐาน มกษ. 3-2567',
      category: 'innovation',
      categoryLabel: 'นวัตกรรมเกษตรดิจิทัล',
      theme: 'theme-brass',
      iconKey: 'durian',
      description:
        'เว็บแอปพลิเคชันบริหารจัดการสวนทุเรียนเชิงพาณิชย์ มาพร้อมเครื่องมือดูใบใส่ปุ๋ย 4 ระยะ (ปั้นใบใหญ่-กิ่งประธานใหญ่) วงจรจัดการสวน 1 ปี 8 ขั้นตอน คัดกรองปุ๋ย 11 สูตร คลังโรค-แมลง บันทึกงานถ่ายรูป และคำนวณวันตัดผล',
      features: [
        'ดูใบใส่ปุ๋ย 4 ระยะ',
        'วงจรทุเรียน 1 ปี (8 ขั้นตอน)',
        'คลังโรค-แมลง & เทียบราคาสาร',
        'คำนวณวันตัดผล มกษ. 3-2567'
      ],
      quickRoutes: [
        { label: 'ดูใบใส่ปุ๋ย & คู่มือ', url: ROOT_DOMAIN_URL + 'durian-app/?page=knowledge' },
        { label: 'คลังโรค-แมลง', url: ROOT_DOMAIN_URL + 'durian-app/?page=pests' },
        { label: 'คำนวณวันตัดผล', url: ROOT_DOMAIN_URL + 'durian-app/?page=harvest' },
        { label: 'บันทึกงานสวน', url: ROOT_DOMAIN_URL + 'durian-app/?page=logs' }
      ],
      updatedAt: '2026-12-26T03:12:00Z',
      keywords: 'ทุเรียน durian เกษตร ปุ๋ย ดูใบใส่ปุ๋ย โรคทุเรียน หมอนทอง มกษ'
    },
    {
      slug: 'report-system',
      folderPath: '/report-system/',
      url: ROOT_DOMAIN_URL + 'report-system/',
      title: 'ระบบแจ้งเหตุไฟฟ้าขัดข้องออนไลน์ (LINE LIFF & GPS)',
      subtitle: 'นวัตกรรมบริการชุมชน • พื้นที่ กฟภ.คีรีรัฐนิคม',
      category: 'innovation',
      categoryLabel: 'บริการชุมชนดิจิทัล',
      theme: 'theme-amber',
      iconKey: 'electric',
      description:
        'ระบบรับแจ้งเหตุไฟฟ้าดับ สายไฟชำรุด หรือกิ่งไม้ทับสายไฟผ่านมือถือ เชื่อมต่อข้อมูลผู้แจ้งผ่าน LINE LIFF SDK พร้อมดึงพิกัดภูมิศาสตร์ (GPS) จุดเกิดเหตุอัตโนมัติเพื่อความรวดเร็วในการเข้าแก้ไข',
      features: [
        'เชื่อมต่อ LINE LIFF อัตโนมัติ',
        'ดึงพิกัด GPS จุดเกิดเหตุ',
        'แจ้งไฟดับ / กิ่งไม้ทับสายไฟ',
        'ใช้งานง่ายบนสมาร์ตโฟน'
      ],
      quickRoutes: [],
      updatedAt: '2026-02-25T21:35:37Z',
      keywords: 'แจ้งเหตุไฟฟ้า ไฟดับ กฟภ คีรีรัฐนิคม line liff gps report system'
    }
  ];

  const STATE = {
    projects: CURATED_PROJECTS.slice(),
    activeCategory: 'all',
    searchQuery: '',
    toastTimer: null
  };

  /* ========================================================================
   * Utilities
   * ======================================================================== */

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
    const day = d.getDate();
    const month = months[d.getMonth()];
    const buddhistYear = d.getFullYear() + 543;
    return day + ' ' + month + ' ' + buddhistYear;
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
   * Rendering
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
        item.folderPath,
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
    const eduCount = STATE.projects.filter(function (p) {
      return p.category === 'education';
    }).length;
    const innoCount = STATE.projects.filter(function (p) {
      return p.category === 'innovation';
    }).length;

    const statTotal = document.getElementById('statTotalFolders');
    if (statTotal) statTotal.textContent = total + ' โฟลเดอร์ระบบ';

    const countAll = document.getElementById('countAll');
    const countEdu = document.getElementById('countEducation');
    const countInno = document.getElementById('countInnovation');
    if (countAll) countAll.textContent = String(total);
    if (countEdu) countEdu.textContent = String(eduCount);
    if (countInno) countInno.textContent = String(innoCount);
  }

  function renderProjectCards() {
    const grid = document.getElementById('appsGrid');
    const subtitle = document.getElementById('appsResultSummary');
    if (!grid) return;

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
      if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
      }
      return;
    }

    grid.innerHTML = filtered
      .map(function (proj) {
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
            '<div class="card-top">' +
              '<div class="emblem-box ' + escapeHtml(proj.theme || 'theme-emerald') + '">' +
                svgIcon +
              '</div>' +
              '<div class="card-badges">' +
                '<span class="category-tag">' + escapeHtml(proj.categoryLabel) + '</span>' +
                '<span class="folder-badge" title="โฟลเดอร์บน GitHub Pages">' + escapeHtml(proj.folderPath) + '</span>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<div class="card-org">' + escapeHtml(proj.subtitle) + '</div>' +
              '<h3 class="card-title">' +
                '<a href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener">' +
                  escapeHtml(proj.title) +
                '</a>' +
              '</h3>' +
            '</div>' +
            '<p class="card-desc">' + escapeHtml(proj.description) + '</p>' +
            (featuresHtml ? '<ul class="feature-list" aria-label="ฟีเจอร์หลัก">' + featuresHtml + '</ul>' : '') +
            quickRoutesHtml +
            '<div class="card-footer">' +
              '<div class="card-actions">' +
                '<a id="btnLaunch-' + escapeHtml(proj.slug) + '" class="btn-launch" href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener">' +
                  '<span>เปิดใช้งานเว็บไซต์</span>' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>' +
                '</a>' +
                '<button type="button" id="btnCopy-' + escapeHtml(proj.slug) + '" class="btn-icon-outline js-copy-btn" data-url="' + escapeHtml(proj.url) + '" data-label="' + escapeHtml(proj.folderPath) + '" title="คัดลอกลิงก์ ' + escapeHtml(proj.url) + '">' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
                  '<span>คัดลอกลิงก์</span>' +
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
            '<td><strong>' + escapeHtml(proj.title) + '</strong><br><span style="font-size:0.8rem;color:var(--ink-muted);">' + escapeHtml(proj.subtitle) + '</span></td>' +
            '<td><a class="dir-url-link" href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener">' + escapeHtml(proj.url) + '</a></td>' +
            '<td><span class="status-online"><span class="status-dot-static" aria-hidden="true"></span>ออนไลน์</span></td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function renderAll() {
    updateCounters();
    renderProjectCards();
    renderDirectoryTable();
  }

  /* ========================================================================
   * Live Auto-Discovery of New GitHub Pages Folders
   * ======================================================================== */

  function mergeGitHubRepos(repos) {
    if (!Array.isArray(repos)) return;
    const bySlug = {};
    STATE.projects.forEach(function (p) {
      bySlug[p.slug.toLowerCase()] = p;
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
          folderPath: '/' + slug + '/',
          url: ROOT_DOMAIN_URL + slug + '/',
          title: repo.description ? String(repo.description) : ('ระบบเว็บแอปพลิเคชัน (' + slug + ')'),
          subtitle: 'เว็บแอปพลิเคชันภายใต้พอร์ทัล ครูธวัชชัย สังข์เทวฤทธิ์',
          category: 'innovation',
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
    } catch (e) {
      /* ignore sessionStorage errors */
    }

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
        } catch (e) {
          /* ignore quota errors */
        }
        mergeGitHubRepos(repos);
      })
      .catch(function () {
        /* fallback quietly to curated projects when offline */
      });
  }

  /* ========================================================================
   * Event Listeners & Interactions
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
      text: 'ศูนย์รวมระบบห้องเรียนออนไลน์ กิจกรรมลูกเสือ และนวัตกรรมดิจิทัล โดย ครูธวัชชัย สังข์เทวฤทธิ์',
      url: ROOT_DOMAIN_URL
    };
    if (navigator.share) {
      navigator.share(shareData).catch(function () {});
      return;
    }
    copyTextToClipboard(ROOT_DOMAIN_URL, 'หน้าพอร์ทัลหลัก');
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderAll();
    syncLiveGitHubPages();

    document.querySelectorAll('.filter-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setCategory(btn.getAttribute('data-category') || 'all');
      });
    });

    const searchInput = document.getElementById('searchAppsInput');
    const clearBtn = document.getElementById('btnClearSearch');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        STATE.searchQuery = searchInput.value || '';
        if (clearBtn) {
          clearBtn.classList.toggle('visible', STATE.searchQuery.trim().length > 0);
        }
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

    const btnShare = document.getElementById('btnSharePortal');
    if (btnShare) {
      btnShare.addEventListener('click', sharePortal);
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === '/' && document.activeElement !== searchInput) {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          ev.preventDefault();
          if (searchInput) searchInput.focus();
        }
      } else if (ev.key === 'Escape' && document.activeElement === searchInput && STATE.searchQuery) {
        STATE.searchQuery = '';
        searchInput.value = '';
        if (clearBtn) clearBtn.classList.remove('visible');
        renderProjectCards();
      }
    });
  });
})();
