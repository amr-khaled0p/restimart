// دالة لتتبع الطلب
function trackOrder(event) {
    event.preventDefault();
    
    // الحصول على رقم الطلب
    const orderNumber = document.getElementById('order-number').value;
    
    // التحقق من صحة رقم الطلب (محاكاة)
    if (!orderNumber) {
        alert('يرجى إدخال رقم الطلب');
        return;
    }
    
    // محاكاة عملية تتبع الطلب
    // في تطبيق حقيقي، سيتم جلب البيانات من قاعدة البيانات
    console.log(`تتبع الطلب: ${orderNumber}`);
    
    // إظهار حالة الطلب
    document.getElementById('order-status').style.display = 'block';
    
    // تمرير الصفحة إلى حالة الطلب
    document.getElementById('order-status').scrollIntoView({
        behavior: 'smooth'
    });
}

// دالة لتحديث حالة الطلب (محاكاة)
function updateOrderStatus() {
    // هذه دالة محاكاة لتحديث حالة الطلب في الوقت الفعلي
    console.log('تحديث حالة الطلب');
}

// إضافة مستمع لحدث تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إضافة مستمع لحدث إرسال نموذج تتبع الطلب
    const trackingForm = document.getElementById('tracking-form');
    if (trackingForm) {
        trackingForm.addEventListener('submit', trackOrder);
    }
    
    // محاكاة تحديث حالة الطلب كل 30 ثانية
    setInterval(updateOrderStatus, 30000);
});
