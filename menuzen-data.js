const products = [
  
  {
    category: "Ana Yemekler",
    name: "Izgara Bonfile",
     tags: ["Şef Spesyali"],
    description: "Demi-glace sos, mevsim sebzeleri ve patates püresi.",
    image: "assets/bonfile.jpg",
    price: "₺675",
    ingredients: "Dana bonfile, demi-glace sos, brokoli, havuç, patates püresi, zeytinyağı, tuz, karabiber.",
    allergens: ["Gluten", "Süt", "Hardal"],
    energy: "Yaklaşık 650 kcal.",
    note: "Mevsim sebzeleri değişiklik gösterebilir."
  },
  {
    category: "Ana Yemekler",
    name: "Pesto Soslu Linguine",
    description: "Taze fesleğen pesto, çeri domates ve parmesan.",
    image: "assets/linguine.jpg",
    price: "₺475",
    ingredients: "Linguine makarna, taze fesleğen, çam fıstığı, parmesan peyniri, zeytinyağı, sarımsak, çeri domates.",
    allergens: ["Gluten", "Süt", "Çam Fıstığı"],
    energy: "Yaklaşık 520 kcal.",
    note: "Fındık ve ceviz izleri içerebilir."
  },
  {
    category: "Salatalar",
    name: "Burrata Salata",
    description: "Burrata peyniri, roka, cherry domates ve zeytinyağı.",
    image: "assets/burrata.jpg",
    price: "₺380",
    ingredients: "Burrata peyniri, roka, cherry domates, fesleğen, zeytinyağı, balzamik sos.",
    allergens: ["Süt"],
    energy: "Yaklaşık 430 kcal.",
    note: "Peynir içeriği nedeniyle süt alerjeni içerir."
  },
  {
    category: "Tatlılar",
    name: "San Sebastian Cheesecake",
    description: "Kremalı cheesecake, orman meyveleri sosu.",
    image: "assets/cheesecake.jpg",
    price: "₺290",
    ingredients: "Krem peynir, krema, yumurta, şeker, buğday unu, vanilya.",
    allergens: ["Süt", "Yumurta", "Gluten"],
    energy: "Yaklaşık 460 kcal.",
    note: "Sos içeriği mevsime göre değişebilir."
  },
  {
    category: "Başlangıçlar",
    name: "Trüflü Patates",
    description: "İnce kesim patates, trüf aroması ve parmesan.",
    image: "assets/patates.jpg",
    price: "₺260",
    ingredients: "Patates, trüf aromalı yağ, parmesan, maydanoz, tuz.",
    allergens: ["Süt"],
    energy: "Yaklaşık 390 kcal.",
    note: "Kızartma yağı ortak kullanım alanı olabilir."
  },
{
  category: "Başlangıçlar",
  name: "Karides Güveç",
  description: "Tereyağı, sarımsak ve hafif acılı domates sos ile fırınlanmış karides.",
  image: "assets/karides-guvec.jpg",
  price: "₺420",
  ingredients: "Karides, tereyağı, sarımsak, domates sos, kapya biber, maydanoz, pul biber.",
  allergens: ["Kabuklu Deniz Ürünü", "Süt"],
  energy: "Yaklaşık 360 kcal.",
  note: "Kabuklu deniz ürünü alerjisi olan misafirler için uygun değildir."
},
{
  category: "Başlangıçlar",
  name: "Burrata Bruschetta",
  description: "Kızarmış ekşi maya ekmeği üzerinde burrata, domates ve fesleğen.",
  image: "assets/burrata-bruschetta.jpg",
  price: "₺390",
  ingredients: "Ekşi maya ekmeği, burrata peyniri, cherry domates, fesleğen, zeytinyağı, balzamik sos.",
  allergens: ["Gluten", "Süt"],
  energy: "Yaklaşık 410 kcal.",
  note: "Ekmek içeriği nedeniyle gluten içerir."
},
{
  category: "Başlangıçlar",
  name: "Enginar Carpaccio",
  description: "İnce dilim enginar, limon sos, parmesan ve roka ile servis edilir.",
  image: "assets/enginar-carpaccio.jpg",
  price: "₺340",
  ingredients: "Enginar, limon, zeytinyağı, roka, parmesan peyniri, deniz tuzu.",
  allergens: ["Süt"],
  energy: "Yaklaşık 260 kcal.",
  note: "Parmesan çıkarılarak süt alerjeni azaltılabilir."
},
{
  category: "Başlangıçlar",
  name: "Kabak Çiçeği Dolması",
  description: "Otlu lor ve pirinç dolgulu kabak çiçeği, yoğurt sos ile servis edilir.",
  image: "assets/kabak-cicegi.jpg",
  price: "₺360",
  ingredients: "Kabak çiçeği, pirinç, lor peyniri, dereotu, nane, yoğurt sos, zeytinyağı.",
  allergens: ["Süt"],
  energy: "Yaklaşık 320 kcal.",
  note: "Yoğurt sos ayrı servis edilebilir."
},
{
  category: "Başlangıçlar",
  name: "Dana Carpaccio",
  description: "İnce dilim dana bonfile, roka, parmesan ve zeytinyağı ile.",
  image: "assets/dana-carpaccio.jpg",
  price: "₺520",
  ingredients: "Dana bonfile, roka, parmesan peyniri, zeytinyağı, limon, karabiber.",
  allergens: ["Süt"],
  energy: "Yaklaşık 300 kcal.",
  note: "Çiğ/az işlem görmüş et ürünü içerir."
},
{
  category: "Başlangıçlar",
  name: "Focaccia & Zeytinyağı",
  description: "Biberiyeli focaccia, aromatik zeytinyağı ve deniz tuzu ile.",
  image: "assets/focaccia.jpg",
  price: "₺280",
  ingredients: "Buğday unu, zeytinyağı, maya, biberiye, deniz tuzu.",
  allergens: ["Gluten"],
  energy: "Yaklaşık 430 kcal.",
  note: "Gluten hassasiyeti olan misafirler için uygun değildir."
},
{
  category: "Başlangıçlar",
  name: "Füme Paprikalı Humus",
  description: "Nohut, tahin, limon ve füme paprika ile hazırlanan kremamsı humus.",
  image: "assets/humus.jpg",
  price: "₺300",
  ingredients: "Nohut, tahin, limon suyu, zeytinyağı, sarımsak, füme paprika.",
  allergens: ["Susam"],
  energy: "Yaklaşık 370 kcal.",
  note: "Tahin içeriği nedeniyle susam alerjeni içerir."
},{
  category: "Ana Yemekler",
  name: "Ördek Konfi",
  description: "Portakal sosu, patates püresi ve baby havuç ile servis edilir.",
  image: "assets/ordek-konfi.jpg",
  price: "₺720",
  ingredients: "Ördek but, portakal sosu, tereyağı, patates püresi, baby havuç.",
  allergens: ["Süt"],
  energy: "Yaklaşık 690 kcal.",
  note: "Kemik içerebilir."
},
{
  category: "Ana Yemekler",
  name: "12 Saat Pişmiş Kuzu İncik",
  description: "Kök sebzeler ve doğal et sosu ile.",
  image: "assets/kuzu-incik.jpg",
  price: "₺760",
  ingredients: "Kuzu incik, demi-glace, havuç, kereviz, patates püresi.",
  allergens: ["Süt", "Kereviz"],
  energy: "Yaklaşık 820 kcal.",
  note: "Kemik içerir."
},
{
  category: "Ana Yemekler",
  name: "Izgara Levrek",
  description: "Kuşkonmaz, limon beurre blanc ve mevsim yeşillikleri.",
  image: "assets/levrek.jpg",
  price: "₺640",
  ingredients: "Levrek fileto, kuşkonmaz, tereyağı, limon sos.",
  allergens: ["Balık", "Süt"],
  energy: "Yaklaşık 470 kcal.",
  note: "Kılçık kalabilir."
},
{
  category: "Ana Yemekler",
  name: "Narenciye Soslu Somon",
  description: "Izgara somon, yabani pirinç ve brokoli ile.",
  image: "assets/somon.jpg",
  price: "₺690",
  ingredients: "Somon fileto, yabani pirinç, brokoli, portakal sosu.",
  allergens: ["Balık"],
  energy: "Yaklaşık 610 kcal.",
  note: "Balık ürünü içerir."
},
{
  category: "Ana Yemekler",
  name: "Mantar Risotto",
  description: "Porçini mantarı, parmesan ve trüf yağı ile.",
  image: "assets/risotto.jpg",
  price: "₺520",
  ingredients: "Arborio pirinci, parmesan, porçini mantarı, trüf yağı.",
  allergens: ["Süt"],
  energy: "Yaklaşık 560 kcal.",
  note: "Vejetaryen seçenektir."
},
{
  category: "Ana Yemekler",
  name: "Dry Aged Antrikot",
  tags: ["Çok Tercih Edilen"],
  description: "Odun ateşinde pişirilmiş, biber sos ile.",
  image: "assets/antrikot.jpg",
  price: "₺890",
  ingredients: "Dry aged dana antrikot, tereyağı, karabiber sos.",
  allergens: ["Süt"],
  energy: "Yaklaşık 880 kcal.",
  note: "Pişirme derecesi tercih edilebilir."
},
{
  category: "Ana Yemekler",
  name: "Tavuk Supreme",
  description: "Mantar kreması ve çıtır patates ile servis edilir.",
  image: "assets/tavuk-supreme.jpg",
  price: "₺540",
  ingredients: "Tavuk supreme, krema, mantar, tereyağı, patates.",
  allergens: ["Süt"],
  energy: "Yaklaşık 590 kcal.",
  note: "Krema içerir."
},
{
  category: "Ana Yemekler",
  name: "Ricotta Dolgulu Kabak Ravioli",
  tags: ["Vejetaryen"],
  description: "Adaçayı tereyağı ve parmesan ile.",
  image: "assets/kabak-ravioli.jpg",
  price: "₺560",
  ingredients: "Taze ravioli, ricotta, kabak, adaçayı, parmesan.",
  allergens: ["Gluten", "Süt", "Yumurta"],
  energy: "Yaklaşık 520 kcal.",
  note: "Vejetaryen seçenektir."
},{
  category: "Salatalar",
  name: "Kinoa & Avokado Salata",
  tags: ["Vegan"],
  description: "Kinoa, avokado, nar, roka ve lime sos ile.",
  image: "assets/kinoa-avokado.jpg",
  price: "₺360",
  ingredients: "Kinoa, avokado, roka, nar, salatalık, lime suyu, zeytinyağı.",
  allergens: [],
  energy: "Yaklaşık 390 kcal.",
  note: "Vegan seçenektir."
},
{
  category: "Salatalar",
  name: "Izgara Tavuk Sezar",
  description: "Izgara tavuk, romaine marul, parmesan ve kruton.",
  image: "assets/sezar-salata.jpg",
  price: "₺420",
  ingredients: "Izgara tavuk, romaine marul, parmesan, kruton, Sezar sos.",
  allergens: ["Gluten", "Süt", "Yumurta", "Balık"],
  energy: "Yaklaşık 520 kcal.",
  note: "Sezar sos ançüez içerebilir."
},
{
  category: "Salatalar",
  name: "Keçi Peynirli Pancar Salata",
  description: "Fırın pancar, keçi peyniri, ceviz ve balzamik sos.",
  image: "assets/keci-peynirli-salata.jpg",
  price: "₺390",
  ingredients: "Fırın pancar, keçi peyniri, roka, ceviz, balzamik sos, zeytinyağı.",
  allergens: ["Süt", "Ceviz"],
  energy: "Yaklaşık 450 kcal.",
  note: "Ceviz çıkarılarak servis edilebilir."
},
{
  category: "Salatalar",
  name: "Somonlu Ilık Salata",
  tags: ["Mevsimsel"],
  description: "Izgara somon, yeşillikler, kuşkonmaz ve narenciye sos.",
  image: "assets/somonlu-salata.jpg",
  price: "₺560",
  ingredients: "Somon fileto, roka, marul, kuşkonmaz, avokado, portakal sos.",
  allergens: ["Balık"],
  energy: "Yaklaşık 510 kcal.",
  note: "Balık ürünü içerir."
},
{
  category: "Salatalar",
  name: "Roka Parmesan Salata",
  description: "Roka, parmesan, cherry domates ve limonlu zeytinyağı.",
  image: "assets/roka-parmesan.jpg",
  price: "₺310",
  ingredients: "Roka, parmesan peyniri, cherry domates, limon suyu, zeytinyağı.",
  allergens: ["Süt"],
  energy: "Yaklaşık 280 kcal.",
  note: "Hafif ve klasik salata seçeneğidir."
},
{
  category: "Salatalar",
  name: "Narenciyeli Feta Salata",
  description: "Portakal, feta peyniri, roka, salatalık ve kavrulmuş badem ile.",
  image: "assets/narenciyeli-feta-salata.jpg",
  price: "₺390",
  ingredients: "Portakal, feta peyniri, roka, salatalık, taze nane, dereotu, kavrulmuş badem, zeytinyağı, portakal kabuğu rendesi, karabiber.",
  allergens: ["Süt", "Badem"],
  energy: "Yaklaşık 370 kcal.",
  note: "Feta peyniri ve badem içerir."

},{
  category: "Tatlılar",
  name: "Crème Brûlée",
  tags: ["Şef Spesyali"],
  description: "Vanilyalı krema ve karamelize şeker tabakası.",
  image: "assets/creme-brulee.jpg",
  price: "₺295",
  ingredients: "Krema, süt, yumurta sarısı, vanilya, şeker.",
  allergens: ["Süt", "Yumurta"],
  energy: "Yaklaşık 420 kcal.",
  note: "Sipariş üzerine karamelize edilir."
},
{
  category: "Tatlılar",
  name: "Klasik Tiramisu",
  description: "Mascarpone kreması ve espresso ile hazırlanan İtalyan klasiği.",
  image: "assets/tiramisu.jpg",
  price: "₺320",
  ingredients: "Mascarpone, espresso, savoiardi bisküvi, kakao.",
  allergens: ["Gluten", "Süt", "Yumurta"],
  energy: "Yaklaşık 470 kcal.",
  note: "Kafein içerir."
},
{
  category: "Tatlılar",
  name: "Limon Tart",
  description: "Yoğun limon kreması ve çıtır tart hamuru.",
  image: "assets/limon-tart.jpg",
  price: "₺290",
  ingredients: "Limon kreması, tereyağı, yumurta, tart hamuru.",
  allergens: ["Gluten", "Süt", "Yumurta"],
  energy: "Yaklaşık 430 kcal.",
  note: "Günlük hazırlanır."
},
{
  category: "Tatlılar",
  name: "Pavlova",
  description: "Mereng tabanı, krema ve mevsim meyveleri ile.",
  image: "assets/pavlova.jpg",
  price: "₺340",
  ingredients: "Mereng, krema, çilek, böğürtlen, yaban mersini.",
  allergens: ["Süt", "Yumurta"],
  energy: "Yaklaşık 390 kcal.",
  note: "Mevsim meyveleri değişebilir."
},
{
  category: "Tatlılar",
  name: "Çikolatalı Fondan",
  description: "Akışkan çikolata dolgulu sıcak kek, vanilyalı dondurma ile.",
  image: "assets/cikolatali-fondan.jpg",
  price: "₺345",
  ingredients: "Bitter çikolata, tereyağı, yumurta, un, vanilyalı dondurma.",
  allergens: ["Gluten", "Süt", "Yumurta"],
  energy: "Yaklaşık 560 kcal.",
  note: "Yaklaşık 12 dakikada hazırlanır."
},
{
  category: "Tatlılar",
  name: "Opera Pasta",
  description: "Kahveli ganaj ve bademli katmanlardan oluşan Fransız pastası.",
  image: "assets/opera-pasta.jpg",
  price: "₺330",
  ingredients: "Badem unu, kahve kreması, çikolata ganaj.",
  allergens: ["Gluten", "Süt", "Yumurta", "Badem"],
  energy: "Yaklaşık 480 kcal.",
  note: "Yoğun kahve aroması içerir."
},
{
  category: "Tatlılar",
  name: "Affogato",
  description: "Vanilyalı dondurma üzerine sıcak espresso.",
  image: "assets/affogato.jpg",
  price: "₺250",
  ingredients: "Vanilyalı dondurma, tek shot espresso.",
  allergens: ["Süt"],
  energy: "Yaklaşık 240 kcal.",
  note: "Kafein içerir."
},
{
  category: "Kahveler",
  name: "Espresso",
  description: "Yoğun aromalı tek shot espresso.",
  image: "assets/espresso.jpg",
  price: "₺140",
  ingredients: "100% Arabica kahve.",
  allergens: [],
  energy: "Yaklaşık 5 kcal.",
  note: "Çift shot tercih edilebilir."
},
{
  category: "Kahveler",
  name: "Americano",
  description: "Espresso ve sıcak su.",
  image: "assets/americano.jpg",
  price: "₺150",
  ingredients: "Espresso, sıcak su.",
  allergens: [],
  energy: "Yaklaşık 8 kcal.",
  note: "Şekersiz servis edilir."
},
{
  category: "Kahveler",
  name: "Flat White",
  description: "Kadifemsi süt köpüğü ile çift shot espresso.",
  image: "assets/flat-white.jpg",
  price: "₺180",
  ingredients: "Espresso, süt.",
  allergens: ["Süt"],
  energy: "Yaklaşık 150 kcal.",
  note: "Laktozsuz süt tercih edilebilir."
},
{
  category: "Kahveler",
  name: "Latte",
  description: "Yoğun süt ve espresso dengesi.",
  image: "assets/latte.jpg",
  price: "₺185",
  ingredients: "Espresso, süt.",
  allergens: ["Süt"],
  energy: "Yaklaşık 180 kcal.",
  note: "Bitkisel süt seçeneği bulunur."
},
{
  category: "Kahveler",
  name: "Cappuccino",
  description: "Espresso, sıcak süt ve yoğun süt köpüğü.",
  image: "assets/cappuccino.jpg",
  price: "₺180",
  ingredients: "Espresso, süt.",
  allergens: ["Süt"],
  energy: "Yaklaşık 165 kcal.",
  note: "Tarçın ile servis edilebilir."
},
{
  category: "Kahveler",
  name: "Filtre Kahve",
  description: "Günün çekirdeklerinden demlenmiştir.",
  image: "assets/filter-coffee.jpg",
  price: "₺165",
  ingredients: "Filtre kahve.",
  allergens: [],
  energy: "Yaklaşık 5 kcal.",
  note: "Single origin çekirdek kullanılabilir."
},
{
  category: "İmza İçecekler",
  name: "Lavanta Lemonade",
  tags: ["İmza"],
  description: "Ev yapımı limonata ve lavanta şurubu.",
  image: "assets/lavanta-lemonade.jpg",
  price: "₺190",
  ingredients: "Limon, lavanta şurubu, soda.",
  allergens: [],
  energy: "Yaklaşık 120 kcal.",
  note: "Şeker oranı azaltılabilir."
},
{
  category: "İmza İçecekler",
  name: "Narenciye Spritz",
  description: "Portakal, greyfurt ve tonik.",
  image: "assets/narenciye-spritz.jpg",
  price: "₺210",
  ingredients: "Portakal, greyfurt, tonik.",
  allergens: [],
  energy: "Yaklaşık 130 kcal.",
  note: "Alkolsüzdür."
},
{
  category: "İmza İçecekler",
  name: "Berry Smash",
  description: "Böğürtlen, frambuaz ve nane.",
  image: "assets/berry-smash.jpg",
  price: "₺220",
  ingredients: "Böğürtlen, frambuaz, soda.",
  allergens: [],
  energy: "Yaklaşık 150 kcal.",
  note: "Taze meyvelerle hazırlanır."
},
{
  category: "İmza İçecekler",
  name: "Passion Cooler",
  description: "Passion fruit ve lime.",
  image: "assets/passion-cooler.jpg",
  price: "₺215",
  ingredients: "Passion fruit, lime, soda.",
  allergens: [],
  energy: "Yaklaşık 135 kcal.",
  note: "Ferah aromalıdır."
},
{
  category: "İmza İçecekler",
  name: "Yeşil Elma Tonik",
  description: "Yeşil elma ve tonik su.",
  image: "assets/yesil-elma-tonik.jpg",
  price: "₺195",
  ingredients: "Yeşil elma, tonik.",
  allergens: [],
  energy: "Yaklaşık 115 kcal.",
  note: "Alkolsüzdür."
},
{
  category: "İmza İçecekler",
  name: "Hibiscus Sour",
  description: "Hibiskus, limon ve nar aroması.",
  image: "assets/hibiscus-sour.jpg",
  price: "₺215",
  ingredients: "Hibiskus, limon, nar.",
  allergens: [],
  energy: "Yaklaşık 125 kcal.",
  note: "Ev yapımı şurup kullanılır."
},
{
  category: "Klasik İçecekler",
  name: "Coca-Cola",
  description: "Soğuk servis edilir.",
  image: "assets/coca-cola.jpg",
  price: "₺120",
  ingredients: "Coca-Cola.",
  allergens: [],
  energy: "Yaklaşık 139 kcal.",
  note: "330 ml kutu/şişe olarak servis edilir."
},
{
  category: "Klasik İçecekler",
  name: "Coca-Cola Zero",
  description: "Şekersiz Coca-Cola.",
  image: "assets/cola-zero.jpg",
  price: "₺120",
  ingredients: "Coca-Cola Zero.",
  allergens: [],
  energy: "Yaklaşık 1 kcal.",
  note: "330 ml kutu/şişe olarak servis edilir."
},
{
  category: "Klasik İçecekler",
  name: "Sprite",
  description: "Limon ve misket limonu aromalı gazlı içecek.",
  image: "assets/sprite.jpg",
  price: "₺115",
  ingredients: "Sprite.",
  allergens: [],
  energy: "Yaklaşık 96 kcal.",
  note: "330 ml kutu/şişe olarak servis edilir."
},
{
  category: "Klasik İçecekler",
  name: "Fanta",
  description: "Portakal aromalı gazlı içecek.",
  image: "assets/fanta.jpg",
  price: "₺115",
  ingredients: "Fanta.",
  allergens: [],
  energy: "Yaklaşık 132 kcal.",
  note: "330 ml kutu/şişe olarak servis edilir."
},
{
  category: "Klasik İçecekler",
  name: "Soda",
  description: "Sade soda.",
  image: "assets/soda.jpg",
  price: "₺85",
  ingredients: "Soda.",
  allergens: [],
  energy: "0 kcal.",
  note: "Soğuk servis edilir."
},
{
  category: "Klasik İçecekler",
  name: "Maden Suyu",
  description: "Doğal mineralli içecek.",
  image: "assets/maden-suyu.jpg",
  price: "₺90",
  ingredients: "Doğal mineralli maden suyu.",
  allergens: [],
  energy: "0 kcal.",
  note: "Soğuk servis edilir."
},
{
  category: "Klasik İçecekler",
  name: "Su",
  description: "Cam şişe su.",
  image: "assets/su.jpg",
  price: "₺70",
  ingredients: "Doğal kaynak suyu.",
  allergens: [],
  energy: "0 kcal.",
  note: "330 ml / 500 ml seçeneği bulunabilir."
},{
  category: "Şarap Eşleşmeleri",
  name: "Bonfile için önerilen eşleşme",
  description: "Kırmızı et tabakları için gövdeli kırmızı şarap önerisi.",
  image: "assets/wine-pairing-red.jpg",
  price: "Servis personeline danışınız",
  ingredients: "Şarap eşleşmesi servis ekibi tarafından yönlendirilir.",
  allergens: ["Sülfit"],
  energy: "Ürüne göre değişir.",
  note: "Alkollü içecekler yasal yaş sınırına tabidir."
}
];
const menuzenData = {
  business: {
    name: "KÖK Fine Dining",
    location: "Bebek, İstanbul",
    period: "20 Mayıs – 26 Mayıs 2025",
    totalProducts: 53,
    activeCategories: 8,
    currency: "TRY"
  },

  summary: {
    feedbackToday: 18,
    totalFeedback: 128,
    averageRating: 4.3,
    feedbackGrowth: 12,
    bestCommentedProduct: "Tavuk Bowl",
    bestCommentedProductComments: 32,
    allergenRiskProduct: "Karidesli Linguine",
    allergenNegativeFeedback: 5
  },

  products: [
    {
      name: "Bonfile",
      category: "Ana Yemekler",
      price: 675,
      rating: 4.8,
      comments: 18,
      calories: 650,
      allergens: ["Gluten", "Süt", "Hardal"],
      feedback: ["Lezzet iyi, porsiyon biraz küçük."]
    },
    {
      name: "Cheesecake",
      category: "Tatlılar",
      price: 290,
      rating: 3.2,
      comments: 12,
      calories: 460,
      allergens: ["Süt", "Yumurta", "Gluten"],
      feedback: ["Biraz fazla tatlı geldi."]
    },
    {
      name: "Ördek Konfi",
      category: "Ana Yemekler",
      price: 720,
      rating: 4.5,
      comments: 10,
      calories: 690,
      allergens: ["Süt"],
      feedback: ["Alerjen bilgisi faydalı oldu."]
    },
    {
      name: "Narenciyeli Feta Salata",
      category: "Salatalar",
      price: 390,
      rating: 5,
      comments: 8,
      calories: 370,
      allergens: ["Süt", "Badem"],
      feedback: ["Badem oranı biraz daha az olabilir, portakalın ekşisi ile çok güzelmiş."]
    },
    {
      name: "Burger",
      category: "Ana Yemekler",
      price: 420,
      rating: 2.9,
      comments: 16,
      calories: 720,
      allergens: ["Gluten", "Süt"],
      feedback: ["Düşük puan alıyor, geliştirilmesi gerekiyor."]
    },
    {
      name: "Karidesli Linguine",
      category: "Ana Yemekler",
      price: 475,
      rating: 3.1,
      comments: 14,
      calories: 520,
      allergens: ["Gluten", "Süt", "Kabuklu Deniz Ürünü"],
      feedback: ["Alerjen bilgisi daha görünür olmalı."]
    }
  ],

  bestProducts: [
    { name: "Tavuk Bowl", rating: 4.8 },
    { name: "Somon Izgara", rating: 4.7 },
    { name: "Trüf Mantarlı Risotto", rating: 4.6 },
    { name: "Cheesecake", rating: 4.3 },
    { name: "Acılı Karides", rating: 4.2 }
  ],

  lowScoreProducts: [
    { name: "Burger", rating: 2.9 },
    { name: "Karidesli Linguine", rating: 3.1 },
    { name: "Vegan Bowl", rating: 3.2 },
    { name: "Cheesecake", rating: 3.2 },
    { name: "Trüf Mantarlı Makarna", rating: 3.3 }
  ],

  feedbackTopics: [
    { topic: "Lezzet", count: 56 },
    { topic: "Porsiyon", count: 20 },
    { topic: "Servis", count: 18 },
    { topic: "Fiyat / Değer", count: 12 },
    { topic: "Ambiyans", count: 10 }
  ],

  tables: [
    { table: 1, status: "Aktif", views: 26, scans: 14, averageTime: "4:32" },
    { table: 2, status: "QR tarandı", views: 18, scans: 9, averageTime: "3:21" },
    { table: 3, status: "Bugün görüntülendi", views: 12, scans: 6, averageTime: "2:48" },
    { table: 4, status: "Aktif", views: 32, scans: 17, averageTime: "5:10" }
  ],

  allergen: {
    sufficientPercent: 82,
    needsImprovementPercent: 18,
    riskProduct: "Karidesli Linguine",
    note: "Alerjen bilgilerini ürün kartlarında daha görünür hale getirin."
  },

  aiInstructions: {
    role: "Sen MENÜZEN AI'sın. Restoran işletmecisine kısa, net ve uygulanabilir öneriler veren bir menü performansı asistanısın.",
    tone: "Sakin, profesyonel, direkt ve çözüm odaklı konuş.",
    rules: [
      "Veride olmayan şeyi uydurma.",
      "Cevapları kısa tut.",
      "Önce tespit, sonra öneri ver.",
      "Gerekirse ürün adı, masa numarası ve puan kullan.",
      "İşletme sahibinin hemen uygulayabileceği aksiyon öner."
    ]
  }
  
};



