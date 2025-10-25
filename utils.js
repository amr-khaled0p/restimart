// ملف الأدوات المساعدة

// دالة لتنسيق العملات
function formatCurrency(amount, currency = 'جنيه') {
    return `${amount.toFixed(2)} ${currency}`;
}

// دالة لتنسيق التواريخ
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', options);
}

// دالة لتوليد معرف فريد
function generateId(prefix = 'item') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// دالة للتحقق من صحة البريد الإلكتروني
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// دالة للتحقق من صحة رقم الهاتف
function validatePhone(phone) {
    const re = /^01[0-9]{9}$/;
    return re.test(phone);
}

// دالة لحساب العمر من تاريخ الميلاد
function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

// دالة لتحويل النص إلى slug
function slugify(text) {
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')           // استبدال المسافات بشرطة
        .replace(/[^\w\-]+/g, '')       // إزالة جميع الأحرف غير الأبجدية الرقمية
        .replace(/\-\-+/g, '-')         // استبدال شرطات متعددة بشرطة واحدة
        .replace(/^-+/, '')             // إزالة الشرطات من البداية
        .replace(/-+$/, '');            // إزالة الشرطات من النهاية
}

// دالة لحساب المسافة بين نقطتين (لحساب تكلفة التوصيل)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // نصف قطر الأرض بالكيلومتر
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const d = R * c; // المسافة بالكيلومتر
    return d;
}

// دالة مساعدة لتحويل الدرجات إلى راديان
function deg2rad(deg) {
    return deg * (Math.PI/180);
}

// دالة ل miesz خلط مصفوفة عشوائياً
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// دالة ل debounce الوظائف
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        
        const callNow = immediate && !timeout;
        
        clearTimeout(timeout);
        
        timeout = setTimeout(later, wait);
        
        if (callNow) func.apply(context, args);
    };
}

// دالة ل throttle الوظائف
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// دالة لجلب البيانات من التخزين المحلي
function getFromStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('خطأ في جلب البيانات من التخزين:', error);
        return null;
    }
}

// دالة لحفظ البيانات في التخزين المحلي
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('خطأ في حفظ البيانات في التخزين:', error);
        return false;
    }
}

// دالة لحذف البيانات من التخزين المحلي
function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('خطأ في حذف البيانات من التخزين:', error);
        return false;
    }
}

// تصدير الوظائف
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatCurrency,
        formatDate,
        generateId,
        validateEmail,
        validatePhone,
        calculateAge,
        slugify,
        calculateDistance,
        shuffleArray,
        debounce,
        throttle,
        getFromStorage,
        saveToStorage,
        removeFromStorage
    };
} else {
    window.Utils = {
        formatCurrency,
        formatDate,
        generateId,
        validateEmail,
        validatePhone,
        calculateAge,
        slugify,
        calculateDistance,
        shuffleArray,
        debounce,
        throttle,
        getFromStorage,
        saveToStorage,
        removeFromStorage
    };
}
