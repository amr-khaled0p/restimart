const fs = require('fs');
const path = require('path');

// إنشاء مجلد dist إذا لم يكن موجودًا
const distDir = path.join(__dirname, '../dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// نسخ المجلدات والملفات
const copyDir = (src, dest) => {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
};

// نسخ المجلدات المطلوبة
const dirsToCopy = ['css', 'js', 'assets', 'components'];
dirsToCopy.forEach(dir => {
  const srcDir = path.join(__dirname, '../', dir);
  const destDir = path.join(distDir, dir);
  if (fs.existsSync(srcDir)) {
    copyDir(srcDir, destDir);
  }
});

// نسخ ملفات HTML
const htmlFiles = fs.readdirSync(path.join(__dirname, '../')).filter(file => file.endsWith('.html'));
htmlFiles.forEach(file => {
  const srcPath = path.join(__dirname, '../', file);
  const destPath = path.join(distDir, file);
  fs.copyFileSync(srcPath, destPath);
});

console.log('✅ تم بناء المشروع بنجاح!');
console.log(`📁 الملفات موجودة في: ${distDir}`);
