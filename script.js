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

function showCartHint() {
  cartHint.classList.add("show");

  setTimeout(() => {
    cartHint.classList.remove("show");
  }, 2200);
}

const cartHint = document.getElementById("cartHint");
function showCartHint() {
  cartHint.classList.add("show");

  setTimeout(() => {
    cartHint.classList.remove("show");
  }, 2200);
}
const menuList = document.getElementById("menuList");
const categories = document.querySelectorAll(".category-btn");
const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");

const tableWheel = document.getElementById("tableWheel");
const tableWarning = document.getElementById("tableWarning");

let selectedTable = "";

const splash = document.getElementById("splash");
const backdrop = document.getElementById("backdrop");
const bottomSheet = document.getElementById("bottomSheet");
const sheetContent = document.getElementById("sheetContent");

const cartCount = document.getElementById("cartCount");
const cartToast = document.getElementById("cartToast");
const receiptToggle = document.getElementById("receiptToggle");
const cartPage = document.getElementById("cartPage");
const closeCartPage = document.getElementById("closeCartPage");
const cartPageList = document.getElementById("cartPageList");
const cartPageTotal = document.getElementById("cartPageTotal");
const menuDim = document.getElementById("menuDim");
const firstTip = document.getElementById("firstTip");

const convertReceiptBtn = document.getElementById("convertReceiptBtn");
const simpleReceiptPage = document.getElementById("simpleReceiptPage");
const simpleReceiptList = document.getElementById("simpleReceiptList");
const simpleReceiptTotal = document.getElementById("simpleReceiptTotal");
const closeSimpleReceipt = document.getElementById("closeSimpleReceipt");

const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const closeSideMenu = document.getElementById("closeSideMenu");
const menuHomeBtn = document.getElementById("menuHomeBtn");

const allergenInfoBtn = document.getElementById("allergenInfoBtn");
const allergenInfoPage = document.getElementById("allergenInfoPage");
const closeAllergenInfo = document.getElementById("closeAllergenInfo");
const panelPageBtn = document.getElementById("panelPageBtn");

const nutritionInfoBtn = document.getElementById("nutritionInfoBtn");
const nutritionInfoPage = document.getElementById("nutritionInfoPage");
const closeNutritionInfo = document.getElementById("closeNutritionInfo");

const aboutInfoBtn = document.getElementById("aboutInfoBtn");
const aboutInfoPage = document.getElementById("aboutInfoPage");
const closeAboutInfo = document.getElementById("closeAboutInfo");


let activeCategory = "all";
let searchTerm = "";
let cartItems = [];

window.addEventListener("load", () => {
  setTimeout(() => {
    splash.classList.add("hide");
  }, 900);
});

function renderTags(product) {
  if (!product.tags || product.tags.length === 0) return "";

  return product.tags
    .map((tag) => `<span class="product-tag">${tag}</span>`)
    .join("");
}

function getPriceNumber(price) {
  const onlyNumbers = String(price).replace(/[^\d]/g, "");
  return Number(onlyNumbers || 0);
}

