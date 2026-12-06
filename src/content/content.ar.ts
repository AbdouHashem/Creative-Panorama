export interface ResortPhoto {
  id: string;
  src?: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
  aspectRatio?: string;
  isPlaceholder?: boolean;
  placeholderLabel?: string;
  provisionalNote?: string;
}

export const ASSETS = {
  heroDomes: '/assets/aistudio/hero-domes_1938b737.jpg',
  room1: '/assets/aistudio/room-1_4723014e.jpg',
  room2: '/assets/aistudio/room-2_af5d48d1.jpg',
  room3: '/assets/aistudio/room-3_fedfcd29.jpg',
  room4: '/assets/aistudio/room-4_cd3de9df.jpg',
  breakfast1: '/assets/aistudio/breakfast-balcony-1_e0bc8aaa.jpg',
  breakfast2: '/assets/aistudio/breakfast-balcony-2_fecb6665.jpg',
  poolWide: '/assets/aistudio/pool-wide_0ff33193.jpg',
  lakeBoats: '/assets/aistudio/lake-boats_76f4ffd0.jpg',
  islandCamp: '/assets/aistudio/island-camp_1da64b2b.jpg',
  islandBoyTent: '/assets/aistudio/island-boy-tent_0605ff0d.jpg',
  islandSandboarding: '/assets/aistudio/island-sandboarding_c2fb6e7f.jpg',
  islandDuskPlay: '/assets/aistudio/island-dusk-play_ab518042.jpg',
  hallShathaWide: '/assets/aistudio/hall-shatha-wide_e88ef25f.jpg',
  hallShathaChandelier: '/assets/aistudio/hall-shatha-chandelier_07b93ee7.jpg',
  hallLakeDusk: '/assets/aistudio/hall-lake-dusk_72442549.jpg',
  hallLakeKosha: '/assets/aistudio/hall-lake-kosha_d943a2de.jpg',
  terraceLake: '/assets/aistudio/terrace-lake_52c2613d.jpg',
  eveningAerial: '/assets/aistudio/evening-aerial_0ff33193.jpg',
  family1: '/assets/aistudio/family-1_bf7672ef.jpg',
} as const;

