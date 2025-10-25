const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// إعدادات النشر
const deployConfig = {
  production: {
    host: 'your-server.com',
    username: 'your-username',
    remotePath: '/var/www/restaurant',
    sshKey: '~/.ssh/id_rsa'
  },
  staging: {
    host: 'staging.your-server.com',
    username: 'your-username',
    remotePath: '/var/www/restaurant-staging',
    sshKey: '~/.ssh/id_rsa'
  }
};

// دالة للنشر
const deploy = (environment = 'production') => {
  const config = deployConfig[environment];
  
  if (!config) {
    console.error(`❌ بيئة النشر غير مدعومة: ${environment}`);
    process.exit(1);
  }
  
  console.log(`🚀 بدء النشر إلى ${environment}...`);
  
  try {
    // التحقق من وجود مجلد dist
    const distDir = path.join(__dirname, '../dist');
    if (!fs.existsSync(distDir)) {
      console.error('❌ مجلد dist غير موجود. يرجى تشغيل الأمر build أولاً.');
      process.exit(1);
    }
    
    // إنشاء أرشيف من المجلد
    const archiveName = `restaurant-${new Date().toISOString().slice(0, 10)}.tar.gz`;
    const archivePath = path.join(__dirname, '../', archiveName);
    
    console.log('📦 إنشاء أرشيف...');
    execSync(`tar -czf ${archivePath} -C ${distDir} .`, { stdio: 'inherit' });
    
    // نسخ الأرشيف إلى الخادم
    console.log('📤 نسخ الأرشيف إلى الخادم...');
    execSync(
      `scp -i ${config.sshKey} ${archivePath} ${config.username}@${config.host}:${config.remotePath}/`,
      { stdio: 'inherit' }
    );
    
    // استخراج الأرشيف على الخادم
    console.log('🔍 استخراج الأرشيف على الخادم...');
    execSync(
      `ssh -i ${config.sshKey} ${config.username}@${config.host} "cd ${config.remotePath} && tar -xzf ${archiveName} && rm ${archiveName}"`,
      { stdio: 'inherit' }
    );
    
    // تنظيف الأرشيف المحلي
    console.log('🧹 تنظيف الملفات المؤقتة...');
    fs.unlinkSync(archivePath);
    
    console.log(`✅ تم النشر بنجاح إلى ${environment}!`);
    console.log(`🌐 الرابط: http://${config.host}`);
    
  } catch (error) {
    console.error('❌ خطأ في النشر:', error.message);
    process.exit(1);
  }
};

// التحقق من المعاملات
const args = process.argv.slice(2);
const environment = args[0] || 'production';

// تشغيل النشر
deploy(environment);