function getAllergenIcon(allergen) {
  const icons = {
    Gluten: `
      <svg viewBox="0 0 24 24">
        <path d="M12 21V3" />
        <path d="M8 8c-2 0-3.5-1.5-3.5-3.5C7 4.5 8 6 8 8Z" />
        <path d="M16 8c2 0 3.5-1.5 3.5-3.5C17 4.5 16 6 16 8Z" />
        <path d="M8 13c-2 0-3.5-1.5-3.5-3.5C7 9.5 8 11 8 13Z" />
        <path d="M16 13c2 0 3.5-1.5 3.5-3.5C17 9.5 16 11 16 13Z" />
      </svg>
    `,
    Süt: `
      <svg viewBox="0 0 24 24">
        <path d="M8 2h8" />
        <path d="M9 2v4l-2 3v11a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9l-2-3V2" />
        <path d="M8 10h8" />
      </svg>
    `,
    Yumurta: `
      <svg viewBox="0 0 24 24">
        <path d="M12 22c4 0 7-3.2 7-7.5C19 9 15.5 2 12 2S5 9 5 14.5C5 18.8 8 22 12 22Z" />
        <path d="M9.5 14.5c1.2-1.5 2.1-1.5 3.3 0 1.1 1.4 2 .9 2.7-.2" />
      </svg>
    `,
    Hardal: `
      <svg viewBox="0 0 24 24">
        <path d="M12 2c3 4 6 8 6 12a6 6 0 0 1-12 0c0-4 3-8 6-12Z" />
        <path d="M9 15c1.2-1.5 2.1-1.5 3.2 0 1.1 1.3 2 .8 2.8-.3" />
      </svg>
    `,
    "Çam Fıstığı": `
      <svg viewBox="0 0 24 24">
        <path d="M12 3c4 3 6 7 6 11a6 6 0 0 1-12 0c0-4 2-8 6-11Z" />
        <path d="M12 8v10" />
      </svg>
    `,
    "Kabuklu Deniz Ürünü": `
      <svg viewBox="0 0 24 24">
        <path d="M6 13c2-5 10-5 12 0" />
        <path d="M8 13c0 4 8 4 8 0" />
        <path d="M9 10 7 6" />
        <path d="M15 10l2-4" />
      </svg>
    `,
    Susam: `
      <svg viewBox="0 0 24 24">
        <path d="M12 3c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11Z" />
        <path d="M12 9v8" />
      </svg>
    `,
    Balık: `
      <svg viewBox="0 0 24 24">
        <path d="M4 12c3-4 8-6 14-3-1 5-6 7-14 3Z"/>
        <path d="M17 9l3-2"/>
        <circle cx="9" cy="11" r="0.8"/>
      </svg>
    `,
    Kereviz: `
      <svg viewBox="0 0 24 24">
        <path d="M12 21V7"/>
        <path d="M8 11c0-3 2-5 4-7 2 2 4 4 4 7"/>
        <path d="M8 15h8"/>
      </svg>
    `,
    Ceviz: `
      <svg viewBox="0 0 24 24">
        <path d="M12 3c4 2 7 5 7 10a7 7 0 0 1-14 0c0-5 3-8 7-10Z" />
        <path d="M12 6v13" />
        <path d="M9 10c2 1 4 1 6 0" />
      </svg>
    `,
    Badem: `
      <svg viewBox="0 0 24 24">
        <path d="M12 3c4 3 6 6 6 10a6 6 0 0 1-12 0c0-4 2-7 6-10Z" />
        <path d="M9 14c2 1 4 1 6 0" />
      </svg>
    `,
    Sülfit: `
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6" />
        <path d="M12 17h.01" />
      </svg>
    `
  };

  return icons[allergen] || `
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 17h.01" />
    </svg>
  `;
}

function updateCartCount() {
  const total = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  cartCount.textContent = total;

  if (total > 0) {
    cartCount.classList.add("show");
  } else {
    cartCount.classList.remove("show");
  }
}

function updateCategoryCounts() {
  categories.forEach((button) => {
    const category = button.dataset.category;
    const label = button.dataset.label || button.textContent.trim();
    button.dataset.label = label;

    const count = category === "all"
      ? products.length
      : products.filter((product) => product.category === category).length;

    button.innerHTML = `<span>${label}</span><small>${count}</small>`;
  });
}

function getFilteredProducts() {
  return products.filter((product) => {
    const categoryMatch = activeCategory === "all" || product.category === activeCategory;

    const searchableText = `
      ${product.name}
      ${product.category}
      ${product.description}
      ${product.ingredients}
      ${product.allergens.join(" ")}
      ${(product.tags || []).join(" ")}
    `.toLowerCase();

    return categoryMatch && searchableText.includes(searchTerm.toLowerCase());
  });
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();

  if (filteredProducts.length === 0) {
    menuList.innerHTML = `<div class="no-result">Ürün bulunamadı.</div>`;
    return;
  }

  menuList.innerHTML = filteredProducts.map((product) => {
    const productIndex = products.indexOf(product);
    const icons = product.allergens
      .slice(0, 3)
      .map((allergen) => `<span class="allergen-icon">${getAllergenIcon(allergen)}</span>`)
      .join("");

    return `
      <button class="menu-item" type="button" data-index="${productIndex}">
        <div>
          <div class="product-tags">${renderTags(product)}</div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>

          <div class="menu-meta">
            <div class="allergen-icons">${icons}</div>
            <span class="price">${product.price}</span>
          </div>
        </div>

        <img src="${product.image}" alt="${product.name}" class="food-image">
      </button>
    `;
  }).join("");

  document.querySelectorAll(".menu-item").forEach((item) => {
    item.addEventListener("click", () => {
      openSheet(products[Number(item.dataset.index)]);
    });
  });
}