export const contentAr = {
  lang: 'ar' as const,
  dir: 'rtl' as const,
  brandName: 'نيو بانوراما ريزورت',
  whatsappPlaceholderNumber: '200000000000', // TODO: تأكيد رقم الواتساب من العميل

  nav: [
    { id: 'rooms', label: 'الغرف' },
    { id: 'water', label: 'المرافق' },
    { id: 'island', label: 'الجزيرة' },
    { id: 'weddings', label: 'الأفراح' },
    { id: 'events', label: 'الفعاليات' },
    { id: 'booking', label: 'احجز' },
  ],

  hero: {
    moment: 'الفجر',
    headlineParts: {
      before: 'الصبح في',
      highlight: 'قارون',
      after: '، غير.',
    },
    sub: 'قباب زرقا، وبحيرة هادية، ويوم لسه ما بدأش.',
    cta: 'ابدأ يومك',
    scrollHint: 'اسحب لتحت وكمل اليوم',
    image: {
      id: 'hero-domes',
      src: ASSETS.heroDomes,
      alt: 'مباني نيو بانوراما ريزورت البيضاء ذات القباب الزرقاء وحمام السباحة في ضوء الصباح',
      objectPosition: '50% 82%',
    },
  },

  rooms: {
    moment: 'الصبح',
    headline: 'اصحى على بلكونة.',
    highlightWord: 'بلكونة',
    text: 'غرفة بقوس وحيطة تركواز وباب بيفتح على الإطلالة. الفطار مش مستعجل، والعيال لسه نايمين.',
    cta: 'شوف الغرف',
    cards: [
      {
        id: 'room-1',
        src: ASSETS.room1,
        alt: 'غرفة بسرير مزدوج تحت قوس أبيض وحيطة تركواز في نيو بانوراما ريزورت',
        caption: 'سرير رئيسي تحت القوس التركواز',
        objectPosition: '50% 62%',
      },
      {
        id: 'room-2',
        src: ASSETS.room2,
        alt: 'باب بلكونة مفتوح بسور أزرق وجلسة داخلية مريحة',
        caption: 'بلكونة بتفتح على نور الصبح',
        objectPosition: '50% 65%',
      },
      {
        id: 'breakfast-balcony-1',
        src: ASSETS.breakfast1,
        alt: 'زوجان يتناولان الفطار المصري في البلكونة في صباح هادئ',
        caption: 'فطار على مهلك في البلكونة',
        objectPosition: '50% 58%',
      },
      {
        id: 'room-3',
        src: ASSETS.room3,
        alt: 'غرفة بسريرين وقبة طوب أحمر وقوس أبيض',
        caption: 'غرفة بسريرين وقبة طوب دافية',
        objectPosition: '50% 65%',
      },
      {
        id: 'room-4',
        src: ASSETS.room4,
        alt: 'ركن جلوس هادئ بكراسي صفراء وسجادة دائرية زرقاء',
        caption: 'ركن قعدة مريح للراحة',
        objectPosition: '50% 62%',
      },
      {
        id: 'breakfast-balcony-2',
        src: ASSETS.breakfast2,
        alt: 'صباح وفطار بلدي في البلكونة في نيو بانوراما ريزورت',
        caption: 'لمة الفطار من غير استعجال',
        objectPosition: '50% 60%',
      },
      {
        id: 'room-bathroom-todo',
        alt: 'صورة الحمام — مفقودة حالياً',
        caption: 'الحمام',
        isPlaceholder: true,
        placeholderLabel: 'TODO — صورة الحمام (بانتظار العميل)',
      },
      {
        id: 'balcony-lake-todo',
        alt: 'إطلالة البحيرة من البلكونة — مفقودة حالياً',
        caption: 'إطلالة البحيرة من البلكونة',
        isPlaceholder: true,
        placeholderLabel: 'TODO — صورة نظيفة لإطلالة البحيرة من البلكونة',
      },
    ] as ResortPhoto[],
  },

  water: {
    moment: 'الضهر',
    headline: 'الضهر.. على الماية.',
    highlightWord: 'الماية',
    text: 'حمامين سباحة مفتوحين طول السنة، ومكان مخصوص للأطفال يلعبوا فيه براحتهم، وانت قاعد مرتاح بتتفرج.',
    cta: 'شوف المرافق',
    chips: [
      { id: 'pool', label: 'حمام سباحة' },
      { id: 'kids', label: 'مكان للأطفال' },
      { id: 'beach', label: 'شاطئ' },
    ] as const,
    facilities: {
      pool: {
        id: 'pool-wide',
        src: ASSETS.poolWide,
        alt: 'لقطة واسعة لحمامي السباحة في نيو بانوراما ريزورت',
        caption: 'حمامان سباحة مفتوحان طول السنة وسط القباب الزرقاء',
        objectPosition: '50% 80%',
      },
      kids: {
        id: 'pool-kids',
        alt: 'منطقة ألعاب الأطفال المائية — بانتظار صورة مخصصة من العميل',
        caption: 'مكان مخصوص للأطفال للّعب بأمان',
        isPlaceholder: true,
        placeholderLabel: 'TODO — صورة مخصصة لمنطقة الأطفال (pool-kids)',
      },
      beach: {
        id: 'beach-terrace',
        src: ASSETS.terraceLake,
        alt: 'شاطئ وجلسة مطلة مباشرة على مياه بحيرة قارون',
        caption: 'شاطئ هادئ ومراكب على ضفاف بحيرة قارون',
        objectPosition: '50% 62%',
      },
    } as Record<'pool' | 'kids' | 'beach', ResortPhoto>,
  },

  island: {
    moment: 'العصر',
    headline: 'ركّب المركب.',
    highlightWord: 'المركب',
    text: 'مركب صغير يعدّي بيك قارون، وجزيرة مستنياك: خيمة، وأكل، وكوباية شاي على الرمل.',
    cta: 'اكتشف الجزيرة',
    confirmedBadge: 'مؤكد من العميل: رحلة مركب للجزيرة تشمل التخييم والأكل والشاي',
    todoNote: 'TODO – تفاصيل الأنشطة الإضافية والمواعيد والأسعار ومدة الرحلة تُؤكَّد من العميل',
    scrollPrompt: 'حرّك التمرير لمتابعة رحلة المركب نحو الجزيرة',
    boatPhoto: {
      id: 'lake-boats',
      src: ASSETS.lakeBoats,
      alt: 'مركبان مزينان على شاطئ بحيرة قارون قبل الإقلاع للجزيرة',
      objectPosition: '50% 78%',
    },
    gallery: [
      {
        id: 'island-camp',
        src: ASSETS.islandCamp,
        alt: 'خيام بدوية ومظلة مخططة على رمل الجزيرة أمام بحيرة قارون',
        caption: 'الخيام على شاطئ الجزيرة',
        objectPosition: '50% 72%',
      },
      {
        id: 'island-boy-tent',
        src: ASSETS.islandBoyTent,
        alt: 'طفل مبتسم بجانب خيمة التخييم وخلفه بحيرة قارون',
        caption: 'تخييم على الرمل',
        objectPosition: '50% 58%',
      },
      {
        id: 'island-sandboarding',
        src: ASSETS.islandSandboarding,
        alt: 'أصدقاء مع ألواح التزلج على الرمال — يُؤكَّد موقعه مع العميل',
        caption: 'على الكثبان الرملية (يُؤكَّد إذا كانت ضمن الجزيرة)',
        objectPosition: '50% 68%',
      },
      {
        id: 'island-dusk-play',
        src: ASSETS.islandDuskPlay,
        alt: 'لعب مضارب على الرمال وقت العصر والغروب',
        caption: 'لعب على الرمل وقت العصر',
        objectPosition: '50% 62%',
      },
      {
        id: 'lake-sunset-todo',
        alt: 'صورة غروب على البحيرة — مفقودة حالياً',
        caption: 'غروب على البحيرة',
        isPlaceholder: true,
        placeholderLabel: 'TODO — صورة غروب على البحيرة (lake-sunset)',
      },
    ] as ResortPhoto[],
  },

  weddings: {
    moment: 'الغروب',
    headline: 'لما الشمس تغيب، الفرحة تبدأ.',
    highlightWord: 'الفرحة',
    text: 'تلات قاعات: شذى، وقاعة على حمام السباحة، وقاعة على البحيرة. ولكل فرحة قاعتها.',
    cta: 'اطلب عرض سعر',
    provisionalNote: 'توزيع الصور على القاعات مبدئي ويُؤكَّد مع العميل',
    halls: [
      {
        id: 'shatha',
        name: 'شذى',
        subtitle: 'قاعة داخلية بسقف خشبي مثمّن وثريا كريستال (تعيين مبدئي للصور)',
        capacity: 'السعة: TODO – تُؤكَّد من العميل',
        lightMode: 'chandelier' as const,
        primaryImage: {
          id: 'hall-shatha-wide',
          src: ASSETS.hallShathaWide,
          alt: 'قاعة أفراح داخلية بسقف خشبي مثمن وأعمدة بيضاء مزخرفة وثريا كريستال',
          objectPosition: '50% 58%',
        },
        secondaryImage: {
          id: 'hall-shatha-chandelier',
          src: ASSETS.hallShathaChandelier,
          alt: 'تفاصيل الثريا الكريستال والسقف الخشبي في قاعة شذى',
          objectPosition: '50% 56%',
        },
      },
      {
        id: 'pool-hall',
        name: 'قاعة حمام السباحة',
        subtitle: 'قاعة احتفالات مطلة على حمام السباحة',
        capacity: 'السعة: TODO – تُؤكَّد من العميل',
        lightMode: 'pool-glow' as const,
        primaryImage: {
          id: 'hall-pool-todo',
          alt: 'قاعة حمام السباحة — بانتظار الصور من العميل',
          isPlaceholder: true,
          placeholderLabel: 'TODO — صور قاعة حمام السباحة (hall-pool-*)',
        },
      },
      {
        id: 'lake-hall',
        name: 'قاعة البحيرة',
        subtitle: 'مساحة مفتوحة على بحيرة قارون بمسرح تراس وخلفية قوس',
        capacity: 'السعة: TODO – تُؤكَّد من العميل',
        lightMode: 'stage-lights' as const,
        primaryImage: {
          id: 'hall-lake-dusk',
          src: ASSETS.hallLakeDusk,
          alt: 'قاعة أفراح مفتوحة على بحيرة قارون وقت الغروب مع مسرح وكراسي حمراء',
          objectPosition: '50% 64%',
        },
        secondaryImage: {
          id: 'hall-lake-kosha',
          src: ASSETS.hallLakeKosha,
          alt: 'كوشة وقوس أبيض مزين بالورود أمام بحيرة قارون',
          objectPosition: '50% 62%',
        },
      },
    ],
  },

  events: {
    moment: 'السهرة',
    headline: 'السهرة لسه في أولها.',
    highlightWord: 'السهرة',
    text: 'أنوار على البحيرة، وناس بتحبهم، وليلة مش هتتنسي.',
    cta: 'شوف الفعاليات',
    backdrop: {
      id: 'evening-aerial',
      src: ASSETS.eveningAerial,
      alt: 'منظر جوي لمنتجع نيو بانوراما وحمامي السباحة وقت المساء',
    },
    cards: [
      {
        id: 'event-1',
        title: 'فعالية قادمة (١) — TODO',
        date: 'التاريخ: TODO – محتوى من العميل',
        shortHint: 'اضغط للتفاصيل',
        details: 'تفاصيل الفعالية والبرنامج تُضاف فور استلام المحتوى من إدارة المنتجع.',
        slotLabel: 'TODO — event-1',
      },
      {
        id: 'event-2',
        title: 'فعالية قادمة (٢) — TODO',
        date: 'التاريخ: TODO – محتوى من العميل',
        shortHint: 'اضغط للتفاصيل',
        details: 'أمسية عائلية مفتوحة على ضفاف بحيرة قارون — البرنامج يُحدَّد مع العميل.',
        slotLabel: 'TODO — event-2',
      },
      {
        id: 'event-3',
        title: 'فعالية قادمة (٣) — TODO',
        date: 'التاريخ: TODO – محتوى من العميل',
        shortHint: 'اضغط للتفاصيل',
        details: 'فعالية نهاية الأسبوع أو رحلة جماعية — بانتظار المواعيد الرسمية.',
        slotLabel: 'TODO — event-3',
      },
    ],
  },

  booking: {
    moment: 'صباح جديد',
    headline: 'يومك مستنيك.',
    highlightWord: 'مستنيك',
    text: 'اختار يوم الوصول، وإحنا نجهز الباقي.',
    cta: 'احجز رحلتك',
    closingLine: 'وللراحة بقية.',
    image: {
      id: 'family-1',
      src: ASSETS.family1,
      alt: 'عائلة سعيدة تتجول داخل ممرات نيو بانوراما ريزورت وسط الخضرة والقباب',
      objectPosition: '50% 56%',
    },
    mockRoomsTitle: 'الغرف المقترحة (بيانات تجريبية)',
    mockRoomsNotice: 'بيانات تجريبية للعرض فقط — التوافر الفعلي والأسعار تُؤكَّد عبر واتساب مع الاستقبال.',
    mockRooms: [
      {
        id: 'std-double',
        name: 'غرفة قياسية بسرير مزدوج',
        note: 'تطل على المنتجع · السعر: TODO – من العميل',
      },
      {
        id: 'twin-balcony',
        name: 'غرفة بسريرين وبلكونة',
        note: 'تناسب الأصدقاء أو العائلات · السعر: TODO – من العميل',
      },
      {
        id: 'family-connect',
        name: 'إقامة عائلية — TODO',
        note: 'التفاصيل والسعة والسعر: TODO – من العميل',
      },
    ],
  },

  footer: {
    address: 'طريق بحيرة قارون، الفيوم، مصر (TODO – تأكيد العنوان التفصيلي مع العميل)',
    phone: '+20 XXX XXX XXXX (رقم تجريبي — TODO)',
    facebookUrl: 'https://www.facebook.com/new.panorama.resort',
    facebookHandle: 'facebook.com/new.panorama.resort',
    copyright: '© New Panorama Resort',
  },
} as const;
