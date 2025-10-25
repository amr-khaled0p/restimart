// دالة لتمرير الصفحة إلى قسم معين
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// دالة لإضافة تأثيرات عند تحميل الصفحة
function initPrivacyPage() {
    // إضافة تأثيرات انتقالية للمحتوى
    const sections = document.querySelectorAll('.privacy-section-content');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        section.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // إظهار المحتوى تدريجياً
    setTimeout(() => {
        sections.forEach(section => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        });
    }, 100);
}

// دالة لتحديث تاريخ آخر تحديث (محاكاة)
function updateLastModified() {
    const dateElement = document.querySelector('.privacy-date p');
    if (dateElement) {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const formattedDate = now.toLocaleDateString('ar-EG', options);
        dateElement.textContent = `آخر تحديث: ${formattedDate}`;
    }
}

// إضافة مستمع لحدث تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initPrivacyPage();
    
    // تحديث تاريخ آخر تعديل (في تطبيق حقيقي، سيتم جلب التاريخ من الخادم)
    updateLastModified();
});