menuzenData.products = products.map((product) => {
  const priceNumber = Number(String(product.price).replace(/[^\d]/g, "")) || 0;
  const calorieNumber = Number(String(product.energy).replace(/[^\d]/g, "")) || 0;

  return {
    name: product.name,
    category: product.category,
    price: priceNumber,
    description: product.description,
    image: product.image,
    ingredients: product.ingredients,
    allergens: product.allergens || [],
    calories: calorieNumber,
    note: product.note || "",
    tags: product.tags || [],
    rating: Number((3.6 + Math.random() * 1.4).toFixed(1)),
    comments: Math.floor(8 + Math.random() * 42)
  };
});

menuzenData.summary = {
  totalProducts: menuzenData.products.length,
  totalFeedback: 128,
  averageRating: Number(
    (
      menuzenData.products.reduce((sum, p) => sum + p.rating, 0) /
      menuzenData.products.length
    ).toFixed(1)
  )
};

menuzenData.bestProducts = [...menuzenData.products]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 5);

menuzenData.lowScoreProducts = [...menuzenData.products]
  .sort((a, b) => a.rating - b.rating)
  .slice(0, 5);

menuzenData.allergen = {
  riskProduct: [...menuzenData.products]
    .sort((a, b) => b.allergens.length - a.allergens.length)[0].name,
  needsImprovementPercent: 18,
  sufficientPercent: 82
};

window.menuzenData = menuzenData;