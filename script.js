/* ──────────────────────────────────────────────────────────────────────────
   المرسم والرقعة — التفاعلات البرمجية (معرض اللوحات، رقعة الشطرنج، نموذج التواصل)
   ────────────────────────────────────────────────────────────────────────── */

(function () {
  'use strict';

  /* ── بيانات اللوحات (يمكنك تعديل العناوين والأوصاف والقصص بسهولة) ─────── */
  const ARTWORKS = [
    {
      id: 'ram_desk',
      title: 'من دفتر المرسم — نفسي تضجّ بحرب',
      category: 'mine',
      medium: 'رصاص وحبر أحمر على ورق (تصوير الدفتر)',
      size: 'عمل أصلي موقّع',
      year: '2026',
      status: 'أرشيف شخصي',
      image: 'assets/drawing_ram_desk.jpg',
      story:
        'لقطة من داخل الدفتر وسط أقلام الرصاص والفحم والممحاة. يجتمع الرسم التخطيطي مع البيت المكتوب بخط اليد: «نفسي تضج بحربٍ لست موقدها — أنا القتيل باغي الثأر والجاني».'
    },
    {
      id: 'ram_sketch',
      title: 'أنا القتيل باغي الثأر والجاني',
      category: 'mine',
      medium: 'رصاص وألوان خشبية/حبر أحمر على ورق',
      size: 'عمل أصلي موقّع',
      year: '2026',
      status: 'أرشيف شخصي',
      image: 'assets/drawing_ram_sketch.jpg',
      story:
        'اللوحة الكاملة بتوقيع «أحمد عاشور» وتاريخ 9 سبتمبر 2026. تكوين رمزي يعبّر عن الصراع الداخلي بين الهدوء والغضب من خلال تباين الرصاص الهادئ مع تناثر اللون الأحمر.'
    },
    {
      id: 'character_portrait',
      title: 'بورتريه بالرصاص والفحم',
      category: 'mine',
      medium: 'رصاص وتظليل بالفحم على ورق',
      size: 'عمل أصلي موقّع',
      year: '2026',
      status: 'أرشيف شخصي',
      image: 'assets/drawing_portrait.jpg',
      story:
        'رسمة شخصية بأسلوب المانجا/الأنمي، تعتمد على حدة الخطوط وتظليل الكتل الداكنة بالرصاص والفحم لإبراز النظارة والملامح الهادئة. موقّعة باسم «أحمد عاشور».'
    },
    {
      id: 'knight',
      title: 'صهوة الفكرة',
      category: 'chess',
      medium: 'زيت على كانفاس (إمباستو)',
      size: '70 × 90 سم',
      year: '2026',
      status: 'متاحة للاقتناء',
      image: 'assets/knight.jpg',
      story:
        'استلهمت هذه اللوحة من طبيعة الحصان في الشطرنج؛ القطعة الوحيدة التي تقفز فوق القواعد المألوفة لتفتح مسارات غير متوقعة. نُفّذت بسكين الرسم وطبقات كثيفة من الأبيض العاجي والذهب المعتّق فوق خلفية فحمية عميقة.'
    },
    {
      id: 'queen',
      title: 'اتزان التاج',
      category: 'chess',
      medium: 'زيت وورق ذهب معتّق على كتان',
      size: '60 × 80 سم',
      year: '2026',
      status: 'مجموعة خاصة',
      image: 'assets/queen.jpg',
      story:
        'دراسة في القوة الهادئة؛ فالوزير في الرقعة لا يكتسب قيمته من كثرة حركته، بل من حضوره الذي يربك حسابات الخصم دون ضجيج. اعتمدت على ضربات عريضة وظلال دافئة تبرز الانسياب والهيبة.'
    },
    {
      id: 'endgame',
      title: 'نهاية ملكية',
      category: 'chess',
      medium: 'زيت على كانفاس',
      size: '80 × 100 سم',
      year: '2025',
      status: 'متاحة للاقتناء',
      image: 'assets/endgame.jpg',
      story:
        'لحظة النهايات هي أكثر مراحل الشطرنج شبهاً بالشعر: عدد قليل من القطع، ووزن هائل لكل خطوة. هنا يقف الملك وحيداً تحت شعاع ضوء خافت يشبه مصابيح القاعات القديمة.'
    },
    {
      id: 'still_life',
      title: 'قنديل وغصن زيتون',
      category: 'still',
      medium: 'زيت على كتان مبطّن',
      size: '50 × 70 سم',
      year: '2025',
      status: 'متاحة للاقتناء',
      image: 'assets/still_life.jpg',
      story:
        'تأمل في السكون بعد ساعات من التفكير واللعب. قنديل نحاسي قديم يوزّع ضوءه الدافئ على خزف أبيض وغصن زيتون جاف، في تمرين كلاسيكي على توزيع الضوء والظل (الكياروسكورو).'
    }
  ];

  /* ── الشريط العلوي والقائمة الجانبية للجوال ───────────────────────────── */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── الظهور التدريجي الهادئ عند التمرير ────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ── تتبّع القسم النشط في شريط التنقّل ──────────────────────────────────── */
  const navLinks = document.querySelectorAll('.site-nav .nav-link');
  const trackedSections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && trackedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    trackedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ── تصفية اللوحات ومعاينة التفاصيل (Lightbox) ─────────────────────────── */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const artworkCards = document.querySelectorAll('.artwork-card');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbStory = document.getElementById('lightbox-story');
  const lbMedium = document.getElementById('lightbox-medium');
  const lbSize = document.getElementById('lightbox-size');
  const lbYear = document.getElementById('lightbox-year');
  const lbStatus = document.getElementById('lightbox-status');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let currentArtworkIndex = 0;

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      artworkCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  function renderLightbox(index) {
    const item = ARTWORKS[index];
    if (!item || !lightbox) return;
    currentArtworkIndex = index;
    // استغلال مسار الصورة الفعلي من بطاقة المعرض لضمان عمل المعاينة المستقلة
    const cardImg = document.querySelector(`.artwork-card[data-id="${item.id}"] img`);
    lbImg.src = cardImg ? cardImg.src : item.image;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbStory.textContent = item.story;
    lbMedium.textContent = item.medium;
    lbSize.textContent = item.size;
    lbYear.textContent = item.year;
    lbStatus.textContent = item.status;
  }

  function openLightbox(id) {
    const idx = ARTWORKS.findIndex((a) => a.id === id);
    if (idx === -1 || !lightbox) return;
    renderLightbox(idx);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  artworkCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card.dataset.id));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) {
    lbPrev.addEventListener('click', () => {
      renderLightbox((currentArtworkIndex - 1 + ARTWORKS.length) % ARTWORKS.length);
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', () => {
      renderLightbox((currentArtworkIndex + 1) % ARTWORKS.length);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox((currentArtworkIndex + 1) % ARTWORKS.length);
    if (e.key === 'ArrowRight') renderLightbox((currentArtworkIndex - 1 + ARTWORKS.length) % ARTWORKS.length);
  });

  /* ── رقعة الشطرنج التفاعلية: خاتمة دور الأوبرا الشهير (بول مورفي 1858) ── */
  const PIECE_SVG = {
    wK: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#f2ece1" stroke="#181512" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none"/></g></svg>`,
    wQ: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#f2ece1" stroke="#181512" stroke-width="1.5" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
    wR: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#f2ece1" stroke="#181512" stroke-width="1.5" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none"/></g></svg>`,
    wB: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#f2ece1" stroke="#181512" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.2"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none"/></g></svg>`,
    wP: `<svg viewBox="0 0 45 45" aria-hidden="true"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#f2ece1" stroke="#181512" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    bK: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#191613" stroke="#d9c6a0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none"/></g></svg>`,
    bQ: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#191613" stroke="#d9c6a0" stroke-width="1.35" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
    bR: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#191613" stroke="#d9c6a0" stroke-width="1.4" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none"/></g></svg>`,
    bB: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#191613" stroke="#d9c6a0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.2"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none"/></g></svg>`,
    bN: `<svg viewBox="0 0 45 45" aria-hidden="true"><g fill="#191613" stroke="#d9c6a0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="14.5" r="1" fill="#d9c6a0" stroke="none"/></g></svg>`,
    bP: `<svg viewBox="0 0 45 45" aria-hidden="true"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#191613" stroke="#d9c6a0" stroke-width="1.4" stroke-linecap="round"/></svg>`
  };

  // الوضعية الدقيقة قبل 16. Qb8+!! في دور الأوبرا الشهير (باريس 1858)
  const INITIAL_BOARD = {
    e8: 'bK', f8: 'bB', h8: 'bR',
    a7: 'bP', d7: 'bN', f7: 'bP', g7: 'bP', h7: 'bP',
    e6: 'bQ',
    e5: 'bP', g5: 'wB',
    e4: 'wP',
    b3: 'wQ',
    a2: 'wP', b2: 'wP', c2: 'wP', f2: 'wP', g2: 'wP', h2: 'wP',
    c1: 'wK', d1: 'wR'
  };

  const STUDY_STEPS = [
    {
      move: 'البداية',
      from: null,
      to: null,
      checkSquare: null,
      comment:
        'الوضع بعد النقلة 15 للأسود: كل قطع الأبيض في أوج تناغمها. جرّب النقر على الوزير الأبيض في b3 وحرّكه لتكتشف التضحية الأجمل، أو استخدم أزرار التنقل.',
      apply: () => ({ ...INITIAL_BOARD }),
      expectFrom: 'b3',
      expectTo: 'b8'
    },
    {
      move: '16. Qb8+!!',
      from: 'b3',
      to: 'b8',
      checkSquare: 'e8',
      comment:
        'تضحية فنية مذهلة بالوزير! تماماً كما يضحّي الرسام بمساحة واسعة من الظل ليلمع تفصيل واحد. الأسود مجبر على الأكل بالحصان لأن المربع d8 محروس.',
      apply: (prev) => {
        const b = { ...prev };
        b.b8 = b.b3;
        delete b.b3;
        return b;
      },
      expectFrom: null,
      expectTo: null
    },
    {
      move: '16... Nxb8',
      from: 'd7',
      to: 'b8',
      checkSquare: null,
      comment:
        'يتخلى الحصان عن موقعه الوحيد للدفاع عن العمود d، فينفتح الطريق المستقيم نحو الملك الأسود.',
      apply: (prev) => {
        const b = { ...prev };
        b.b8 = b.d7;
        delete b.d7;
        return b;
      },
      expectFrom: 'd1',
      expectTo: 'd8'
    },
    {
      move: '17. Rd8#',
      from: 'd1',
      to: 'd8',
      checkSquare: 'e8',
      comment:
        'كش مات! القلعة تصل إلى الصف الثامن تحت حماية الفيل الأبيض في g5. لوحة مكتملة لا يمكن تعديل خط واحد فيها.',
      apply: (prev) => {
        const b = { ...prev };
        b.d8 = b.d1;
        delete b.d1;
        return b;
      },
      expectFrom: null,
      expectTo: null
    }
  ];

  const boardEl = document.getElementById('chess-board');
  const moveLabelEl = document.getElementById('board-move-label');
  const commentEl = document.getElementById('board-comment');
  const stepIndEl = document.getElementById('board-step-indicator');
  const btnPrev = document.getElementById('chess-prev');
  const btnNext = document.getElementById('chess-next');
  const btnPlay = document.getElementById('chess-play');
  const btnReset = document.getElementById('chess-reset');

  let currentStep = 0;
  let selectedSq = null;
  let playTimer = null;

  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

  function boardAtStep(stepIndex) {
    let state = STUDY_STEPS[0].apply({});
    for (let i = 1; i <= stepIndex; i++) {
      state = STUDY_STEPS[i].apply(state);
    }
    return state;
  }

  function stopAutoPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    if (btnPlay) btnPlay.textContent = 'تشغيل';
  }

  function renderBoard() {
    if (!boardEl) return;
    const state = boardAtStep(currentStep);
    const step = STUDY_STEPS[currentStep];
    boardEl.innerHTML = '';

    RANKS.forEach((rank, rIdx) => {
      FILES.forEach((file, fIdx) => {
        const sq = `${file}${rank}`;
        const isLight = (rIdx + fIdx) % 2 === 0;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `square ${isLight ? 'light' : 'dark'}`;
        btn.dataset.square = sq;
        btn.setAttribute('aria-label', `مربع ${sq}${state[sq] ? ' مشغول' : ''}`);

        if (sq === step.from || sq === step.to) btn.classList.add('last-move');
        if (sq === step.checkSquare) btn.classList.add('check');
        if (sq === selectedSq) btn.classList.add('selected');
        if (selectedSq && step.expectFrom === selectedSq && step.expectTo === sq) {
          btn.classList.add('hint-target');
        }

        if (fIdx === 0) {
          const rLabel = document.createElement('span');
          rLabel.className = 'coord-rank';
          rLabel.textContent = rank;
          btn.appendChild(rLabel);
        }
        if (rIdx === 7) {
          const fLabel = document.createElement('span');
          fLabel.className = 'coord-file';
          fLabel.textContent = file;
          btn.appendChild(fLabel);
        }

        if (state[sq]) {
          const piece = document.createElement('span');
          piece.className = 'chess-piece';
          piece.innerHTML = PIECE_SVG[state[sq]] || '';
          btn.appendChild(piece);
        }

        btn.addEventListener('click', () => handleSquareClick(sq, state, step));
        boardEl.appendChild(btn);
      });
    });

    if (moveLabelEl) moveLabelEl.textContent = step.move;
    if (commentEl) commentEl.textContent = step.comment;
    if (stepIndEl) stepIndEl.textContent = `${currentStep} / ${STUDY_STEPS.length - 1}`;
    if (btnPrev) btnPrev.disabled = currentStep === 0;
    if (btnNext) btnNext.disabled = currentStep === STUDY_STEPS.length - 1;
  }

  function handleSquareClick(sq, state, step) {
    stopAutoPlay();
    if (!step.expectFrom) {
      selectedSq = null;
      return;
    }

    if (selectedSq === step.expectFrom && sq === step.expectTo) {
      selectedSq = null;
      currentStep += 1;
      renderBoard();
      // بعد تضحية الوزير الرائعة، يرد الأسود تلقائياً بعد لحظة قصيرة لتكتمل القصة
      if (currentStep === 1) {
        setTimeout(() => {
          if (currentStep === 1) {
            currentStep = 2;
            renderBoard();
          }
        }, 1250);
      }
      return;
    }

    if (sq === step.expectFrom) {
      selectedSq = selectedSq === sq ? null : sq;
      renderBoard();
      return;
    }

    if (state[sq] && state[sq].startsWith('w')) {
      selectedSq = null;
      if (commentEl) {
        commentEl.textContent =
          currentStep === 0
            ? 'جرّب قطعة أخرى — الوزير الأبيض في b3 يحمل مفتاح التضحية.'
            : 'القلعة البيضاء في d1 تنتظر خطوتها الحاسمة نحو d8.';
      }
      renderBoard();
    } else {
      selectedSq = null;
      renderBoard();
    }
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      stopAutoPlay();
      selectedSq = null;
      if (currentStep > 0) {
        currentStep -= 1;
        renderBoard();
      }
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      stopAutoPlay();
      selectedSq = null;
      if (currentStep < STUDY_STEPS.length - 1) {
        currentStep += 1;
        renderBoard();
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      stopAutoPlay();
      selectedSq = null;
      currentStep = 0;
      renderBoard();
    });
  }

  if (btnPlay) {
    btnPlay.addEventListener('click', () => {
      if (playTimer) {
        stopAutoPlay();
        return;
      }
      selectedSq = null;
      if (currentStep === STUDY_STEPS.length - 1) {
        currentStep = 0;
        renderBoard();
      }
      btnPlay.textContent = 'إيقاف';
      playTimer = setInterval(() => {
        if (currentStep < STUDY_STEPS.length - 1) {
          currentStep += 1;
          renderBoard();
        } else {
          stopAutoPlay();
        }
      }, 1600);
    });
  }

  renderBoard();

  /* ── نموذج التواصل (تحقق فوري ورسالة تأكيد تجريبية) ──────────────────── */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#sender-name').value.trim();
      const email = contactForm.querySelector('#sender-email').value.trim();
      const message = contactForm.querySelector('#sender-message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'يرجى استكمال الاسم والبريد الإلكتروني ونص الرسالة.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = 'يرجى إدخال بريد إلكتروني صحيح.';
        return;
      }

      formStatus.textContent = `شكراً لك يا ${name} — تم استلام رسالتك (معاينة تجريبية للنموذج).`;
      contactForm.reset();
    });
  }
})();
