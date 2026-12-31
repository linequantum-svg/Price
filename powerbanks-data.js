const powerbanksProducts = [
  {
    name: "Павербанк Remax RPP-161 50000 мА·год",
    category: "Павербанки, зарядні пристрої",
    drop: "1430 грн",
    opt: "31$",
    bulk: "31$",
    image: "images/powerbanks/remax-rpp-161.png",
    availability: "В наявності"
  },
  {
    name: "Павербанк Remax RPP-123 60000 мА·год",
    category: "Павербанки, зарядні пристрої",
    drop: "1710 грн",
    opt: "37$",
    bulk: "37$",
    image: "images/powerbanks/remax-rpp-123.png",
    availability: "В наявності"
  },
  {
    name: "Павербанк Remax RPP-100 60000 мА·год",
    category: "Павербанки, зарядні пристрої",
    drop: "2300 грн",
    opt: "50$",
    bulk: "50$",
    image: "images/powerbanks/remax-rpp-100-front.png",
    availability: "В наявності"
  },
  {
    name: "Павербанк Remax RPP-118 80000 мА·год",
    category: "Павербанки, зарядні пристрої",
    drop: "2120 грн",
    opt: "46$",
    bulk: "46$",
    image: "images/powerbanks/remax-rpp-118.png",
    availability: "В наявності"
  },
  {
    name: "Павербанк 20000 kj-C20 Білий",
    category: "Павербанки, зарядні пристрої",
    drop: "480 грн",
    opt: "11$",
    bulk: "11$",
    image: "images/powerbanks/powerbank-20000-white.jpg",
    availability: "В наявності"
  },
  {
    name: "Павербанк 20000 kj-C20 Чорний",
    category: "Павербанки, зарядні пристрої",
    drop: "480 грн",
    opt: "11$",
    bulk: "11$",
    image: "images/powerbanks/powerbank-20000-black.jpg",
    availability: "В наявності"
  },
  {
    name: "Павербанк 20000 kj-C20 Бузковий",
    category: "Павербанки, зарядні пристрої",
    drop: "480 грн",
    opt: "11$",
    bulk: "11$",
    image: "images/powerbanks/powerbank-20000-lilac.jpg",
    availability: "В наявності"
  },
  {
    name: "Павербанк 20000 kj-C20 Рожевий",
    category: "Павербанки, зарядні пристрої",
    drop: "480 грн",
    opt: "11$",
    bulk: "11$",
    image: "images/powerbanks/powerbank-20000-pink-v2.jpg",
    availability: "В наявності"
  },
  {
    name: "Павербанк 30000 C20 Чорний",
    category: "Павербанки, зарядні пристрої",
    drop: "550 грн",
    opt: "13$",
    bulk: "13$",
    image: "images/powerbanks/powerbank-30000-black.jpg",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 30000 C20 Білий",
    category: "Павербанки, зарядні пристрої",
    drop: "550 грн",
    opt: "13$",
    bulk: "13$",
    image: "images/powerbanks/powerbank-30000-white.jpg",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 30000 C20 Рожевий",
    category: "Павербанки, зарядні пристрої",
    drop: "550 грн",
    opt: "13$",
    bulk: "13$",
    image: "images/powerbanks/powerbank-30000-pink.jpg",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 30000 C20 Бузьковий",
    category: "Павербанки, зарядні пристрої",
    drop: "550 грн",
    opt: "13$",
    bulk: "13$",
    image: "images/powerbanks/powerbank-30000-lilac.jpg",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-Z23 Білий",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-Z23 Чорний",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-Z23 Червоний",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-215 Білий",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-215 Чорний",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-215 Зелений",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-215 Фіолетовий",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-z20 Білий",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Павербанк 10000 kj-z20 Чорний",
    category: "Павербанки, зарядні пристрої",
    drop: "300 грн",
    opt: "7$",
    bulk: "7$",
    image: "",
    availability: "Немає в наявності"
  },
  {
    name: "Бездротове зарядне Fantasy",
    category: "Павербанки, зарядні пристрої",
    drop: "100 грн",
    opt: "2$",
    bulk: "2$",
    image: "images/powerbanks/fantasy-wireless-charger-prom-v3.jpg",
    availability: "Немає в наявності"
  }
];

