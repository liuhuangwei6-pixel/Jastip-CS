// =============================================
// DATA PRODUK Di Jastip CS
// =============================================

const BRANDS = [
  {
    id: "bakpao_binjai",
    name: "Bakpao Binjai",
    tagline: "Hot Steamed Bun • Made by Love",
    description: "Bakpao premium yang sudah sangat terkenal di area Brahrang Binjai. Terkenal akan isiannya yang super duper full & padat.",
    emoji: "🥟",
    color: "#8B4513",
    bgColor: "#FFF8F0",
    location: "Brahrang, Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      {
        id: "bp1",
        name: "Tao Sa Pao",
        description: "Bakpao isi kacang merah manis yang lembut dan padat",
        price: 15000,
        priceDisplay: "Rp 15.000",
        emoji: "🥟",
        tag: "Favorit"
      },
      {
        id: "bp2",
        name: "Bakpao Obak",
        description: "Bakpao isi daging dengan bumbu khas Bakpao Binjai",
        price: 15000,
        priceDisplay: "Rp 15.000",
        emoji: "🥟",
        tag: "Best Seller"
      }
    ]
  },

  {
    id: "martabak_yurich",
    name: "Martabak Yurich",
    tagline: "Choose Your Tasty Treats For Your Day",
    description: "Martabak dengan pilihan rasa yang sangat beragam — dari klasik hingga kekinian. Classic series hingga special menu tersedia.",
    emoji: "🥞",
    color: "#2D6A4F",
    bgColor: "#F0FFF4",
    location: "Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      // CLASSIC SERIES
      { id: "my1", name: "Martabak Ceres", description: "Martabak manis dengan taburan ceres coklat klasik", price: 23000, priceDisplay: "23K / 45K", emoji: "🥞", tag: "Classic" },
      { id: "my2", name: "Martabak Kacang", description: "Martabak manis isi kacang yang gurih dan manis", price: 23000, priceDisplay: "23K / 45K", emoji: "🥞", tag: "Classic" },
      { id: "my3", name: "Martabak Keju", description: "Martabak dengan topping keju melimpah", price: 28000, priceDisplay: "28K / 50K", emoji: "🥞", tag: "Classic" },
      { id: "my4", name: "Martabak Kismis", description: "Martabak manis dengan kismis premium", price: 23000, priceDisplay: "23K / 45K", emoji: "🥞", tag: "Classic" },
      { id: "my5", name: "Martabak Wijen", description: "Martabak dengan taburan wijen yang harum", price: 23000, priceDisplay: "23K / 45K", emoji: "🥞", tag: "Classic" },
      { id: "my6", name: "Ceres Keju", description: "Perpaduan ceres dan keju yang sempurna", price: 33000, priceDisplay: "33K / 60K", emoji: "🥞", tag: "Classic" },
      { id: "my7", name: "Ceres Kacang", description: "Ceres bertemu kacang, perpaduan klasik terbaik", price: 28000, priceDisplay: "28K / 55K", emoji: "🥞", tag: "Classic" },
      { id: "my8", name: "Jasuke", description: "Jagung, susu, dan keju dalam satu martabak", price: 33000, priceDisplay: "33K / 60K", emoji: "🥞", tag: "Classic" },
      { id: "my9", name: "Ceres Keju Kacang", description: "Triple combo: ceres, keju, dan kacang", price: 38000, priceDisplay: "38K / 70K", emoji: "🥞", tag: "Classic" },
      // SPECIAL MENU
      { id: "my10", name: "Orchis", description: "Martabak Oreo Ceres spesial — must try!", price: 33000, priceDisplay: "Lite 33K / Butter 46K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my11", name: "Ores", description: "Oreo spesial dengan pilihan lite atau butter", price: 33000, priceDisplay: "Lite 33K / Butter 46K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my12", name: "Ortus", description: "Oreo Tiramisu yang unik dan creamy", price: 33000, priceDisplay: "Lite 33K / Butter 46K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my13", name: "Matcha Keju", description: "Perpaduan matcha dan keju yang kekinian", price: 38000, priceDisplay: "38K / Butter 51K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my14", name: "Matcha Oreo", description: "Matcha bertemu Oreo untuk sensasi rasa baru", price: 33000, priceDisplay: "33K / Butter 46K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my15", name: "Matcha", description: "Martabak matcha murni yang khas dan segar", price: 28000, priceDisplay: "28K / Butter 41K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my16", name: "Taro Oreo", description: "Taro + Oreo = kombinasi warna dan rasa terbaik", price: 33000, priceDisplay: "33K / Butter 46K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my17", name: "Taro Keju", description: "Taro dengan taburan keju yang menggugah selera", price: 38000, priceDisplay: "38K / Butter 51K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my18", name: "Taro", description: "Martabak taro dengan warna ungu yang cantik", price: 28000, priceDisplay: "28K / Butter 41K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my19", name: "Srikaya Keju", description: "Martabak srikaya dengan topping keju premium", price: 41000, priceDisplay: "41K / Butter 54K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my20", name: "Durian Bakar Ceres", description: "Martabak durian bakar dengan taburan ceres", price: 38000, priceDisplay: "38K / 51K", emoji: "🥞", tag: "Special ⭐" },
      { id: "my21", name: "Durian Bakar Keju", description: "Martabak durian bakar dengan keju melimpah", price: 43000, priceDisplay: "43K / Butter 56K", emoji: "🥞", tag: "Special ⭐" },
    ]
  },

  {
    id: "pempek_otak_otak",
    name: "Pempek & Otak-Otak Kho Meiling",
    tagline: "House of Pempek & Otak-Otak",
    description: "Pempek dan otak-otak khas palembang dengan cita rasa autentik. Tersedia dalam frozen pack untuk oleh-oleh.",
    emoji: "🐟",
    color: "#9B2335",
    bgColor: "#FFF0F0",
    location: "Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      { id: "po1", name: "Otak-Otak (10 pcs)", description: "Otak-otak ikan segar dengan bumbu rempah pilihan, frozen pack", price: 80000, priceDisplay: "Rp 80.000", emoji: "🐟", tag: "Frozen" },
      { id: "po2", name: "KapSel Telur Asin (3 pcs)", description: "Pempek kapal selam isi telur asin yang gurih", price: 75000, priceDisplay: "Rp 75.000", emoji: "🐟", tag: "Frozen" },
      { id: "po3", name: "Kapsel Original (6 pcs)", description: "Pempek kapal selam original isi telur", price: 130000, priceDisplay: "Rp 130.000", emoji: "🐟", tag: "Frozen" },
      { id: "po4", name: "Lenjer (8 pcs)", description: "Pempek lenjer panjang yang kenyal dan lezat", price: 140000, priceDisplay: "Rp 140.000", emoji: "🐟", tag: "Frozen" },
      { id: "po5", name: "Keju Mojarella (11 pcs)", description: "Pempek isi keju mozarella yang meleleh", price: 100000, priceDisplay: "Rp 100.000", emoji: "🐟", tag: "Frozen" },
      { id: "po6", name: "Keriting (11 pcs)", description: "Pempek keriting dengan tekstur unik dan crispy", price: 100000, priceDisplay: "Rp 100.000", emoji: "🐟", tag: "Frozen" },
      { id: "po7", name: "Adaan (15 pcs)", description: "Pempek adaan bulat yang gurih dan kenyal", price: 95000, priceDisplay: "Rp 95.000", emoji: "🐟", tag: "Frozen" },
      { id: "po8", name: "Crispy Kulit (22 pcs)", description: "Kulit pempek crispy yang renyah dan enak", price: 100000, priceDisplay: "Rp 100.000", emoji: "🐟", tag: "Frozen" },
      // PAKET HEMAT
      { id: "po9", name: "Paket Lucky Family", description: "1 pcs telur asin, 1 pcs kapsel, 1 pcs keju, 2 pcs keriting, 3 pcs lenjer, 4 pcs adaan, 4 pcs kulit", price: 165000, priceDisplay: "Rp 165.000", emoji: "📦", tag: "Paket Hemat" },
      { id: "po10", name: "Paket Combo Family", description: "3 pcs keriting, 3 pcs kapsel, 2 pcs lenjer, 4 pcs adaan, 4 pcs kulit", price: 165000, priceDisplay: "Rp 165.000", emoji: "📦", tag: "Paket Hemat" },
      { id: "po11", name: "Paket Big Family", description: "3 pcs keju, 3 pcs kapsel, 2 pcs lenjer, 4 pcs adaan, 4 pcs kulit", price: 165000, priceDisplay: "Rp 165.000", emoji: "📦", tag: "Paket Hemat" },
      { id: "po12", name: "Paket Small Family", description: "3 pcs kapsel, 2 pcs lenjer, 4 pcs adaan, 4 pcs kulit", price: 145000, priceDisplay: "Rp 145.000", emoji: "📦", tag: "Paket Hemat" },
      { id: "po13", name: "Paket Triple", description: "1 pcs kapsel, 1 pcs telur asin, 1 pcs lenjer, 1 pcs keriting, 1 pcs keju, 1 pcs adaan", price: 95000, priceDisplay: "Rp 95.000", emoji: "📦", tag: "Paket Hemat" },
      { id: "po14", name: "Paket Mesra", description: "1 pcs kapsel, 1 pcs lenjer, 1 pcs keju, 1 pcs adaan, 1 pcs kulit", price: 55000, priceDisplay: "Rp 55.000", emoji: "📦", tag: "Paket Hemat" },
    ]
  },

  {
    id: "tahu_isi_88",
    name: "Tahu Isi 88",
    tagline: "Tahu Isi Brahrang Viral ✨",
    description: "Tahu goreng isi dengan cocolan cabe hijau yang mantap puoll! Sudah viral dan terkenal di Brahrang Binjai.",
    emoji: "🧆",
    color: "#4A7C59",
    bgColor: "#F0FFF4",
    location: "Brahrang, Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      { id: "ti1", name: "Tahu Isi 5 pcs", description: "5 pcs tahu goreng isi, sudah include cocolan cabe hijau yang mantap puoll!", price: 25000, priceDisplay: "Rp 25.000", emoji: "🧆", tag: "Viral ✨" },
      { id: "ti2", name: "Tahu Isi 10 pcs", description: "10 pcs tahu goreng isi, sudah include cocolan cabe hijau. Lebih hemat!", price: 50000, priceDisplay: "Rp 50.000", emoji: "🧆", tag: "Viral ✨" },
    ]
  },

  {
    id: "sultongue",
    name: "Sultongue",
    tagline: "Premium Pastry & Tarts",
    description: "Croquant Choux, Portuguese Egg Tarts, dan Savoury Quiches dengan cita rasa internasional. Pilihan premium untuk pecinta pastry.",
    emoji: "🥐",
    color: "#1A3A5C",
    bgColor: "#F0F4FF",
    location: "Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      // Croquant Choux
      { id: "sl1", name: "Choux Gula Aren Coffee", description: "Croquant choux crispy dengan krim gula aren coffee yang harum", price: 20000, priceDisplay: "Rp 20.000/pc", emoji: "🥐", tag: "Choux" },
      { id: "sl2", name: "Choux Coconut Passionfruit", description: "Krim kelapa dan passionfruit yang tropical dan segar", price: 20000, priceDisplay: "Rp 20.000/pc", emoji: "🥐", tag: "Choux" },
      { id: "sl3", name: "Choux Earl Grey Lemon Curd", description: "Paduan teh earl grey dengan lemon curd yang elegan", price: 20000, priceDisplay: "Rp 20.000/pc", emoji: "🥐", tag: "Choux" },
      { id: "sl4", name: "Choux Matcha Strawberry", description: "Matcha bertemu strawberry dalam satu gigitan sempurna", price: 20000, priceDisplay: "Rp 20.000/pc", emoji: "🥐", tag: "Choux" },
      { id: "sl5", name: "Choux Choco Caramel", description: "Krim coklat karamel yang rich dan indulgent", price: 20000, priceDisplay: "Rp 20.000/pc", emoji: "🥐", tag: "Choux" },
      // Egg Tarts
      { id: "sl6", name: "Portuguese Egg Tart", description: "No.1 bestseller! Tart kulit flaky dengan isian custard yang smooth", price: 13000, priceDisplay: "Rp 13.000", emoji: "🥧", tag: "Egg Tart" },
      { id: "sl7", name: "Molten Choco Egg Tart", description: "Egg tart dengan isian dark chocolate yang meleleh di mulut", price: 17000, priceDisplay: "Rp 17.000", emoji: "🥧", tag: "Egg Tart" },
      { id: "sl8", name: "Aren-infused Egg Tart", description: "Egg tart dengan infusi gula aren 100% murni, tersedia varian rum-aren 18k", price: 16000, priceDisplay: "Rp 16.000", emoji: "🥧", tag: "Egg Tart" },
      { id: "sl9", name: "Apple Cinnamon Egg Tart", description: "Potongan apel dengan kayu manis dan gula merah dalam kulit yang flaky", price: 17000, priceDisplay: "Rp 17.000", emoji: "🥧", tag: "Egg Tart" },
      // Savoury Quiches
      { id: "sl10", name: "Smokey Chicken Quiche", description: "Quiche creamy dengan isian jamur, keju, dan potongan ayam smokey", price: 15000, priceDisplay: "Rp 15.000", emoji: "🫕", tag: "Quiche" },
      { id: "sl11", name: "Smokey Salmon Quiche", description: "Quiche premium dengan potongan salmon besar yang smokey", price: 22000, priceDisplay: "Rp 22.000", emoji: "🫕", tag: "Quiche" },
      { id: "sl12", name: "Japanese Curry Tart", description: "Tart dengan dasar Japanese curry, ayam, dan hashbrown yang unik", price: 15000, priceDisplay: "Rp 15.000", emoji: "🫕", tag: "Quiche" },
      { id: "sl13", name: "Kimchi Tart", description: "Tart dengan kimchi homemade, ayam, dan keju cheddar", price: 15000, priceDisplay: "Rp 15.000", emoji: "🫕", tag: "Quiche" },
    ]
  },

  {
    id: "storypie",
    name: "Storypie",
    tagline: "Mini Pie dengan berbagai topping — Halal",
    description: "Pie mini premium dengan diameter 4–6 cm dan 13 pilihan topping. Tersedia ukuran Small, Mini, dan OneBite.",
    emoji: "🥧",
    color: "#7B5E00",
    bgColor: "#FFFBF0",
    location: "Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      { id: "sp1", name: "Topping Pie Small — Isi 6", description: "Pie 6cm diameter, isi 6 pcs. Varian: Almond, Blueberry, Cheese, Choco, Fruit, Nut, Tiramisu, Biscoff, Red Velvet", price: 51000, priceDisplay: "Rp 51.000 (isi 6)", emoji: "🥧", tag: "Small" },
      { id: "sp2", name: "Topping Pie Small — Isi 12", description: "Pie 6cm diameter, isi 12 pcs. Lebih hemat untuk berbagi!", price: 96000, priceDisplay: "Rp 96.000 (isi 12)", emoji: "🥧", tag: "Small" },
      { id: "sp3", name: "Topping Pie Mini — Isi 12", description: "Pie 5cm diameter, isi 12 pcs. Varian: Almond, Cheese, Choco, Fruit, Tiramisu, Hazelnut, Nut, Biscoff, Red Velvet, Cream Cheese, Caramel Tiramisu", price: 75000, priceDisplay: "Rp 75.000 (isi 12)", emoji: "🥧", tag: "Mini" },
      { id: "sp4", name: "Topping Pie OneBite — Isi 24", description: "Pie 4cm diameter, isi 24 pcs. Varian super lengkap termasuk Cream Cheese & Caramel Tiramisu", price: 75000, priceDisplay: "Rp 75.000 (isi 24)", emoji: "🥧", tag: "OneBite" },
    ]
  },

  {
    id: "tau_kua_he_ci",
    name: "Tau Kua He Ci Apo",
    tagline: "Authentic Tofu Shrimp — Brahrang Binjai",
    description: "Tau Kua He Ci authentic yang sangat terkenal di Brahrang Binjai. Sajian tofu udang dengan bumbu khas Tionghoa.",
    emoji: "🦐",
    color: "#B5451B",
    bgColor: "#FFF5F0",
    location: "Brahrang, Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      { id: "tk1", name: "Tau Kua He Ci", description: "Tau kua he ci authentic — tofu udang goreng dengan saus cabe hijau khas. Terkenal dan viral di Brahrang Binjai!", price: 35000, priceDisplay: "Rp 35.000", emoji: "🦐", tag: "Viral ✨" },
    ]
  },

  {
    id: "chens_pao",
    name: "Chen's Pao",
    tagline: "Bakpao & Roti Premium",
    description: "Bakpao dan roti dengan pilihan rasa yang sangat lengkap — dari varian daging hingga manis, semua tersedia.",
    emoji: "🥯",
    color: "#8B0000",
    bgColor: "#FFF0F0",
    location: "Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      // Bakpao
      { id: "cp1", name: "Obak Complete", description: "Bakpao obak lengkap dengan isian premium", price: 23000, priceDisplay: "Rp 23.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp2", name: "Chasio Complete", description: "Bakpao chasio complete yang gurih dan manis", price: 23000, priceDisplay: "Rp 23.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp3", name: "Pekbak Complete", description: "Bakpao pekbak complete dengan isian penuh", price: 23000, priceDisplay: "Rp 23.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp4", name: "Hongbak Complete", description: "Bakpao hongbak complete dengan cita rasa khas", price: 23000, priceDisplay: "Rp 23.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp5", name: "Obak", description: "Bakpao obak klasik yang lezat", price: 15000, priceDisplay: "Rp 15.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp6", name: "Chasio", description: "Bakpao chasio yang gurih dengan isian daging manis", price: 15000, priceDisplay: "Rp 15.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp7", name: "Pekbak", description: "Bakpao pekbak yang nikmat", price: 15000, priceDisplay: "Rp 15.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp8", name: "Hongbak", description: "Bakpao hongbak yang khas", price: 15000, priceDisplay: "Rp 15.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp9", name: "Ayam", description: "Bakpao isi ayam yang lembut dan gurih", price: 14000, priceDisplay: "Rp 14.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp10", name: "Salted Egg", description: "Bakpao isi salted egg yang creamy dan gurih", price: 14000, priceDisplay: "Rp 14.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp11", name: "Sayur Hebi", description: "Bakpao isi sayur hebi yang segar", price: 14000, priceDisplay: "Rp 14.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp12", name: "Kit Kat", description: "Bakpao isi Kit Kat yang manis dan unik", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp13", name: "Tausa Hitam", description: "Bakpao isi pasta kacang hitam yang autentik", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp14", name: "Tausa Pandan", description: "Bakpao isi pasta kacang pandan yang harum", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp15", name: "Kacang Wijen", description: "Bakpao isi kacang dengan taburan wijen", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp16", name: "Kelapa Inti", description: "Bakpao isi kelapa yang manis dan harum", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp17", name: "Coklat", description: "Bakpao isi coklat yang manis dan lembut", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp18", name: "Coklat Keju", description: "Bakpao isi coklat keju yang kaya rasa", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp19", name: "Cappuccino", description: "Bakpao isi krim cappuccino yang harum", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp20", name: "Ovomaltine", description: "Bakpao isi ovomaltine yang renyah dan manis", price: 12000, priceDisplay: "Rp 12.000", emoji: "🥟", tag: "Bakpao" },
      { id: "cp21", name: "Mantou Gapit", description: "Mantou pipih yang lembut sebagai pendamping", price: 7000, priceDisplay: "Rp 7.000", emoji: "🍞", tag: "Mantou" },
      { id: "cp22", name: "Mantou Gulung", description: "Mantou gulung yang unik dan lembut", price: 7000, priceDisplay: "Rp 7.000", emoji: "🍞", tag: "Mantou" },
    ]
  },

  {
    id: "bakso_vonny",
    name: "Bakso Vonny",
    tagline: "Tahu Bakso & Bakso Premium",
    description: "Spesialis tahu bakso dan tahu balek dengan pilihan ayam dan udang. Tersedia vacuum pack untuk oleh-oleh ke luar kota.",
    emoji: "🍢",
    color: "#C2185B",
    bgColor: "#FFF0F5",
    location: "Jl. Ade Irma Suryani No.47 Kp. Tanjung, Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      // Vacuum
      { id: "bv1", name: "Tahu Balek Ayam 10 pcs (Vacuum)", description: "Tahu balek isi ayam, divacuum untuk ketahanan lebih lama", price: 75000, priceDisplay: "Rp 75.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv2", name: "Tahu Balek Ayam 20 pcs (Vacuum)", description: "Tahu balek isi ayam 20 pcs, vacuum pack ekonomis", price: 140000, priceDisplay: "Rp 140.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv3", name: "Tahu Balek Udang 10 pcs (Vacuum)", description: "Tahu balek isi udang premium, divacuum", price: 110000, priceDisplay: "Rp 110.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv4", name: "Tahu Balek Udang 20 pcs (Vacuum)", description: "Tahu balek isi udang 20 pcs, vacuum pack", price: 210000, priceDisplay: "Rp 210.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv5", name: "Tahu Bakso 10 pcs (Vacuum)", description: "Tahu bakso sapi premium, divacuum", price: 75000, priceDisplay: "Rp 75.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv6", name: "Tahu Bakso 20 pcs (Vacuum)", description: "Tahu bakso sapi 20 pcs, vacuum pack", price: 140000, priceDisplay: "Rp 140.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv7", name: "Bakso Bulat 1/2 kg (Vacuum)", description: "Bakso bulat sapi premium 1/2 kilogram", price: 95000, priceDisplay: "Rp 95.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv8", name: "Bakso Bulat 1 kg (Vacuum)", description: "Bakso bulat sapi premium 1 kilogram", price: 190000, priceDisplay: "Rp 190.000", emoji: "🍢", tag: "Vacuum" },
      { id: "bv9", name: "Tempe Bacem 10 pcs (Vacuum)", description: "Tempe bacem homemade dengan bumbu rempah khas", price: 50000, priceDisplay: "Rp 50.000", emoji: "🍢", tag: "Vacuum" },
      // Non Vacuum
      { id: "bv10", name: "Tahu Balek Ayam 4 pcs", description: "Tahu balek ayam fresh, siap makan", price: 26000, priceDisplay: "Rp 26.000", emoji: "🍢", tag: "Segar" },
      { id: "bv11", name: "Tahu Bakso 4 pcs", description: "Tahu bakso segar, siap makan langsung", price: 26000, priceDisplay: "Rp 26.000", emoji: "🍢", tag: "Segar" },
      { id: "bv12", name: "Tahu Balek Udang 3 pcs", description: "Tahu balek udang premium fresh", price: 30000, priceDisplay: "Rp 30.000", emoji: "🍢", tag: "Segar" },
      { id: "bv13", name: "Tempe Bacem 4 pcs", description: "Tempe bacem fresh dengan bumbu meresap", price: 16000, priceDisplay: "Rp 16.000", emoji: "🍢", tag: "Segar" },
    ]
  },

  {
    id: "bika_ambon_ahun",
    name: "Bika Ambon Ahun",
    tagline: "Bika Ambon & Lapis Legit Premium",
    description: "Bika ambon dan kue-kue tradisional Medan yang terkenal. Cocok untuk oleh-oleh dan hampers.",
    emoji: "🍰",
    color: "#D4831A",
    bgColor: "#FFFBF0",
    location: "Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      { id: "ba1", name: "Bika Ambon Besar", description: "Bika ambon ukuran besar dengan tekstur berongga yang khas dan manis", price: 130000, priceDisplay: "Rp 130.000", emoji: "🍰", tag: "Bika Ambon" },
      { id: "ba2", name: "Bika Ambon Kecil", description: "Bika ambon ukuran kecil, cocok untuk personal atau mini hampers", price: 70000, priceDisplay: "Rp 70.000", emoji: "🍰", tag: "Bika Ambon" },
      { id: "ba3", name: "Bika Ambon Pandan Besar", description: "Bika ambon pandan besar dengan aroma pandan yang harum", price: 140000, priceDisplay: "Rp 140.000", emoji: "🍰", tag: "Bika Ambon" },
      { id: "ba4", name: "Bika Ambon Pandan Kecil", description: "Bika ambon pandan ukuran kecil, segar dan wangi", price: 75000, priceDisplay: "Rp 75.000", emoji: "🍰", tag: "Bika Ambon" },
      { id: "ba5", name: "Lapis Legit Besar", description: "Lapis legit premium ukuran besar, lapisan tipis dengan rempah pilihan", price: 185000, priceDisplay: "Rp 185.000", emoji: "🎂", tag: "Lapis Legit" },
      { id: "ba6", name: "Lapis Legit Kecil", description: "Lapis legit premium ukuran kecil yang kaya butter", price: 100000, priceDisplay: "Rp 100.000", emoji: "🎂", tag: "Lapis Legit" },
      { id: "ba7", name: "Sunkist", description: "Bolu sunkist yang lembut dengan aroma jeruk yang segar", price: 95000, priceDisplay: "Rp 95.000", emoji: "🍊", tag: "Kue" },
      { id: "ba8", name: "Bolu Gulung", description: "Bolu gulung lembut dengan isian krim manis", price: 90000, priceDisplay: "Rp 90.000", emoji: "🍰", tag: "Kue" },
      { id: "ba9", name: "Caramel", description: "Kue caramel dengan lapisan karamel yang manis dan creamy", price: 95000, priceDisplay: "Rp 95.000", emoji: "🍮", tag: "Kue" },
    ]
  },

  {
    id: "bolu_meranti",
    name: "Bolu Meranti",
    tagline: "Oleh-Oleh Khas Medan",
    description: "Bolu gulung, bika ambon, lapis legit, dan aneka kue premium khas Medan. Brand legendaris untuk oleh-oleh.",
    emoji: "🎂",
    color: "#3A5311",
    bgColor: "#F5FFF0",
    location: "Medan / Binjai",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      // Bolu Gulung
      { id: "bm1", name: "Bolu Gulung Durian", description: "Bolu gulung isi selai durian asli, wajib coba bagi pecinta durian!", price: 90000, priceDisplay: "Rp 90.000", emoji: "🥞", tag: "Bolu Gulung" },
      { id: "bm2", name: "Bolu Gulung Keju", description: "Bolu gulung dengan keju parut dan krim, sempurna untuk pecinta keju", price: 90000, priceDisplay: "Rp 90.000", emoji: "🥞", tag: "Bolu Gulung" },
      { id: "bm3", name: "Bolu Gulung Moka", description: "Bolu gulung moka, salah satu favorit terlama di toko", price: 80000, priceDisplay: "Rp 80.000", emoji: "🥞", tag: "Bolu Gulung" },
      { id: "bm4", name: "Bolu Gulung Nenas", description: "Bolu gulung isi selai nenas, cocok untuk pecinta buah tropis", price: 80000, priceDisplay: "Rp 80.000", emoji: "🥞", tag: "Bolu Gulung" },
      { id: "bm5", name: "Gift Pack Bolu Gulung", description: "Set 4 bolu gulung mini (Keju, Moka, Nenas, Cappucino) dalam 1 kotak cantik", price: 100000, priceDisplay: "Rp 100.000", emoji: "🎁", tag: "Gift Pack" },
      { id: "bm6", name: "Bolu Tuna & Ayam", description: "Bolu gulung savory isi tuna dan ayam yang gurih", price: 80000, priceDisplay: "Rp 80.000", emoji: "🥞", tag: "Bolu Gulung" },
      // Kue Lainnya
      { id: "bm7", name: "Bika Ambon", description: "Bika ambon klasik yang harum dan berongga sempurna", price: 95000, priceDisplay: "Rp 95.000", emoji: "🍰", tag: "Kue" },
      { id: "bm8", name: "Lapis Keju", description: "Lapis keju premium dengan keju melimpah di setiap lapisan", price: 650000, priceDisplay: "Rp 650.000", emoji: "🎂", tag: "Lapis" },
      { id: "bm9", name: "Lapis Legit", description: "Lapis legit klasik dengan rempah pilihan yang autentik", price: 650000, priceDisplay: "Rp 650.000", emoji: "🎂", tag: "Lapis" },
      { id: "bm10", name: "Lapis Surabaya", description: "Lapis Surabaya tiga warna dengan butter yang kaya", price: 300000, priceDisplay: "Rp 300.000", emoji: "🎂", tag: "Lapis" },
      { id: "bm11", name: "Lapis Prunes/Mascovis", description: "Lapis legit dengan isian prune atau mascovis yang kaya", price: 700000, priceDisplay: "Rp 700.000", emoji: "🎂", tag: "Lapis" },
      { id: "bm12", name: "Bolu Sunkist", description: "Bolu sunkist dengan aroma jeruk yang segar", price: 65000, priceDisplay: "Rp 65.000", emoji: "🍊", tag: "Kue" },
      { id: "bm13", name: "Bolu Pandan", description: "Bolu pandan lembut dengan warna hijau alami", price: 65000, priceDisplay: "Rp 65.000", emoji: "🍰", tag: "Kue" },
      { id: "bm14", name: "Bolu Cokelat", description: "Bolu cokelat yang moist dengan cita rasa coklat yang kuat", price: 90000, priceDisplay: "Rp 90.000", emoji: "🍫", tag: "Kue" },
      { id: "bm15", name: "Fruit Cake", description: "Fruit cake dengan berbagai buah kering premium", price: 70000, priceDisplay: "Rp 70.000", emoji: "🍰", tag: "Kue" },
      { id: "bm16", name: "Brownies", description: "Brownies fudgy yang rich dengan cokelat premium", price: 70000, priceDisplay: "Rp 70.000", emoji: "🍫", tag: "Kue" },
      { id: "bm17", name: "Bika Ubi", description: "Bika ubi yang creamy dan manis dengan aroma ubi yang kuat", price: 50000, priceDisplay: "Rp 50.000", emoji: "🍠", tag: "Kue" },
      { id: "bm18", name: "Pancake Durian", description: "Pancake lembut dengan isian durian premium yang melimpah", price: 90000, priceDisplay: "Rp 90.000", emoji: "🥞", tag: "Kue" },
      { id: "bm19", name: "Kue Sus (Isi 4)", description: "Kue sus mini isi 4 pcs dengan krim vanilla yang lembut", price: 35000, priceDisplay: "Rp 35.000", emoji: "🧁", tag: "Kue" },
      { id: "bm20", name: "Nastar", description: "Nastar premium dengan isian selai nenas homemade", price: 180000, priceDisplay: "Rp 180.000", emoji: "🍪", tag: "Kue Kering" },
      { id: "bm21", name: "Skippy", description: "Kue kering skippy dengan isian kacang peanut butter", price: 180000, priceDisplay: "Rp 180.000", emoji: "🍪", tag: "Kue Kering" },
      { id: "bm22", name: "Bika Mini Original (9 pcs)", description: "Bika ambon mini ukuran personal, isi 9 pcs", price: 70000, priceDisplay: "Rp 70.000", emoji: "🍰", tag: "Kue" },
      { id: "bm23", name: "Bika Mini Pandan (9 pcs)", description: "Bika ambon mini pandan, isi 9 pcs yang cantik", price: 70000, priceDisplay: "Rp 70.000", emoji: "🍰", tag: "Kue" },
      { id: "bm24", name: "Pia Kacang (18 pcs)", description: "Pia kacang tradisional, isi 18 pcs", price: 45000, priceDisplay: "Rp 45.000", emoji: "🥐", tag: "Kue" },
      { id: "bm25", name: "Pia Durian (8 pcs)", description: "Pia isi durian premium, isi 8 pcs", price: 65000, priceDisplay: "Rp 65.000", emoji: "🥐", tag: "Kue" },
      { id: "bm26", name: "Lapis Afrika", description: "Lapis Afrika dengan tekstur padat dan khas", price: 70000, priceDisplay: "Rp 70.000", emoji: "🎂", tag: "Lapis" },
      { id: "bm27", name: "Whole Cake", description: "Whole cake cantik untuk perayaan dan ulang tahun", price: 280000, priceDisplay: "Rp 280.000", emoji: "🎂", tag: "Kue" },
      { id: "bm28", name: "Mini Cake (Isi 6)", description: "Mini cake dekoratif isi 6 pcs, cocok untuk hadiah", price: 50000, priceDisplay: "Rp 50.000", emoji: "🧁", tag: "Kue" },
      { id: "bm29", name: "Premium Slice", description: "Premium slice dengan variasi rasa dalam satu kotak eksklusif", price: 150000, priceDisplay: "Rp 150.000", emoji: "🎁", tag: "Premium" },
      { id: "bm30", name: "Bangkit Susu/Semprit Mentega/Bangkit Kopi/Bangkit Keju", description: "Kue kering premium pilihan dalam toples", price: 180000, priceDisplay: "Rp 180.000", emoji: "🍪", tag: "Kue Kering" },
    ]
  },

  {
    id: "risol_gogo",
    name: "Risol Spesial Gogo",
    tagline: "Risol, Kroket & Lemper Ayam",
    description: "Risol, kroket, dan lemper ayam berkualitas dari Medan. Tersedia dalam kotak dengan pilihan isi dari 10 hingga 25 pcs.",
    emoji: "🥐",
    color: "#8B2A00",
    bgColor: "#FFF8F5",
    location: "Jl. Mojopahit 53, Medan",
    wa: "6281514442484", // Ganti dengan nomor asli
    products: [
      { id: "rg1", name: "Risol / Kroket / Lemper — 10 pcs", description: "Pilihan risol, kroket, atau lemper ayam isi 10 pcs per kotak", price: 35000, priceDisplay: "Rp 35.000", emoji: "🥐", tag: "Per Kotak" },
      { id: "rg2", name: "Risol / Kroket / Lemper — 15 pcs", description: "Pilihan risol, kroket, atau lemper ayam isi 15 pcs per kotak", price: 52500, priceDisplay: "Rp 52.500", emoji: "🥐", tag: "Per Kotak" },
      { id: "rg3", name: "Risol / Kroket / Lemper — 20 pcs", description: "Pilihan risol, kroket, atau lemper ayam isi 20 pcs per kotak", price: 70000, priceDisplay: "Rp 70.000", emoji: "🥐", tag: "Per Kotak" },
      { id: "rg4", name: "Risol / Kroket / Lemper — 25 pcs", description: "Pilihan risol, kroket, atau lemper ayam isi 25 pcs per kotak", price: 87500, priceDisplay: "Rp 87.500", emoji: "🥐", tag: "Per Kotak" },
    ]
  },

  {
    id: "zulaikha",
    name: "Zulaikha — Hajjah Mariani",
    tagline: "Bika Ambon Premium Medan",
    description: "Bika ambon premium dengan berbagai varian — original, keju, pandan, mocca, dan durian. Tersedia ukuran Besar (B) dan Kecil (K).",
    emoji: "🍯",
    color: "#1A6600",
    bgColor: "#F5FFF0",
    location: "Medan",
    wa: "6285XXXXXXXXX",
    products: [
      { id: "zl1", name: "Bika Ambon Original (Besar)", description: "Bika ambon original ukuran besar, berongga sempurna dengan aroma pandan khas", price: 95000, priceDisplay: "Rp 95.000 (Besar)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl2", name: "Bika Ambon Original (Kecil)", description: "Bika ambon original ukuran kecil, porsi personal atau mini hampers", price: 50000, priceDisplay: "Rp 50.000 (Kecil)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl3", name: "Bika Ambon Keju (Besar)", description: "Bika ambon dengan taburan keju yang melimpah, ukuran besar", price: 105000, priceDisplay: "Rp 105.000 (Besar)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl4", name: "Bika Ambon Keju (Kecil)", description: "Bika ambon keju ukuran kecil yang kaya keju", price: 60000, priceDisplay: "Rp 60.000 (Kecil)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl5", name: "Bika Ambon Pandan (Besar)", description: "Bika ambon pandan dengan warna hijau dan aroma pandan yang kuat", price: 100000, priceDisplay: "Rp 100.000 (Besar)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl6", name: "Bika Ambon Pandan (Kecil)", description: "Bika ambon pandan ukuran kecil yang harum dan segar", price: 55000, priceDisplay: "Rp 55.000 (Kecil)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl7", name: "Bika Ambon Pandan Keju (Besar)", description: "Kombinasi pandan dan keju dalam bika ambon ukuran besar", price: 105000, priceDisplay: "Rp 105.000 (Besar)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl8", name: "Bika Ambon Pandan Keju (Kecil)", description: "Kombinasi pandan dan keju, ukuran kecil", price: 60000, priceDisplay: "Rp 60.000 (Kecil)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl9", name: "Bika Ambon Mocca (Besar)", description: "Bika ambon beraroma mocca yang khas dan harum, ukuran besar", price: 100000, priceDisplay: "Rp 100.000 (Besar)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl10", name: "Bika Ambon Mocca (Kecil)", description: "Bika ambon mocca ukuran kecil yang harum", price: 55000, priceDisplay: "Rp 55.000 (Kecil)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl11", name: "Bika Ambon Durian (Besar)", description: "Bika ambon dengan aroma durian yang kuat dan lezat, ukuran besar", price: 110000, priceDisplay: "Rp 110.000 (Besar)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl12", name: "Bika Ambon Durian (Kecil)", description: "Bika ambon durian ukuran kecil untuk pecinta durian", price: 65000, priceDisplay: "Rp 65.000 (Kecil)", emoji: "🍯", tag: "Bika Ambon" },
      { id: "zl13", name: "Bika Ubi Singkong", description: "Bika ubi singkong dengan tekstur kenyal yang khas", price: 32000, priceDisplay: "Rp 32.000", emoji: "🍠", tag: "Bika Ubi" },
      { id: "zl14", name: "Bika Ubi Malaka", description: "Bika ubi Malaka dengan cita rasa yang unik", price: 35000, priceDisplay: "Rp 35.000", emoji: "🍠", tag: "Bika Ubi" },
      { id: "zl15", name: "Bika Ubi Keju", description: "Bika ubi dengan topping keju yang gurih dan manis", price: 38000, priceDisplay: "Rp 38.000", emoji: "🍠", tag: "Bika Ubi" },
    ]
  },
];

// Nomor WA untuk kontak umum (ganti sesuai nomor admin)
const WA_ADMIN = "6281514442484"; // Ganti dengan nomor WhatsApp asli