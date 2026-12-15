
const characters = [
    {
        id: "el-kebeer",
        name: "الكبير",
        actor: "أحمد مكي",
        role: "عمدة المزاريطة",
        image: "assets/characters/el-kebeer.png",
        color: "#E4B964",
        bio: "عمدة قرية المزاريطة، يتميز بشخصيته القوية وتمسكه بالعادات والتقاليد، ويواجه الكثير من المواقف الكوميدية مع إخوته وأهل القرية.",
        traits: ["القيادة", "الجدية", "التمسك بالتقاليد"]
    },
    {
        id: "johnny",
        name: "جوني",
        actor: "أحمد مكي",
        role: "الأخ القادم من أمريكا",
        image: "assets/characters/johnny.png",
        color: "#80C7BE",
        bio: "شقيق الكبير الذي نشأ في أمريكا، ويختلف عنه في أسلوب الحياة والتفكير، مما يؤدي إلى الكثير من المواقف الطريفة.",
        traits: ["المرح", "الانفتاح", "المغامرة"]
    },
    {
        id: "hazaloum",
        name: "حزلقوم",
        actor: "أحمد مكي",
        role: "الأخ صاحب المغامرات",
        image: "assets/characters/hazaloum.png",
        color: "#E79A60",
        bio: "شقيق الكبير وجوني، يتميز بطريقته الخاصة في الكلام والتفكير، ويخوض مغامرات غير متوقعة بطابع كوميدي مميز.",
        traits: ["العفوية", "الطموح", "الكوميديا"]
    },
    {
        id: "marbouha",
        name: "مربوحة",
        actor: "رحمة أحمد فرج",
        role: "زوجة الكبير",
        image: "assets/characters/marbouha.png",
        color: "#E5A1A5",
        bio: "زوجة الكبير التي تضيف إلى الدوار الكثير من المواقف الكوميدية بعفويتها وشخصيتها المرحة وأفكارها غير التقليدية.",
        traits: ["العفوية", "المرح", "الابتكار"]
    },
    {
        id: "hagras",
        name: "هجرس",
        actor: "محمد سلام",
        role: "صديق جوني",
        image: "assets/characters/hagras.png",
        color: "#A8BE83",
        bio: "صديق جوني المقرب، يشاركه الكثير من المغامرات والأفكار التي تتحول عادة إلى مواقف كوميدية.",
        traits: ["الوفاء", "الحماس", "المرح"]
    },
    {
        id: "fazaa",
        name: "فزاع",
        actor: "هشام إسماعيل",
        role: "مساعد الكبير",
        image: "assets/characters/fazaa.png",
        color: "#EACB83",
        bio: "أحد أقرب مساعدي الكبير في المزاريطة، ويشارك في تنفيذ مهامه وسط الكثير من الأحداث والمواقف الطريفة.",
        traits: ["الوفاء", "البساطة", "الشجاعة"]
    },
    {
        id: "rabie",
        name: "دكتور ربيع",
        actor: "بيومي فؤاد",
        role: "طبيب المزاريطة",
        image: "assets/characters/rabie.png",
        color: "#9EC7D6",
        bio: "طبيب القرية الذي يجد نفسه دائماً وسط المواقف الغريبة والمشكلات غير المتوقعة لأهل المزاريطة.",
        traits: ["الفكاهة", "الثقة", "الغرابة"]
    },
    {
        id: "hedeya",
        name: "هدية",
        actor: "دنيا سمير غانم",
        role: "زوجة الكبير في المواسم الأولى",
        image: "assets/characters/hedeya.png",
        color: "#DDA185",
        bio: "إحدى الشخصيات الرئيسية في المواسم الأولى، تتميز بشخصيتها القوية وعلاقتها المميزة بالكبير وأهل الدوار.",
        traits: ["القوة", "الذكاء", "الطيبة"]
    }
];

const seasons = [
    {
        number: 1,
        year: 2010,
        image: "assets/seasons/season-1.jpg",
        description: "بداية الحكاية والتعرف على الكبير وجوني وعالم المزاريطة."
    },
    {
        number: 2,
        year: 2011,
        image: "assets/seasons/season-2.jpg",
        description: "مغامرات جديدة ومواقف كوميدية بين الكبير وجوني وأهل القرية."
    },
    {
        number: 3,
        year: 2013,
        image: "assets/seasons/season-3.jpg",
        description: "تستمر الحكايات والمواقف غير المتوقعة في عالم المزاريطة."
    },
    {
        number: 4,
        year: 2014,
        image: "assets/seasons/season-4.jpg",
        description: "مزيد من المغامرات والشخصيات والمواقف الكوميدية."
    },
    {
        number: 5,
        year: 2015,
        image: "assets/seasons/season-5.jpg",
        description: "حكايات جديدة تأخذ الشخصيات إلى مغامرات مختلفة."
    },
    {
        number: 6,
        year: 2022,
        image: "assets/seasons/season-6.jpg",
        description: "عودة المزاريطة بعد غياب، مع مربوحة ومغامرات جديدة."
    },
    {
        number: 7,
        year: 2023,
        image: "assets/seasons/season-7.jpg",
        description: "تستمر مغامرات الكبير ومربوحة وجوني وأهل المزاريطة."
    },
    {
        number: 8,
        year: 2024,
        image: "assets/seasons/season-8.jpg",
        description: "موسم جديد مليء بالمواقف الكوميدية والمغامرات غير المتوقعة."
    }
];

const products = [
    {
        id: "shirt",
        name: "تيشيرت الكبير",
        price: 450,
        image: "assets/merch/shirt.webp"
    },
    {
        id: "mug",
        name: "مج المزاريطة",
        price: 180,
        image: "assets/merch/mug.webp"
    },
    {
        id: "tote",
        name: "شنطة حزلقوم",
        price: 250,
        image: "assets/merch/tote.webp"
    },
    {
        id: "stickers",
        name: "ستيكرز أهل المزاريطة",
        price: 100,
        image: "assets/merch/stickers.webp"
    }
];

const locations = {
    house: {
        name: "دوار الكبير",
        description: "بيت الكبير ومركز الأحداث العائلية والمواقف الكوميدية في المزاريطة."
    },
    clinic: {
        name: "عيادة دكتور ربيع",
        description: "المكان الذي يلجأ إليه أهل المزاريطة عند مواجهة المشكلات الصحية، والمواقف الطريفة."
    },
    square: {
        name: "ساحة المزاريطة",
        description: "مكان تجمع أهل القرية والاحتفالات والفعاليات والمغامرات المختلفة."
    }
};
