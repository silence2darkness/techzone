// بيانات المنتجات — أسعار من متجر Compumarts Egypt بتاريخ 22 ديسمبر 2026
const PRICE_SOURCE={store:'Compumarts Egypt',storeUrl:'https://www.compumarts.com/ar',date:'22 ديسمبر 2026'};
const CATEGORIES=[
{
"id": "laptops",
"name": "لابتوبات",
"icon": "laptop"
},
{
"id": "gpu",
"name": "كروت شاشة",
"icon": "gpu"
},
{
"id": "cpu",
"name": "معالجات",
"icon": "cpu"
},
{
"id": "ram",
"name": "رامات",
"icon": "ram"
},
{
"id": "storage",
"name": "تخزين SSD/HDD",
"icon": "ssd"
},
{
"id": "monitors",
"name": "شاشات",
"icon": "monitor"
},
{
"id": "peripherals",
"name": "أطراف ومستلزمات",
"icon": "keyboard"
},
{
"id": "cases",
"name": "كيسات الكمبيوتر",
"icon": "case"
}
];
const PRODUCTS=[
{
"id": "p01",
"name": "لابتوب جيمنج Acer Nitro V15 — i7-13620H / RTX 4050",
"brand": "Acer",
"cat": "laptops",
"price": 61000,
"specs": [
"المعالج: Intel Core i7-13620H (10 أنوية)",
"كرت الشاشة: NVIDIA RTX 4050 6GB",
"الرام: 16GB DDR5 4800",
"التخزين: 512GB NVMe Gen4",
"الشاشة: 15.6 بوصة FHD IPS 165Hz"
],
"desc": "لابتوب جيمنج متوازن للدراسة والألعاب، بشاشة 165Hz وكيبورد بإضاءة خلفية، ويندوز 11 مضمّن.",
"img": "img/p01.jpg"
},
{
"id": "p02",
"name": "لابتوب جيمنج Lenovo LOQ 15IRX9 — i7-13650HX / RTX 3050",
"brand": "Lenovo",
"cat": "laptops",
"price": 63555,
"specs": [
"المعالج: Intel Core i7-13650HX (14 نواة)",
"كرت الشاشة: NVIDIA RTX 3050 6GB",
"الرام: 16GB DDR5 4800",
"التخزين: 512GB SSD M.2",
"الشاشة: 15.6 بوصة FHD IPS 144Hz"
],
"desc": "نسخة LOQ بمعالج HX قوي وتبريد محسّن، مناسبة للألعاب والرندر الخفيف.",
"img": "img/p02.jpg"
},
{
"id": "p03",
"name": "لابتوب جيمنج HP Victus 15 — i5-13420H / RTX 4050",
"brand": "HP",
"cat": "laptops",
"price": 68112,
"specs": [
"المعالج: Intel Core i5-13420H",
"كرت الشاشة: NVIDIA RTX 4050 6GB",
"الرام: 16GB",
"التخزين: 512GB SSD",
"الشاشة: 15.6 بوصة FHD 144Hz"
],
"desc": "من أكثر لابتوبات الفئة المتوسطة انتشارًا: أداء ألعاب جيد وسعر معقول.",
"img": "img/p03.jpg?v=2"
},
{
"id": "p04",
"name": "لابتوب جيمنج HP Victus 15 — i7-13620H / RTX 5060",
"brand": "HP",
"cat": "laptops",
"price": 70777,
"specs": [
"المعالج: Intel Core i7-13620H",
"كرت الشاشة: NVIDIA RTX 5060 8GB",
"الرام: 16GB",
"التخزين: 512GB SSD",
"الشاشة: 15.6 بوصة FHD"
],
"desc": "نسخة أحدث بكرت RTX 5060 من الجيل الجديد، فرق ملحوظ في الألعاب الحديثة.",
"img": "img/p04.jpg"
},
{
"id": "p05",
"name": "لابتوب أعمال Dell Pro 14 Plus — Core Ultra 7 / 32GB",
"brand": "Dell",
"cat": "laptops",
"price": 75250,
"specs": [
"المعالج: Intel Core Ultra 7 266V vPro",
"الرام: 32GB LPDDR5x",
"التخزين: 512GB SSD",
"الشاشة: 14 بوصة FHD+",
"الاستخدام: أعمال وبرمجة"
],
"desc": "لابتوب شغل خفيف وهادئ، 32 جيجا رام تناسب البرمجة والبرامج الثقيلة.",
"img": "img/p05.jpg"
},
{
"id": "p06",
"name": "لابتوب جيمنج ASUS TUF A14 — Ryzen AI 7 / RTX 5060",
"brand": "ASUS",
"cat": "laptops",
"price": 81500,
"specs": [
"المعالج: AMD Ryzen AI 7 350",
"كرت الشاشة: NVIDIA RTX 5060 8GB GDDR7",
"الرام: 16GB LPDDR5X",
"التخزين: 1TB SSD",
"الشاشة: 14 بوصة 2.5K IPS 165Hz"
],
"desc": "شاشة 2.5K دقيقة الألوان وحجم 14 بوصة سهل الحمل، ومعاه شنطة TUF هدية.",
"img": "img/p06.jpg?v=2"
},
{
"id": "p07",
"name": "لابتوب جيمنج Lenovo Legion 5 — i7-13650HX / RTX 5060",
"brand": "Lenovo",
"cat": "laptops",
"price": 88888,
"specs": [
"المعالج: Intel Core i7-13650HX",
"كرت الشاشة: NVIDIA RTX 5060 8GB",
"الرام: 16GB DDR5",
"التخزين: 1TB SSD",
"الشاشة: 15.3 بوصة WUXGA 165Hz"
],
"desc": "من أقوى اختيارات الجيمنج في الفئة: تبريد Legion وكرت 5060 ومساحة 1 تيرا.",
"img": "img/p07.jpg"
},
{
"id": "p08",
"name": "لابتوب جيمنج Lenovo Legion 5 — i7-13650HX / RTX 5070",
"brand": "Lenovo",
"cat": "laptops",
"price": 92222,
"specs": [
"المعالج: Intel Core i7-13650HX",
"كرت الشاشة: NVIDIA RTX 5070 8GB",
"الرام: 16GB DDR5",
"التخزين: 1TB SSD",
"الشاشة: 15.3 بوصة WUXGA IPS 165Hz"
],
"desc": "أعلى نسخة في القايمة بكرت RTX 5070، مناسبة للألعاب على إعدادات عالية.",
"img": "img/p08.jpg"
},
{
"id": "p09",
"name": "كارت شاشة GIGABYTE GeForce RTX 5060 EAGLE MAX OC 8GB",
"brand": "GIGABYTE",
"cat": "gpu",
"price": 30900,
"specs": [
"الذاكرة: 8GB GDDR7",
"ناقل الذاكرة: 128-bit",
"PCIe 5.0",
"تبريد: مروحتين WINDFORCE",
"الاستخدام: 1080p جيمنج"
],
"desc": "أرخص كارت من الجيل الجديد في القايمة، كفاية لأغلب الألعاب على 1080p.",
"img": "img/p09.jpg?v=2"
},
{
"id": "p10",
"name": "كارت شاشة ASUS Dual Radeon RX 9060 XT 16GB",
"brand": "ASUS",
"cat": "gpu",
"price": 33835,
"specs": [
"الذاكرة: 16GB GDDR6",
"المعمارية: AMD RDNA 4",
"ناقل الذاكرة: 128-bit",
"تبريد: مروحتين",
"الاستخدام: 1440p"
],
"desc": "16 جيجا ذاكرة بسعر قريب من كروت الـ8 جيجا، ميزة واضحة في الألعاب الحديثة.",
"img": "img/p10.jpg?v=2"
},
{
"id": "p11",
"name": "كارت شاشة ASUS PRIME Radeon RX 9070 GRE 12GB",
"brand": "ASUS",
"cat": "gpu",
"price": 39000,
"specs": [
"الذاكرة: 12GB GDDR6",
"المعمارية: AMD RDNA 4",
"ناقل الذاكرة: 192-bit",
"الاستخدام: 1440p عالي"
],
"desc": "خطوة فوق 9060 XT في الأداء، مناسب لشاشات 1440p بمعدل تحديث عالي.",
"img": "img/p11.jpg"
},
{
"id": "p12",
"name": "كارت شاشة ASUS Prime GeForce RTX 5060 Ti 16GB",
"brand": "ASUS",
"cat": "gpu",
"price": 44000,
"specs": [
"الذاكرة: 16GB GDDR7",
"ناقل الذاكرة: 128-bit",
"PCIe 5.0",
"دعم DLSS 4",
"الاستخدام: 1440p"
],
"desc": "16 جيجا GDDR7 مع دعم DLSS 4، خيار قوي للألعاب والرندر.",
"img": "img/p12.jpg?v=2"
},
{
"id": "p13",
"name": "كارت شاشة MSI GeForce RTX 5060 Ti 16G VENTUS 2X OC PLUS",
"brand": "MSI",
"cat": "gpu",
"price": 45900,
"specs": [
"الذاكرة: 16GB GDDR7",
"ناقل الذاكرة: 128-bit",
"تبريد: VENTUS 2X",
"PCIe 5.0",
"الاستخدام: 1440p"
],
"desc": "نسخة VENTUS المخصصة من 5060 Ti، تبريد أفضل وترددات أعلى.",
"img": "img/p13.jpg?v=2"
},
{
"id": "p14",
"name": "كارت شاشة GIGABYTE GeForce RTX 5060 Ti EAGLE OC 16G",
"brand": "GIGABYTE",
"cat": "gpu",
"price": 45900,
"specs": [
"الذاكرة: 16GB GDDR7",
"ناقل الذاكرة: 128-bit",
"تبريد: WINDFORCE",
"PCIe 5.0",
"الاستخدام: 1440p"
],
"desc": "نفس كارت 5060 Ti بتبريد WINDFORCE من جيجابايت، خيار بديل بنفس السعر.",
"img": "img/p14.jpg?v=2"
},
{
"id": "p15",
"name": "كارت شاشة ASUS TUF Radeon RX 9070 XT OC 16GB",
"brand": "ASUS",
"cat": "gpu",
"price": 51510,
"specs": [
"الذاكرة: 16GB GDDR6",
"المعمارية: AMD RDNA 4",
"ناقل الذاكرة: 256-bit",
"تبريد: TUF ثلاث مراوح",
"الاستخدام: 4K"
],
"desc": "أقوى كارت في القايمة، يتحمل 4K وألعاب ثقيلة مع تبريد TUF.",
"img": "img/p15.jpg"
},
{
"id": "p16",
"name": "معالج Intel Core i3-10105F — Tray",
"brand": "Intel",
"cat": "cpu",
"price": 2680,
"specs": [
"4 أنوية / 8 خيوط",
"التردد: حتى 4.4GHz",
"المقبس: LGA 1200",
"بدون كارت شاشة مدمج"
],
"desc": "أرخص معالج في القايمة، مناسب لتجميعة مكتبية بسيطة أو تحديث جهاز قديم.",
"img": "img/p16.jpg"
},
{
"id": "p17",
"name": "معالج AMD Ryzen 5 3400G — مع كارت مدمج",
"brand": "AMD",
"cat": "cpu",
"price": 4500,
"specs": [
"4 أنوية / 8 خيوط",
"التردد: حتى 4.2GHz",
"المقبس: AM4",
"كارت شاشة مدمج Radeon Vega"
],
"desc": "الحل الاقتصادي لتجميعة من غير كارت شاشة منفصل، كارت مدمج يكفي للشغل والفيديو.",
"img": "img/p17.jpg"
},
{
"id": "p18",
"name": "معالج AMD Ryzen 5 7500F — AM5",
"brand": "AMD",
"cat": "cpu",
"price": 6830,
"specs": [
"6 أنوية / 12 خيط",
"التردد: حتى 5.0GHz",
"المقبس: AM5",
"Tray بدون مروحة",
"بدون كارت مدمج"
],
"desc": "أفضل سعر/أداء في ألعاب الفئة المتوسطة، محتاج كارت شاشة منفصل ومروحة.",
"img": "img/p18.jpg"
},
{
"id": "p19",
"name": "معالج AMD Ryzen 5 PRO 7445 — AM5",
"brand": "AMD",
"cat": "cpu",
"price": 7500,
"specs": [
"6 أنوية / 12 خيط",
"التردد: 4.3GHz",
"المقبس: AM5",
"Tray"
],
"desc": "نسخة PRO من رایزن 5، موجهة للاستخدام المستقر في العمل والاستخدام اليومي.",
"img": "img/p19.jpg"
},
{
"id": "p20",
"name": "معالج AMD Ryzen 7 8700F — 8 أنوية",
"brand": "AMD",
"cat": "cpu",
"price": 8630,
"specs": [
"8 أنوية / 16 خيط",
"التردد: حتى 5.0GHz",
"المقبس: AM5",
"قدرة 65W",
"Tray + مروحة"
],
"desc": "8 أنوية بسعر معقول، مناسب للرندر والمونتاج مع الألعاب.",
"img": "img/p20.jpg"
},
{
"id": "p21",
"name": "معالج AMD Ryzen 7 5700X — Tray",
"brand": "AMD",
"cat": "cpu",
"price": 9505,
"specs": [
"8 أنوية / 16 خيط",
"المقبس: AM4",
"Tray بدون مروحة",
"بدون كارت مدمج"
],
"desc": "اختيار ذكي لو عندك لوحة AM4 قديمة وعايز ترقية من غير تغيير اللوحة والرامات.",
"img": "img/p21.jpg"
},
{
"id": "p22",
"name": "معالج AMD Ryzen 7 9700X — AM5",
"brand": "AMD",
"cat": "cpu",
"price": 13699,
"specs": [
"8 أنوية / 16 خيط",
"التردد: 3.8 حتى 5.5GHz",
"المقبس: AM5",
"قدرة 65W"
],
"desc": "من أحدث معالجات AM5، كفاءة عالية في استهلاك الكهرباء مع أداء قوي.",
"img": "img/p22.jpg"
},
{
"id": "p23",
"name": "معالج AMD Ryzen 7 7800X3D — Tray",
"brand": "AMD",
"cat": "cpu",
"price": 16000,
"specs": [
"8 أنوية / 16 خيط",
"ذاكرة 3D V-Cache 96MB",
"المقبس: AM5",
"Tray بدون مروحة"
],
"desc": "أشهر معالج ألعاب في السوق بفضل كاش 3D، أسرع من معالجات أغلى منه في الألعاب.",
"img": "img/p23.jpg"
},
{
"id": "p24",
"name": "رام HP V8 RGB DDR4 8GB 3200MHz",
"brand": "HP",
"cat": "ram",
"price": 2500,
"specs": [
"السعة: 8GB",
"النوع: DDR4",
"التردد: 3200MHz",
"إضاءة RGB",
"CL16"
],
"desc": "قطعة رام واحدة بإضاءة RGB، مناسبة لزيادة ذاكرة جهاز قديم.",
"img": "img/p24.jpg"
},
{
"id": "p25",
"name": "رام Lexar DDR4-3200 CL22 UDIMM — 8GB",
"brand": "Lexar",
"cat": "ram",
"price": 3350,
"specs": [
"السعة: 8GB",
"النوع: DDR4",
"التردد: 3200MHz",
"CL22",
"سطح مكتب UDIMM"
],
"desc": "رام أساسية بسعر اقتصادي، متوفرة بأكثر من سعة على المتجر.",
"img": "img/p25.jpg?v=2"
},
{
"id": "p26",
"name": "رام Apacer 16GB DDR5-4800 CL40",
"brand": "Apacer",
"cat": "ram",
"price": 11500,
"specs": [
"السعة: 16GB",
"النوع: DDR5",
"التردد: 4800MHz",
"CL40"
],
"desc": "أرخص 16 جيجا DDR5 في القايمة، بداية مناسبة لتجميعة AM5 أو Intel جديدة.",
"img": "img/p26.jpg"
},
{
"id": "p27",
"name": "رام Timetec Premium 16GB DDR5 5600MHz",
"brand": "Timetec",
"cat": "ram",
"price": 12600,
"specs": [
"السعة: 16GB",
"النوع: DDR5",
"التردد: 5600MHz",
"سطح مكتب"
],
"desc": "تردد أعلى من 4800 بفرق سعر بسيط، أداء أفضل في الألعاب.",
"img": "img/p27.jpg"
},
{
"id": "p28",
"name": "رام KingSpec 16GB DDR5 6000MHz",
"brand": "KingSpec",
"cat": "ram",
"price": 13700,
"specs": [
"السعة: 16GB",
"النوع: DDR5",
"التردد: 6000MT/s",
"الجهد: 1.1 حتى 1.35V",
"288-pin"
],
"desc": "سرعة 6000 مناسبة لمعالجات Ryzen الحديثة اللي بتستفيد من الرام السريعة.",
"img": "img/p28.jpg?v=2"
},
{
"id": "p29",
"name": "رام OCPC VOLARE 16GB DDR5 6000MHz CL36",
"brand": "OCPC",
"cat": "ram",
"price": 15840,
"specs": [
"السعة: 16GB",
"النوع: DDR5",
"التردد: 6000MHz",
"CL36",
"مشتت حراري"
],
"desc": "نسخة جيمنج بمشتت حراري وترددات عالية، مع ثبات أفضل عند التشغيل الطويل.",
"img": "img/p29.jpg?v=2"
},
{
"id": "p30",
"name": "هارد SSD Lexar NS100 SATA III — 128GB",
"brand": "Lexar",
"cat": "storage",
"price": 1600,
"specs": [
"السعة: 128GB",
"النوع: SATA III 2.5 بوصة",
"سرعات قراءة تصل 550MB/s"
],
"desc": "أرخص طريقة تسرّع جهاز قديم: استبدال الهارد الميكانيكي بـSSD.",
"img": "img/p30.jpg?v=2"
},
{
"id": "p31",
"name": "هارد SSD Crucial E100 NVMe Gen4 — 480GB",
"brand": "Crucial",
"cat": "storage",
"price": 4149,
"specs": [
"السعة: 480GB",
"النوع: NVMe M.2",
"الجيل: PCIe Gen4",
"تركيب مباشر على اللوحة"
],
"desc": "سرعة أعلى بكتير من SATA بنفس السعر تقريبًا، الأفضل لتجميعة جديدة.",
"img": "img/p31.jpg"
},
{
"id": "p32",
"name": "هارد SSD Kingston NV3 NVMe PCIe 4.0 — 1TB",
"brand": "Kingston",
"cat": "storage",
"price": 7550,
"specs": [
"السعة: 1 تيرابايت",
"النوع: NVMe M.2 2280",
"الجيل: PCIe 4.0",
"مناسب للابتوبات والديسك توب"
],
"desc": "من أكثر الهاردات انتشارًا لثباتها، متوفر بأكثر من سعة على المتجر.",
"img": "img/p32.jpg?v=2"
},
{
"id": "p33",
"name": "هارد SSD MSI SPATIUM M461 PCIe 4.0 — 1TB",
"brand": "MSI",
"cat": "storage",
"price": 8250,
"specs": [
"السعة: 1 تيرابايت",
"النوع: NVMe M.2",
"الجيل: PCIe 4.0",
"مشتت حراري مدمج"
],
"desc": "هارد جيمنج بمشتت حراري يحافظ على السرعة أثناء النقل الطويل.",
"img": "img/p33.jpg"
},
{
"id": "p34",
"name": "هارد SSD TEAMGROUP T-CREATE C47 2TB Gen4",
"brand": "TEAMGROUP",
"cat": "storage",
"price": 12500,
"specs": [
"السعة: 2 تيرابايت",
"النوع: NVMe M.2",
"الجيل: PCIe Gen4"
],
"desc": "2 تيرا مساحة لمكتبة ألعاب كاملة أو شغل مونتاج، بسعر جيد للسعة دي.",
"img": "img/p34.jpg"
},
{
"id": "p35",
"name": "شاشة ASUS TUF Gaming VG27AQME5F — 27 بوصة QHD 255Hz",
"brand": "ASUS",
"cat": "monitors",
"price": 11999,
"specs": [
"المقاس: 27 بوصة",
"الدقة: 2560×1440 QHD",
"معدل التحديث: 255Hz",
"الاستجابة: 0.3ms",
"لوحة Fast-IPS + HDR10"
],
"desc": "شاشة جيمنج 1440p بمعدل تحديث عالي جدًا، أفضل توازن في القايمة.",
"img": "img/p35.jpg?v=2"
},
{
"id": "p36",
"name": "شاشة ASUS TUF VG32VQM5B — 31.5 بوصة منحنية 250Hz",
"brand": "ASUS",
"cat": "monitors",
"price": 13333,
"specs": [
"المقاس: 31.5 بوصة منحنية",
"الدقة: FHD 1920×1080",
"معدل التحديث: 250Hz",
"الاستجابة: 0.5ms",
"FreeSync Premium"
],
"desc": "شاشة كبيرة ومنحنية بمعدل تحديث عالي، مناسبة للألعاب التنافسية.",
"img": "img/p36.jpg"
},
{
"id": "p37",
"name": "شاشة GIGABYTE GS32QA — 31.5 بوصة QHD 180Hz",
"brand": "GIGABYTE",
"cat": "monitors",
"price": 14800,
"specs": [
"المقاس: 31.5 بوصة",
"الدقة: 2560×1440 QHD",
"معدل التحديث: 180Hz",
"الاستجابة: 1ms",
"لوحة IPS + HDR"
],
"desc": "شاشة كبيرة بدقة 1440p، مساحة شغل واسعة مع سلاسة في الألعاب.",
"img": "img/p37.jpg"
},
{
"id": "p38",
"name": "شاشة Philips 32M1N5500VS — 32 بوصة QHD 165Hz",
"brand": "Philips",
"cat": "monitors",
"price": 16500,
"specs": [
"المقاس: 32 بوصة",
"الدقة: 2560×1440",
"معدل التحديث: 165Hz",
"لوحة VA + HDR 400",
"سماعات مدمجة + USB Hub"
],
"desc": "شاشة متعددة الاستخدام: ألعاب وشغل، بسماعات مدمجة ومنافذ USB زيادة.",
"img": "img/p38.jpg"
},
{
"id": "p39",
"name": "شاشة MSI MAG 325CQRF-QD — 32 بوصة منحنية WQHD",
"brand": "MSI",
"cat": "monitors",
"price": 19040,
"specs": [
"المقاس: 32 بوصة منحنية",
"الدقة: 2560×1440 WQHD",
"لوحة QD (كم كوانتم)",
"معدل تحديث عالي"
],
"desc": "لوحة Quantum Dot بألوان أقوى، منحنى مريح للعين في الجلسات الطويلة.",
"img": "img/p39.jpg?v=2"
},
{
"id": "p40",
"name": "شاشة ASUS ROG Strix XG27UCG — 27 بوصة 4K 162Hz",
"brand": "ASUS",
"cat": "monitors",
"price": 22222,
"specs": [
"المقاس: 27 بوصة",
"الدقة: 4K UHD",
"معدل التحديث: 162Hz",
"وضع FHD عالي التحديث",
"HDMI 2.1 + USB-C"
],
"desc": "شاشة 4K بوضعين: دقة عالية للشغل، ووضع FHD سريع للألعاب.",
"img": "img/p40.jpg"
},
{
"id": "p41",
"name": "شاشة Samsung ViewFinity S6 — 34 بوصة منحنية UWQHD",
"brand": "Samsung",
"cat": "monitors",
"price": 25250,
"specs": [
"المقاس: 34 بوصة منحنية",
"الدقة: UWQHD عريضة",
"معدل التحديث: 100Hz",
"USB-C + كاميرا مدمجة + LAN"
],
"desc": "شاشة شغل عريضة بتشيل مكان شاشتين، مع كاميرا ومنفذ شبكة مدمج.",
"img": "img/p41.jpg"
},
{
"id": "p42",
"name": "كيبورد جيمنج AULA F2028",
"brand": "AULA",
"cat": "peripherals",
"price": 600,
"specs": [
"نوع: ميكانيكي جزئي",
"إضاءة 3 ألوان",
"مقاوم للماء",
"لوحة أرقام كاملة"
],
"desc": "أرخص كيبورد جيمنج في القايمة، بداية كويسة لأي جهاز.",
"img": "img/p42.jpg"
},
{
"id": "p43",
"name": "كيبورد Redragon K577R KALI ميكانيكي",
"brand": "Redragon",
"cat": "peripherals",
"price": 1199,
"specs": [
"نوع: ميكانيكي كامل",
"سويتشات Red أو Brown",
"إضاءة Rainbow",
"هيكل معدني"
],
"desc": "كيبورد ميكانيكي بسعر معقول، إحساس كتابة ولعب أفضل من الكيبوردات الغشيمة.",
"img": "img/p43.jpg"
},
{
"id": "p44",
"name": "كيبورد MSI Vigor GK30 RGB",
"brand": "MSI",
"cat": "peripherals",
"price": 1600,
"specs": [
"نوع: Plunger ميكانيكي الإحساس",
"إضاءة RGB",
"مقاوم لرش الماء",
"لوحة أرقام كاملة"
],
"desc": "كيبورد MSI بإضاءة RGB، مناسب للجيمنج والاستخدام اليومي.",
"img": "img/p44.jpg"
},
{
"id": "p45",
"name": "كيبورد ATTACK SHARK M87PRO V2 لاسلكي",
"brand": "ATTACK SHARK",
"cat": "peripherals",
"price": 2750,
"specs": [
"نوع: ميكانيكي",
"3 طرق اتصال (بلوتوث/2.4G/سلك)",
"سويتشات قابلة للتغيير",
"بطارية 5000mAh",
"إضاءة RGB"
],
"desc": "كيبورد لاسلكي بثلاث طرق اتصال وبطارية كبيرة، يشتغل على الكمبيوتر والموبايل.",
"img": "img/p45.jpg"
},
{
"id": "p46",
"name": "كيبورد Razer Huntsman V3 Pro TKL بصري",
"brand": "Razer",
"cat": "peripherals",
"price": 8999,
"specs": [
"نوع: بصري Analog",
"مقاس TKL",
"نقاط تفعيل قابلة للضبط",
"هيكل ألومنيوم"
],
"desc": "كيبورد احترافي للاعبين التنافسيين، بسويتشات بصرية أسرع من الميكانيكي.",
"img": "img/p46.jpg?v=2"
},
{
"id": "p47",
"name": "ماوس Meetion MT-M390 عمودي",
"brand": "MEETION",
"cat": "peripherals",
"price": 635,
"specs": [
"نوع: سلكي",
"تصميم عمودي مريح للرسغ",
"إضاءة حمراء"
],
"desc": "تصميم عمودي يقلل إجهاد الرسغ في الشغل الطويل، أرخص ماوس في القايمة.",
"img": "img/p47.jpg?v=2"
},
{
"id": "p48",
"name": "طقم Meetion C105 — كيبورد + ماوس + سماعة + ماوس باد",
"brand": "MEETION",
"cat": "peripherals",
"price": 692,
"specs": [
"4 قطع في طقم واحد",
"كيبورد + ماوس + سماعة + ماوس باد",
"توصيل USB"
],
"desc": "أرخص طريقة تجهز جهاز كامل بأربع قطع، مناسب للاستخدام المكتبي.",
"img": "img/p48.jpg"
},
{
"id": "p49",
"name": "طقم AXGON AX1COM31 جيمنج 3 قطع",
"brand": "AXGON",
"cat": "peripherals",
"price": 777,
"specs": [
"كيبورد + ماوس + ماوس باد",
"إضاءة RGB",
"توصيل USB"
],
"desc": "طقم جيمنج كامل بسعر اقتصادي، بداية سريعة لأي تجميعة.",
"img": "img/p49.jpg"
},
{
"id": "p50",
"name": "طقم FOREV FV-W10 لاسلكي — كيبورد وماوس",
"brand": "FOREV",
"cat": "peripherals",
"price": 950,
"specs": [
"لاسلكي 2.4GHz",
"كيبورد + ماوس",
"تصميم ريترو",
"عربي/إنجليزي"
],
"desc": "طقم لاسلكي شكل مختلف، يريح من الأسلاك على المكتب.",
"img": "img/p50.jpg?v=3"
},
{
"id": "p51",
"name": "ماوس ASUS ROG Strix Impact III لاسلكي",
"brand": "ASUS",
"cat": "peripherals",
"price": 4000,
"specs": [
"وزن: 57 جرام",
"حساس: 36K DPI",
"بلوتوث + 2.4GHz",
"بطارية تصل 618 ساعة",
"سويتشات قابلة للتغيير"
],
"desc": "ماوس خفيف جدًا للاعبين، بطارية تدوم شهور وسويتشات تتغير بنفسك.",
"img": "img/p51.jpg?v=2"
},
{
"id": "p52",
"name": "كيسة Antec C3 ARGB — Mid Tower",
"brand": "Antec",
"cat": "cases",
"price": 3999,
"specs": [
"المقاس: Mid Tower",
"الدعم: ATX / Micro-ATX / ITX",
"الزجاج: مقسّى على الجنب",
"المراوح: ARGB مدمجة",
"تبريد سائل: حتى 360 مم"
],
"desc": "كيسة بزجاج مقسّى وإضاءة ARGB، من أكثر الكيسات انتشارًا في التجميعات المتوسطة.",
"img": "img/p52.jpg?v=2"
},
{
"id": "p53",
"name": "كيسة Antec C5 Curve ARGB — منحنية",
"brand": "Antec",
"cat": "cases",
"price": 4300,
"specs": [
"المقاس: Mid Tower",
"الزجاج: منحني 270°",
"الدعم: ATX / Micro-ATX / ITX",
"المراوح: ARGB مدمجة"
],
"desc": "زجاج منحني يوري التجميعة كلها، مناسبة للتجميعات اللي بتتحط على المكتب.",
"img": "img/p53.jpg?v=2"
},
{
"id": "p54",
"name": "كيسة MSI MPG Velox 100R — زجاج مقسّى",
"brand": "MSI",
"cat": "cases",
"price": 4767,
"specs": [
"المقاس: Mid Tower",
"الدعم: ATX",
"الزجاج: مقسّى على الجنب",
"المراوح: ARGB",
"المنافذ: USB-C أمامي"
],
"desc": "كيسة MSI بتهوية جيدة وتصميم بسيط، مناسبة لتجميعة جيمنج متوسطة.",
"img": "img/p54.jpg?v=2"
},
{
"id": "p55",
"name": "كيسة MSI MAG PANO 130R PZ — بانوراميك",
"brand": "MSI",
"cat": "cases",
"price": 5295,
"specs": [
"المقاس: Mid Tower",
"الزجاج: بانوراميك أمامي وجانبي",
"الدعم: ATX",
"المراوح: ARGB مدمجة",
"تركيب الكارت: رأسي"
],
"desc": "تصميم بانوراميك بيوري كل القطع، مع دعم تركيب كارت الشاشة رأسيًا.",
"img": "img/p55.jpg?v=2"
},
{
"id": "p56",
"name": "كيسة Antec C8 Curve Wood — Full Tower",
"brand": "Antec",
"cat": "cases",
"price": 5999,
"specs": [
"المقاس: Full Tower",
"الواجهة: خشب + زجاج منحني",
"الدعم: E-ATX / ATX",
"تبريد سائل: مساحة لرادياتير كبير"
],
"desc": "كيسة كبيرة بواجهة خشب، مناسبة للتجميعات الكبيرة والمشاريع اللي بتتصور.",
"img": "img/p56.jpg?v=2"
},
{
"id": "p57",
"name": "كيسة NZXT H6 Flow RGB — Mid Tower",
"brand": "NZXT",
"cat": "cases",
"price": 7425,
"specs": [
"المقاس: Mid Tower",
"المراوح: 3 مراوح RGB مدمجة",
"الزجاج: بانوراميك",
"المنافذ: USB-C أمامي",
"الدعم: ATX"
],
"desc": "من أشهر كيسات NZXT: تهوية قوية وشكل نضيف، ومرواح RGB جاهزة.",
"img": "img/p57.jpg?v=2"
},
{
"id": "p58",
"name": "كيسة NZXT H9 Flow RGB — Mid Tower",
"brand": "NZXT",
"cat": "cases",
"price": 11550,
"specs": [
"المقاس: Mid Tower",
"المراوح: 4 مراوح RGB مدمجة",
"الزجاج: بانوراميك مزدوج",
"الدعم: ATX وBTF",
"المنافذ: USB-C"
],
"desc": "نسخة أكبر من H6 بمساحة أوسع للتبريد والكروت الطويلة.",
"img": "img/p58.jpg?v=2"
},
{
"id": "p59",
"name": "كيسة XIGMATEK Cubi II ARGB — Mid Tower",
"brand": "XIGMATEK",
"cat": "cases",
"price": 3800,
"specs": [
"المقاس: Mid Tower",
"الدعم: ATX / Micro-ATX / ITX",
"الإضاءة: ARGB",
"الواجهة: شبكية للتهوية"
],
"desc": "أرخص كيسة في القسم، بداية كويسة لأي تجميعة اقتصادية.",
"img": "img/p59.jpg?v=3"
}
];
