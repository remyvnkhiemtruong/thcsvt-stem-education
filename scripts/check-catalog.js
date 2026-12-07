/**
 * THCSVT STEM Education - Catalog Integrity & Cleanliness Checker
 * Usage: node scripts/check-catalog.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 [THCSVT STEM Check] Đang kiểm tra tính toàn vẹn của dữ liệu và cấu trúc kho...');

const ROOT_DIR = path.resolve(__dirname, '..');
const SIMS_DATA_PATH = path.join(ROOT_DIR, 'assets', 'js', 'sims-data.js');

if (!fs.existsSync(SIMS_DATA_PATH)) {
  console.error('❌ Không tìm thấy tệp:', SIMS_DATA_PATH);
  process.exit(1);
}

const fileContent = fs.readFileSync(SIMS_DATA_PATH, 'utf-8');
const match = fileContent.match(/const VVK_SIMULATIONS = (\[[\s\S]*?\]);/);
if (!match) {
  console.error('❌ Không thể phân tích mảng VVK_SIMULATIONS từ sims-data.js');
  process.exit(1);
}

let sims;
try {
  sims = JSON.parse(match[1]);
} catch (e) {
  console.error('❌ Lỗi cú pháp JSON trong VVK_SIMULATIONS:', e.message);
  process.exit(1);
}

console.log(`✅ Đã nạp danh mục: ${sims.length} bài học mô phỏng.`);

let errors = 0;
let warnings = 0;

// 1. Kiểm tra số lượng và trùng lặp ID
if (sims.length !== 120) {
  console.error(`❌ Số lượng mô phỏng là ${sims.length}, kỳ vọng: 120.`);
  errors++;
} else {
  console.log('✅ Số lượng bài học khớp chuẩn 120 mô phỏng.');
}

const seenIds = new Set();
const duplicateIds = new Set();
for (const s of sims) {
  if (seenIds.has(s.id)) {
    duplicateIds.add(s.id);
  }
  seenIds.add(s.id);
}

if (duplicateIds.size > 0) {
  console.error(`❌ Phát hiện ID trùng lặp: ${Array.from(duplicateIds).join(', ')}`);
  errors++;
} else {
  console.log('✅ 100% ID là duy nhất (không trùng lặp).');
}

// 2. Kiểm tra tồn tại file và từ khóa
let missingPaths = 0;
let missingKeywords = 0;

for (const s of sims) {
  const viFile = path.join(ROOT_DIR, s.viPath);
  const enFile = path.join(ROOT_DIR, s.enPath);

  if (!fs.existsSync(viFile)) {
    console.error(`❌ Thiếu file viPath: ${s.viPath} (ID: ${s.id})`);
    missingPaths++;
  }
  if (!fs.existsSync(enFile)) {
    console.error(`❌ Thiếu file enPath: ${s.enPath} (ID: ${s.id})`);
    missingPaths++;
  }

  if (!s.keywords || !s.keywords.vi || !s.keywords.en || s.keywords.vi.length === 0 || s.keywords.en.length === 0) {
    console.error(`❌ Thiếu từ khóa keywords song ngữ: ID ${s.id}`);
    missingKeywords++;
  }
}

if (missingPaths > 0) {
  errors += missingPaths;
} else {
  console.log('✅ 100% đường dẫn tệp index_vi.html và index_en.html tồn tại trên đĩa.');
}

if (missingKeywords > 0) {
  errors += missingKeywords;
} else {
  console.log('✅ 100% mô phỏng đều có từ khóa tìm kiếm song ngữ (keywords.vi & keywords.en).');
}

// 3. Kiểm tra thư mục mồ côi
const ALLOWED_ROOT_DIRS = new Set(['assets', 'scripts', '.git', '.github']);
const allRootDirs = fs.readdirSync(ROOT_DIR, { withFileTypes: true })
  .filter(d => d.isDirectory() && !ALLOWED_ROOT_DIRS.has(d.name))
  .map(d => d.name);

const orphanDirs = allRootDirs.filter(d => !seenIds.has(d));
if (orphanDirs.length > 0) {
  console.error(`❌ Phát hiện ${orphanDirs.length} thư mục mồ côi thừa: ${orphanDirs.slice(0, 5).join(', ')}...`);
  errors += orphanDirs.length;
} else {
  console.log('✅ 0 thư mục mồ côi (tất cả thư mục đều nằm trong catalog).');
}

// 4. Kiểm tra tệp trùng lặp và tệp gtm.js
let duplicateHtmlFiles = 0;
let gtmFiles = 0;

for (const sid of seenIds) {
  const dirPath = path.join(ROOT_DIR, sid);
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    for (const f of files) {
      if (f.endsWith('.html') && f !== 'index_vi.html' && f !== 'index_en.html') {
        duplicateHtmlFiles++;
      }
      if (f === 'gtm.js') {
        gtmFiles++;
      }
    }
  }
}

if (duplicateHtmlFiles > 0) {
  console.error(`❌ Còn tồn tại ${duplicateHtmlFiles} tệp HTML trùng lặp dạng {id}_*.html.`);
  errors += duplicateHtmlFiles;
} else {
  console.log('✅ 0 tệp HTML trùng lặp (đã dọn dẹp sạch).');
}

if (gtmFiles > 0) {
  console.error(`❌ Còn tồn tại ${gtmFiles} tệp gtm.js thừa.`);
  errors += gtmFiles;
} else {
  console.log('✅ 0 tệp gtm.js thừa.');
}

// 5. Kiểm tra logo
if (fs.existsSync(path.join(ROOT_DIR, 'logo-thcs-vinh-thanh.png'))) {
  console.error('❌ logo-thcs-vinh-thanh.png vẫn còn ở thư mục gốc.');
  errors++;
} else {
  console.log('✅ Logo thừa ở thư mục gốc đã được loại bỏ.');
}

const logoAssetsPath = path.join(ROOT_DIR, 'assets', 'img', 'logo-thcs-vinh-thanh.png');
if (fs.existsSync(logoAssetsPath)) {
  const sz = fs.statSync(logoAssetsPath).size;
  if (sz > 300 * 1024) {
    console.warn(`⚠️ Kích thước logo-thcs-vinh-thanh.png tại assets/img khá lớn: ${(sz / 1024).toFixed(1)} KB`);
    warnings++;
  } else {
    console.log(`✅ Logo trường được tối ưu nhẹ nhàng: ${(sz / 1024).toFixed(1)} KB.`);
  }
}

console.log('--------------------------------------------------');
if (errors === 0) {
  console.log(`🎉 [KẾT QUẢ]: TẤT CẢ KIỂM TRA ĐỀU ĐẠT CHUẨN (${warnings} cảnh báo)`);
  process.exit(0);
} else {
  console.error(`💥 [KẾT QUẢ]: CÓ ${errors} LỖI CẦN XỬ LÝ!`);
  process.exit(1);
}
