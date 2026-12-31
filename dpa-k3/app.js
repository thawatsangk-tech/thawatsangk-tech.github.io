(function () {
  'use strict';

  const DATA = window.DPA_K3_DATA || { subIndicators: [], gpasStages: [], groupsM52: [], sample36: [] };
  const CHECKLIST_STORAGE_KEY = 'dpa_k3_redflags_v9';

  const RED_FLAGS = [
    {
      id: 'rf_date',
      title: '1. วันที่สอนจริงตรงกันทั้ง 5 จุด',
      sub: 'ปกแผนฯ, บันทึกผลหลังสอน, Google Forms, Version History และคลิปแรงบันดาลใจ 02.2'
    },
    {
      id: 'rf_count',
      title: '2. ยอดนักเรียนเข้าเรียน N/36 ตรงกันทั้ง 4 จุด',
      sub: 'บันทึกหลังสอน, ภาคผนวก ค, ไฟล์ 03_2 และคลิปแรงบันดาลใจ 02.2'
    },
    {
      id: 'rf_pages',
      title: '3. จำนวนหน้า PDF ด้านที่ 2 ไม่เกิน 10 หน้าต่อไฟล์',
      sub: '03_1.pdf (ต้นแบบ 8 หน้า ≤ 10) และ 03_2.pdf (ต้นแบบ 6 หน้า ≤ 10) ตาม ว 9/2564 หน้า 36'
    },
    {
      id: 'rf_clean',
      title: '4. ลบข้อความสีแดง/[ตัวอย่าง] และปลอดป้าย PA/PDPA 100%',
      sub: 'ไม่เหลือตัวอักษรสีแดงในแผนฯ/03_1/03_2, ไม่มีเลขบัตร ปชช./เบอร์โทรนักเรียน, ไม่มีคำว่า PA ในสื่อเด็ก'
    },
    {
      id: 'rf_video',
      title: '5. วิดีโอแปลง HandBrake Fast 720p30 + Web Optimized + Download-Back Playtest',
      sub: 'คลิป 02.1 (56–58 นาที Long Take), คลิป 02.2 (5–6 นาที), คลิป 03_3 (3.5–4.5 นาที) ปลอด Title/ดนตรี'
    }
  ];

  function showToast(msg) {
    const el = document.getElementById('toastBox');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 1. TABS
  // =========================================================================
  function initTabs() {
    const btns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        btns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach((p) => p.classList.toggle('active', p.id === target));
      });
    });
  }

  // =========================================================================
  // 2. RED FLAGS CHECKLIST
  // =========================================================================
  function loadChecklistState() {
    try {
      return JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveChecklistState(state) {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function renderChecklist() {
    const box = document.getElementById('checklistContainer');
    if (!box) return;
    const state = loadChecklistState();
    box.innerHTML = RED_FLAGS.map((item) => {
      const checked = Boolean(state[item.id]);
      return (
        `<label class="checklist-item ${checked ? 'checked' : ''}">` +
        `<input type="checkbox" data-rf-id="${item.id}" ${checked ? 'checked' : ''} />` +
        `<div><div class="checklist-title">${escapeHtml(item.title)}</div>` +
        `<div class="checklist-sub">${escapeHtml(item.sub)}</div></div></label>`
      );
    }).join('');

    box.querySelectorAll('input[type="checkbox"]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const st = loadChecklistState();
        st[chk.getAttribute('data-rf-id')] = chk.checked;
        saveChecklistState(st);
        chk.closest('.checklist-item').classList.toggle('checked', chk.checked);
      });
    });

    const resetBtn = document.getElementById('btnResetChecklist');
    if (resetBtn) {
      resetBtn.onclick = () => {
        saveChecklistState({});
        renderChecklist();
        showToast('รีเซ็ตเช็กลิสต์เรียบร้อยแล้ว');
      };
    }
  }

  // =========================================================================
  // 3. 60 SUB-INDICATORS MATRIX
  // =========================================================================
  function renderMatrix() {
    const tbody = document.getElementById('matrixTableBody');
    const badge = document.getElementById('matrixCountBadge');
    const aspectSel = document.getElementById('filterAspect');
    const searchEl = document.getElementById('searchMatrixInput');
    if (!tbody) return;

    const asp = aspectSel ? aspectSel.value : 'all';
    const q = (searchEl ? searchEl.value : '').trim().toLowerCase();

    const filtered = DATA.subIndicators.filter((row) => {
      if (asp !== 'all' && String(row.aspect) !== asp) return false;
      if (!q) return true;
      const hay = [row.code, row.indicator, row.criteria, row.activity, row.outcome, row.evidence].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (badge) badge.textContent = `แสดง ${filtered.length} / ${DATA.subIndicators.length} ข้อย่อย`;

    tbody.innerHTML = filtered
      .map((r) => {
        const pillCls = r.aspect === 2 ? 'code-pill aspect2' : 'code-pill';
        return (
          `<tr>` +
          `<td style="text-align:center;font-weight:600;">${r.num}</td>` +
          `<td><span class="${pillCls}">${escapeHtml(r.code)}</span></td>` +
          `<td>${escapeHtml(r.criteria)}</td>` +
          `<td>${escapeHtml(r.activity)}</td>` +
          `<td>${escapeHtml(r.outcome)}</td>` +
          `<td>${escapeHtml(r.evidence)}</td>` +
          `</tr>`
        );
      })
      .join('');
  }

  // =========================================================================
  // 4. 60-MIN LIVE DIRECTOR TIMER & 8 GROUPS
  // =========================================================================
  let timerRunning = false;
  let elapsedSec = 0;
  let timerHandle = null;

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderStagesAndGroups() {
    const sc = document.getElementById('stagesContainer');
    const gb = document.getElementById('groupsTableBody');
    const curMin = elapsedSec / 60;

    if (sc) {
      sc.innerHTML = DATA.gpasStages
        .map((st) => {
          const isActive = timerRunning && curMin >= st.startMin && curMin < st.endMin;
          return (
            `<div class="stage-card ${isActive ? 'active-stage' : ''}">` +
            `<div class="stage-head"><span class="stage-phase">${escapeHtml(st.phase)} • ${escapeHtml(st.duration)}</span>` +
            `<span class="stage-ind">${escapeHtml(st.indicators)}</span></div>` +
            `<div class="stage-title">${escapeHtml(st.title)}</div>` +
            `<p class="stage-cue">${escapeHtml(st.cue)}</p></div>`
          );
        })
        .join('');
    }

    if (gb) {
      gb.innerHTML = DATA.groupsM52
        .map(
          (g) =>
            `<tr>` +
            `<td style="font-weight:700;text-align:center;">กลุ่ม ${g.group}</td>` +
            `<td style="text-align:center;">${g.size} คน</td>` +
            `<td><strong>${escapeHtml(g.mission)}</strong><br><span style="font-size:0.84rem;color:var(--ink-secondary);">BEP: ${escapeHtml(g.bep)} • ${escapeHtml(g.note)}</span></td>` +
            `</tr>`
        )
        .join('');
    }
  }

  function updateTimerUI() {
    const disp = document.getElementById('timerDisplay');
    const nowEl = document.getElementById('timerPhaseNow');
    if (disp) disp.textContent = formatMMSS(elapsedSec);
    const curMin = elapsedSec / 60;
    const st = DATA.gpasStages.find((x) => curMin >= x.startMin && curMin < x.endMin);
    if (nowEl) {
      if (elapsedSec === 0 && !timerRunning) {
        nowEl.textContent = 'พร้อมเริ่มคาบสอน — จุดเช็ก 1: นาที 20:00 | จุดเช็ก 2: นาที 35:00 & 40:00 | จุดเช็ก 3: นาที 52:00';
      } else if (st) {
        nowEl.textContent = `ช่วงปัจจุบัน: ${st.phase} — ${st.title}`;
      } else {
        nowEl.textContent = 'ครบ 60:00 นาที — ปิดกล้องหลักและต่อคิวสัมภาษณ์ 03_3 + ล็อกสิทธิ์ Google Docs';
      }
    }
    renderStagesAndGroups();
  }

  function initTimer() {
    const btnToggle = document.getElementById('btnTimerToggle');
    const btnReset = document.getElementById('btnTimerReset');
    if (btnToggle) {
      btnToggle.addEventListener('click', () => {
        if (timerRunning) {
          timerRunning = false;
          clearInterval(timerHandle);
          btnToggle.textContent = 'เริ่มจับเวลาต่อ';
        } else {
          timerRunning = true;
          btnToggle.textContent = 'พักจับเวลา';
          timerHandle = setInterval(() => {
            elapsedSec += 1;
            updateTimerUI();
          }, 1000);
        }
        updateTimerUI();
      });
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        timerRunning = false;
        clearInterval(timerHandle);
        elapsedSec = 0;
        if (btnToggle) btnToggle.textContent = 'เริ่มจับเวลา';
        updateTimerUI();
      });
    }
  }

  // =========================================================================
  // 5. 36-STUDENT KPA CALCULATOR & POST-TEACHING LOG GENERATOR
  // =========================================================================
  function recordsToCsv(records) {
    const header = 'no,group,pre5,post5,k4,p4,a4,comp12,attr12';
    const lines = records.map((r) => [r.no, r.group, r.pre, r.post, r.k, r.p, r.a, r.comp, r.attr].join(','));
    return [header].concat(lines).join('\n');
  }

  function parseCsvRecords(text) {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const out = [];
    lines.forEach((ln) => {
      if (ln.toLowerCase().startsWith('no,')) return;
      const parts = ln.split(',').map((x) => Number(x.trim()));
      if (parts.length >= 9 && parts.every((n) => !Number.isNaN(n))) {
        out.push({
          no: parts[0],
          group: parts[1],
          pre: parts[2],
          post: parts[3],
          k: parts[4],
          p: parts[5],
          a: parts[6],
          comp: parts[7],
          attr: parts[8]
        });
      }
    });
    return out;
  }

  function computeAndRenderKpa(records) {
    const grid = document.getElementById('calcStatsGrid');
    const outEl = document.getElementById('postLogOutput');
    if (!records.length) {
      if (grid) grid.innerHTML = '<div class="kpi-box">ไม่พบข้อมูล CSV ที่ถูกต้อง</div>';
      return;
    }

    const n = records.length;
    const preSum = records.reduce((s, r) => s + r.pre, 0);
    const postSum = records.reduce((s, r) => s + r.post, 0);
    const preMean = preSum / n;
    const postMean = postSum / n;
    const gain = postMean - preMean;
    const preBelow70 = records.filter((r) => r.pre < 4).length;
    const postPass = records.filter((r) => r.post >= 4).length;
    const kPass = records.filter((r) => r.k >= 3).length;
    const pPass = records.filter((r) => r.p >= 3).length;
    const aPass = records.filter((r) => r.a >= 3).length;
    const overallPass = records.filter((r) => {
      const total = r.k + r.p + r.a + r.comp + r.attr;
      return r.k >= 3 && r.p >= 3 && r.a >= 3 && r.comp >= 9 && r.attr >= 9 && total >= 27;
    }).length;

    const pct = (c) => ((c / n) * 100).toFixed(2);

    if (grid) {
      grid.innerHTML =
        `<div class="kpi-box"><div class="kpi-label">เข้าเรียนจริง</div><div class="kpi-val">${n} / 36 คน</div><div class="kpi-sub">Pre <70% = ${preBelow70} คน (0%)</div></div>` +
        `<div class="kpi-box"><div class="kpi-label">เฉลี่ย Pre → Post</div><div class="kpi-val">${preMean.toFixed(2)} → ${postMean.toFixed(2)}</div><div class="kpi-sub">เพิ่มขึ้น +${gain.toFixed(2)} คะแนน</div></div>` +
        `<div class="kpi-box"><div class="kpi-label">ผ่าน Post-test (≥4/5)</div><div class="kpi-val">${postPass} / ${n} (${pct(postPass)}%)</div><div class="kpi-sub">ด้าน K ผ่าน ${kPass}/${n} | P ผ่าน ${pPass}/${n}</div></div>` +
        `<div class="kpi-box"><div class="kpi-label">ผ่านรูบริกทุกด้าน (≥27/36)</div><div class="kpi-val">${overallPass} / ${n} (${pct(overallPass)}%)</div><div class="kpi-sub">เป้า PA1/ส ≥ 85% | ด้าน A ${aPass}/${n}</div></div>`;
    }

    if (outEl) {
      outEl.value =
        `[ส่วนที่ 2.1 เชื่อมโยงด้านที่ 1 (8 ตัวชี้วัด / 40 ตัวชี้วัดย่อย)]\n` +
        `1. การเข้าถึงบทเรียนและคำอธิบาย : ครูริเริ่มใช้สื่อห้องเรียนกลับหัว (คลิป 7 นาที + อินโฟกราฟิก 1 หน้า) ร่วมกับ GPAS 5 Steps 60 นาที ส่งผลให้ค่าเฉลี่ยพัฒนาการเพิ่มขึ้นจาก ${preMean.toFixed(2)} เป็น ${postMean.toFixed(2)}/5 และผ่าน Post-test ร้อยละ ${pct(postPass)}\n` +
        `2. การเชื่อมโยงความรู้เดิมและช่วยผู้ไม่พร้อม (<70%) : จากผลวินิจฉัย Pre-test (น้ำหนัก 0%) พบผู้เรียนต่ำกว่า 70% จำนวน ${preBelow70} คน ครูเดินเข้าหาที่โต๊ะใช้การ์ดช่วยจำร่วมกับเพื่อนพี่เลี้ยงทบทวนจนทุกคนเชื่อมโยงสู่ภารกิจใหม่ได้สำเร็จ\n` +
        `3. การสร้างความรู้และสรุปด้วยตนเอง : ใช้ Google Docs Login Gate และไม่เฉลยก่อนบนสไลด์ 7 ส่งผลให้ผู้เรียนทั้ง 8 กลุ่ม (${n} คน) สร้างแผนผัง 5 ศาสตร์ คำนวณจุดคุ้มทุน เขียนบรรทัดสรุปหลักคิด และสรุปด้วยภาษาตนเองครบ 100%\n` +
        `4. แรงจูงใจและบทเรียนผิดเป็นครู : เชื่อม 4 โจทย์ชุมชนบางสวรรค์ + งบลด 30% + ช่วงผิดเป็นครู ส่งผลให้ผู้เรียนมีแรงจูงใจตลอดคาบ (ด้าน A ผ่านร้อยละ ${pct(aPass)})\n` +
        `5. ทักษะความเชี่ยวชาญ (BEP/งบลด 30%) : ขยายเวลาปฏิบัติ 20 นาทีเต็ม ผู้เรียนผ่านเกณฑ์ด้าน P ร้อยละ ${pct(pPass)} และผ่านรูบริกรวมระดับดีขึ้นไปทุกด้านร้อยละ ${pct(overallPass)} (สูงกว่าเป้า PA1/ส 85%)\n` +
        `6. Live Feedback / Version History / พัฒนาการ Post-test : เดินโค้ชครบ 8 กลุ่ม ปรับแก้สด 2 จังหวะ (20–30 → 30–40 น.) + 2 ดาว 1 แนะ ส่งผลให้คะแนน Post-test สูงขึ้น +${gain.toFixed(2)} คะแนน\n` +
        `7. บรรยากาศชั้นเรียนปลอดภัย : เพื่อนพี่เลี้ยง + กติกา Pre-test 0% + สื่อเทียบ ก vs ข ทำให้ผู้เรียนกล้าคิด กล้าถาม และช่วยเหลือกันตลอดคาบ\n` +
        `8. การกำกับการเรียนรู้และต่อยอดคาบหน้า : ตั้งเป้าหมาย/แบ่งบทบาท (ส่วนที่ 1), ประเมินตนเองตามจริง และระบุปัญหาสำรวจต่อยอดแผนที่ 2 ครบ ${n} จาก 36 คน\n\n` +
        `[ส่วนที่ 2.2 เชื่อมโยงด้านที่ 2 (4 ตัวชี้วัด / 20 ตัวชี้วัดย่อย อ้างอิง 03_1–03_3)]\n` +
        `1. ผลลัพธ์เกิดจากผู้เรียนจริง : ผลงานครบ 8 กลุ่ม (${n}/36 คน = ${((n / 36) * 100).toFixed(0)}% ≥ เกณฑ์ 75%) มี Version History ยืนยันฝีมือเด็กจริง (03_1)\n` +
        `2. ทักษะพื้นฐาน (Basic Skills) : สื่อสารเขียนเหตุผล/นำเสนอในคลิป 03_3, ใช้ Google Workspace, คำนวณ BEP และวางแผนผังระบบครบถ้วน\n` +
        `3. ความสามารถในการเรียนรู้ (Cognitive) : ยืดหยุ่นและสร้างสรรค์ปรับวัสดุท้องถิ่นงบลด 30%, สืบเสาะราคา, เหตุผลตรรกะ, คิดเชิงระบบ\n` +
        `4. บูรณาการทักษะทำงาน (Cross-functional) : กระบวนการ, เพื่อนพี่เลี้ยงสอนเพื่อน, จัดการทีมทัน 1 เดือน, ทักษะเฉพาะทาง ว32182 (BEP/ยศาสตร์/อย./PDPA/ลิขสิทธิ์) และแก้ปัญหา 2 เงื่อนไขพร้อมกัน`;
    }
  }

  function initCalculator() {
    const csvEl = document.getElementById('csvInput36');
    const btnLoad = document.getElementById('btnLoadSample36');
    const btnRecalc = document.getElementById('btnRecalcCsv');
    const btnCopy = document.getElementById('btnCopyPostLog');

    if (csvEl) {
      csvEl.value = recordsToCsv(DATA.sample36);
      computeAndRenderKpa(DATA.sample36);
    }
    if (btnLoad) {
      btnLoad.addEventListener('click', () => {
        if (csvEl) csvEl.value = recordsToCsv(DATA.sample36);
        computeAndRenderKpa(DATA.sample36);
        showToast('โหลดข้อมูลตัวอย่าง 36 คนเรียบร้อยแล้ว');
      });
    }
    if (btnRecalc) {
      btnRecalc.addEventListener('click', () => {
        const parsed = parseCsvRecords(csvEl ? csvEl.value : '');
        computeAndRenderKpa(parsed);
        showToast(`คำนวณผลลัพธ์ใหม่ (${parsed.length} คน) เรียบร้อย`);
      });
    }
    if (btnCopy) {
      btnCopy.addEventListener('click', () => {
        const outEl = document.getElementById('postLogOutput');
        if (!outEl) return;
        navigator.clipboard?.writeText(outEl.value).then(() => showToast('คัดลอกบันทึกหลังสอน 2.1 + 2.2 แล้ว'));
      });
    }
  }

  // =========================================================================
  // 6. PA 4/S CAP-RULE SIMULATOR
  // =========================================================================
  function initPaSimulator() {
    const grid = document.getElementById('paSimGrid');
    const sumEl = document.getElementById('paSimSummary');
    if (!grid) return;

    const defs = [
      ...Array.from({ length: 8 }, (_, i) => ({ aspect: 1, idx: i + 1, label: `ด1 ท.${i + 1}` })),
      ...Array.from({ length: 4 }, (_, i) => ({ aspect: 2, idx: i + 1, label: `ด2 ท.${i + 1}` }))
    ];

    grid.innerHTML = defs
      .map((d, gIdx) => {
        const checks = [1, 2, 3, 4, 5]
          .map(
            (sub) =>
              `<label class="sub-check-pill"><input type="checkbox" data-ind="${gIdx}" data-sub="${sub}" checked />.${sub}</label>`
          )
          .join('');
        return `<div class="pa-ind-card"><h4>${d.label} <span id="indScore_${gIdx}" class="code-pill" style="float:right;">5/5</span></h4><div class="sub-checks">${checks}</div></div>`;
      })
      .join('');

    function recalcPa() {
      let a1Raw = 0;
      let a2Raw = 0;
      defs.forEach((d, gIdx) => {
        const checks = Array.from(grid.querySelectorAll(`input[data-ind="${gIdx}"]`)).map((c) => c.checked);
        let sc = 0;
        if (d.aspect === 1) {
          const core = checks[0] && checks[1] && checks[2];
          if (!core) {
            sc = Math.min(2, checks.slice(0, 3).filter(Boolean).length);
          } else {
            sc = 3 + (checks[3] ? 1 : 0) + (checks[4] ? 1 : 0);
          }
          a1Raw += sc;
        } else {
          sc = checks.filter(Boolean).length;
          a2Raw += sc;
        }
        const badge = document.getElementById(`indScore_${gIdx}`);
        if (badge) badge.textContent = `${sc}/5`;
      });

      const p1 = (a1Raw / 40) * 100;
      const p2 = (a2Raw / 20) * 100;
      const ok = p1 >= 70 && p2 >= 70;
      if (sumEl) {
        sumEl.innerHTML = `<span class="${ok ? 'status-pass' : 'status-warn'}">ด้านที่ 1: ${p1.toFixed(1)}% (${a1Raw}/40) | ด้านที่ 2: ${p2.toFixed(1)}% (${a2Raw}/20) — ${ok ? 'ผ่านเกณฑ์ ค.ศ.3 (≥70%)' : 'ไม่ผ่านเกณฑ์ (<70%)'}</span>`;
      }
    }

    grid.querySelectorAll('input[type="checkbox"]').forEach((c) => c.addEventListener('change', recalcPa));
    recalcPa();
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    renderChecklist();
    renderMatrix();
    renderStagesAndGroups();
    initTimer();
    initCalculator();
    initPaSimulator();

    const asp = document.getElementById('filterAspect');
    const q = document.getElementById('searchMatrixInput');
    if (asp) asp.addEventListener('change', renderMatrix);
    if (q) q.addEventListener('input', renderMatrix);
  });
})();
