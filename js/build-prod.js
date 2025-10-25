const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// إنشاء مجلد dist إذا لم يكن موجودًا
const distDir = path.join(__dirname, '../dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// دالة لضغط الملفات
const compressFile = (inputPath, outputPath) => {
  const input = fs.createReadStream(inputPath);
  const output = fs.createWriteStream(outputPath);
  const gzip = zlib.createGzip();
  
  input.pipe(gzip).pipe(output);
};

// نسخ المجلدات والملفات مع الضغط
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
      
      // ضغط ملفات CSS و JS و HTML
      const ext = path.extname(entry.name).toLowerCase();
      if (['.css', '.js', '.html'].includes(ext)) {
        const gzPath = destPath + '.gz';
        compressFile(destPath, gzPath);
      }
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
  
  // ضغط ملف HTML
  const gzPath = destPath + '.gz';
  compressFile(destPath, gzPath);
});

// إنشاء ملف manifest للتطبيق
const manifest = {
  name: 'مطعمك',
  short_name: 'مطعمك',
  start_url: '/',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#e74c3c',
  icons: [
    {
      src: '/assets/icons/icon-192x192.png',
      sizes: '192x192',
      type: 'image/png'
    },
    {
      src: '/assets/icons/icon-512x512.png',
      sizes: '512x512',
      type: 'image/png'
    }
  ]
};

fs.writeFileSync(path.join(distDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

// إنشاء ملف robots.txt
const robotsTxt = `User-agent: *
Disallow:

Sitemap: https://your-restaurant.com/sitemap.xml
`;

fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt);

// إنشاء ملف sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://your-restaurant.com/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://your-restaurant.com/menu.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://your-restaurant.com/order.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://your-restaurant.com/contact.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://your-restaurant.com/about.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);

console.log('✅ تم بناء المشروع للإنتاج بنجاح!');
console.log(`📁 الملفات موجودة في: ${distDir}`);
console.log('📦 تم ضغط الملفات باستخدام Gzip');
console.log('📄 تم إنشاء ملفات manifest و robots.txt و sitemap.xml');
