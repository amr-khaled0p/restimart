// دالة لتصفية القائمة حسب الفئة
function filterMenu(category) {
    // إزالة الفئة النشطة من جميع الأزرار
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => button.classList.remove('active'));
    
    // إضافة الفئة النشطة للزر المضغوط
    event.target.classList.add('active');
    
    // إظهار وإخفاء العناصر حسب الفئة
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// إضافة مستمعي الأحداث لأزرار التصفية
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.filter;
            filterMenu(category);
        });
    });
    
    // تفعيل زر "الكل" افتراضياً
    if (filterButtons.length > 0) {
        filterButtons[0].click();
    }
});

// دالة لإضافة العنصر إلى العربة
function addToCart(itemName, price) {
    // الحصول على عدد العناصر في العربة
    let cartCount = parseInt(document.getElementById('cart-count').textContent);
    
    // زيادة العدد
    cartCount++;
    
    // تحديث العرض
    document.getElementById('cart-count').textContent = cartCount;
    
    // إظهار رسالة تأكيد
    alert(`تم إضافة ${itemName} إلى العربة بسعر ${price} جنيه`);
}

// دالة لفتح صفحة الطلب (временно)
document.getElementById('cart-icon').addEventListener('click', function() {
    window.location.href = 'order.html';
});