function openSheet(product) {
  const badges = product.allergens.length > 0
    ? product.allergens.map((allergen) => `
      <span class="sheet-badge">
        <span class="allergen-icon">${getAllergenIcon(allergen)}</span>
        <span>${allergen}</span>
      </span>
    `).join("")
    : `<span class="sheet-badge">Belirtilen alerjen yok</span>`;

  sheetContent.innerHTML = `
    <img src="${product.image}" alt="${product.name}" class="sheet-hero">

    <div class="sheet-top">
      <div>
        <div class="product-tags sheet-tags">${renderTags(product)}</div>
        <h2>${product.name}</h2>
        <p class="sheet-desc">${product.description}</p>
      </div>

      <button class="close-btn" type="button" id="closeSheet">×</button>
    </div>

    <div class="sheet-badges">${badges}</div>

    <div class="detail-row">
      <h4>İçindekiler</h4>
      <p>${product.ingredients}</p>
    </div>

    <div class="detail-row">
      <h4>Alerjenler</h4>
      <p>${product.allergens.length ? product.allergens.join(", ") : "Belirtilen alerjen yok."}</p>
    </div>

    <div class="detail-row">
      <h4>Enerji</h4>
      <p>${product.energy}</p>
    </div>

    <div class="detail-row">
      <h4>Not</h4>
      <p class="note">${product.note}</p>
    </div>

    <div class="sheet-cart-area">
      <button class="add-cart-btn" type="button" id="addCartBtn">
        <span>Sepete ekle</span>
        <strong>${product.price}</strong>
      </button>
    </div>
  `;

  backdrop.classList.add("show");
  bottomSheet.classList.add("open");

  document.getElementById("closeSheet").addEventListener("click", closeSheet);
  document.getElementById("addCartBtn").addEventListener("click", () => addToCart(product));
}


function closeSheet() {
  backdrop.classList.remove("show");
  bottomSheet.classList.remove("open");
}

