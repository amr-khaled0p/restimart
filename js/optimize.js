const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// دالة لتحسين ملفات CSS
const optimizeCSS = (cssContent) => {
  // إزالة التعليقات
  let optimized = cssContent.replace(/\/\*[\s\S]*?\*\//g, '');
  
  // إزالة المسافات الزائدة
  optimized = optimized.replace(/\s+/g, ' ');
  
  // إزالة المسافات حول الرموز
  optimized = optimized.replace(/\s*([{}:;,])\s*/g, '$1');
  
  // إزالة الفواصل المنقوطة الزائدة
  optimized = optimized.replace(/;}/g, '}');
  
  return optimized.trim();
};

// دالة لتحسين ملفات JavaScript
const optimizeJS = (jsContent) => {
  // إزالة التعليقات أحادية السطر
  let optimized = jsContent.replace(/\/\/.*$/gm, '');
  
  // إزالة التعليقات متعددة الأسطر
  optimized = optimized.replace(/\/\*[\s\S]*?\*\//g, '');
  
  // إزالة المسافات الزائدة
  optimized = optimized.replace(/\s+/g, ' ');
  
  return optimized.trim();
};

// دالة لتحسين ملفات HTML
const optimizeHTML = (htmlContent) => {
  // إزالة التعليقات
  let optimized = htmlContent.replace(/<!--[\s\S]*?-->/g, '');
  
  // إزالة المسافات الزائدة
  optimized = optimized.replace(/\s+/g, ' ');
  
  // إزالة المسافات حول العلامات
  optimized = optimized.replace(/\s*(<[^>]+>)\s*/g, '$1');
  
  return optimized.trim();
};

// دالة لضغط الملفات
const compressFile = (inputPath, outputPath) => {
  const input = fs.createReadStream(inputPath);
  const output = fs.createWriteStream(outputPath);
  const gzip = zlib.createGzip();
  
  return new Promise((resolve, reject) => {
    input.pipe(gzip).pipe(output);
    output.on('finish', resolve);
    output.on('error', reject);
  });
};

// دالة لتحسين المجلد
const optimizeDirectory = (dirPath) => {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  
  for (let entry of entries) {
    const entryPath = path.join(dirPath, entry.name);
    
    if (entry.isDirectory()) {
      optimizeDirectory(entryPath);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      
      switch (ext) {
        case '.css':
          const cssContent = fs.readFileSync(entryPath, 'utf8');
          const optimizedCSS = optimizeCSS(cssContent);
          fs.writeFileSync(entryPath, optimizedCSS);
          console.log(`✅ تم تحسين: ${entry.name}`);
          break;
          
        case '.js':
          const jsContent = fs.readFileSync(entryPath, 'utf8');
          const optimizedJS = optimizeJS(jsContent);
          fs.writeFileSync(entryPath, optimizedJS);
          console.log(`✅ تم تحسين: ${entry.name}`);
          break;
          
        case '.html':
          const htmlContent = fs.readFileSync(entryPath, 'utf8');
          const optimizedHTML = optimizeHTML(htmlContent);
          fs.writeFileSync(entryPath, optimizedHTML);
          console.log(`✅ تم تحسين: ${entry.name}`);
          break;
      }
      
      // ضغط الملفات
      if (['.css', '.js', '.html'].includes(ext)) {
        const gzPath = entryPath + '.gz';
        compressFile(entryPath, gzPath)
          .then(() => console.log(`📦 تم ضغط: ${entry.name}`))
          .catch(err => console.error(`❌ خطأ في الضغط: ${entry.name}`, err));
      }
    }
  }
};

// تشغيل التحسين
const distDir = path.join(__dirname, '../dist');
if (fs.existsSync(distDir)) {
  console.log('🚀 بدء تحسين الملفات...');
  optimizeDirectory(distDir);
  console.log('✅ تم الانتهاء من التحسين!');
} else {
  console.log('❌ مجلد dist غير موجود');
}
