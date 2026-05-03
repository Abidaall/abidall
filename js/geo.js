const IRAQ_GEO = {
    governorates: [
        { id: 'baghdad', lat: 33.3152, lng: 44.3661, name: { ar: 'بغداد', en: 'Baghdad', ku: 'بەغدا' } },
        { id: 'erbil', lat: 36.1912, lng: 44.0091, name: { ar: 'أربيل', en: 'Erbil', ku: 'هەولێر' } },
        { id: 'basra', lat: 30.5081, lng: 47.8171, name: { ar: 'البصرة', en: 'Basra', ku: 'بەسرە' } },
        { id: 'sulaymaniyah', lat: 35.5558, lng: 45.4331, name: { ar: 'السليمانية', en: 'Sulaymaniyah', ku: 'سلێمانی' } },
        { id: 'duhok', lat: 36.8661, lng: 42.9904, name: { ar: 'دهوك', en: 'Duhok', ku: 'دهۆك' } },
        { id: 'najaf', lat: 32.0259, lng: 44.3463, name: { ar: 'النجف', en: 'Najaf', ku: 'نەجەف' } },
        { id: 'karbala', lat: 32.6160, lng: 44.0249, name: { ar: 'كربلاء', en: 'Karbala', ku: 'کەربەلا' } },
        { id: 'anbar', lat: 33.4217, lng: 43.3039, name: { ar: 'الأنبار', en: 'Anbar', ku: 'ئەنبار' } },
        { id: 'nineveh', lat: 36.3489, lng: 43.1577, name: { ar: 'نينوى', en: 'Nineveh', ku: 'نەینەوا' } },
        { id: 'kirkuk', lat: 35.4687, lng: 44.3921, name: { ar: 'كركوك', en: 'Kirkuk', ku: 'کەرکووک' } },
        { id: 'babil', lat: 32.4842, lng: 44.4305, name: { ar: 'بابل', en: 'Babil', ku: 'بابل' } },
        { id: 'diyala', lat: 33.7431, lng: 44.6461, name: { ar: 'ديالى', en: 'Diyala', ku: 'دیالە' } },
        { id: 'maysan', lat: 31.8411, lng: 47.1472, name: { ar: 'ميسان', en: 'Maysan', ku: 'میسان' } },
        { id: 'wasit', lat: 32.5022, lng: 45.8174, name: { ar: 'واسط', en: 'Wasit', ku: 'واست' } },
        { id: 'dhi_qar', lat: 31.0581, lng: 46.2574, name: { ar: 'ذي قار', en: 'Dhi Qar', ku: 'زی قار' } },
        { id: 'qadisiyah', lat: 31.9906, lng: 44.9304, name: { ar: 'القادسية', en: 'Qadisiyah', ku: 'قادسیە' } },
        { id: 'muthanna', lat: 31.3283, lng: 45.2764, name: { ar: 'المثنى', en: 'Muthanna', ku: 'موسەننا' } },
        { id: 'salah_al_din', lat: 34.6000, lng: 43.6823, name: { ar: 'صلاح الدين', en: 'Salah al-Din', ku: 'سەلاحەدین' } },
        { id: 'halabja', lat: 35.1778, lng: 45.9861, name: { ar: 'حلبجة', en: 'Halabja', ku: 'هەڵەبجە' } }
    ],
    districts: {
        'baghdad': [
            { id: 'mansour', lat: 33.3180, lng: 44.3450, name: { ar: 'المنصور', en: 'Mansour', ku: 'مەنسوور' } },
            { id: 'karrada', lat: 33.3015, lng: 44.4209, name: { ar: 'الكرادة', en: 'Karrada', ku: 'کەرادە' } },
            { id: 'yarmouk', lat: 33.3100, lng: 44.3400, name: { ar: 'اليرموك', en: 'Yarmouk', ku: 'یەرمووک' } },
            { id: 'jadriya', lat: 33.2842, lng: 44.3822, name: { ar: 'الجادرية', en: 'Jadriya', ku: 'جادریە' } },
            { id: 'zayuna', lat: 33.3323, lng: 44.4533, name: { ar: 'زيونة', en: 'Zayuna', ku: 'زەیونە' } },
            { id: 'dora', lat: 33.2500, lng: 44.3800, name: { ar: 'الدورة', en: 'Dora', ku: 'دۆرە' } },
            { id: 'kadhimiyah', lat: 33.3768, lng: 44.3421, name: { ar: 'الكاظمية', en: 'Kadhimiyah', ku: 'کازمیە' } }
        ],
        'erbil': [
            { id: 'empire', lat: 36.1901, lng: 43.9930, name: { ar: 'إمباير وورلد', en: 'Empire World', ku: 'ئیمپایەر وۆرڵد' } },
            { id: 'dream_city', lat: 36.1950, lng: 43.9900, name: { ar: 'دريم سيتي', en: 'Dream City', ku: 'دریم سیتی' } },
            { id: 'bakhtiari', lat: 36.1850, lng: 44.0150, name: { ar: 'بختياري', en: 'Bakhtiari', ku: 'بەختیاری' } },
            { id: 'ankawa', lat: 36.2285, lng: 43.9961, name: { ar: 'عنكاوا', en: 'Ankawa', ku: 'عەنکاوە' } },
            { id: 'village_atlantic', lat: 36.1450, lng: 44.0300, name: { ar: 'القرية الأطلسية', en: 'Atlantic Village', ku: 'ئەتڵانتیک ڤیلێج' } }
        ],
        'basra': [
            { id: 'basra_center', lat: 30.5081, lng: 47.8171, name: { ar: 'مركز البصرة', en: 'Basra Center', ku: 'ناوەندی بەسرە' } },
            { id: 'zubair', lat: 30.3900, lng: 47.7000, name: { ar: 'الزبير', en: 'Zubair', ku: 'زوبەیر' } },
            { id: 'fao', lat: 29.9700, lng: 48.4700, name: { ar: 'الفاو', en: 'Fao', ku: 'فاو' } }
        ]
    }
};

window.IRAQ_GEO = IRAQ_GEO;
