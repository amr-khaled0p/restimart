// دالة لإظهار نموذج التسجيل
function showRegisterForm() {
    document.getElementById('login-form').classList.remove('active');
    document.getElementById('register-form').classList.add('active');
}

// دالة لإظهار نموذج الدخول
function showLoginForm() {
    document.getElementById('register-form').classList.remove('active');
    document.getElementById('login-form').classList.add('active');
}

// منع إرسال النموذج ومحاكاة عملية تسجيل الدخول
document.addEventListener('DOMContentLoaded', function() {
    // نموذج تسجيل الدخول
    const loginForm = document.querySelector('#login-form form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // محاكاة عملية تسجيل الدخول
            if (email && password) {
                alert('تم تسجيل الدخول بنجاح!');
                // هنا يمكن إعادة توجيه المستخدم إلى الصفحة الرئيسية
                // window.location.href = 'index.html';
            } else {
                alert('يرجى ملء جميع الحقول');
            }
        });
    }
    
    // نموذج التسجيل
    const registerForm = document.querySelector('#register-form form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const phone = document.getElementById('register-phone').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            
            // التحقق من تطابق كلمات المرور
            if (password !== confirmPassword) {
                alert('كلمات المرور غير متطابقة');
                return;
            }
            
            // محاكاة عملية التسجيل
            if (name && email && phone && password) {
                alert('تم إنشاء الحساب بنجاح!');
                // إعادة توجيه إلى نموذج الدخول
                showLoginForm();
            } else {
                alert('يرجى ملء جميع الحقول');
            }
        });
    }
});
