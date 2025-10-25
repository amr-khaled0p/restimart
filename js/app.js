// ملف الجافا سكريبت العام للتطبيق

// دالة لتبديل القائمة المحمولة
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (navMenu && menuToggle) {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    }
}

// دالة لتحديث عربة التسوق
function updateCartCount(count) {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

// دالة لإضافة عنصر إلى العربة
function addToCart(itemName, price) {
    // الحصول على عدد العناصر في العربة
    let cartCount = parseInt(document.getElementById('cart-count').textContent) || 0;
    
    // زيادة العدد
    cartCount++;
    
    // تحديث العرض
    updateCartCount(cartCount);
    
    // إظهار رسالة تأكيد
    showMessage(`تم إضافة ${itemName} إلى العربة`, 'success');
}

// دالة لإظهار رسالة
function showMessage(message, type = 'info') {
    // إنشاء عنصر الرسالة
    const messageElement = document.createElement('div');
    messageElement.className = `alert alert-${type}`;
    messageElement.textContent = message;
    
    // إضافة الرسالة إلى الصفحة
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(messageElement, container.firstChild);
    
    // إزالة الرسالة بعد 3 ثواني
    setTimeout(() => {
        messageElement.remove();
    }, 3000);
}

// دالة للتحقق من صحة النموذج
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// دالة لتهيئة التطبيق
function initApp() {
    // إضافة مستمع لحدث النقر على زر القائمة المحمولة
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // إضافة مستمع لحدث إرسال النماذج
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showMessage('يرجى ملء جميع الحقول المطلوبة', 'error');
            }
        });
    });
    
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
    
    console.log('تطبيق مطعمك جاهز!');
}

// دالة لتحميل المزيد من المحتوى (للاستخدام في الصفحات الطويلة)
function loadMoreContent() {
    const loadMoreButton = document.querySelector('.load-more');
    if (loadMoreButton) {
        loadMoreButton.innerHTML = '<span class="loading"></span> جاري التحميل...';
        
        // محاكاة تحميل المحتوى
        setTimeout(() => {
            loadMoreButton.innerHTML = 'تحميل المزيد';
            showMessage('تم تحميل المزيد من المحتوى', 'success');
        }, 1500);
    }
}

// دالة لضبط حجم الخط حسب تفضيل المستخدم
function adjustFontSize(size) {
    const body = document.body;
    body.classList.remove('large-text', 'extra-large-text');
    
    if (size === 'large') {
        body.classList.add('large-text');
    } else if (size === 'extra-large') {
        body.classList.add('extra-large-text');
    }
}

// دالة لتبديل وضع التباين العالي
function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
}

// إضافة مستمع لحدث تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    
    // إضافة مستمع لحدث النقر على زر تحميل المزيد
    const loadMoreButton = document.querySelector('.load-more');
    if (loadMoreButton) {
        loadMoreButton.addEventListener('click', loadMoreContent);
    }
    
    // إضافة مستمع لحدث النقر على زر سهولة الوصول
    const accessibilityButtons = document.querySelectorAll('[data-accessibility]');
    accessibilityButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.dataset.accessibility;
            switch(action) {
                case 'large-text':
                    adjustFontSize('large');
                    break;
                case 'extra-large-text':
                    adjustFontSize('extra-large');
                    break;
                case 'normal-text':
                    adjustFontSize('normal');
                    break;
                case 'high-contrast':
                    toggleHighContrast();
                    break;
            }
        });
    });
});
