export const translations = {
    uz: {
        calculate: "Oyligingizni Hisoblash",
        start: "Hisoblashni Boshlash",
        cancel: "Bekor qilish",
        earned: "HISOB-KITOB BOSHLANGANIDAN BERI TOPILGAN MABLAG':",
        reset: "Hisobni Qayta O'rnatish",
        enterSalary: "Oylik Maoshingizni Kiriting",
        subtitle: "Bir oyda qancha maosh olasiz?",
        tagline: "Jonli maosh kalkulyatori",
        footer: "Aniq va tezkor hisob-kitob tizimi ⚡",
        perSecond: "har sekundda",
        basedOn: "Oyiga {salary} {currency} asosida (160 soat)",
        milestoneHit: "🎉 {amount} ga yetdingiz!",
        milestoneRecord: "💰 Yangi rekord!",
        milestoneRoll: "🚀 Zo'r ketayapti!",
        inTime: "da",
        regions: {
            centralAsia: "🌍 Markaziy Osiyo",
            popular: "🌍 Ommabop",
            asia: "🌍 Osiyo",
            other: "🌍 Boshqa"
        }
    },
    ru: {
        calculate: "Рассчитать зарплату",
        start: "Начать расчет",
        cancel: "Отмена",
        earned: "ЗАРАБОТАНО С МОМЕНТА ЗАПУСКА:",
        reset: "Сбросить расчет",
        enterSalary: "Введите вашу зарплату",
        subtitle: "Сколько вы зарабатываете в месяц?",
        tagline: "Калькулятор зарплаты в реальном времени",
        footer: "Создано с точностью и профессионализмом ⚡",
        perSecond: "в секунду",
        basedOn: "На основе {salary} {currency} / мес (160 ч)",
        milestoneHit: "🎉 Достигли {amount}!",
        milestoneRecord: "💰 Новый рекорд!",
        milestoneRoll: "🚀 Отличный результат!",
        inTime: "за",
        regions: {
            centralAsia: "🌍 Центральная Азия",
            popular: "🌍 Популярные",
            asia: "🌍 Азия",
            other: "🌍 Другое"
        }
    },
    en: {
        calculate: "Calculate Salary",
        start: "Start Calculation",
        cancel: "Cancel",
        earned: "EARNED SINCE START OF CALCULATION",
        reset: "Reset Calculation",
        enterSalary: "Enter Your Monthly Salary",
        subtitle: "How much do you earn per month?",
        tagline: "Live salary calculator",
        footer: "Engineered with precision and performance ⚡",
        perSecond: "per second",
        basedOn: "Based on {salary} {currency} / month (160 hrs)",
        milestoneHit: "🎉 Hit {amount}!",
        milestoneRecord: "💰 New milestone!",
        milestoneRoll: "🚀 On a roll!",
        inTime: "in",
        regions: {
            centralAsia: "🌍 Central Asia",
            popular: "🌍 Popular",
            asia: "🌍 Asia",
            other: "🌍 Other"
        }
    },
};

export const groupedCurrencies = [
    {
        region: "centralAsia",
        items: [
            { code: 'UZS', symbol: 'so\'m', name: 'Uzbek Som', flag: '🇺🇿' },
            { code: 'KZT', symbol: '₸', name: 'Kazakh Tenge', flag: '🇰🇿' },
            { code: 'KGS', symbol: 'с', name: 'Kyrgyz Som', flag: '🇰🇬' },
            { code: 'TJS', symbol: 'смн', name: 'Tajik Somoni', flag: '🇹🇯' },
            { code: 'TMT', symbol: 'm', name: 'Turkmen Manat', flag: '🇹🇲' },
            { code: 'AZN', symbol: '₼', name: 'Azerbaijani Manat', flag: '🇦🇿' },
        ]
    },
    {
        region: "popular",
        items: [
            { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
            { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
            { code: 'GBP', symbol: '£', name: 'Pound', flag: '🇬🇧' },
            { code: 'RUB', symbol: '₽', name: 'Russian Ruble', flag: '🇷🇺' },
            { code: 'TRY', symbol: '₺', name: 'Turkish Lira', flag: '🇹🇷' },
        ]
    },
    {
        region: "asia",
        items: [
            { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
            { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳' },
            { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
            { code: 'KRW', symbol: '₩', name: 'South Korean Won', flag: '🇰🇷' },
        ]
    },
    {
        region: "other",
        items: [
            { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
            { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
            { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc', flag: '🇨🇭' },
            { code: 'SAR', symbol: 'ر.с', name: 'Saudi Riyal', flag: '🇸🇦' },
            { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪' },
            { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷' },
            { code: 'MXN', symbol: '$', name: 'Mexican Peso', flag: '🇲🇽' },
            { code: 'ZAR', symbol: 'R', name: 'South African Rand', flag: '🇿🇦' },
            { code: 'UAH', symbol: '₴', name: 'Ukrainian Hryvnia', flag: '🇺🇦' },
        ]
    }
];

// Flat list for easy lookup
export const currencies = groupedCurrencies.flatMap(g => g.items);