function addToCart(product) {
  const existingItem = cartItems.find((item) => item.name === product.name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  showCartToast();
  highlightReceiptButton();
}

function renderCartPage() {
  if (cartItems.length === 0) {
    cartPageList.innerHTML = `
      <div class="cart-empty">
        <h3>Fiş boş</h3>
        <p>Henüz ürün eklenmedi.</p>
      </div>
    `;
    cartPageTotal.textContent = "₺0";
    return;
  }

  cartPageList.innerHTML = cartItems.map((item) => `
    <div class="cart-page-item">
      <img src="${item.image}" alt="${item.name}">

      <div class="cart-item-content">
        <h3>${item.name}</h3>
        <p>${item.description}</p>

        <div class="cart-item-bottom">
          <strong>${item.price}</strong>

          <div class="quantity-control">
            <button type="button" class="quantity-btn" data-action="decrease" data-name="${item.name}">−</button>
            <span>${item.quantity}</span>
            <button type="button" class="quantity-btn" data-action="increase" data-name="${item.name}">+</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  const total = cartItems.reduce((sum, item) => sum + getPriceNumber(item.price) * item.quantity, 0);
  cartPageTotal.textContent = `₺${total}`;

  document.querySelectorAll(".quantity-btn").forEach((button) => {
    button.addEventListener("click", () => {
      updateQuantity(button.dataset.name, button.dataset.action);
    });
  });
}

function updateQuantity(itemName, action) {
  const item = cartItems.find((product) => product.name === itemName);
  if (!item) return;

  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;

  cartItems = cartItems.filter((product) => product.quantity > 0);
  updateCartCount();
  renderCartPage();
}

function openCartPage() {
  renderCartPage();
  cartPage.classList.add("show");
  document.body.classList.add("info-open");
}

function closeCart() {
  cartPage.classList.remove("show");
  document.body.classList.remove("info-open");
}

function openSimpleReceipt() {
  if (cartItems.length === 0) return;

    if (!selectedTable) {
    tableWarning.classList.add("show");
    return;}
  

  simpleReceiptList.innerHTML = cartItems.map((item) => {
    const lineTotal = getPriceNumber(item.price) * item.quantity;

    return `
      <div class="simple-receipt-row">
        <div>
          <span>${item.quantity}x</span>
          <strong>${item.name}</strong>
        </div>
        <strong>₺${lineTotal}</strong>
      </div>
    `;
  }).join("");

  const total = cartItems.reduce((sum, item) => sum + getPriceNumber(item.price) * item.quantity, 0);
  simpleReceiptTotal.textContent = `₺${total}`;
  document.querySelector(".receipt-subtitle").textContent = `Sipariş fişi · Masa ${selectedTable}`;
  simpleReceiptPage.classList.add("show");
}

function closeSimpleReceiptPage() {
  simpleReceiptPage.classList.remove("show");
}

function closeAllInfoPages() {
  allergenInfoPage.classList.remove("show");
  nutritionInfoPage.classList.remove("show");
  aboutInfoPage.classList.remove("show");
  document.body.classList.remove("info-open");
}

function openInfoPage(page) {
  sideMenu.classList.remove("show");
  closeAllInfoPages();
  page.classList.add("show");
  document.body.classList.add("info-open");
}

categories.forEach((button) => {
  button.addEventListener("click", () => {
    categories.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    activeCategory = button.dataset.category;
    renderProducts();
  });
});

searchToggle.addEventListener("click", () => {
  searchBox.classList.toggle("show");
  searchInput.focus();
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  renderProducts();
});

backdrop.addEventListener("click", closeSheet);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSheet();
    sideMenu.classList.remove("show");
    closeAllInfoPages();
    closeCart();
    closeSimpleReceiptPage();
  }
});

receiptToggle.addEventListener("click", openCartPage);
closeCartPage.addEventListener("click", closeCart);

convertReceiptBtn.addEventListener("click", openSimpleReceipt);
closeSimpleReceipt.addEventListener("click", closeSimpleReceiptPage);

menuToggle.addEventListener("click", () => {
  sideMenu.classList.add("show");
});

closeSideMenu.addEventListener("click", () => {
  sideMenu.classList.remove("show");
});

menuHomeBtn.addEventListener("click", () => {
  sideMenu.classList.remove("show");
});

allergenInfoBtn.addEventListener("click", () => openInfoPage(allergenInfoPage));
nutritionInfoBtn.addEventListener("click", () => openInfoPage(nutritionInfoPage));
aboutInfoBtn.addEventListener("click", () => openInfoPage(aboutInfoPage));

closeAllergenInfo.addEventListener("click", closeAllInfoPages);
closeNutritionInfo.addEventListener("click", closeAllInfoPages);
closeAboutInfo.addEventListener("click", closeAllInfoPages);

updateCartCount();
updateCategoryCounts();
renderProducts();


window.addEventListener("load", () => {
  const firstCard = document.querySelector(".menu-item");

  if (firstTip && menuDim && firstCard) {
    menuDim.classList.add("show");
    firstCard.classList.add("demo-focus");
  }

  function closeFirstTip() {
    if (firstTip) firstTip.classList.add("hide");
    if (menuDim) menuDim.classList.remove("show");
    if (firstCard) firstCard.classList.remove("demo-focus");

    document.removeEventListener("click", closeFirstTip);
    document.removeEventListener("touchstart", closeFirstTip);
  }

  document.addEventListener("click", closeFirstTip);
  document.addEventListener("touchstart", closeFirstTip);
});

function showCartToast() {
  if (!cartToast) return;

  cartToast.classList.add("show");

  setTimeout(() => {
    cartToast.classList.remove("show");
  }, 1400);
}

function highlightReceiptButton() {
  if (!receiptToggle) return;

  receiptToggle.classList.add("cart-attention");
}

function updateSelectedTableFromWheel() {
  const itemHeight = 46;
  const index = Math.round(tableWheel.scrollTop / itemHeight);
  const buttons = tableWheel.querySelectorAll("button");
  const activeButton = buttons[index];

  if (!activeButton) return;

  selectedTable = activeButton.dataset.table;
  tableWarning.classList.remove("show");
}

tableWheel.addEventListener("scroll", () => {
  updateSelectedTableFromWheel();
});

tableWheel.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  button.scrollIntoView({
    block: "center",
    behavior: "smooth"
  });

  setTimeout(updateSelectedTableFromWheel, 250);
});
panelPageBtn.addEventListener("click", () => {
  window.location.href = "panel.html";
});
window.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("page-enter");
});