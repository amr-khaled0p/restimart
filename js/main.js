// دالة لتحديث عربة التسوق (محاكاة)
function updateCart() {
    // هذه دالة محاكاة لتحديث عربة التسوق
    // في تطبيق حقيقي، سيتم جلب البيانات من قاعدة البيانات
    console.log('تحديث عربة التسوق');
}

// دالة لتبديل قائمة التنقل على الشاشات الصغيرة
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// دالة لتهيئة التطبيق
function initApp() {
    console.log('تطبيق مطعمك جاهز!');
    
    // إضافة مستمع لحدث تغيير حجم الشاشة
    window.addEventListener('resize', function() {
        // إزالة الفئة النشطة من القائمة في الشاشات الكبيرة
        if (window.innerWidth > 768) {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        }
    });
    
    // إضافة تأثيرات تفاعلية للعناصر
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// تشغيل التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    
    // إضافة مستمع لحدث النقر على زر القائمة المحمولة
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMobileMenu);
    }
});
