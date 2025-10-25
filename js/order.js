// دالة لتحديث كمية العنصر
function updateQuantity(button, change) {
    const quantityElement = button.parentElement.querySelector('.quantity');
    let quantity = parseInt(quantityElement.textContent);
    
    // تحديث الكمية
    quantity += change;
    
    // التأكد من أن الكمية لا تقل عن 1
    if (quantity < 1) quantity = 1;
    
    quantityElement.textContent = quantity;
    
    // هنا يمكن تحديث السعر الإجمالي للعنصر
    updateTotal();
}

// دالة لتحديث السعر الإجمالي
function updateTotal() {
    // هذه دالة محاكاة لتحديث السعر الإجمالي
    // في تطبيق حقيقي، سيتم حساب السعر الفعلي
    console.log('تحديث السعر الإجمالي');
}

// دالة لإزالة العنصر من العربة
function removeItem(button) {
    const cartItem = button.closest('.cart-item');
    cartItem.remove();
    
    // تحديث السعر الإجمالي
    updateTotal();
    
    // تحديث عدد العناصر في عربة التسوق (محاكاة)
    updateCartCount();
}

// دالة لتحديث عدد العناصر في عربة التسوق
function updateCartCount() {
    const cartItems = document.querySelectorAll('.cart-item');
    const cartCount = cartItems.length;
    
    // تحديث العرض في الواجهة (إذا كان متوفرًا)
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// إضافة مستمعي الأحداث عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إضافة مستمعي الأحداث لأزرار الكمية
    const minusButtons = document.querySelectorAll('.quantity-btn.minus');
    const plusButtons = document.querySelectorAll('.quantity-btn.plus');
    const removeButtons = document.querySelectorAll('.remove-item');
    
    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            updateQuantity(this, -1);
        });
    });
    
    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            updateQuantity(this, 1);
        });
    });
    
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            removeItem(this);
        });
    });
    
    // إضافة مستمع لزر إتمام الطلب
    const checkoutButton = document.querySelector('.checkout-btn');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', function() {
            alert('طلبك قيد المعالجة! سيتم توجيهك إلى صفحة الدفع.');
            // هنا يمكن إعادة التوجيه إلى صفحة الدفع
            // window.location.href = 'checkout.html';
        });
    }
});
