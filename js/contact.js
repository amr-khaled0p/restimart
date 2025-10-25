// دالة لإرسال رسالة الاتصال
function submitContactForm(event) {
    event.preventDefault();
    
    // الحصول على قيم الحقول
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // التحقق من ملء الحقول المطلوبة
    if (!name || !email || !subject || !message) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    // محاكاة إرسال الرسالة
    alert(`شكراً ${name}! تم إرسال رسالتك بنجاح. سنقوم بالرد عليك قريباً.`);
    
    // إعادة تعيين النموذج
    document.getElementById('contact-form').reset();
}

// إضافة مستمع لحدث تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إضافة مستمع لحدث إرسال النموذج
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', submitContactForm);
    }
    
    // إضافة تأثيرات تفاعلية للحقول
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        // عند التركيز على الحقل
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        // عند فقدان التركيز من الحقل
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
});
