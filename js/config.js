// ملف التكوين العام للتطبيق

// إعدادات التطبيق
const AppConfig = {
    // معلومات المطعم
    restaurant: {
        name: "مطعمك",
        description: "أفضل الأطعمة في المدينة مع خدمة توصيل سريعة",
        address: "شارع الطعام، الحي التجاري، القاهرة",
        phone: "0123456789",
        email: "info@restaurant.com",
        workingHours: "من 10:00 صباحاً إلى 11:00 مساءً"
    },
    
    // إعدادات عربة التسوق
    cart: {
        maxItems: 50,
        deliveryFee: 20,
        minOrderAmount: 50
    },
    
    // إعدادات API (للاستخدام المستقبلي)
    api: {
        baseUrl: "https://api.restaurant.com",
        version: "v1"
    },
    
    // إعدادات التخزين المحلي
    storage: {
        cartKey: "restaurant_cart",
        userKey: "restaurant_user",
        preferencesKey: "restaurant_preferences"
    },
    
    // إعدادات التصميم
    design: {
        primaryColor: "#e74c3c",
        secondaryColor: "#3498db",
        accentColor: "#27ae60"
    },
    
    // إعدادات اللغات
    languages: {
        default: "ar",
        supported: ["ar", "en"]
    },
    
    // إعدادات الوقت
    timing: {
        animationDuration: 300,
        notificationTimeout: 3000,
        autoSaveInterval: 30000
    }
};

// دالة للحصول على إعدادات التطبيق
function getAppConfig() {
    return AppConfig;
}

// دالة للحصول على إعدادات محددة
function getConfig(section, key = null) {
    if (key) {
        return AppConfig[section] ? AppConfig[section][key] : null;
    }
    return AppConfig[section] || null;
}

// تصدير الإعدادات
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AppConfig, getAppConfig, getConfig };
} else {
    window.AppConfig = AppConfig;
    window.getAppConfig = getAppConfig;
    window.getConfig = getConfig;
}
