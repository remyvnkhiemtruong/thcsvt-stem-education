/**
 * VVK STEM Bilingual Offline Simulations Database
 * Tác giả / Biên soạn: Trường THPT Võ Văn Kiệt
 * Total simulations: 120
 */

const VVK_SUBJECTS = {
  "physics": {
    "vi": "Vật lý",
    "en": "Physics",
    "color": "#0284c7",
    "bg": "#e0f2fe",
    "icon": "atom"
  },
  "chemistry": {
    "vi": "Hóa học",
    "en": "Chemistry",
    "color": "#16a34a",
    "bg": "#dcfce7",
    "icon": "flask"
  },
  "math": {
    "vi": "Toán học",
    "en": "Mathematics",
    "color": "#ea580c",
    "bg": "#ffedd5",
    "icon": "calculator"
  },
  "biology": {
    "vi": "Sinh học",
    "en": "Biology",
    "color": "#9333ea",
    "bg": "#f3e8ff",
    "icon": "dna"
  },
  "earth-space": {
    "vi": "Khoa học Trái đất & Vũ trụ",
    "en": "Earth & Space",
    "color": "#0d9488",
    "bg": "#ccfbf1",
    "icon": "earth"
  }
};

const VVK_SIMULATIONS = [
  {
    "id": "under-pressure",
    "viTitle": "Áp suất",
    "enTitle": "Under Pressure",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Áp suất Chất lưu & Định luật Pascal",
    "subtopicEn": "Fluid Pressure & Pascal's Law",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "gauge",
    "featured": true,
    "viPath": "under-pressure/index_vi.html",
    "enPath": "under-pressure/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "gene-expression-essentials",
    "viTitle": "Biểu hiện gene : Những điều cơ bản",
    "enTitle": "Gene Expression Essentials",
    "subject": "biology",
    "subjectVi": "Sinh học",
    "subjectEn": "Biology",
    "subtopicVi": "Phiên mã & Biểu hiện Gene",
    "subtopicEn": "Transcription & Gene Expression",
    "grades": [
      "high",
      "university"
    ],
    "icon": "dna",
    "featured": true,
    "viPath": "gene-expression-essentials/index_vi.html",
    "enPath": "gene-expression-essentials/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "expression-exchange",
    "viTitle": "Biểu thức",
    "enTitle": "Expression Exchange",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Biểu thức Đại số & Rút gọn",
    "subtopicEn": "Algebraic Expressions",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "symbols",
    "featured": false,
    "viPath": "expression-exchange/index_vi.html",
    "enPath": "expression-exchange/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "balloons-and-static-electricity",
    "viTitle": "Bong bóng và tĩnh điện",
    "enTitle": "Balloons and Static Electricity",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Điện học",
    "subtopicEn": "Electricity",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "zap",
    "featured": true,
    "viPath": "balloons-and-static-electricity/index_vi.html",
    "enPath": "balloons-and-static-electricity/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "circuit-construction-kit-ac",
    "viTitle": "Bộ lắp ráp mạch điện: AC",
    "enTitle": "Circuit Construction Kit: AC",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Mạch điện Xoay chiều (AC)",
    "subtopicEn": "AC Circuits",
    "grades": [
      "high",
      "university"
    ],
    "icon": "circuit",
    "featured": false,
    "viPath": "circuit-construction-kit-ac/index_vi.html",
    "enPath": "circuit-construction-kit-ac/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "circuit-construction-kit-ac-virtual-lab",
    "viTitle": "Bộ lắp ráp mạch điện: AC - Phòng thí nghiệm ảo",
    "enTitle": "Circuit Construction Kit: AC - Virtual Lab",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Mạch xoay chiều - Phòng thí nghiệm ảo",
    "subtopicEn": "AC Circuits Virtual Lab",
    "grades": [
      "high",
      "university"
    ],
    "icon": "circuit",
    "featured": false,
    "viPath": "circuit-construction-kit-ac-virtual-lab/index_vi.html",
    "enPath": "circuit-construction-kit-ac-virtual-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "circuit-construction-kit-dc",
    "viTitle": "Bộ lắp ráp mạch điện: DC",
    "enTitle": "Circuit Construction Kit: DC",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Mạch điện Một chiều (DC)",
    "subtopicEn": "DC Circuits",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "circuit",
    "featured": true,
    "viPath": "circuit-construction-kit-dc/index_vi.html",
    "enPath": "circuit-construction-kit-dc/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "circuit-construction-kit-dc-virtual-lab",
    "viTitle": "Bộ lắp ráp mạch điện: DC - Phòng thí nghiệm ảo",
    "enTitle": "Circuit Construction Kit: DC - Virtual Lab",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Mạch một chiều - Phòng thí nghiệm ảo",
    "subtopicEn": "DC Circuits Virtual Lab",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "circuit",
    "featured": false,
    "viPath": "circuit-construction-kit-dc-virtual-lab/index_vi.html",
    "enPath": "circuit-construction-kit-dc-virtual-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "number-pairs",
    "viTitle": "Cặp số",
    "enTitle": "Number Pairs",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Cặp số & Cấu tạo số",
    "subtopicEn": "Number Pairs & Combinations",
    "grades": [
      "elementary"
    ],
    "icon": "dice",
    "featured": false,
    "viPath": "number-pairs/index_vi.html",
    "enPath": "number-pairs/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "balancing-act",
    "viTitle": "Cân bằng",
    "enTitle": "Balancing Act",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Cơ học & Lực",
    "subtopicEn": "Forces & Motion",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "balance",
    "featured": true,
    "viPath": "balancing-act/index_vi.html",
    "enPath": "balancing-act/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "balancing-chemical-equations",
    "viTitle": "Cân bằng phương trình phản ứng hoá học",
    "enTitle": "Balancing Chemical Equations",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Cân bằng Phương trình Hóa học",
    "subtopicEn": "Chemical Reactions & Balancing",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "scale",
    "featured": true,
    "viPath": "balancing-chemical-equations/index_vi.html",
    "enPath": "balancing-chemical-equations/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "gases-intro",
    "viTitle": "Chất khí: phần giới thiệu",
    "enTitle": "Gases Intro",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Áp suất & Thể tích Khí",
    "subtopicEn": "Gases Intro",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "gas",
    "featured": false,
    "viPath": "gases-intro/index_vi.html",
    "enPath": "gases-intro/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "reactants-products-and-leftovers",
    "viTitle": "Chất phản ứng, Sản phẩm và Chất dư",
    "enTitle": "Reactants, Products and Leftovers",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Tính toán Tỉ lượng & Chất dư",
    "subtopicEn": "Stoichiometry & Excess Reactants",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "sandwich",
    "featured": true,
    "viPath": "reactants-products-and-leftovers/index_vi.html",
    "enPath": "reactants-products-and-leftovers/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "natural-selection",
    "viTitle": "Chọn lọc tự nhiên",
    "enTitle": "Natural Selection",
    "subject": "biology",
    "subjectVi": "Sinh học",
    "subjectEn": "Biology",
    "subtopicVi": "Chọn lọc Tự nhiên & Đột biến Tiến hóa",
    "subtopicEn": "Natural Selection & Mutations",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "bunny",
    "featured": true,
    "viPath": "natural-selection/index_vi.html",
    "enPath": "natural-selection/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "projectile-motion",
    "viTitle": "Chuyển động của đạn tử",
    "enTitle": "Projectile Motion",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Chuyển động Ném vật (Góc, Vận tốc)",
    "subtopicEn": "Projectile Motion",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "cannon",
    "featured": true,
    "viPath": "projectile-motion/index_vi.html",
    "enPath": "projectile-motion/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "pendulum-lab",
    "viTitle": "Con lắc",
    "enTitle": "Pendulum Lab",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Con lắc Đơn & Chu kỳ dao động",
    "subtopicEn": "Pendulum Lab",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "pendulum",
    "featured": true,
    "viPath": "pendulum-lab/index_vi.html",
    "enPath": "pendulum-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "masses-and-springs",
    "viTitle": "Con lắc lò xo",
    "enTitle": "Masses and Springs",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Dao động & Khối lượng lò xo",
    "subtopicEn": "Masses & Springs",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "spring",
    "featured": true,
    "viPath": "masses-and-springs/index_vi.html",
    "enPath": "masses-and-springs/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "masses-and-springs-basics",
    "viTitle": "Con lắc lò xo: Phần cơ bản",
    "enTitle": "Masses and Springs: Basics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Khối lượng & Lò xo cơ bản",
    "subtopicEn": "Masses & Springs Basics",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "spring",
    "featured": false,
    "viPath": "masses-and-springs-basics/index_vi.html",
    "enPath": "masses-and-springs-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "vector-addition",
    "viTitle": "Cộng vector",
    "enTitle": "Vector Addition",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Cộng & Phân tích Vector",
    "subtopicEn": "Vector Addition",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "vector",
    "featured": true,
    "viPath": "vector-addition/index_vi.html",
    "enPath": "vector-addition/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "vector-addition-equations",
    "viTitle": "Cộng Vector: phương trình",
    "enTitle": "Vector Addition: Equations",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Phương trình Vector",
    "subtopicEn": "Vector Equations",
    "grades": [
      "high",
      "university"
    ],
    "icon": "vector",
    "featured": false,
    "viPath": "vector-addition-equations/index_vi.html",
    "enPath": "vector-addition-equations/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "energy-skate-park",
    "viTitle": "Công viên ván trượt",
    "enTitle": "Energy Skate Park",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Bảo toàn Cơ năng",
    "subtopicEn": "Conservation of Energy",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "skater",
    "featured": true,
    "viPath": "energy-skate-park/index_vi.html",
    "enPath": "energy-skate-park/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "energy-skate-park-basics",
    "viTitle": "Công viên ván trượt: Phần cơ bản",
    "enTitle": "Energy Skate Park: Basics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Bảo toàn Cơ năng cơ bản",
    "subtopicEn": "Conservation of Energy Basics",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "skater",
    "featured": true,
    "viPath": "energy-skate-park-basics/index_vi.html",
    "enPath": "energy-skate-park-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "molecule-polarity",
    "viTitle": "Cực tính của phân tử",
    "enTitle": "Molecule Polarity",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Độ âm điện & Phân cực Phân tử",
    "subtopicEn": "Electronegativity & Polarity",
    "grades": [
      "high",
      "university"
    ],
    "icon": "dipole",
    "featured": true,
    "viPath": "molecule-polarity/index_vi.html",
    "enPath": "molecule-polarity/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "area-builder",
    "viTitle": "Diện tích",
    "enTitle": "Area Builder",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Diện tích & Chu vi Hình học",
    "subtopicEn": "Area & Perimeter",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "grid",
    "featured": true,
    "viPath": "area-builder/index_vi.html",
    "enPath": "area-builder/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "acid-base-solutions",
    "viTitle": "Dung dịch Acid-Base",
    "enTitle": "Acid-Base Solutions",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Axit & Bazơ",
    "subtopicEn": "Acids & Bases",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "flask",
    "featured": true,
    "viPath": "acid-base-solutions/index_vi.html",
    "enPath": "acid-base-solutions/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "area-model-algebra",
    "viTitle": "Đại số với mô hình diện tích",
    "enTitle": "Area Model Algebra",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Đại số & Phân tích Đa thức",
    "subtopicEn": "Algebra & Polynomial Factoring",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "algebra",
    "featured": false,
    "viPath": "area-model-algebra/index_vi.html",
    "enPath": "area-model-algebra/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "equality-explorer",
    "viTitle": "Đẳng thức",
    "enTitle": "Equality Explorer",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Khám phá Đẳng thức & Phương trình",
    "subtopicEn": "Equality & Equation Explorer",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "equal",
    "featured": false,
    "viPath": "equality-explorer/index_vi.html",
    "enPath": "equality-explorer/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "equality-explorer-two-variables",
    "viTitle": "Đẳng thức: 2 biến",
    "enTitle": "Equality Explorer: Two Variables",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Hệ Phương trình Hai ẩn",
    "subtopicEn": "System of Two Variables",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "equal",
    "featured": false,
    "viPath": "equality-explorer-two-variables/index_vi.html",
    "enPath": "equality-explorer-two-variables/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "equality-explorer-basics",
    "viTitle": "Đẳng thức: Phần cơ bản",
    "enTitle": "Equality Explorer: Basics",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Cân bằng Đẳng thức cơ bản",
    "subtopicEn": "Equality Basics",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "equal",
    "featured": false,
    "viPath": "equality-explorer-basics/index_vi.html",
    "enPath": "equality-explorer-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "charges-and-fields",
    "viTitle": "Điện tích và điện trường",
    "enTitle": "Charges and Fields",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Điện trường & Điện thế",
    "subtopicEn": "Electric Fields & Potential",
    "grades": [
      "high",
      "university"
    ],
    "icon": "electric-field",
    "featured": true,
    "viPath": "charges-and-fields/index_vi.html",
    "enPath": "charges-and-fields/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "resistance-in-a-wire",
    "viTitle": "Điện trở",
    "enTitle": "Resistance in a Wire",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Điện trở Dây dẫn (R = ρL/A)",
    "subtopicEn": "Resistance in a Wire",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "resistor",
    "featured": true,
    "viPath": "resistance-in-a-wire/index_vi.html",
    "enPath": "resistance-in-a-wire/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "beers-law-lab",
    "viTitle": "Định luật Beer",
    "enTitle": "Beer's Law Lab",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Định luật Beer-Lambert & Quang phổ",
    "subtopicEn": "Beer's Law & Absorbance",
    "grades": [
      "high",
      "university"
    ],
    "icon": "spectrometer",
    "featured": true,
    "viPath": "beers-law-lab/index_vi.html",
    "enPath": "beers-law-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "coulombs-law",
    "viTitle": "Định luật Coulomb",
    "enTitle": "Coulomb's Law",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Định luật Coulomb",
    "subtopicEn": "Coulomb's Law",
    "grades": [
      "high",
      "university"
    ],
    "icon": "zap",
    "featured": false,
    "viPath": "coulombs-law/index_vi.html",
    "enPath": "coulombs-law/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "faradays-law",
    "viTitle": "Định luật Faraday",
    "enTitle": "Faraday's Law",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Định luật Faraday & Cảm ứng",
    "subtopicEn": "Faraday's Law & Induction",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "magnet",
    "featured": true,
    "viPath": "faradays-law/index_vi.html",
    "enPath": "faradays-law/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "hookes-law",
    "viTitle": "Định luật Hooke",
    "enTitle": "Hooke's Law",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Định luật Hooke & Lò xo",
    "subtopicEn": "Hooke's Law & Springs",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "spring",
    "featured": true,
    "viPath": "hookes-law/index_vi.html",
    "enPath": "hookes-law/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "keplers-laws",
    "viTitle": "Định luật Kepler",
    "enTitle": "Kepler's Laws",
    "subject": "earth-space",
    "subjectVi": "Khoa học Trái đất & Vũ trụ",
    "subjectEn": "Earth & Space",
    "subtopicVi": "Ba Định luật Kepler về Quỹ đạo Hành tinh",
    "subtopicEn": "Kepler's Three Laws of Planetary Motion",
    "grades": [
      "high",
      "university"
    ],
    "icon": "planet",
    "featured": true,
    "viPath": "keplers-laws/index_vi.html",
    "enPath": "keplers-laws/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "ohms-law",
    "viTitle": "Định luật Ohm",
    "enTitle": "Ohm's Law",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Định luật Ohm (I = V/R)",
    "subtopicEn": "Ohm's Law",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "ohm",
    "featured": true,
    "viPath": "ohms-law/index_vi.html",
    "enPath": "ohms-law/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "graphing-slope-intercept",
    "viTitle": "Đồ thị độ dốc - đoạn chắn",
    "enTitle": "Graphing Slope-Intercept",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Độ dốc & Hệ số góc đường thẳng",
    "subtopicEn": "Slope-Intercept Form",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "slope",
    "featured": false,
    "viPath": "graphing-slope-intercept/index_vi.html",
    "enPath": "graphing-slope-intercept/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "graphing-quadratics",
    "viTitle": "Đồ thị hàm bậc 2",
    "enTitle": "Graphing Quadratics",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Đồ thị Hàm bậc 2 & Parabol (y = ax² + bx + c)",
    "subtopicEn": "Graphing Quadratic Functions",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "parabola",
    "featured": true,
    "viPath": "graphing-quadratics/index_vi.html",
    "enPath": "graphing-quadratics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "graphing-lines",
    "viTitle": "Đồ thị Hàm tuyến tính",
    "enTitle": "Graphing Lines",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Vẽ Đồ thị Đường thẳng (y = ax + b)",
    "subtopicEn": "Graphing Linear Lines (y = mx + b)",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "line-chart",
    "featured": true,
    "viPath": "graphing-lines/index_vi.html",
    "enPath": "graphing-lines/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "isotopes-and-atomic-mass",
    "viTitle": "Đồng vị và nguyên tử khối",
    "enTitle": "Isotopes and Atomic Mass",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Đồng vị & Khối lượng Nguyên tử",
    "subtopicEn": "Isotopes & Atomic Mass",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "scale",
    "featured": true,
    "viPath": "isotopes-and-atomic-mass/index_vi.html",
    "enPath": "isotopes-and-atomic-mass/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "number-line-operations",
    "viTitle": "Đường thẳng số: Các phép toán",
    "enTitle": "Number Line: Operations",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Cộng trừ Số nguyên trên Trục số",
    "subtopicEn": "Operations on Number Line",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "ruler",
    "featured": false,
    "viPath": "number-line-operations/index_vi.html",
    "enPath": "number-line-operations/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "number-line-distance",
    "viTitle": "Đường thẳng số: Khoảng cách",
    "enTitle": "Number Line: Distance",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Khoảng cách & Giá trị tuyệt đối trên Trục số",
    "subtopicEn": "Distance & Absolute Value on Number Line",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "ruler",
    "featured": false,
    "viPath": "number-line-distance/index_vi.html",
    "enPath": "number-line-distance/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "number-line-integers",
    "viTitle": "Đường thẳng số: Số nguyên",
    "enTitle": "Number Line: Integers",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Số nguyên Âm & Dương trên Trục số",
    "subtopicEn": "Integers on Number Line",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "ruler",
    "featured": false,
    "viPath": "number-line-integers/index_vi.html",
    "enPath": "number-line-integers/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "fourier-making-waves",
    "viTitle": "Fourier: Tổng hợp sóng",
    "enTitle": "Fourier: Making Waves",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Sóng & Chuỗi Fourier",
    "subtopicEn": "Fourier & Waves",
    "grades": [
      "high",
      "university"
    ],
    "icon": "wave",
    "featured": false,
    "viPath": "fourier-making-waves/index_vi.html",
    "enPath": "fourier-making-waves/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "wave-interference",
    "viTitle": "Giao thoa sóng",
    "enTitle": "Wave Interference",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Giao thoa Sóng (Nước, Âm thanh, Ánh sáng)",
    "subtopicEn": "Wave Interference (Water, Sound, Light)",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "wave",
    "featured": true,
    "viPath": "wave-interference/index_vi.html",
    "enPath": "wave-interference/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "area-model-introduction",
    "viTitle": "Giới thiệu Mô hình diện tích",
    "enTitle": "Area Model Introduction",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Mô hình Diện tích trực quan",
    "subtopicEn": "Area Model Introduction",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "grid",
    "featured": false,
    "viPath": "area-model-introduction/index_vi.html",
    "enPath": "area-model-introduction/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "function-builder",
    "viTitle": "Hàm số",
    "enTitle": "Function Builder",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Xây dựng & Biến đổi Hàm số",
    "subtopicEn": "Function Machine & Rules",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "function",
    "featured": true,
    "viPath": "function-builder/index_vi.html",
    "enPath": "function-builder/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "function-builder-basics",
    "viTitle": "Hàm số: phần cơ bản",
    "enTitle": "Function Builder: Basics",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Hàm số cơ bản trực quan",
    "subtopicEn": "Function Basics",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "function",
    "featured": false,
    "viPath": "function-builder-basics/index_vi.html",
    "enPath": "function-builder-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "greenhouse-effect",
    "viTitle": "Hiệu ứng Nhà kính",
    "enTitle": "Greenhouse Effect",
    "subject": "earth-space",
    "subjectVi": "Khoa học Trái đất & Vũ trụ",
    "subjectEn": "Earth & Space",
    "subtopicVi": "Hiệu ứng Nhà kính, Khí quyển & Bức xạ",
    "subtopicEn": "Greenhouse Effect & Solar Radiation",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "earth",
    "featured": true,
    "viPath": "greenhouse-effect/index_vi.html",
    "enPath": "greenhouse-effect/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "molecule-shapes",
    "viTitle": "Hình dạng phân tử",
    "enTitle": "Molecule Shapes",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Hình học Phân tử VSEPR",
    "subtopicEn": "VSEPR Molecule Shapes",
    "grades": [
      "high",
      "university"
    ],
    "icon": "geometry-3d",
    "featured": true,
    "viPath": "molecule-shapes/index_vi.html",
    "enPath": "molecule-shapes/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "molecule-shapes-basics",
    "viTitle": "Hình dạng phân tử: phần cơ bản",
    "enTitle": "Molecule Shapes: Basics",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Hình học Phân tử cơ bản",
    "subtopicEn": "Molecule Shapes Basics",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "geometry-3d",
    "featured": false,
    "viPath": "molecule-shapes-basics/index_vi.html",
    "enPath": "molecule-shapes-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "least-squares-regression",
    "viTitle": "Hồi quy bình phương cực tiểu",
    "enTitle": "Least-Squares Regression",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Hồi quy Tuyến tính Bình phương tối thiểu",
    "subtopicEn": "Least Squares Regression",
    "grades": [
      "high",
      "university"
    ],
    "icon": "scatter-plot",
    "featured": false,
    "viPath": "least-squares-regression/index_vi.html",
    "enPath": "least-squares-regression/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "john-travoltage",
    "viTitle": "John Travoltage",
    "enTitle": "John Travoltage",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Hiện tượng Tĩnh điện",
    "subtopicEn": "Static Electricity Fun",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "spark",
    "featured": true,
    "viPath": "john-travoltage/index_vi.html",
    "enPath": "john-travoltage/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "bending-light",
    "viTitle": "Khúc xạ ánh sáng",
    "enTitle": "Bending Light",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Quang học",
    "subtopicEn": "Optics & Light",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "prism",
    "featured": true,
    "viPath": "bending-light/index_vi.html",
    "enPath": "bending-light/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "normal-modes",
    "viTitle": "Kiểu chuẩn tắc",
    "enTitle": "Normal Modes",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Dao động riêng & Họa âm",
    "subtopicEn": "Normal Modes & Harmonics",
    "grades": [
      "high",
      "university"
    ],
    "icon": "wave",
    "featured": false,
    "viPath": "normal-modes/index_vi.html",
    "enPath": "normal-modes/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "gravity-force-lab",
    "viTitle": "Lực hấp dẫn",
    "enTitle": "Gravity Force Lab",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Lực Hấp dẫn",
    "subtopicEn": "Gravity Force Lab",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "gravity",
    "featured": true,
    "viPath": "gravity-force-lab/index_vi.html",
    "enPath": "gravity-force-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "gravity-and-orbits",
    "viTitle": "Lực hấp dẫn và quỹ đạo",
    "enTitle": "Gravity and Orbits",
    "subject": "earth-space",
    "subjectVi": "Khoa học Trái đất & Vũ trụ",
    "subjectEn": "Earth & Space",
    "subtopicVi": "Trọng lực & Chuyển động Vệ tinh/Hành tinh",
    "subtopicEn": "Gravity, Satellites & Planetary Orbits",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "orbit",
    "featured": true,
    "viPath": "gravity-and-orbits/index_vi.html",
    "enPath": "gravity-and-orbits/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "gravity-force-lab-basics",
    "viTitle": "Lực hấp dẫn: Phần cơ bản",
    "enTitle": "Gravity Force Lab: Basics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Lực Hấp dẫn cơ bản",
    "subtopicEn": "Gravity Force Basics",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "gravity",
    "featured": false,
    "viPath": "gravity-force-lab-basics/index_vi.html",
    "enPath": "gravity-force-lab-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "forces-and-motion-basics",
    "viTitle": "Lực và chuyển động: Phần cơ bản",
    "enTitle": "Forces and Motion: Basics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Lực & Chuyển động cơ bản",
    "subtopicEn": "Forces & Motion Basics",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "push",
    "featured": true,
    "viPath": "forces-and-motion-basics/index_vi.html",
    "enPath": "forces-and-motion-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "friction",
    "viTitle": "Ma sát",
    "enTitle": "Friction",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Lực ma sát & Nhiệt học",
    "subtopicEn": "Friction & Thermodynamics",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "flame",
    "featured": false,
    "viPath": "friction/index_vi.html",
    "enPath": "friction/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "generator",
    "viTitle": "Máy phát điện",
    "enTitle": "Generator",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Máy phát điện",
    "subtopicEn": "Generators",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "generator",
    "featured": false,
    "viPath": "generator/index_vi.html",
    "enPath": "generator/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "calculus-grapher",
    "viTitle": "Máy vẽ đồ thị vi tích phân",
    "enTitle": "Calculus Grapher",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Giải tích, Đạo hàm & Tích phân",
    "subtopicEn": "Calculus, Derivatives & Integrals",
    "grades": [
      "high",
      "university"
    ],
    "icon": "calculus",
    "featured": true,
    "viPath": "calculus-grapher/index_vi.html",
    "enPath": "calculus-grapher/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "density",
    "viTitle": "Mật độ",
    "enTitle": "Density",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Khối lượng riêng & Tỉ trọng",
    "subtopicEn": "Density & Specific Gravity",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "cube",
    "featured": true,
    "viPath": "density/index_vi.html",
    "enPath": "density/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "models-of-the-hydrogen-atom",
    "viTitle": "Mô hình nguyên tử Hydrogen",
    "enTitle": "Models of the Hydrogen Atom",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Mẫu nguyên tử Hidro (Bohr, De Broglie)",
    "subtopicEn": "Models of Hydrogen Atom",
    "grades": [
      "high",
      "university"
    ],
    "icon": "atom",
    "featured": false,
    "viPath": "models-of-the-hydrogen-atom/index_vi.html",
    "enPath": "models-of-the-hydrogen-atom/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "magnet-and-compass",
    "viTitle": "Nam châm và la bàn",
    "enTitle": "Magnet and Compass",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Từ trường & La bàn",
    "subtopicEn": "Magnet & Compass",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "compass",
    "featured": false,
    "viPath": "magnet-and-compass/index_vi.html",
    "enPath": "magnet-and-compass/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "magnets-and-electromagnets",
    "viTitle": "Nam châm và nam châm điện",
    "enTitle": "Magnets and Electromagnets",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Nam châm & Nam châm điện",
    "subtopicEn": "Magnets & Electromagnets",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "magnet",
    "featured": true,
    "viPath": "magnets-and-electromagnets/index_vi.html",
    "enPath": "magnets-and-electromagnets/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "energy-forms-and-changes",
    "viTitle": "Năng lượng: các dạng và sự chuyển hoá",
    "enTitle": "Energy Forms and Changes",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Dạng năng lượng & Chuyển hóa",
    "subtopicEn": "Energy Forms & Changes",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "flame",
    "featured": true,
    "viPath": "energy-forms-and-changes/index_vi.html",
    "enPath": "energy-forms-and-changes/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "neuron",
    "viTitle": "Tế bào thần kinh (Neuron)",
    "enTitle": "Neuron",
    "subject": "biology",
    "subjectVi": "Sinh học",
    "subjectEn": "Biology",
    "subtopicVi": "Điện thế Hoạt động Tế bào Thần kinh",
    "subtopicEn": "Neuron Action Potentials",
    "grades": [
      "high",
      "university"
    ],
    "icon": "neuron",
    "featured": true,
    "viPath": "neuron/index_vi.html",
    "enPath": "neuron/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "concentration",
    "viTitle": "Nồng độ",
    "enTitle": "Concentration",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Nồng độ Dung dịch",
    "subtopicEn": "Solutions & Concentration",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "beaker",
    "featured": true,
    "viPath": "concentration/index_vi.html",
    "enPath": "concentration/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "molarity",
    "viTitle": "Nồng độ Mol",
    "enTitle": "Molarity",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Nồng độ Mol (M) & Dung dịch",
    "subtopicEn": "Molarity & Dissolution",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "flask",
    "featured": true,
    "viPath": "molarity/index_vi.html",
    "enPath": "molarity/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "projectile-sampling-distributions",
    "viTitle": "Phân bố mẫu của đạn tử",
    "enTitle": "Projectile Sampling Distributions",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Phân phối Chọn mẫu Thống kê",
    "subtopicEn": "Sampling Distributions Lab",
    "grades": [
      "high",
      "university"
    ],
    "icon": "bell-curve",
    "featured": false,
    "viPath": "projectile-sampling-distributions/index_vi.html",
    "enPath": "projectile-sampling-distributions/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "fraction-matcher",
    "viTitle": "Phân số",
    "enTitle": "Fraction Matcher",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Trò chơi Ghép cặp Phân số",
    "subtopicEn": "Fraction Matching Game",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "fraction",
    "featured": true,
    "viPath": "fraction-matcher/index_vi.html",
    "enPath": "fraction-matcher/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "fractions-equality",
    "viTitle": "Phân số: đẳng thức",
    "enTitle": "Fractions: Equality",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Phân số Bằng nhau & Quy đồng",
    "subtopicEn": "Equivalent Fractions",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "fraction",
    "featured": false,
    "viPath": "fractions-equality/index_vi.html",
    "enPath": "fractions-equality/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "fractions-mixed-numbers",
    "viTitle": "Phân số: hỗn số",
    "enTitle": "Fractions: Mixed Numbers",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Hỗn số & Phân số lớn hơn 1",
    "subtopicEn": "Mixed Numbers",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "fraction",
    "featured": false,
    "viPath": "fractions-mixed-numbers/index_vi.html",
    "enPath": "fractions-mixed-numbers/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "fractions-intro",
    "viTitle": "Phân số: phần giới thiệu",
    "enTitle": "Fractions: Intro",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Làm quen với Phân số",
    "subtopicEn": "Introduction to Fractions",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "fraction",
    "featured": true,
    "viPath": "fractions-intro/index_vi.html",
    "enPath": "fractions-intro/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "molecules-and-light",
    "viTitle": "Phân tử và ánh sáng",
    "enTitle": "Molecules and Light",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Phân tử & Bức xạ Ánh sáng",
    "subtopicEn": "Molecules & Light",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "light-beam",
    "featured": false,
    "viPath": "molecules-and-light/index_vi.html",
    "enPath": "molecules-and-light/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "area-model-multiplication",
    "viTitle": "Phép nhân với mô hình diện tích",
    "enTitle": "Area Model Multiplication",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Phép nhân với Mô hình diện tích",
    "subtopicEn": "Multiplication Area Model",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "multiply",
    "featured": false,
    "viPath": "area-model-multiplication/index_vi.html",
    "enPath": "area-model-multiplication/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "projectile-data-lab",
    "viTitle": "Phòng thí nghiệm đạn tử",
    "enTitle": "Projectile Data Lab",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Chuyển động Ném Lab",
    "subtopicEn": "Projectile Data Lab",
    "grades": [
      "high",
      "university"
    ],
    "icon": "cannon",
    "featured": false,
    "viPath": "projectile-data-lab/index_vi.html",
    "enPath": "projectile-data-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "faradays-electromagnetic-lab",
    "viTitle": "Phòng thí nghiệm điện từ Faraday",
    "enTitle": "Faraday's Electromagnetic Lab",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Điện từ học Faraday Lab",
    "subtopicEn": "Faraday's Lab",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "magnet",
    "featured": false,
    "viPath": "faradays-electromagnetic-lab/index_vi.html",
    "enPath": "faradays-electromagnetic-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "geometric-optics",
    "viTitle": "Quang hình",
    "enTitle": "Geometric Optics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Quang hình học & Thấu kính",
    "subtopicEn": "Geometric Optics & Lenses",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "lens",
    "featured": true,
    "viPath": "geometric-optics/index_vi.html",
    "enPath": "geometric-optics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "geometric-optics-basics",
    "viTitle": "Quang hình: Phần cơ bản",
    "enTitle": "Geometric Optics: Basics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Quang hình học cơ bản",
    "subtopicEn": "Geometric Optics Basics",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "lens",
    "featured": false,
    "viPath": "geometric-optics-basics/index_vi.html",
    "enPath": "geometric-optics-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "blackbody-spectrum",
    "viTitle": "Quang phổ của thể đen",
    "enTitle": "Blackbody Spectrum",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Lượng tử & Quang phổ",
    "subtopicEn": "Quantum & Spectra",
    "grades": [
      "high",
      "university"
    ],
    "icon": "spectrum",
    "featured": false,
    "viPath": "blackbody-spectrum/index_vi.html",
    "enPath": "blackbody-spectrum/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "proportion-playground",
    "viTitle": "Sân chơi tỷ lệ",
    "enTitle": "Proportion Playground",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Sân chơi Tỉ lệ thức trực quan",
    "subtopicEn": "Proportion Playground",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "ratio",
    "featured": false,
    "viPath": "proportion-playground/index_vi.html",
    "enPath": "proportion-playground/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "number-compare",
    "viTitle": "So sánh số",
    "enTitle": "Number Compare",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "So sánh Số lượng & Thứ tự",
    "subtopicEn": "Number Comparison",
    "grades": [
      "elementary"
    ],
    "icon": "compare",
    "featured": false,
    "viPath": "number-compare/index_vi.html",
    "enPath": "number-compare/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "waves-intro",
    "viTitle": "Sóng",
    "enTitle": "Waves Intro",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Khái niệm Sóng cơ bản",
    "subtopicEn": "Waves Introduction",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "wave",
    "featured": true,
    "viPath": "waves-intro/index_vi.html",
    "enPath": "waves-intro/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "wave-on-a-string",
    "viTitle": "Sóng trên một sợi dây",
    "enTitle": "Wave on a String",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Sóng dừng & Sóng trên dây",
    "subtopicEn": "Wave on a String",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "wave",
    "featured": true,
    "viPath": "wave-on-a-string/index_vi.html",
    "enPath": "wave-on-a-string/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "arithmetic",
    "viTitle": "Số học",
    "enTitle": "Arithmetic",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Số học & Phép tính cơ bản",
    "subtopicEn": "Arithmetic Operations",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "calculator",
    "featured": true,
    "viPath": "arithmetic/index_vi.html",
    "enPath": "arithmetic/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "area-model-decimals",
    "viTitle": "Số thập phân với mô hình diện tích",
    "enTitle": "Area Model Decimals",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Số thập phân với Mô hình diện tích",
    "subtopicEn": "Decimals with Area Model",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "decimals",
    "featured": false,
    "viPath": "area-model-decimals/index_vi.html",
    "enPath": "area-model-decimals/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "diffusion",
    "viTitle": "Sự khuếch tán",
    "enTitle": "Diffusion",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Khuếch tán Phân tử & Nhiệt độ",
    "subtopicEn": "Diffusion & Temperature",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "particles",
    "featured": false,
    "viPath": "diffusion/index_vi.html",
    "enPath": "diffusion/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "buoyancy",
    "viTitle": "Sự nổi",
    "enTitle": "Buoyancy",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Cơ học Chất lưu",
    "subtopicEn": "Fluid Mechanics",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "droplet",
    "featured": false,
    "viPath": "buoyancy/index_vi.html",
    "enPath": "buoyancy/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "buoyancy-basics",
    "viTitle": "Sự nổi: phần cơ bản",
    "enTitle": "Buoyancy: Basics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Cơ học Chất lưu cơ bản",
    "subtopicEn": "Fluid Mechanics Basics",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "droplet",
    "featured": false,
    "viPath": "buoyancy-basics/index_vi.html",
    "enPath": "buoyancy-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "rutherford-scattering",
    "viTitle": "Tán xạ Rutherford",
    "enTitle": "Rutherford Scattering",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Thí nghiệm Tán xạ Rutherford",
    "subtopicEn": "Rutherford Scattering",
    "grades": [
      "high",
      "university"
    ],
    "icon": "atom",
    "featured": true,
    "viPath": "rutherford-scattering/index_vi.html",
    "enPath": "rutherford-scattering/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "build-a-nucleus",
    "viTitle": "Tạo dựng hạt nhân",
    "enTitle": "Build a Nucleus",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Hạt nhân & Phân rã phóng xạ",
    "subtopicEn": "Nuclei & Radioactive Decay",
    "grades": [
      "high",
      "university"
    ],
    "icon": "atom",
    "featured": false,
    "viPath": "build-a-nucleus/index_vi.html",
    "enPath": "build-a-nucleus/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "build-an-atom",
    "viTitle": "Tạo dựng nguyên tử",
    "enTitle": "Build an Atom",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Cấu tạo Nguyên tử (Proton, Electron, Neutron)",
    "subtopicEn": "Atomic Structure (p, n, e)",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "atom",
    "featured": true,
    "viPath": "build-an-atom/index_vi.html",
    "enPath": "build-an-atom/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "build-a-molecule",
    "viTitle": "Tạo dựng phân tử",
    "enTitle": "Build a Molecule",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Xây dựng Phân tử & Liên kết",
    "subtopicEn": "Build Molecules & Bonds",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "molecule",
    "featured": true,
    "viPath": "build-a-molecule/index_vi.html",
    "enPath": "build-a-molecule/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "make-a-ten",
    "viTitle": "Tạo ra 10",
    "enTitle": "Make a Ten",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Cộng nhẩm & Khung 10 đơn vị",
    "subtopicEn": "Ten-Frame Addition",
    "grades": [
      "elementary"
    ],
    "icon": "dice",
    "featured": false,
    "viPath": "make-a-ten/index_vi.html",
    "enPath": "make-a-ten/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "build-a-fraction",
    "viTitle": "Tạo ra một Phân số",
    "enTitle": "Build a Fraction",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Xây dựng Phân số",
    "subtopicEn": "Build Fractions",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "fraction",
    "featured": true,
    "viPath": "build-a-fraction/index_vi.html",
    "enPath": "build-a-fraction/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "my-solar-system",
    "viTitle": "Thái dương hệ",
    "enTitle": "My Solar System",
    "subject": "earth-space",
    "subjectVi": "Khoa học Trái đất & Vũ trụ",
    "subjectEn": "Earth & Space",
    "subtopicVi": "Mô hình Hệ Mặt trời & Lực Hấp dẫn",
    "subtopicEn": "My Solar System & Celestial Mechanics",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "solar-system",
    "featured": true,
    "viPath": "my-solar-system/index_vi.html",
    "enPath": "my-solar-system/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "ph-scale",
    "viTitle": "Thang đo pH",
    "enTitle": "pH Scale",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Thang đo pH & Chỉ thị màu",
    "subtopicEn": "pH Scale & Indicators",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "ph-meter",
    "featured": true,
    "viPath": "ph-scale/index_vi.html",
    "enPath": "ph-scale/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "ph-scale-basics",
    "viTitle": "Thang đo pH: phần cơ bản",
    "enTitle": "pH Scale: Basics",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Thang đo pH cơ bản",
    "subtopicEn": "pH Scale Basics",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "ph-meter",
    "featured": true,
    "viPath": "ph-scale-basics/index_vi.html",
    "enPath": "ph-scale-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "color-vision",
    "viTitle": "Thị giác màu",
    "enTitle": "Color Vision",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Màu sắc & Thị giác",
    "subtopicEn": "Optics & Vision",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "eye",
    "featured": true,
    "viPath": "color-vision/index_vi.html",
    "enPath": "color-vision/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "quantum-measurement",
    "viTitle": "Thí nghiệm lượng tử",
    "enTitle": "Quantum Measurement",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Phép đo Lượng tử",
    "subtopicEn": "Quantum Measurement",
    "grades": [
      "high",
      "university"
    ],
    "icon": "quantum",
    "featured": false,
    "viPath": "quantum-measurement/index_vi.html",
    "enPath": "quantum-measurement/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "gas-properties",
    "viTitle": "Tính chất của chất khí",
    "enTitle": "Gas Properties",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Định luật Khí lý tưởng (PV=nRT)",
    "subtopicEn": "Ideal Gas Laws (PV=nRT)",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "gas",
    "featured": true,
    "viPath": "gas-properties/index_vi.html",
    "enPath": "gas-properties/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "states-of-matter",
    "viTitle": "Trạng thái của vật chất",
    "enTitle": "States of Matter",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Trạng thái Vật chất (Rắn, Lỏng, Khí)",
    "subtopicEn": "States of Matter (Solid, Liquid, Gas)",
    "grades": [
      "elementary",
      "middle",
      "high"
    ],
    "icon": "states",
    "featured": true,
    "viPath": "states-of-matter/index_vi.html",
    "enPath": "states-of-matter/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "states-of-matter-basics",
    "viTitle": "Trạng thái của vật chất: Phần cơ bản",
    "enTitle": "States of Matter: Basics",
    "subject": "chemistry",
    "subjectVi": "Hóa học",
    "subjectEn": "Chemistry",
    "subtopicVi": "Trạng thái Vật chất cơ bản",
    "subtopicEn": "States of Matter Basics",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "states",
    "featured": true,
    "viPath": "states-of-matter-basics/index_vi.html",
    "enPath": "states-of-matter-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "mean-share-and-balance",
    "viTitle": "Trung bình: phân chia và cân bằng",
    "enTitle": "Mean: Share and Balance",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Số Trung bình cộng & Phân chia đều",
    "subtopicEn": "Mean, Sharing & Balance",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "balance",
    "featured": false,
    "viPath": "mean-share-and-balance/index_vi.html",
    "enPath": "mean-share-and-balance/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "center-and-variability",
    "viTitle": "Trung tâm và độ biến thiên",
    "enTitle": "Center and Variability",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Thống kê: Trung bình, Trung vị, Độ lệch",
    "subtopicEn": "Statistics: Mean, Median, Spread",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "chart-bar",
    "featured": false,
    "viPath": "center-and-variability/index_vi.html",
    "enPath": "center-and-variability/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "capacitor-lab-basics",
    "viTitle": "Tụ điện: phần cơ bản",
    "enTitle": "Capacitor Lab: Basics",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Điện học & Tụ điện",
    "subtopicEn": "Electricity & Capacitors",
    "grades": [
      "high",
      "university"
    ],
    "icon": "capacitor",
    "featured": false,
    "viPath": "capacitor-lab-basics/index_vi.html",
    "enPath": "capacitor-lab-basics/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "quadrilateral",
    "viTitle": "Tứ giác",
    "enTitle": "Quadrilateral",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Hình Tứ giác (Hình vuông, Chữ nhật, Thoi, Thang)",
    "subtopicEn": "Quadrilateral Properties",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "square",
    "featured": false,
    "viPath": "quadrilateral/index_vi.html",
    "enPath": "quadrilateral/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "atomic-interactions",
    "viTitle": "Tương tác nguyên tử",
    "enTitle": "Atomic Interactions",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Vật lý Lượng tử & Nhiệt",
    "subtopicEn": "Quantum & Thermal",
    "grades": [
      "high",
      "university"
    ],
    "icon": "atom",
    "featured": false,
    "viPath": "atomic-interactions/index_vi.html",
    "enPath": "atomic-interactions/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "ratio-and-proportion",
    "viTitle": "Tỷ số và tỷ lệ",
    "enTitle": "Ratio and Proportion",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Tỉ số & Đại lượng Tỉ lệ thuận",
    "subtopicEn": "Ratios & Direct Proportions",
    "grades": [
      "middle",
      "high"
    ],
    "icon": "ratio",
    "featured": true,
    "viPath": "ratio-and-proportion/index_vi.html",
    "enPath": "ratio-and-proportion/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "unit-rates",
    "viTitle": "Tỷ suất đơn vị",
    "enTitle": "Unit Rates",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Tỉ suất Đơn vị & Bài toán Mua sắm",
    "subtopicEn": "Unit Rates & Shopping",
    "grades": [
      "elementary",
      "middle"
    ],
    "icon": "price-tag",
    "featured": false,
    "viPath": "unit-rates/index_vi.html",
    "enPath": "unit-rates/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "collision-lab",
    "viTitle": "Va chạm",
    "enTitle": "Collision Lab",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Va chạm & Động lượng",
    "subtopicEn": "Collisions & Momentum",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "collision",
    "featured": true,
    "viPath": "collision-lab/index_vi.html",
    "enPath": "collision-lab/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "membrane-transport",
    "viTitle": "Vận chuyển qua màng tế bào",
    "enTitle": "Membrane Transport",
    "subject": "biology",
    "subjectVi": "Sinh học",
    "subjectEn": "Biology",
    "subtopicVi": "Vận chuyển Thụ động & Chủ động qua Màng",
    "subtopicEn": "Cell Membrane Transport Channels",
    "grades": [
      "high",
      "university"
    ],
    "icon": "cell",
    "featured": true,
    "viPath": "membrane-transport/index_vi.html",
    "enPath": "membrane-transport/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "curve-fitting",
    "viTitle": "Vẽ đường cong thực nghiệm",
    "enTitle": "Curve Fitting",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Khớp hàm & Hồi quy đường cong",
    "subtopicEn": "Curve Fitting & Regression",
    "grades": [
      "high",
      "university"
    ],
    "icon": "curve",
    "featured": false,
    "viPath": "curve-fitting/index_vi.html",
    "enPath": "curve-fitting/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "trig-tour",
    "viTitle": "Vòng tròn lượng giác",
    "enTitle": "Trig Tour",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Đường tròn Lượng giác (Sin, Cos, Tan)",
    "subtopicEn": "Trigonometry Tour (Sin, Cos, Tan)",
    "grades": [
      "high",
      "university"
    ],
    "icon": "circle-trig",
    "featured": true,
    "viPath": "trig-tour/index_vi.html",
    "enPath": "trig-tour/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "number-play",
    "viTitle": "Vui đùa với con số",
    "enTitle": "Number Play",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Trò chơi Nhận biết Chữ số",
    "subtopicEn": "Playful Numbers Counting",
    "grades": [
      "elementary"
    ],
    "icon": "play",
    "featured": false,
    "viPath": "number-play/index_vi.html",
    "enPath": "number-play/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "quantum-coin-toss",
    "viTitle": "Xác suất lượng tử",
    "enTitle": "Quantum Coin Toss",
    "subject": "physics",
    "subjectVi": "Vật lý",
    "subjectEn": "Physics",
    "subtopicVi": "Xác suất Lượng tử",
    "subtopicEn": "Quantum Probability",
    "grades": [
      "high",
      "university"
    ],
    "icon": "quantum",
    "featured": false,
    "viPath": "quantum-coin-toss/index_vi.html",
    "enPath": "quantum-coin-toss/index_en.html",
    "hasVi": true,
    "hasEn": true
  },
  {
    "id": "plinko-probability",
    "viTitle": "Xác suất Plinko",
    "enTitle": "Plinko Probability",
    "subject": "math",
    "subjectVi": "Toán học",
    "subjectEn": "Mathematics",
    "subtopicVi": "Máy Plinko & Phân phối Xác suất",
    "subtopicEn": "Plinko & Probability Distributions",
    "grades": [
      "middle",
      "high",
      "university"
    ],
    "icon": "probability",
    "featured": true,
    "viPath": "plinko-probability/index_vi.html",
    "enPath": "plinko-probability/index_en.html",
    "hasVi": true,
    "hasEn": true
  }
];
 
// Compatibility Aliases

if (typeof module !== 'undefined') {
  module.exports = { VVK_SUBJECTS, VVK_SIMULATIONS };
}
