const fs = require('fs');
const path = require('path');

// دالة لحساب حجم الملفات
const getFileSize = (filePath) => {
  const stats = fs.statSync(filePath);
  return stats.size;
};

// دالة لتنسيق حجم الملفات
const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// دالة لتحليل أداء المجلد
const analyzePerformance = (dirPath) => {
  const results = {
    totalFiles: 0,
    totalSize: 0,
    fileTypes: {},
    largestFiles: [],
    recommendations: []
  };
  
  const analyzeDirectory = (currentPath) => {
    const entries = fs.readdirSync(currentPath, { withFileTypes: true });
    
    for (let entry of entries) {
      const entryPath = path.join(currentPath, entry.name);
      
      if (entry.isDirectory()) {
        analyzeDirectory(entryPath);
      } else {
        results.totalFiles++;
        const fileSize = getFileSize(entryPath);
        results.totalSize += fileSize;
        
        // تتبع أنواع الملفات
        const ext = path.extname(entry.name).toLowerCase() || 'no-extension';
        if (!results.fileTypes[ext]) {
          results.fileTypes[ext] = { count: 0, size: 0 };
        }
        results.fileTypes[ext].count++;
        results.fileTypes[ext].size += fileSize;
        
        // تتبع أكبر الملفات
        results.largestFiles.push({
          path: entryPath.replace(dirPath, ''),
          size: fileSize,
          formattedSize: formatBytes(fileSize)
        });
      }
    }
  };
  
  analyzeDirectory(dirPath);
  
  // ترتيب أكبر الملفات
  results.largestFiles.sort((a, b) => b.size - a.size);
  results.largestFiles = results.largestFiles.slice(0, 10);
  
  // ترتيب أنواع الملفات
  const sortedFileTypes = Object.entries(results.fileTypes)
    .sort((a, b) => b[1].size - a[1].size);
  
  results.fileTypes = Object.fromEntries(sortedFileTypes);
  
  // تقديم التوصيات
  if (results.totalSize > 5 * 1024 * 1024) { // أكثر من 5 ميجا
    results.recommendations.push('⚠️  حجم المشروع كبير جداً. فكر في تقسيم الملفات.');
  }
  
  for (const [ext, data] of Object.entries(results.fileTypes)) {
    if (ext === '.js' && data.size > 200 * 1024) { // أكثر من 200 KB
      results.recommendations.push('⚠️  ملفات JavaScript كبيرة جداً. فكر في تقسيم الكود.');
    }
    
    if (ext === '.css' && data.size > 100 * 1024) { // أكثر من 100 KB
      results.recommendations.push('⚠️  ملفات CSS كبيرة جداً. فكر في تقليل حجمها.');
    }
  }
  
  return results;
};

// دالة لطباعة النتائج
const printResults = (results) => {
  console.log('\
📊 تحليل أداء المشروع\
' + '='.repeat(50));
  
  console.log(`\
📁 إجمالي الملفات: ${results.totalFiles}`);
  console.log(`💾 الحجم الإجمالي: ${formatBytes(results.totalSize)}`);
  
  console.log('\
📂 أنواع الملفات:');
  for (const [ext, data] of Object.entries(results.fileTypes)) {
    console.log(`  ${ext}: ${data.count} ملف (${formatBytes(data.size)})`);
  }
  
  console.log('\
📈 أكبر الملفات:');
  for (const file of results.largestFiles) {
    console.log(`  ${file.path}: ${file.formattedSize}`);
  }
  
  if (results.recommendations.length > 0) {
    console.log('\
💡 التوصيات:');
    for (const recommendation of results.recommendations) {
      console.log(`  ${recommendation}`);
    }
  }
};

// تشغيل التحليل
const distDir = path.join(__dirname, '../dist');
if (fs.existsSync(distDir)) {
  console.log('🚀 بدء تحليل أداء المشروع...');
  const results = analyzePerformance(distDir);
  printResults(results);
} else {
  console.log('❌ مجلد dist غير موجود');
}
