// دالة لتحريك العناصر عند التمرير
function animateOnScroll() {
    const elements = document.querySelectorAll('.team-member, .philosophy-item');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// إضافة تأثيرات عند تحميل الصفحة
function initAboutPage() {
    // إضافة تأثيرات انتقالية لعناصر فريق العمل
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach((member, index) => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(20px)';
        member.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        member.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // إضافة تأثيرات انتقالية لعناصر الفلسفة
    const philosophyItems = document.querySelectorAll('.philosophy-item');
    philosophyItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        item.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // تشغيل التأثيرات عند التمرير
    window.addEventListener('scroll', animateOnScroll);
    
    // تشغيل التأثيرات فور تحميل الصفحة
    setTimeout(animateOnScroll, 100);
}

// إضافة مستمع لحدث تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initAboutPage();
});
