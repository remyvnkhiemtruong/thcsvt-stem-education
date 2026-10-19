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
    "hasEn": true,
    "keywords": {
      "vi": [
        "áp suất",
        "áp suất chất lưu",
        "định luật pascal",
        "áp suất thủy tĩnh",
        "chất lỏng",
        "độ sâu"
      ],
      "en": [
        "under pressure",
        "fluid pressure",
        "pascal's principle",
        "hydrostatic pressure",
        "depth",
        "atmosphere"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "biểu hiện gene : những điều cơ bản",
        "biểu hiện gene",
        "gene",
        "phiên mã",
        "dịch mã",
        "dna",
        "mrna",
        "protein",
        "di truyền học",
        "sinh học phân tử"
      ],
      "en": [
        "gene expression essentials",
        "gene expression",
        "transcription",
        "translation",
        "dna",
        "mrna",
        "protein synthesis",
        "genetics",
        "genes"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "biểu thức",
        "biểu thức đại số",
        "rút gọn biểu thức",
        "đồng dạng",
        "biến số x y",
        "đại số"
      ],
      "en": [
        "expression exchange",
        "algebraic expressions",
        "combining like terms",
        "variables",
        "algebra"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "bong bóng và tĩnh điện",
        "bong bóng tĩnh điện",
        "tĩnh điện",
        "hút đẩy điện tích",
        "nhiễm điện do cọ xát"
      ],
      "en": [
        "balloons and static electricity",
        "static electricity",
        "polarization",
        "electric charge",
        "friction"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "bộ lắp ráp mạch điện: ac",
        "mạch điện",
        "xoay chiều",
        "dòng điện xoay chiều",
        "ac",
        "tụ điện",
        "cuộn cảm",
        "tần số",
        "dao động điện từ",
        "mạch rlc"
      ],
      "en": [
        "circuit construction kit: ac",
        "circuit",
        "circuits",
        "ac",
        "alternating current",
        "capacitor",
        "inductor",
        "frequency",
        "rlc circuit"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "bộ lắp ráp mạch điện: ac - phòng thí nghiệm ảo",
        "mạch điện",
        "xoay chiều",
        "thí nghiệm ảo",
        "ac",
        "tụ điện",
        "cuộn cảm",
        "dòng điện xoay chiều"
      ],
      "en": [
        "circuit construction kit: ac - virtual lab",
        "circuit",
        "circuits",
        "ac",
        "virtual lab",
        "alternating current",
        "capacitor",
        "inductor"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "bộ lắp ráp mạch điện: dc",
        "mạch điện",
        "dòng điện",
        "điện một chiều",
        "dc",
        "điện trở",
        "pin",
        "nguồn điện",
        "bóng đèn",
        "vôn kế",
        "ampe kế",
        "định luật ohm",
        "nối tiếp",
        "song song"
      ],
      "en": [
        "circuit construction kit: dc",
        "circuit",
        "circuits",
        "dc",
        "direct current",
        "resistor",
        "battery",
        "light bulb",
        "voltmeter",
        "ammeter",
        "ohm's law",
        "series",
        "parallel"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "bộ lắp ráp mạch điện: dc - phòng thí nghiệm ảo",
        "mạch điện",
        "thí nghiệm ảo",
        "dòng điện",
        "dc",
        "điện trở",
        "pin",
        "vôn kế",
        "ampe kế",
        "định luật ohm"
      ],
      "en": [
        "circuit construction kit: dc - virtual lab",
        "circuit",
        "circuits",
        "virtual lab",
        "dc",
        "resistor",
        "battery",
        "voltmeter",
        "ammeter",
        "ohm's law"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "cặp số",
        "cặp số cộng thành 10",
        "tách gộp số",
        "phép cộng cơ bản",
        "số học tiểu học"
      ],
      "en": [
        "number pairs",
        "number bonds",
        "combinations of 10",
        "early math"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đòn bẩy",
        "cân bằng",
        "momen lực",
        "trọng tâm",
        "cánh tay đòn",
        "bập bênh"
      ],
      "en": [
        "balancing act",
        "balance",
        "lever",
        "torque",
        "center of mass",
        "rotational equilibrium",
        "seesaw"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "cân bằng phương trình phản ứng hoá học",
        "cân bằng phương trình hóa học",
        "phương trình hóa học",
        "phản ứng hóa học",
        "hệ số phản ứng",
        "bảo toàn nguyên tố"
      ],
      "en": [
        "balancing chemical equations",
        "chemical reactions",
        "reactants",
        "products",
        "coefficients",
        "stoichiometry"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "chất khí: phần giới thiệu",
        "chất khí cơ bản",
        "áp suất khí",
        "phân tử khí",
        "nhiệt độ và áp suất"
      ],
      "en": [
        "gases intro",
        "gas pressure",
        "gas molecules",
        "temperature",
        "volume"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "chất phản ứng, sản phẩm và chất dư",
        "chất phản ứng",
        "sản phẩm",
        "chất dư",
        "chất giới hạn",
        "tính theo phương trình",
        "tỉ lệ mol"
      ],
      "en": [
        "reactants, products and leftovers",
        "reactants products and leftovers",
        "limiting reactant",
        "excess reactant",
        "stoichiometry",
        "yield"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "chọn lọc tự nhiên",
        "tiến hóa",
        "đột biến",
        "thích nghi",
        "thỏ",
        "di truyền",
        "sinh thái",
        "quần thể"
      ],
      "en": [
        "natural selection",
        "evolution",
        "mutation",
        "adaptation",
        "bunnies",
        "survival of the fittest",
        "genetics",
        "population"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "chuyển động của đạn tử",
        "chuyển động ném",
        "ném xiên",
        "ném ngang",
        "quỹ đạo",
        "tầm xa",
        "tầm cao",
        "gia tốc trọng trường"
      ],
      "en": [
        "projectile motion",
        "trajectory",
        "range",
        "height",
        "launch angle",
        "gravity",
        "kinematics"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "con lắc",
        "con lắc đơn",
        "dao động điều hòa",
        "chu kỳ con lắc",
        "chiều dài dây",
        "gia tốc rơi tự do",
        "năng lượng"
      ],
      "en": [
        "pendulum lab",
        "simple pendulum",
        "period",
        "harmonic motion",
        "length",
        "gravity",
        "conservation of energy"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "khối lượng và lò xo",
        "con lắc lò xo",
        "dao động điều hòa",
        "chu kỳ",
        "độ cứng",
        "trọng lực"
      ],
      "en": [
        "masses and springs",
        "harmonic oscillator",
        "period",
        "spring constant",
        "gravity",
        "oscillation"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "con lắc lò xo: phần cơ bản",
        "con lắc lò xo cơ bản",
        "dao động",
        "chu kỳ",
        "lực đàn hồi",
        "lò xo"
      ],
      "en": [
        "masses and springs: basics",
        "masses and springs basics",
        "springs",
        "oscillation",
        "period",
        "elasticity"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "cộng vector"
      ],
      "en": [
        "vector addition"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "cộng vector: phương trình"
      ],
      "en": [
        "vector addition: equations"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "công viên ván trượt",
        "công viên năng lượng",
        "trượt ván",
        "động năng",
        "thế năng",
        "cơ năng",
        "bảo toàn cơ năng",
        "ma sát"
      ],
      "en": [
        "energy skate park",
        "kinetic energy",
        "potential energy",
        "conservation of energy",
        "mechanical energy",
        "friction"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "công viên ván trượt: phần cơ bản",
        "công viên năng lượng cơ bản",
        "động năng",
        "thế năng",
        "bảo toàn năng lượng",
        "trượt máng"
      ],
      "en": [
        "energy skate park: basics",
        "energy skate park basics",
        "kinetic energy",
        "potential energy",
        "conservation of energy",
        "track"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "cực tính của phân tử",
        "phân cực phân tử",
        "độ âm điện",
        "momen lưỡng cực",
        "liên kết phân cực",
        "hóa học"
      ],
      "en": [
        "molecule polarity",
        "electronegativity",
        "dipole moment",
        "polar bonds",
        "nonpolar"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "xây dựng diện tích",
        "diện tích",
        "chu vi",
        "hình học phẳng",
        "ô vuông đơn vị"
      ],
      "en": [
        "area builder",
        "area and perimeter",
        "geometry",
        "unit squares",
        "perimeter"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "dung dịch acid-base",
        "axit",
        "bazơ",
        "axit bazo",
        "ph",
        "nồng độ",
        "dung dịch",
        "ion h+",
        "ion oh-",
        "chỉ thị màu",
        "axit mạnh",
        "axit yếu"
      ],
      "en": [
        "acid-base solutions",
        "acid",
        "base",
        "acids and bases",
        "ph",
        "concentration",
        "solutions",
        "hydronium",
        "hydroxide",
        "strong acid",
        "weak acid"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đại số với mô hình diện tích",
        "mô hình diện tích đại số",
        "nhân đa thức",
        "phân tích nhân tử",
        "hằng đẳng thức"
      ],
      "en": [
        "area model algebra",
        "algebraic multiplication",
        "factoring",
        "polynomials"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đẳng thức",
        "khám phá đẳng thức",
        "cân bằng phương trình",
        "tìm ẩn số x",
        "giải phương trình"
      ],
      "en": [
        "equality explorer",
        "equations",
        "solving for x",
        "balance scale",
        "algebra"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đẳng thức: 2 biến",
        "hệ phương trình",
        "hai ẩn số x y",
        "cân bằng hai biến",
        "đại số"
      ],
      "en": [
        "equality explorer: two variables",
        "equality explorer two variables",
        "system of equations",
        "two variables x and y",
        "algebra"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đẳng thức: phần cơ bản",
        "đẳng thức cơ bản",
        "cân bằng số lượng",
        "hai vế phương trình",
        "phép tính"
      ],
      "en": [
        "equality explorer: basics",
        "equality explorer basics",
        "equations",
        "balance",
        "simple algebra"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "điện tích và điện trường",
        "điện tích",
        "điện trường",
        "đường sức điện",
        "điện thế",
        "đẳng thế",
        "vectơ điện trường"
      ],
      "en": [
        "charges and fields",
        "electric field",
        "electric potential",
        "equipotential",
        "field lines",
        "voltage"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "điện trở",
        "dây dẫn",
        "điện trở suất",
        "tiết diện",
        "chiều dài dây",
        "mạch điện",
        "vật dẫn"
      ],
      "en": [
        "resistance in a wire",
        "resistance",
        "wire",
        "resistivity",
        "cross-sectional area",
        "length",
        "circuit",
        "conductor"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "định luật beer",
        "định luật beer lambert",
        "hấp thụ ánh sáng",
        "độ truyền qua",
        "quang phổ hấp thụ",
        "nồng độ dung dịch",
        "bước sóng"
      ],
      "en": [
        "beer's law lab",
        "beer's law",
        "absorbance",
        "transmittance",
        "spectrophotometry",
        "concentration",
        "light path"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "định luật coulomb",
        "lực tĩnh điện",
        "điện tích",
        "hút đẩy",
        "tương tác điện",
        "khoảng cách"
      ],
      "en": [
        "coulomb's law",
        "electrostatic force",
        "electric charge",
        "attraction",
        "repulsion",
        "charges"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "định luật faraday",
        "cảm ứng điện từ",
        "từ thông",
        "nam châm",
        "cuộn dây",
        "suất điện động cảm ứng"
      ],
      "en": [
        "faraday's law",
        "electromagnetic induction",
        "magnetic flux",
        "magnet",
        "coil",
        "voltage induction"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "định luật hooke",
        "lò xo",
        "lực đàn hồi",
        "độ biến dạng",
        "độ cứng lò xo k",
        "năng lượng đàn hồi"
      ],
      "en": [
        "hooke's law",
        "spring",
        "elastic force",
        "spring constant",
        "displacement",
        "elastic energy"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "định luật kepler",
        "quỹ đạo",
        "elip",
        "trái đất",
        "hành tinh",
        "chuyển động thiên thể",
        "chu kỳ quỹ đạo"
      ],
      "en": [
        "kepler's laws",
        "orbit",
        "ellipse",
        "earth",
        "planets",
        "astronomy",
        "orbital period"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "định luật ohm",
        "mạch điện",
        "hiệu điện thế",
        "cường độ dòng điện",
        "điện trở",
        "v=ir",
        "vôn",
        "ampe"
      ],
      "en": [
        "ohm's law",
        "circuit",
        "voltage",
        "current",
        "resistance",
        "v=ir",
        "resistor"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đồ thị độ dốc - đoạn chắn",
        "đồ thị",
        "hệ số góc",
        "y=mx+b",
        "đường thẳng",
        "tung độ gốc",
        "hàm số",
        "toạ độ"
      ],
      "en": [
        "graphing slope-intercept",
        "slope intercept",
        "graph",
        "slope",
        "y-intercept",
        "linear function",
        "coordinates"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đồ thị hàm bậc 2",
        "đồ thị",
        "hàm số bậc hai",
        "parabol",
        "đỉnh parabol",
        "trục đối xứng",
        "nghiệm phương trình",
        "tam thức bậc hai"
      ],
      "en": [
        "graphing quadratics",
        "parabola",
        "vertex",
        "axis of symmetry",
        "roots",
        "quadratic equation",
        "functions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đồ thị hàm tuyến tính",
        "đồ thị",
        "hàm số",
        "đường thẳng",
        "hệ số góc",
        "phương trình bậc nhất",
        "toạ độ x y",
        "giao điểm trục toạ độ"
      ],
      "en": [
        "graphing lines",
        "graph",
        "linear equation",
        "slope",
        "y-intercept",
        "coordinates",
        "linear functions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đồng vị và nguyên tử khối",
        "đồng vị",
        "nguyên tử khối",
        "khối lượng nguyên tử trung bình",
        "phần trăm đồng vị",
        "bảng tuần hoàn"
      ],
      "en": [
        "isotopes and atomic mass",
        "atomic mass",
        "isotopes",
        "abundance",
        "average atomic mass"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đường thẳng số: các phép toán",
        "phép tính trục số",
        "cộng trừ số nguyên",
        "chuyển động trục số"
      ],
      "en": [
        "number line: operations",
        "number line operations",
        "adding integers",
        "subtracting integers",
        "number line"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đường thẳng số: khoảng cách",
        "khoảng cách trên trục số",
        "giá trị tuyệt đối",
        "hiệu hai số",
        "toạ độ"
      ],
      "en": [
        "number line: distance",
        "number line distance",
        "absolute value",
        "distance between points",
        "number line"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đường thẳng số: số nguyên",
        "trục số nguyên",
        "số nguyên âm",
        "số nguyên dương",
        "số đối",
        "trục số"
      ],
      "en": [
        "number line: integers",
        "number line integers",
        "negative numbers",
        "integers",
        "number line",
        "absolute value"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "fourier: tổng hợp sóng",
        "chuỗi fourier",
        "tổng hợp sóng",
        "sóng hài",
        "dao động điều hòa",
        "âm sắc"
      ],
      "en": [
        "fourier: making waves",
        "fourier",
        "wave superposition",
        "harmonics",
        "sine waves",
        "sound synthesis",
        "wave making"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "giao thoa sóng",
        "giao thoa",
        "nhiễu xạ",
        "sóng nước",
        "sóng âm",
        "giao thoa ánh sáng",
        "khe young"
      ],
      "en": [
        "wave interference",
        "interference",
        "diffraction",
        "double slit",
        "water waves",
        "sound waves",
        "light waves"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "giới thiệu mô hình diện tích",
        "mô hình diện tích",
        "hình chữ nhật",
        "phép nhân diện tích",
        "chiều dài chiều rộng"
      ],
      "en": [
        "area model introduction",
        "area model",
        "rectangles",
        "multiplication",
        "dimensions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "hàm số",
        "máy xây dựng hàm số",
        "hàm số f(x)",
        "đầu vào đầu ra",
        "quy tắc hàm",
        "ánh xạ"
      ],
      "en": [
        "function builder",
        "functions",
        "input output",
        "function machine",
        "domain and range"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "hàm số: phần cơ bản",
        "hàm số cơ bản",
        "quy tắc số học",
        "đầu vào đầu ra"
      ],
      "en": [
        "function builder: basics",
        "function builder basics",
        "simple functions",
        "input and output",
        "patterns"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "trái đất",
        "hiệu ứng nhà kính",
        "khí quyển",
        "biến đổi khí hậu",
        "nóng lên toàn cầu",
        "bức xạ nhiệt",
        "hồng ngoại",
        "môi trường"
      ],
      "en": [
        "earth",
        "greenhouse effect",
        "atmosphere",
        "climate change",
        "global warming",
        "infrared",
        "greenhouse gases",
        "environment"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "hình dạng phân tử",
        "cấu trúc không gian phân tử",
        "thuyết vsepr",
        "góc liên kết",
        "liên kết hóa học"
      ],
      "en": [
        "molecule shapes",
        "vsepr theory",
        "molecular geometry",
        "electron geometry",
        "bond angle"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "hình dạng phân tử: phần cơ bản",
        "hình dạng phân tử cơ bản",
        "cấu trúc phân tử",
        "góc liên kết",
        "liên kết cộng hóa trị"
      ],
      "en": [
        "molecule shapes: basics",
        "molecule shapes basics",
        "molecular geometry",
        "bond angle",
        "electron pairs"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "hồi quy bình phương cực tiểu",
        "hồi quy bình phương tối thiểu",
        "đường hồi quy",
        "thống kê",
        "hệ số tương quan r",
        "sai số"
      ],
      "en": [
        "least-squares regression",
        "least squares regression",
        "linear regression",
        "correlation coefficient",
        "residuals",
        "statistics"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tĩnh điện",
        "phóng điện",
        "điện tích",
        "ma sát tĩnh điện",
        "john travoltage"
      ],
      "en": [
        "static electricity",
        "charge",
        "spark",
        "electric discharge",
        "friction",
        "john travoltage"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "khúc xạ",
        "khúc xạ ánh sáng",
        "phản xạ",
        "chiết suất",
        "lăng kính",
        "định luật snell",
        "ánh sáng",
        "quang học",
        "quang hình"
      ],
      "en": [
        "refraction",
        "bending light",
        "reflection",
        "index of refraction",
        "snell's law",
        "prism",
        "light",
        "optics"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "kiểu chuẩn tắc",
        "dao động điều hòa đa vật",
        "mode dao động",
        "tần số riêng",
        "hệ dao động"
      ],
      "en": [
        "normal modes",
        "coupled oscillators",
        "natural frequency",
        "vibrations",
        "eigenmodes"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "lực hấp dẫn",
        "định luật vạn vật hấp dẫn",
        "hấp dẫn newton",
        "khối lượng",
        "khoảng cách"
      ],
      "en": [
        "gravity force lab",
        "gravitational force",
        "newton's law of gravitation",
        "mass",
        "distance"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "lực hấp dẫn và quỹ đạo",
        "trái đất",
        "mặt trời",
        "mặt trăng",
        "quỹ đạo",
        "lực hấp dẫn",
        "vệ tinh",
        "vũ trụ",
        "thiên văn"
      ],
      "en": [
        "gravity and orbits",
        "earth",
        "sun",
        "moon",
        "orbit",
        "gravity",
        "satellite",
        "space",
        "astronomy",
        "gravitational force"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "lực hấp dẫn: phần cơ bản",
        "lực hấp dẫn cơ bản",
        "hấp dẫn",
        "khối lượng",
        "hút nhau"
      ],
      "en": [
        "gravity force lab: basics",
        "gravity force basics",
        "gravity",
        "gravitational attraction",
        "mass"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "lực và chuyển động: phần cơ bản",
        "lực và chuyển động",
        "định luật newton",
        "ma sát",
        "gia tốc",
        "vận tốc",
        "hợp lực",
        "kéo đẩy"
      ],
      "en": [
        "forces and motion: basics",
        "forces and motion",
        "net force",
        "friction",
        "acceleration",
        "velocity",
        "newton's laws",
        "motion"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "ma sát",
        "lực ma sát",
        "nhiệt học",
        "ma sát bề mặt",
        "nguyên tử ma sát"
      ],
      "en": [
        "friction",
        "frictional force",
        "thermal energy",
        "atomic friction",
        "surface roughness"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "máy phát điện",
        "cảm ứng điện từ",
        "năng lượng cơ thành điện",
        "từ trường",
        "dòng điện"
      ],
      "en": [
        "generator",
        "electromagnetic induction",
        "turbine",
        "magnetic field",
        "ac current"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "máy vẽ đồ thị vi tích phân",
        "đồ thị",
        "giải tích",
        "đạo hàm",
        "tích phân",
        "hàm số",
        "tiếp tuyến",
        "diện tích dưới đường cong",
        "vi tích phân"
      ],
      "en": [
        "calculus grapher",
        "calculus",
        "derivatives",
        "integrals",
        "graph",
        "functions",
        "tangent line",
        "area under curve"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "mật độ",
        "khối lượng riêng",
        "thể tích",
        "khối lượng",
        "chìm nổi",
        "d=m/v"
      ],
      "en": [
        "density",
        "mass",
        "volume",
        "floating and sinking",
        "density blocks",
        "d=m/v"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "mô hình nguyên tử hydrogen",
        "mô hình nguyên tử hydro",
        "mẫu bohr",
        "de broglie",
        "quang phổ hydro",
        "mức năng lượng",
        "lượng tử"
      ],
      "en": [
        "models of the hydrogen atom",
        "bohr model",
        "de broglie",
        "hydrogen spectrum",
        "energy levels",
        "quantum mechanics"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "nam châm và la bàn",
        "nam châm",
        "la bàn",
        "từ trường",
        "đường sức từ",
        "cực bắc nam",
        "từ học"
      ],
      "en": [
        "magnet and compass",
        "magnetic field",
        "compass",
        "poles",
        "earth magnet",
        "magnetism"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "nam châm và nam châm điện",
        "nam châm điện",
        "nam châm vĩnh cửu",
        "từ trường",
        "cuộn dây",
        "dòng điện tạo từ trường"
      ],
      "en": [
        "magnets and electromagnets",
        "electromagnet",
        "magnetic field",
        "coil",
        "current",
        "poles"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "năng lượng: các dạng và sự chuyển hoá",
        "các dạng năng lượng",
        "chuyển hóa năng lượng",
        "nhiệt năng",
        "quang năng",
        "hóa năng",
        "cơ năng",
        "bảo toàn năng lượng"
      ],
      "en": [
        "energy forms and changes",
        "energy conservation",
        "thermal energy",
        "mechanical",
        "electrical",
        "chemical",
        "light"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tế bào thần kinh (neuron)",
        "nơron",
        "tế bào thần kinh",
        "điện thế hoạt động",
        "synapse",
        "xung thần kinh",
        "kênh ion",
        "natri kali"
      ],
      "en": [
        "neuron",
        "action potential",
        "nerve cell",
        "synapse",
        "nerve impulse",
        "ion channels",
        "depolarization"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "nồng độ",
        "dung dịch",
        "chất tan",
        "dung môi",
        "đậm đặc",
        "pha loãng",
        "bão hòa",
        "mol"
      ],
      "en": [
        "concentration",
        "solutions",
        "solute",
        "solvent",
        "saturation",
        "dilution",
        "moles"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "nồng độ mol",
        "molar",
        "dung dịch",
        "mol",
        "thể tích",
        "chất tan",
        "đậm đặc"
      ],
      "en": [
        "molarity",
        "moles",
        "liters",
        "concentration",
        "solute",
        "solution",
        "volume"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phân bố mẫu của đạn tử",
        "phân bố mẫu",
        "thống kê",
        "định lý giới hạn trung tâm",
        "chọn mẫu ngẫu nhiên",
        "độ lệch chuẩn"
      ],
      "en": [
        "projectile sampling distributions",
        "sampling distribution",
        "central limit theorem",
        "sample mean",
        "statistics"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phân số",
        "ghép cặp phân số",
        "trò chơi phân số",
        "phân số tương đương",
        "luyện tập phân số"
      ],
      "en": [
        "fraction matcher",
        "matching fractions",
        "fraction game",
        "equivalent fractions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phân số: đẳng thức",
        "phân số bằng nhau",
        "đẳng thức phân số",
        "quy đồng phân số",
        "rút gọn phân số"
      ],
      "en": [
        "fractions: equality",
        "fractions equality",
        "equivalent fractions",
        "fraction comparison",
        "simplifying fractions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phân số: hỗn số",
        "hỗn số",
        "phân số lớn hơn 1",
        "phân số",
        "số nguyên và phân số"
      ],
      "en": [
        "fractions: mixed numbers",
        "fractions mixed numbers",
        "mixed numbers",
        "improper fractions",
        "fractions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phân số: phần giới thiệu",
        "phân số",
        "làm quen phân số",
        "tử số",
        "mẫu số",
        "phần chia",
        "hình học phân số"
      ],
      "en": [
        "fractions: intro",
        "fractions intro",
        "fractions",
        "numerator",
        "denominator",
        "parts of a whole",
        "visual fractions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phân tử và ánh sáng",
        "bức xạ điện từ",
        "hấp thụ photon",
        "dao động phân tử",
        "quang phổ phân tử"
      ],
      "en": [
        "molecules and light",
        "photons",
        "molecular absorption",
        "infrared",
        "visible",
        "ultraviolet",
        "microwave"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phép nhân với mô hình diện tích",
        "phép nhân mô hình diện tích",
        "nhân đa chữ số",
        "mô hình diện tích",
        "tích số"
      ],
      "en": [
        "area model multiplication",
        "multiplication",
        "partial products",
        "area model"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phòng thí nghiệm đạn tử",
        "thí nghiệm đạn tử",
        "chuyển động ném",
        "thu thập dữ liệu",
        "vận tốc ban đầu",
        "quỹ đạo ném"
      ],
      "en": [
        "projectile data lab",
        "projectile motion",
        "data collection",
        "launch velocity",
        "trajectory"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "phòng thí nghiệm điện từ faraday",
        "phòng thí nghiệm faraday",
        "điện từ học",
        "máy phát điện",
        "nam châm điện",
        "biến áp",
        "cảm ứng"
      ],
      "en": [
        "faraday's electromagnetic lab",
        "faraday's lab",
        "electromagnet",
        "generator",
        "transformer",
        "pickup coil",
        "induction"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "quang hình",
        "quang hình học",
        "thấu kính hội tụ",
        "thấu kính phân kỳ",
        "tiêu cự",
        "ảnh thật",
        "ảnh ảo",
        "quang học",
        "khúc xạ"
      ],
      "en": [
        "geometric optics",
        "optics",
        "lenses",
        "converging lens",
        "diverging lens",
        "focal length",
        "real image",
        "virtual image",
        "refraction"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "quang hình: phần cơ bản",
        "quang hình cơ bản",
        "thấu kính",
        "ánh sáng",
        "tiêu điểm",
        "quang học"
      ],
      "en": [
        "geometric optics: basics",
        "geometric optics basics",
        "lenses",
        "optics",
        "light",
        "focal point",
        "magnification"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "quang phổ của thể đen",
        "quang phổ thể đen",
        "bức xạ nhiệt",
        "định luật wien",
        "định luật planck",
        "nhiệt độ",
        "quang phổ bức xạ"
      ],
      "en": [
        "blackbody spectrum",
        "thermal radiation",
        "wien's law",
        "planck's constant",
        "wavelength",
        "temperature",
        "sunlight"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "sân chơi tỷ lệ",
        "tỉ lệ thức",
        "đại lượng tỉ lệ",
        "tỉ số",
        "bài toán tỉ lệ"
      ],
      "en": [
        "proportion playground",
        "proportions",
        "ratios",
        "scaling",
        "direct variation"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "so sánh số",
        "lớn hơn nhỏ hơn",
        "dấu so sánh",
        "thứ tự số"
      ],
      "en": [
        "number compare",
        "greater than",
        "less than",
        "comparison",
        "counting"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "sóng",
        "sóng cơ",
        "sóng nước",
        "sóng âm",
        "sóng ánh sáng",
        "tần số",
        "bước sóng",
        "biên độ"
      ],
      "en": [
        "waves intro",
        "waves",
        "wave intro",
        "frequency",
        "wavelength",
        "amplitude",
        "water waves",
        "sound waves",
        "light waves"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "sóng trên một sợi dây",
        "sóng trên dây",
        "sóng dừng",
        "tần số",
        "bước sóng",
        "biên độ",
        "dao động",
        "sức căng dây"
      ],
      "en": [
        "wave on a string",
        "standing waves",
        "frequency",
        "wavelength",
        "amplitude",
        "tension",
        "nodes",
        "antinodes"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "số học",
        "phép cộng",
        "phép nhân",
        "phép chia",
        "bảng cửu chương",
        "tính nhẩm"
      ],
      "en": [
        "arithmetic",
        "addition",
        "multiplication",
        "division",
        "math facts",
        "mental math"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "số thập phân với mô hình diện tích",
        "số thập phân mô hình diện tích",
        "phép nhân số thập phân",
        "phần mười phần trăm"
      ],
      "en": [
        "area model decimals",
        "decimal multiplication",
        "tenths",
        "hundredths",
        "decimals"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "sự khuếch tán",
        "khuếch tán",
        "sự khuếch tán phân tử",
        "chuyển động brown",
        "nồng độ",
        "nhiệt độ khuếch tán"
      ],
      "en": [
        "diffusion",
        "molecular diffusion",
        "brownian motion",
        "concentration gradient",
        "thermal motion"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "lực đẩy archimedes",
        "sự nổi",
        "khối lượng riêng",
        "chất lưu",
        "chìm nổi",
        "thể tích chiếm chỗ"
      ],
      "en": [
        "buoyancy",
        "archimedes principle",
        "density",
        "floating and sinking",
        "displaced volume",
        "fluids"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "sự nổi: phần cơ bản",
        "sự nổi cơ bản",
        "lực đẩy archimedes",
        "chìm nổi",
        "khối lượng riêng vật"
      ],
      "en": [
        "buoyancy: basics",
        "buoyancy basics",
        "floating",
        "sinking",
        "archimedes principle",
        "density"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tán xạ rutherford",
        "hạt alpha",
        "hạt nhân nguyên tử",
        "thí nghiệm lá vàng",
        "cấu tạo nguyên tử"
      ],
      "en": [
        "rutherford scattering",
        "alpha particles",
        "atomic nucleus",
        "gold foil experiment",
        "nuclear atom"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tạo dựng hạt nhân",
        "hạt nhân",
        "phân rã phóng xạ",
        "độ bền hạt nhân",
        "proton neutron",
        "đồng vị"
      ],
      "en": [
        "build a nucleus",
        "nuclear physics",
        "isotopes",
        "radioactivity",
        "nuclear stability",
        "protons and neutrons"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tạo dựng nguyên tử",
        "nguyên tử",
        "proton",
        "neutron",
        "electron",
        "hạt nhân",
        "số khối",
        "điện tích",
        "đồng vị",
        "bảng tuần hoàn"
      ],
      "en": [
        "build an atom",
        "atomic structure",
        "protons",
        "neutrons",
        "electrons",
        "mass number",
        "charge",
        "isotopes",
        "periodic table"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tạo dựng phân tử",
        "tạo phân tử",
        "phân tử",
        "nguyên tử",
        "liên kết hóa học",
        "công thức hóa học",
        "mô hình phân tử"
      ],
      "en": [
        "build a molecule",
        "molecules",
        "atoms",
        "chemical bonds",
        "molecular formula",
        "chemical compound"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tạo ra 10",
        "tạo thành 10",
        "khung 10",
        "cộng nhẩm",
        "bổ số 10"
      ],
      "en": [
        "make a ten",
        "ten frames",
        "mental math",
        "addition to 10"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tạo ra một phân số",
        "tạo phân số",
        "xây dựng phân số",
        "ghép phân số",
        "tử số mẫu số"
      ],
      "en": [
        "build a fraction",
        "fraction puzzle",
        "parts and wholes",
        "fractions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "trái đất",
        "hệ mặt trời",
        "thái dương hệ",
        "hành tinh",
        "quỹ đạo",
        "sao hỏa",
        "sao mộc",
        "vũ trụ",
        "hấp dẫn"
      ],
      "en": [
        "my solar system",
        "earth",
        "solar system",
        "planets",
        "orbit",
        "celestial mechanics",
        "space",
        "gravity",
        "astronomy"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "thang đo ph",
        "ph",
        "axit",
        "bazơ",
        "trung tính",
        "nồng độ h+",
        "dung dịch",
        "chỉ thị"
      ],
      "en": [
        "ph scale",
        "ph",
        "acid",
        "base",
        "neutral",
        "hydrogen ion",
        "concentration",
        "solutions"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "thang đo ph: phần cơ bản",
        "thang đo ph cơ bản",
        "ph",
        "axit",
        "bazơ",
        "nước",
        "chất lỏng",
        "độ chua"
      ],
      "en": [
        "ph scale: basics",
        "ph scale basics",
        "ph",
        "acid",
        "base",
        "water",
        "liquids",
        "acidity"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "thị giác màu",
        "màu sắc",
        "ánh sáng",
        "màu rgb",
        "mắt người",
        "quang phổ"
      ],
      "en": [
        "color vision",
        "color",
        "light",
        "rgb",
        "perception",
        "wavelength",
        "optics"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "đo đạc lượng tử",
        "thí nghiệm lượng tử",
        "trạng thái lượng tử",
        "hàm sóng",
        "bất định"
      ],
      "en": [
        "quantum measurement",
        "quantum states",
        "wavefunction collapse",
        "uncertainty principle"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tính chất của chất khí",
        "chất khí",
        "khí lý tưởng",
        "định luật khí",
        "áp suất khí",
        "nhiệt độ",
        "thể tích",
        "pv=nrt",
        "thuyết động học phân tử"
      ],
      "en": [
        "gas properties",
        "ideal gas",
        "pressure",
        "volume",
        "temperature",
        "pv=nrt",
        "kinetic theory",
        "gas laws"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "trạng thái của vật chất",
        "trạng thái vật chất",
        "rắn lỏng khí",
        "chuyển thể",
        "nóng chảy",
        "sôi",
        "ngưng tụ",
        "áp suất nhiệt độ",
        "giản đồ pha"
      ],
      "en": [
        "states of matter",
        "solid liquid gas",
        "phase changes",
        "melting",
        "boiling",
        "condensation",
        "phase diagram"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "trạng thái của vật chất: phần cơ bản",
        "trạng thái vật chất cơ bản",
        "rắn lỏng khí",
        "chuyển trạng thái",
        "nhiệt độ"
      ],
      "en": [
        "states of matter: basics",
        "states of matter basics",
        "solid liquid gas",
        "phase change",
        "heating cooling"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "trung bình: phân chia và cân bằng",
        "trung bình cộng",
        "phân chia cân bằng",
        "chia đều",
        "số trung bình"
      ],
      "en": [
        "mean: share and balance",
        "mean share and balance",
        "average",
        "arithmetic mean",
        "fair sharing",
        "balance point"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "trung tâm và độ biến thiên",
        "số trung bình",
        "trung vị",
        "mốt",
        "khoảng biến thiên",
        "thống kê"
      ],
      "en": [
        "center and variability",
        "mean",
        "median",
        "mode",
        "spread",
        "box plot",
        "statistics"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tụ điện: phần cơ bản",
        "tụ điện cơ bản",
        "điện dung",
        "tích điện",
        "bản tụ",
        "hiệu điện thế",
        "năng lượng điện trường"
      ],
      "en": [
        "capacitor lab: basics",
        "capacitor lab basics",
        "capacitance",
        "stored energy",
        "plate area",
        "plate separation",
        "voltage"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tứ giác",
        "hình vuông",
        "hình chữ nhật",
        "hình thoi",
        "hình bình hành",
        "hình thang",
        "góc tứ giác"
      ],
      "en": [
        "quadrilateral",
        "parallelogram",
        "rectangle",
        "square",
        "rhombus",
        "trapezoid",
        "angles"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tương tác nguyên tử",
        "thế lennard jones",
        "lực liên kết",
        "lực hút đẩy nguyên tử",
        "thế năng tương tác"
      ],
      "en": [
        "atomic interactions",
        "lennard-jones potential",
        "interatomic forces",
        "potential energy",
        "van der waals"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tỷ số và tỷ lệ",
        "đại lượng tỉ lệ thuận",
        "bài toán tỉ lệ",
        "phần trăm"
      ],
      "en": [
        "ratio and proportion",
        "ratios",
        "proportions",
        "rates",
        "unit comparison"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "tỷ suất đơn vị",
        "đơn giá",
        "tỉ suất mua sắm",
        "tốc độ km/h",
        "bài toán thực tế"
      ],
      "en": [
        "unit rates",
        "unit price",
        "rate of change",
        "shopping math",
        "speed rate"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "va chạm",
        "động lượng",
        "bảo toàn động lượng",
        "va chạm đàn hồi",
        "va chạm mềm",
        "động năng"
      ],
      "en": [
        "collision lab",
        "momentum",
        "conservation of momentum",
        "elastic collision",
        "inelastic collision",
        "kinetic energy"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "vận chuyển qua màng tế bào",
        "màng tế bào",
        "vận chuyển qua màng",
        "khuếch tán",
        "thẩm thấu",
        "kênh protein",
        "vận chuyển chủ động",
        "thụ động"
      ],
      "en": [
        "membrane transport",
        "cell membrane",
        "diffusion",
        "osmosis",
        "protein channels",
        "active transport",
        "passive transport"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "vẽ đường cong thực nghiệm",
        "vẽ đường cong",
        "khớp dữ liệu",
        "hồi quy",
        "đường hồi quy",
        "thực nghiệm",
        "đồ thị hàm số"
      ],
      "en": [
        "curve fitting",
        "regression",
        "data points",
        "best fit line",
        "statistics",
        "polynomial fit"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "vòng tròn lượng giác",
        "lượng giác",
        "sin cos tan",
        "góc lượng giác",
        "radian độ",
        "chu kỳ"
      ],
      "en": [
        "trig tour",
        "unit circle",
        "trigonometry",
        "sine",
        "cosine",
        "tangent",
        "radians",
        "angles"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "vui đùa với con số",
        "vui cùng con số",
        "đếm số lượng",
        "chữ số",
        "toán mầm non tiểu học"
      ],
      "en": [
        "number play",
        "counting",
        "number recognition",
        "early numbers"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "xác suất lượng tử",
        "đồng xu lượng tử",
        "chồng chập lượng tử",
        "xác suất"
      ],
      "en": [
        "quantum coin toss",
        "quantum probability",
        "superposition",
        "coin flip"
      ]
    }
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
    "hasEn": true,
    "keywords": {
      "vi": [
        "xác suất plinko",
        "phân phối xác suất",
        "phân phối chuẩn",
        "đường cong chuông",
        "nhị thức",
        "thống kê"
      ],
      "en": [
        "plinko probability",
        "probability distribution",
        "bell curve",
        "binomial distribution",
        "randomness",
        "statistics"
      ]
    }
  }
];
 
// Compatibility Aliases

if (typeof module !== 'undefined') {
  module.exports = { VVK_SUBJECTS, VVK_SIMULATIONS };
}
