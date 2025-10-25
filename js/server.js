const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// إعدادات الخادم
const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || 'localhost';

// أنواع الملفات المدعومة
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'font/eot'
};

// دالة لمعالجة الطلبات
const requestHandler = (req, res) => {
  // تحليل عنوان URL
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;
  
  // تحديد الصفحة الرئيسية
  if (pathname === '/') {
    pathname = '/index.html';
  }
  
  // تحديد مسار الملف
  const filePath = path.join(__dirname, pathname);
  
  // التحقق من وجود الملف
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      // إذا لم يوجد الملف، إرجاع صفحة 404
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - الصفحة غير موجودة</h1>');
      return;
    }
    
    // الحصول على امتداد الملف
    const ext = path.parse(filePath).ext;
    
    // تحديد نوع المحتوى
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    
    // قراءة الملف وإرساله
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end('<h1>500 - خطأ في الخادم</h1>');
        return;
      }
      
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    });
  });
};

// إنشاء الخادم
const server = http.createServer(requestHandler);

// تشغيل الخادم
server.listen(PORT, HOST, () => {
  console.log(`🚀 الخادم يعمل على http://${HOST}:${PORT}`);
  console.log(`📂 مجلد العمل: ${__dirname}`);
  console.log(`🔄 اضغط على Ctrl+C لإيقاف الخادم`);
});

// معالجة إشارات الإيقاف
process.on('SIGINT', () => {
  console.log('\
🛑 إيقاف الخادم...');
  server.close(() => {
    console.log('✅ تم إيقاف الخادم بنجاح');
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  console.log('\
🛑 إيقاف الخادم...');
  server.close(() => {
    console.log('✅ تم إيقاف الخادم بنجاح');
    process.exit(0);
  });
});
