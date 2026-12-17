const DEMO_RESTAURANTS=[
  {
    "id": "makeba-cg",
    "name": "The House of Makeba",
    "area": "CG Road",
    "cuisine": "Global vegetarian",
    "kind": "Premium dining",
    "color": "terra",
    "veg": true,
    "menuUrl": "https://cdn.sanity.io/files/a51mv4tc/production/d0da67db316e78730c827991476f3c121600b455.pdf",
    "sourceType": "Official menu PDF",
    "menuNote": "Published food and beverage prices, excluding GST. See the full PDF for options and current prices.",
    "checked": "2026-12-17"
  },
  {
    "id": "toroni",
    "name": "Toroni Italian Ristorante",
    "area": "Ambli",
    "cuisine": "Italian",
    "kind": "Premium dining",
    "color": "olive",
    "veg": null,
    "menuUrl": "https://indiarestros.com/r/toroni-italian-ristorante-ambli-3040h1ddsw/menu",
    "sourceType": "Public third-party menu",
    "menuNote": "64 published items; the restaurant has not confirmed delivery prices or availability.",
    "checked": "2026-12-17"
  },
  {
    "id": "makeba-sbr",
    "name": "The House of Makeba",
    "area": "Sindhu Bhavan Road",
    "cuisine": "Global vegetarian",
    "kind": "Premium dining",
    "color": "terra",
    "veg": true,
    "menuUrl": "https://cdn.sanity.io/files/a51mv4tc/production/fa60316674e1143200a2848abe7ad1c2845fe803.pdf",
    "sourceType": "Official branch menu PDF",
    "menuNote": "Sindhu Bhavan’s separate 34-page published menu. Use the PDF for branch-specific prices and options.",
    "checked": "2026-12-17"
  },
  {
    "id": "neem-county",
    "name": "Neem County · Under The Neem Trees",
    "area": "Bodakdev",
    "cuisine": "Global · Italian · Asian",
    "kind": "Premium dining",
    "color": "olive",
    "veg": true,
    "menuUrl": "https://undertheneemtrees.com/wings/neem-county",
    "sourceType": "Official venue and menu",
    "menuNote": "Visit the digital menu on the venue website.",
    "checked": "2026-12-17"
  },
  {
    "id": "agashiye",
    "name": "Agashiye · The House of MG",
    "area": "Lal Darwaja",
    "cuisine": "Gujarati thali",
    "kind": "Heritage dining",
    "color": "gold",
    "veg": true,
    "menuUrl": "https://houseofmg.com/eat/agashiye/",
    "sourceType": "Official venue and menu",
    "menuNote": "Daily changing thalis. Confirm current takeaway menu and prices with the venue.",
    "checked": "2026-12-17"
  },
  {
    "id": "secret-kitchen",
    "name": "The Secret Kitchen",
    "area": "Sindhu Bhavan Road",
    "cuisine": "Modern Indian · global",
    "kind": "Premium dining",
    "color": "wine",
    "veg": null,
    "menuUrl": "https://www.zomato.com/ahmedabad/the-secret-kitchen-bodakdev/menu",
    "sourceType": "Public third-party menu",
    "menuNote": "Full source menu available; prices and ordering still need partner confirmation.",
    "checked": "2026-12-17"
  },
  {
    "id": "650",
    "name": "650 – The Global Kitchen",
    "area": "Ambawadi",
    "cuisine": "Global vegetarian",
    "kind": "Premium dining",
    "color": "gold",
    "veg": true,
    "menuUrl": "https://www.zomato.com/ahmedabad/650-the-global-kitchen-ambavadi/menu",
    "sourceType": "Public third-party menu",
    "menuNote": "Full source menu available; prices and ordering still need partner confirmation.",
    "checked": "2026-12-17"
  },
  {
    "id": "neem-dream",
    "name": "Neem Dream · Under The Neem Trees",
    "area": "Bodakdev",
    "cuisine": "Modern Indian · Asian",
    "kind": "Experiential dining",
    "color": "wine",
    "veg": true,
    "menuUrl": "https://undertheneemtrees.com/wings/neem-dream",
    "sourceType": "Official venue and menu",
    "menuNote": "Tasting menus may change; not available for demo delivery.",
    "checked": "2026-12-17"
  },
  {
    "id": "neem-chowk",
    "name": "Neem Chowk · Under The Neem Trees",
    "area": "Bodakdev",
    "cuisine": "Gujarati · Kathiyawadi",
    "kind": "Heritage dining",
    "color": "gold",
    "veg": true,
    "menuUrl": "https://undertheneemtrees.com/wings/neem-chowk",
    "sourceType": "Official venue and menu",
    "menuNote": "Visit the official digital menu.",
    "checked": "2026-12-17"
  },
  {
    "id": "blue-oven",
    "name": "The Blue Oven",
    "area": "Bodakdev",
    "cuisine": "Pizza · pasta · coffee",
    "kind": "Artisan dining",
    "color": "olive",
    "veg": null,
    "menuUrl": "https://theblueoven.com/menu",
    "sourceType": "Official menu",
    "menuNote": "Published base item prices. Options, upgrades and branch details remain on the official menu.",
    "checked": "2026-12-17"
  },
  {
    "id": "green-house",
    "name": "The Green House · The House of MG",
    "area": "Lal Darwaja",
    "cuisine": "Gujarati · café",
    "kind": "Heritage dining",
    "color": "olive",
    "veg": null,
    "menuUrl": "https://houseofmg.com/wp-content/uploads/2025/06/GREEN_HOUSE_MENU_WEEKDAY.pdf",
    "sourceType": "Official menu PDF",
    "menuNote": "Weekday menu PDF; confirm current prices and weekend menu.",
    "checked": "2026-12-17"
  },
  {
    "id": "project-cafe",
    "name": "The Project Café",
    "area": "Ambawadi",
    "cuisine": "Café · international",
    "kind": "Artisan dining",
    "color": "wine",
    "veg": null,
    "menuUrl": "https://www.theprojectcafe.co/ahmedabad-75",
    "sourceType": "Official venue",
    "menuNote": "Visit the official venue for the latest menu.",
    "checked": "2026-12-17"
  },
  {
    "id": "tomatos",
    "name": "Tomato's",
    "area": "CG Road",
    "cuisine": "Continental · Mexican · Indian",
    "kind": "Destination dining",
    "color": "terra",
    "veg": null,
    "menuUrl": "https://www.zomato.com/ahmedabad/tomatos-c-g-road",
    "sourceType": "Public third-party listing",
    "menuNote": "See the menu on the listed venue page.",
    "checked": "2026-12-17"
  },
  {
    "id": "swati",
    "name": "Swati Snacks",
    "area": "Law Garden",
    "cuisine": "Gujarati · street food",
    "kind": "Ahmedabad classics",
    "color": "gold",
    "veg": true,
    "menuUrl": "https://menus.swatisnacks.com/ahmedabad/",
    "sourceType": "Official menu",
    "menuNote": "Published priced items. Seasonal items, extras and modifications are listed at the source.",
    "checked": "2026-12-17"
  },
  {
    "id": "iscon",
    "name": "Iscon Thal",
    "area": "Satellite",
    "cuisine": "Gujarati thali",
    "kind": "Ahmedabad classics",
    "color": "gold",
    "veg": true,
    "menuUrl": "https://www.isconthal.com/premium-family-food-pack/",
    "sourceType": "Official family-pack menu",
    "menuNote": "Family food packs; thali components may vary daily.",
    "checked": "2026-12-17"
  },
  {
    "id": "swad",
    "name": "Swad Kutir",
    "area": "Nana Chiloda",
    "cuisine": "North Indian · South Indian",
    "kind": "Ahmedabad classics",
    "color": "terra",
    "veg": true,
    "menuUrl": "https://www.swadkutir.in/menu",
    "sourceType": "Official menu",
    "menuNote": "Full published menu at the source; branch availability must be confirmed.",
    "checked": "2026-12-17"
  }
];
const DEMO_MENU=[
  {
    "id": "toroni-antipasti-arancini",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Arancini",
    "category": "Antipasti",
    "price": 429,
    "veg": null
  },
  {
    "id": "toroni-antipasti-bruschetta-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Bruschetta (j)",
    "category": "Antipasti",
    "price": 429,
    "veg": null
  },
  {
    "id": "toroni-antipasti-burrata-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Burrata (j)",
    "category": "Antipasti",
    "price": 549,
    "veg": null
  },
  {
    "id": "toroni-antipasti-insalata",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Insalata",
    "category": "Antipasti",
    "price": 359,
    "veg": null
  },
  {
    "id": "toroni-antipasti-melanzane-con-formaggio",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Melanzane Con Formaggio",
    "category": "Antipasti",
    "price": 425,
    "veg": null
  },
  {
    "id": "toroni-antipasti-mozzarella-sticks",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Mozzarella Sticks",
    "category": "Antipasti",
    "price": 409,
    "veg": null
  },
  {
    "id": "toroni-antipasti-pane-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Pane (j)",
    "category": "Antipasti",
    "price": 299,
    "veg": null
  },
  {
    "id": "toroni-antipasti-truffle-fries",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Truffle Fries",
    "category": "Antipasti",
    "price": 299,
    "veg": null
  },
  {
    "id": "toroni-antipasti-chilli-fries",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Chilli Fries",
    "category": "Antipasti",
    "price": 299,
    "veg": null
  },
  {
    "id": "toroni-pasta-aglio-e-olio",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Aglio E Olio",
    "category": "Pasta",
    "price": 749,
    "veg": null
  },
  {
    "id": "toroni-pasta-funghi-pappardelle",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Funghi Pappardelle",
    "category": "Pasta",
    "price": 799,
    "veg": null
  },
  {
    "id": "toroni-pasta-gnocchi-funghi",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Gnocchi Funghi",
    "category": "Pasta",
    "price": 809,
    "veg": null
  },
  {
    "id": "toroni-pasta-pesto-genovese-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Pesto Genovese (j)",
    "category": "Pasta",
    "price": 809,
    "veg": null
  },
  {
    "id": "toroni-pasta-pesto-alla-trapanese",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Pesto Alla Trapanese",
    "category": "Pasta",
    "price": 799,
    "veg": null
  },
  {
    "id": "toroni-pasta-ravioli",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Ravioli",
    "category": "Pasta",
    "price": 909,
    "veg": null
  },
  {
    "id": "toroni-pasta-pomodoro-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Pomodoro (j)",
    "category": "Pasta",
    "price": 829,
    "veg": null
  },
  {
    "id": "toroni-pasta-tartufo-spaghetti",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Tartufo (spaghetti)",
    "category": "Pasta",
    "price": 819,
    "veg": null
  },
  {
    "id": "toroni-pasta-tortellini",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Tortellini",
    "category": "Pasta",
    "price": 909,
    "veg": null
  },
  {
    "id": "toroni-pasta-quattro-formaggi-marinara-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Quattro Formaggi Marinara (j)",
    "category": "Pasta",
    "price": 809,
    "veg": null
  },
  {
    "id": "toroni-pasta-cannestrini-alla-nerano-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Cannestrini Alla Nerano (j)",
    "category": "Pasta",
    "price": 779,
    "veg": null
  },
  {
    "id": "toroni-pasta-orecchiette-alla-verdure-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Orecchiette Alla Verdure (j)",
    "category": "Pasta",
    "price": 779,
    "veg": null
  },
  {
    "id": "toroni-pasta-alfredo-j-spaghetti-pasta",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Alfredo (j) SPAGHETTI Pasta",
    "category": "Pasta",
    "price": 789,
    "veg": null
  },
  {
    "id": "toroni-pizze-burrata-marinara",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Burrata Marinara",
    "category": "Pizze",
    "price": 849,
    "veg": null
  },
  {
    "id": "toroni-pizze-diavola-pizza-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Diavola Pizza (j)",
    "category": "Pizze",
    "price": 819,
    "veg": null
  },
  {
    "id": "toroni-pizze-funghi-pizza",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Funghi Pizza",
    "category": "Pizze",
    "price": 849,
    "veg": null
  },
  {
    "id": "toroni-pizze-margherita-pizza-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Margherita Pizza (j)",
    "category": "Pizze",
    "price": 809,
    "veg": null
  },
  {
    "id": "toroni-pizze-norma-pizza-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Norma Pizza(j)",
    "category": "Pizze",
    "price": 819,
    "veg": null
  },
  {
    "id": "toroni-pizze-pepe-rosso-pizza",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Pepe Rosso Pizza",
    "category": "Pizze",
    "price": 859,
    "veg": null
  },
  {
    "id": "toroni-pizze-primavera-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Primavera (j)",
    "category": "Pizze",
    "price": 849,
    "veg": null
  },
  {
    "id": "toroni-pizze-verdure-piccante-j-pizza",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Verdure Piccante (j) Pizza",
    "category": "Pizze",
    "price": 849,
    "veg": null
  },
  {
    "id": "toroni-pizze-pesto-genovese-pizza-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Pesto Genovese Pizza (j)",
    "category": "Pizze",
    "price": 869,
    "veg": null
  },
  {
    "id": "toroni-risotto-funghi-risotto",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Funghi Risotto",
    "category": "Risotto",
    "price": 799,
    "veg": null
  },
  {
    "id": "toroni-dolce-basque-cheese-cake",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Basque Cheese Cake",
    "category": "Dolce",
    "price": 359,
    "veg": null
  },
  {
    "id": "toroni-dolce-chocolate-hazelnut-cake",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Chocolate Hazelnut Cake",
    "category": "Dolce",
    "price": 359,
    "veg": null
  },
  {
    "id": "toroni-dolce-panna-cotta-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Panna Cotta (j)",
    "category": "Dolce",
    "price": 339,
    "veg": null
  },
  {
    "id": "toroni-dolce-tiramisu",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Tiramisu",
    "category": "Dolce",
    "price": 449,
    "veg": false
  },
  {
    "id": "toroni-drinks-beverages-coke",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Coke",
    "category": "Drinks (Beverages)",
    "price": 119,
    "veg": null
  },
  {
    "id": "toroni-drinks-beverages-espresso-martini",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Espresso Martini",
    "category": "Drinks (Beverages)",
    "price": 329,
    "veg": null
  },
  {
    "id": "toroni-drinks-beverages-peach-lavender-bellini",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Peach Lavender Bellini",
    "category": "Drinks (Beverages)",
    "price": 319,
    "veg": null
  },
  {
    "id": "toroni-drinks-beverages-redbull",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Redbull",
    "category": "Drinks (Beverages)",
    "price": 199,
    "veg": null
  },
  {
    "id": "toroni-drinks-beverages-rose-lemonade",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Rose Lemonade",
    "category": "Drinks (Beverages)",
    "price": 299,
    "veg": null
  },
  {
    "id": "toroni-drinks-beverages-sprite",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Sprite",
    "category": "Drinks (Beverages)",
    "price": 119,
    "veg": null
  },
  {
    "id": "toroni-drinks-beverages-thums-up",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Thums Up",
    "category": "Drinks (Beverages)",
    "price": 119,
    "veg": null
  },
  {
    "id": "toroni-drinks-beverages-basil-mojito",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Basil Mojito",
    "category": "Drinks (Beverages)",
    "price": 309,
    "veg": null
  },
  {
    "id": "toroni-coffee-affogato-j",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Affogato (j)",
    "category": "Coffee",
    "price": 379,
    "veg": null
  },
  {
    "id": "toroni-coffee-americano",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Americano",
    "category": "Coffee",
    "price": 229,
    "veg": null
  },
  {
    "id": "toroni-coffee-cafe-frappe",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Cafe Frappe",
    "category": "Coffee",
    "price": 299,
    "veg": null
  },
  {
    "id": "toroni-coffee-cappuccino",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Cappuccino",
    "category": "Coffee",
    "price": 269,
    "veg": null
  },
  {
    "id": "toroni-coffee-cortado",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Cortado",
    "category": "Coffee",
    "price": 229,
    "veg": null
  },
  {
    "id": "toroni-coffee-double-espresso",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Double Espresso",
    "category": "Coffee",
    "price": 249,
    "veg": null
  },
  {
    "id": "toroni-coffee-espresso",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Espresso",
    "category": "Coffee",
    "price": 199,
    "veg": null
  },
  {
    "id": "toroni-coffee-espresso-club-soda",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Espresso Club Soda",
    "category": "Coffee",
    "price": 239,
    "veg": null
  },
  {
    "id": "toroni-coffee-espresso-tonic",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Espresso Tonic",
    "category": "Coffee",
    "price": 259,
    "veg": null
  },
  {
    "id": "toroni-coffee-espresso-with-juice",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Espresso With Juice",
    "category": "Coffee",
    "price": 259,
    "veg": null
  },
  {
    "id": "toroni-coffee-hazelnut-frappe",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Hazelnut Frappe",
    "category": "Coffee",
    "price": 309,
    "veg": null
  },
  {
    "id": "toroni-coffee-hot-cioccolato",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Hot Cioccolato",
    "category": "Coffee",
    "price": 279,
    "veg": null
  },
  {
    "id": "toroni-coffee-iced-americano",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Iced Americano",
    "category": "Coffee",
    "price": 249,
    "veg": null
  },
  {
    "id": "toroni-coffee-iced-latte",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Iced Latte",
    "category": "Coffee",
    "price": 259,
    "veg": null
  },
  {
    "id": "toroni-coffee-macchiato",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Macchiato",
    "category": "Coffee",
    "price": 229,
    "veg": null
  },
  {
    "id": "toroni-coffee-mocha",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Mocha",
    "category": "Coffee",
    "price": 289,
    "veg": null
  },
  {
    "id": "toroni-coffee-mocha-choco-chip-frappe",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Mocha Choco Chip Frappe",
    "category": "Coffee",
    "price": 309,
    "veg": null
  },
  {
    "id": "toroni-coffee-vietnamese",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Vietnamese",
    "category": "Coffee",
    "price": 249,
    "veg": null
  },
  {
    "id": "toroni-coffee-cafe-latte",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Cafe Latte",
    "category": "Coffee",
    "price": 279,
    "veg": null
  },
  {
    "id": "toroni-coffee-cioccolato-frappe",
    "restaurantId": "toroni",
    "restaurant": "Toroni Italian Ristorante",
    "name": "Cioccolato Frappe",
    "category": "Coffee",
    "price": 299,
    "veg": null
  },
  {
    "id": "makeba-cg-soups-broccoli-almond-soup-250-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Broccoli Almond Soup · 250 ml",
    "category": "Soups",
    "price": 399,
    "veg": true
  },
  {
    "id": "makeba-cg-soups-khow-suey-soup-250-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Khow Suey Soup · 250 ml",
    "category": "Soups",
    "price": 529,
    "veg": true
  },
  {
    "id": "makeba-cg-soups-manchow-soup-250-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Manchow Soup · 250 ml",
    "category": "Soups",
    "price": 369,
    "veg": true
  },
  {
    "id": "makeba-cg-soups-tibetan-thukpa-250-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tibetan Thukpa · 250 ml",
    "category": "Soups",
    "price": 369,
    "veg": true
  },
  {
    "id": "makeba-cg-soups-cream-de-pepper-with-pesto-garlic-bread-soup-250-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cream De Pepper With Pesto Garlic Bread Soup · 250 ml",
    "category": "Soups",
    "price": 369,
    "veg": true
  },
  {
    "id": "makeba-cg-soups-tomato-basil-soup-with-cheese-garlic-croutons-250-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tomato Basil Soup With Cheese Garlic Croutons · 250 ml",
    "category": "Soups",
    "price": 379,
    "veg": true
  },
  {
    "id": "makeba-cg-salads-makeba-energy-bowl-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Energy Bowl · 250 grams",
    "category": "Salads",
    "price": 529,
    "veg": true
  },
  {
    "id": "makeba-cg-salads-caesar-salad-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Caesar Salad · 200 grams",
    "category": "Salads",
    "price": 399,
    "veg": true
  },
  {
    "id": "makeba-cg-salads-no-myth-greek-salad-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "No Myth Greek Salad · 200 grams",
    "category": "Salads",
    "price": 399,
    "veg": true
  },
  {
    "id": "makeba-cg-salads-chilli-corn-avocado-salad-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Chilli Corn Avocado Salad · 250 grams",
    "category": "Salads",
    "price": 589,
    "veg": true
  },
  {
    "id": "makeba-cg-salads-hippie-high-protein-salad-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Hippie High Protein Salad · 250 grams",
    "category": "Salads",
    "price": 489,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-pull-me-up-aloo-tikki-chaat-300-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Pull Me Up Aloo Tikki Chaat · 300 grams",
    "category": "Chaat & fries",
    "price": 459,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-samosa-chole-chaat-220-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Samosa Chole Chaat · 220 grams",
    "category": "Chaat & fries",
    "price": 419,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-nachos-papdi-chaat-board-300-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Nachos Papdi Chaat Board · 300 grams",
    "category": "Chaat & fries",
    "price": 429,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-papdi-chaat-with-dahi-spheres-280-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Papdi Chaat With Dahi Spheres · 280 grams",
    "category": "Chaat & fries",
    "price": 429,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-avocado-delight-tikki-chaat-280-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Avocado Delight Tikki Chaat · 280 grams",
    "category": "Chaat & fries",
    "price": 489,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-classic-french-fries-170-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Classic French Fries · 170 grams",
    "category": "Chaat & fries",
    "price": 349,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-peri-peri-french-fries-170-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peri Peri French Fries · 170 grams",
    "category": "Chaat & fries",
    "price": 389,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-butter-garlic-french-fries-190-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Butter Garlic French Fries · 190 grams",
    "category": "Chaat & fries",
    "price": 389,
    "veg": true
  },
  {
    "id": "makeba-cg-chaat-fries-cheese-garlic-french-fries-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Garlic French Fries · 200 grams",
    "category": "Chaat & fries",
    "price": 489,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-premium-mineral-water-800-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Premium Mineral Water · 800 ml",
    "category": "Accompaniments",
    "price": 99,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-chaas-butter-milk-280-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Chaas (Butter Milk) · 280 ml",
    "category": "Accompaniments",
    "price": 149,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-papad-roasted-fried-10-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Papad - Roasted/Fried · 10 grams",
    "category": "Accompaniments",
    "price": 89,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-plain-curd-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Plain Curd · 200 grams",
    "category": "Accompaniments",
    "price": 129,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-cheese-sauce-50-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Sauce · 50 grams",
    "category": "Accompaniments",
    "price": 129,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-lassi-sweet-rose-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Lassi (Sweet/Rose) · 300 ml",
    "category": "Accompaniments",
    "price": 259,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-flavoured-lemonade-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Flavoured Lemonade · 300 ml",
    "category": "Accompaniments",
    "price": 199,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-fresh-lime-water-sweet-salted-mix-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Fresh Lime Water (Sweet/Salted/Mix) · 300 ml",
    "category": "Accompaniments",
    "price": 199,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-fresh-lime-soda-sweet-salted-mix-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Fresh Lime Soda (Sweet/Salted/Mix) · 300 ml",
    "category": "Accompaniments",
    "price": 199,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-aerated-water-coke-thums-up-fanta-sprite-diet-coke-coke-zero-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Aerated Water (Coke/Thums Up/Fanta/Sprite/Diet Coke/Coke Zero) · 300 ml",
    "category": "Accompaniments",
    "price": 189,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-masala-papad-roasted-fried-60-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Masala Papad - Roasted/Fried · 60 grams",
    "category": "Accompaniments",
    "price": 139,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-veg-raita-240-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veg Raita · 240 grams",
    "category": "Accompaniments",
    "price": 179,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-green-salad-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Green Salad · 250 grams",
    "category": "Accompaniments",
    "price": 229,
    "veg": true
  },
  {
    "id": "makeba-cg-accompaniments-pasta-bread-2-piece-30-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Pasta Bread - 2 Piece · 30 grams",
    "category": "Accompaniments",
    "price": 99,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-veg-grande-nachos-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veg Grande Nachos · 250 grams",
    "category": "Appetizers",
    "price": 569,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-cheese-nachos-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Nachos · 200 grams",
    "category": "Appetizers",
    "price": 519,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-crackling-spinach-cottage-cheese-320-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Crackling Spinach Cottage Cheese · 320 grams",
    "category": "Appetizers",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-cheese-garlic-bread-160-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Garlic Bread · 160 grams",
    "category": "Appetizers",
    "price": 399,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-veg-tacos-220-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veg Tacos · 220 grams",
    "category": "Appetizers",
    "price": 519,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-amritsari-chole-tacos-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Amritsari Chole Tacos · 150 grams",
    "category": "Appetizers",
    "price": 499,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-cottage-cheese-and-stir-fry-english-veggies-240-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cottage Cheese And Stir Fry English Veggies · 240 grams",
    "category": "Appetizers",
    "price": 569,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-paneer-chilli-dry-320-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Paneer Chilli Dry · 320 grams",
    "category": "Appetizers",
    "price": 609,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-cigar-rolls-160-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cigar Rolls · 160 grams",
    "category": "Appetizers",
    "price": 549,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-dynamite-paneer-240-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Dynamite Paneer · 240 grams",
    "category": "Appetizers",
    "price": 609,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-water-chestnut-and-baby-corn-in-plum-and-garlic-sauce-320-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Water Chestnut And Baby Corn In Plum And Garlic Sauce · 320 grams",
    "category": "Appetizers",
    "price": 569,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-roasted-tomato-ricotta-toast-240-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Roasted Tomato Ricotta Toast · 240 grams",
    "category": "Appetizers",
    "price": 549,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-cheese-balls-with-oriental-twist-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Balls With Oriental Twist · 450 grams",
    "category": "Appetizers",
    "price": 659,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-chilli-garlic-oyster-paneer-320-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Chilli Garlic Oyster Paneer · 320 grams",
    "category": "Appetizers",
    "price": 629,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-momo-tossed-in-hibachi-sauce-with-spring-onion-crisp-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Momo Tossed In Hibachi Sauce With Spring Onion Crisp · 400 grams",
    "category": "Appetizers",
    "price": 549,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-avocado-and-ricotta-pesto-toast-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Avocado And Ricotta Pesto Toast · 200 grams",
    "category": "Appetizers",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-baked-macaroni-pineapple-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Baked Macaroni Pineapple · 400 grams",
    "category": "Appetizers",
    "price": 559,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-mezze-platter-550-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Mezze Platter · 550 grams",
    "category": "Appetizers",
    "price": 819,
    "veg": true
  },
  {
    "id": "makeba-cg-appetizers-mexican-platter-550-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Mexican Platter · 550 grams",
    "category": "Appetizers",
    "price": 819,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-makeba-veg-platter-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Veg Platter · 450 grams",
    "category": "Tandoor",
    "price": 899,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-cheesy-veg-kebab-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheesy Veg Kebab · 150 grams",
    "category": "Tandoor",
    "price": 529,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-kurkure-paneer-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Kurkure Paneer · 150 grams",
    "category": "Tandoor",
    "price": 579,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-paneer-tikka-220-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Paneer Tikka · 220 grams",
    "category": "Tandoor",
    "price": 609,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-peri-peri-paneer-tikka-220-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peri Peri Paneer Tikka · 220 grams",
    "category": "Tandoor",
    "price": 619,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-tandoori-momo-180-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tandoori Momo · 180 grams",
    "category": "Tandoor",
    "price": 499,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-dhabhe-wala-paneer-tikka-220-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Dhabhe Wala Paneer Tikka · 220 grams",
    "category": "Tandoor",
    "price": 609,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-truffle-cottage-cheese-naan-bomb-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Truffle Cottage Cheese Naan Bomb · 200 grams",
    "category": "Tandoor",
    "price": 599,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-hara-bhara-kebab-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Hara Bhara Kebab · 150 grams",
    "category": "Tandoor",
    "price": 459,
    "veg": true
  },
  {
    "id": "makeba-cg-tandoor-beetroot-walnut-tikki-with-cream-cheese-aioli-170-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Beetroot Walnut Tikki With Cream Cheese Aioli · 170 grams",
    "category": "Tandoor",
    "price": 589,
    "veg": true
  },
  {
    "id": "makeba-cg-sandwiches-avocado-veg-pesto-balsamic-in-focaccia-350-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Avocado Veg Pesto Balsamic In Focaccia · 350 grams",
    "category": "Sandwiches",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-sandwiches-bombay-masala-grill-sandwich-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Bombay Masala Grill Sandwich · 250 grams",
    "category": "Sandwiches",
    "price": 439,
    "veg": true
  },
  {
    "id": "makeba-cg-sandwiches-veg-club-sandwich-380-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veg Club Sandwich · 380 grams",
    "category": "Sandwiches",
    "price": 499,
    "veg": true
  },
  {
    "id": "makeba-cg-sandwiches-oozy-cheese-makhani-masala-beans-focaccia-360-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Oozy Cheese Makhani Masala Beans Focaccia · 360 grams",
    "category": "Sandwiches",
    "price": 539,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-tempura-veggies-sushi-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tempura Veggies Sushi · 150 grams",
    "category": "Asian plates",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-beetroot-avocado-cream-cheese-sushi-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Beetroot Avocado Cream Cheese Sushi · 150 grams",
    "category": "Asian plates",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-tempura-avocado-uramaki-rolls-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tempura Avocado Uramaki Rolls · 150 grams",
    "category": "Asian plates",
    "price": 679,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-hakka-noodles-320-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Hakka Noodles · 320 grams",
    "category": "Asian plates",
    "price": 499,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-udon-noodles-380-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Udon Noodles · 380 grams",
    "category": "Asian plates",
    "price": 609,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-vietnamese-noodles-380-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Vietnamese Noodles · 380 grams",
    "category": "Asian plates",
    "price": 599,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-ramen-bowl-500-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Ramen Bowl · 500 grams",
    "category": "Asian plates",
    "price": 679,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-drunken-noodles-360-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Drunken Noodles · 360 grams",
    "category": "Asian plates",
    "price": 659,
    "veg": true
  },
  {
    "id": "makeba-cg-asian-plates-dan-dan-noodles-320-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Dan Dan Noodles · 320 grams",
    "category": "Asian plates",
    "price": 659,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-chinese-hot-pot-540-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Chinese Hot Pot · 540 grams",
    "category": "Rice bowls",
    "price": 619,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-five-spice-rice-with-hunan-curry-500-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Five Spice Rice With Hunan Curry · 500 grams",
    "category": "Rice bowls",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-peri-peri-cream-cheese-bowl-580-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peri Peri Cream Cheese Bowl · 580 grams",
    "category": "Rice bowls",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-veg-thai-curry-red-green-540-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veg Thai Curry (Red/Green) · 540 grams",
    "category": "Rice bowls",
    "price": 679,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-hyderabadi-biryani-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Hyderabadi Biryani · 450 grams",
    "category": "Rice bowls",
    "price": 689,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-makeba-ki-khichdi-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Ki Khichdi · 450 grams",
    "category": "Rice bowls",
    "price": 559,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-sri-lankan-bentota-curry-rice-bowl-550-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Sri Lankan Bentota Curry Rice Bowl · 550 grams",
    "category": "Rice bowls",
    "price": 669,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-hare-pyaaz-aur-lahsun-ki-khichdi-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Hare Pyaaz Aur Lahsun Ki Khichdi · 450 grams",
    "category": "Rice bowls",
    "price": 559,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-tex-mex-hot-pot-540-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tex Mex Hot Pot · 540 grams",
    "category": "Rice bowls",
    "price": 689,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-rice-220-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Rice · 220 grams",
    "category": "Rice bowls",
    "price": 359,
    "veg": true
  },
  {
    "id": "makeba-cg-rice-bowls-makeba-veg-biryani-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Veg Biryani · 450 grams",
    "category": "Rice bowls",
    "price": 689,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-cream-sauce-parsley-ravioli-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cream Sauce Parsley Ravioli · 400 grams",
    "category": "Pasta & risotto",
    "price": 669,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-smoky-peri-peri-sauce-ravioli-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Smoky Peri Peri Sauce Ravioli · 400 grams",
    "category": "Pasta & risotto",
    "price": 669,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-arrabbiata-pasta-420-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Arrabbiata Pasta · 420 grams",
    "category": "Pasta & risotto",
    "price": 609,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-alfredo-pasta-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Alfredo Pasta · 450 grams",
    "category": "Pasta & risotto",
    "price": 619,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-pesto-pasta-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Pesto Pasta · 450 grams",
    "category": "Pasta & risotto",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-mix-sauce-pasta-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Mix Sauce Pasta · 450 grams",
    "category": "Pasta & risotto",
    "price": 619,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-mac-n-cheese-pasta-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Mac N Cheese Pasta · 400 grams",
    "category": "Pasta & risotto",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-peri-peri-penne-pasta-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peri Peri Penne Pasta · 450 grams",
    "category": "Pasta & risotto",
    "price": 609,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-smoky-tomato-garlic-parmesan-risotto-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Smoky Tomato Garlic Parmesan Risotto · 450 grams",
    "category": "Pasta & risotto",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-mushroom-thyme-mascarpone-risotto-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Mushroom Thyme Mascarpone Risotto · 450 grams",
    "category": "Pasta & risotto",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-pasta-risotto-aglio-e-olio-spaghetti-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Aglio E Olio Spaghetti · 250 grams",
    "category": "Pasta & risotto",
    "price": 569,
    "veg": true
  },
  {
    "id": "makeba-cg-neapolitan-pizza-peri-peri-paneer-and-red-paprika-neapolitan-pizza-30cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peri Peri Paneer And Red Paprika Neapolitan Pizza · 30cm",
    "category": "Neapolitan pizza",
    "price": 959,
    "veg": true
  },
  {
    "id": "makeba-cg-neapolitan-pizza-garlic-spinach-corn-and-broccoli-neapolitan-pizza-30cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Garlic, Spinach, Corn And Broccoli Neapolitan Pizza · 30cm",
    "category": "Neapolitan pizza",
    "price": 959,
    "veg": true
  },
  {
    "id": "makeba-cg-neapolitan-pizza-margherita-buffalo-neapolitan-pizza-30cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Margherita Buffalo Neapolitan Pizza · 30cm",
    "category": "Neapolitan pizza",
    "price": 899,
    "veg": true
  },
  {
    "id": "makeba-cg-neapolitan-pizza-pesto-ricotta-with-truffle-oil-neapolitan-pizza-30cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Pesto Ricotta With Truffle Oil Neapolitan Pizza · 30cm",
    "category": "Neapolitan pizza",
    "price": 989,
    "veg": true
  },
  {
    "id": "makeba-cg-neapolitan-pizza-veggie-five-neapolitan-pizza-30cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veggie Five Neapolitan Pizza · 30cm",
    "category": "Neapolitan pizza",
    "price": 979,
    "veg": true
  },
  {
    "id": "makeba-cg-neapolitan-pizza-zucchini-sundried-tomato-olives-neapolitan-pizza-30cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Zucchini, Sundried Tomato, Olives Neapolitan Pizza · 30cm",
    "category": "Neapolitan pizza",
    "price": 949,
    "veg": true
  },
  {
    "id": "makeba-cg-thin-crust-pizza-peri-peri-paneer-pizza-25cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peri Peri Paneer Pizza · 25cm",
    "category": "Thin crust pizza",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-thin-crust-pizza-seven-cheese-pizza-25cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Seven Cheese Pizza · 25cm",
    "category": "Thin crust pizza",
    "price": 729,
    "veg": true
  },
  {
    "id": "makeba-cg-thin-crust-pizza-margherita-pizza-25cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Margherita Pizza · 25cm",
    "category": "Thin crust pizza",
    "price": 599,
    "veg": true
  },
  {
    "id": "makeba-cg-thin-crust-pizza-veggie-fiesta-pizza-25cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veggie Fiesta Pizza · 25cm",
    "category": "Thin crust pizza",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-thin-crust-pizza-greek-sesame-pizza-25cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Greek Sesame Pizza · 25cm",
    "category": "Thin crust pizza",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-thin-crust-pizza-ala-mexicana-pizza-25cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Ala Mexicana Pizza · 25cm",
    "category": "Thin crust pizza",
    "price": 659,
    "veg": true
  },
  {
    "id": "makeba-cg-thin-crust-pizza-tandoori-tantra-paneer-pizza-25cm",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tandoori Tantra Paneer Pizza · 25cm",
    "category": "Thin crust pizza",
    "price": 709,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-corn-cheese-kofta-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Corn Cheese Kofta · 450 grams",
    "category": "Main course",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-makeba-paneer-popcorn-in-mughlai-gravy-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Paneer Popcorn In Mughlai Gravy · 450 grams",
    "category": "Main course",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-makeba-paneer-toofani-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Paneer Toofani · 450 grams",
    "category": "Main course",
    "price": 659,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-paneer-afghani-with-crackling-spinach-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Paneer Afghani With Crackling Spinach · 450 grams",
    "category": "Main course",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-cottage-cheese-makhani-cannelloni-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cottage Cheese Makhani Cannelloni · 450 grams",
    "category": "Main course",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-peri-peri-kofta-curry-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peri Peri Kofta Curry · 450 grams",
    "category": "Main course",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-paneer-kadhai-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Paneer Kadhai · 450 grams",
    "category": "Main course",
    "price": 629,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-paneer-lazeez-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Paneer Lazeez · 450 grams",
    "category": "Main course",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-paneer-khurchan-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Paneer Khurchan · 450 grams",
    "category": "Main course",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-paneer-gotalo-with-crisp-spring-onion-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Paneer Gotalo With Crisp Spring Onion · 450 grams",
    "category": "Main course",
    "price": 649,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-nizami-subz-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Nizami Subz · 450 grams",
    "category": "Main course",
    "price": 579,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-desi-videsi-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Desi Videsi · 450 grams",
    "category": "Main course",
    "price": 599,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-smoky-veg-makhanwala-with-foxnuts-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Smoky Veg Makhanwala With Foxnuts · 450 grams",
    "category": "Main course",
    "price": 599,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-zaika-e-angara-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Zaika-E-Angara · 450 grams",
    "category": "Main course",
    "price": 599,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-veg-jaipuri-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Veg Jaipuri · 450 grams",
    "category": "Main course",
    "price": 549,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-handi-affairs-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Handi Affairs · 450 grams",
    "category": "Main course",
    "price": 549,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-amritsari-subz-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Amritsari Subz · 450 grams",
    "category": "Main course",
    "price": 569,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-dal-makhani-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Dal Makhani · 400 grams",
    "category": "Main course",
    "price": 549,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-dal-tadka-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Dal Tadka · 400 grams",
    "category": "Main course",
    "price": 459,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-dal-dhaba-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Dal Dhaba · 400 grams",
    "category": "Main course",
    "price": 469,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-double-tadka-dal-400-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Double Tadka Dal · 400 grams",
    "category": "Main course",
    "price": 499,
    "veg": true
  },
  {
    "id": "makeba-cg-main-course-cheese-butter-masala-450-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Butter Masala · 450 grams",
    "category": "Main course",
    "price": 699,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-plain-roti-50-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Plain Roti · 50 grams",
    "category": "Breads",
    "price": 119,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-butter-roti-60-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Butter Roti · 60 grams",
    "category": "Breads",
    "price": 129,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-plain-naan-80-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Plain Naan · 80 grams",
    "category": "Breads",
    "price": 159,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-butter-naan-90-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Butter Naan · 90 grams",
    "category": "Breads",
    "price": 179,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-lachha-paratha-90-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Lachha Paratha · 90 grams",
    "category": "Breads",
    "price": 189,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-hariyali-garlic-naan-100-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Hariyali Garlic Naan · 100 grams",
    "category": "Breads",
    "price": 229,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-garlic-naan-100-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Garlic Naan · 100 grams",
    "category": "Breads",
    "price": 219,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-makeba-special-naan-190-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Special Naan · 190 grams",
    "category": "Breads",
    "price": 340,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-cheese-garlic-naan-180-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Garlic Naan · 180 grams",
    "category": "Breads",
    "price": 339,
    "veg": true
  },
  {
    "id": "makeba-cg-breads-cheese-naan-180-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cheese Naan · 180 grams",
    "category": "Breads",
    "price": 289,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-sizzling-brownie-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Sizzling Brownie · 150 grams",
    "category": "Desserts",
    "price": 489,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-ice-cream-scoop-150-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Ice Cream Scoop · 150 ml",
    "category": "Desserts",
    "price": 269,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-lotus-biscoff-cheesecake-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Lotus Biscoff Cheesecake · 150 grams",
    "category": "Desserts",
    "price": 489,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-blueberry-cheesecake-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Blueberry Cheesecake · 150 grams",
    "category": "Desserts",
    "price": 469,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-chocolate-truffle-pastry-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Chocolate Truffle Pastry · 150 grams",
    "category": "Desserts",
    "price": 399,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-makeba-sundae-250-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Makeba Sundae · 250 grams",
    "category": "Desserts",
    "price": 449,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-nutella-sundae-150-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Nutella Sundae · 150 grams",
    "category": "Desserts",
    "price": 449,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-tiramisu-200-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tiramisu · 200 grams",
    "category": "Desserts",
    "price": 589,
    "veg": true
  },
  {
    "id": "makeba-cg-desserts-burnt-basque-chocolate-cheesecake-with-cherry-compote-120-grams",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Burnt Basque Chocolate Cheesecake With Cherry Compote · 120 grams",
    "category": "Desserts",
    "price": 629,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-cranberry-mojito-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cranberry Mojito (300 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-orange-mojito-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Orange Mojito (300 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-passion-fruit-mojito-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Passion Fruit Mojito (300 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-watermelon-mojito-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Watermelon Mojito (300 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-cranberry-apple-spritzer-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cranberry Apple Spritzer (300 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-blue-breeze-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Blue Breeze (320 ml)",
    "category": "Beverages",
    "price": 329,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-energy-booster-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Energy Booster (320 ml)",
    "category": "Beverages",
    "price": 489,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-blueberry-smash-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Blueberry Smash (340 ml)",
    "category": "Beverages",
    "price": 389,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-berries-cooler-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Berries Cooler (340 ml)",
    "category": "Beverages",
    "price": 329,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-chilli-guava-240-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Chilli Guava (240 ml)",
    "category": "Beverages",
    "price": 319,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-make-me-sangaria-220-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Make Me Sangaria (220 ml)",
    "category": "Beverages",
    "price": 339,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-tropical-cooler-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Tropical Cooler (320 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-ginger-cinnamon-apple-300-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Ginger Cinnamon Apple (300 ml)",
    "category": "Beverages",
    "price": 329,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-apt-240-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Apt (240 ml)",
    "category": "Beverages",
    "price": 309,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-orange-delight-240-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Orange Delight (240 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-watermelon-twist-240-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Watermelon Twist (240 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-flat-white-240-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Flat White (240 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-cortado-80-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cortado (80 ml)",
    "category": "Beverages",
    "price": 239,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-spanish-latte-240-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Spanish Latte (240 ml)",
    "category": "Beverages",
    "price": 329,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-cafe-latte-180-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Café Latte (180 ml)",
    "category": "Beverages",
    "price": 309,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-cafe-mocha-180-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Café Mocha (180 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-iced-mocha-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Iced Mocha (340 ml)",
    "category": "Beverages",
    "price": 349,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-iced-caramel-macchiato-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Iced Caramel Macchiato (340 ml)",
    "category": "Beverages",
    "price": 349,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-iced-vietnamese-180-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Iced Vietnamese (180 ml)",
    "category": "Beverages",
    "price": 349,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-iced-spanish-latte-240-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Iced Spanish Latte (240 ml)",
    "category": "Beverages",
    "price": 359,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-cold-coffee-bold-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cold Coffee Bold (340 ml)",
    "category": "Beverages",
    "price": 369,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-biscoff-cold-coffee-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Biscoff Cold Coffee (340 ml)",
    "category": "Beverages",
    "price": 479,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-mocha-cold-coffee-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Mocha Cold Coffee (340 ml)",
    "category": "Beverages",
    "price": 389,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-nutella-cold-coffee-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Nutella Cold Coffee (340 ml)",
    "category": "Beverages",
    "price": 389,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-cranberry-cold-brew-340-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Cranberry Cold Brew (340 ml)",
    "category": "Beverages",
    "price": 339,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-classic-hot-chocolate-180-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Classic Hot Chocolate (180 ml)",
    "category": "Beverages",
    "price": 349,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-belgian-hot-chocolate-180-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Belgian Hot Chocolate (180 ml)",
    "category": "Beverages",
    "price": 369,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-loko-signature-hot-chocolate-180-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Loko Signature Hot Chocolate (180 ml)",
    "category": "Beverages",
    "price": 399,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-vanilla-affogato-150-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Vanilla Affogato (150 ml)",
    "category": "Beverages",
    "price": 299,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-biscoff-affogato-150-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Biscoff Affogato (150 ml)",
    "category": "Beverages",
    "price": 349,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-pistachio-affogato-150-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Pistachio Affogato (150 ml)",
    "category": "Beverages",
    "price": 349,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-nutella-nut-shake-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Nutella Nut Shake (320 ml)",
    "category": "Beverages",
    "price": 369,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-biscoff-shake-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Biscoff Shake (320 ml)",
    "category": "Beverages",
    "price": 499,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-oreo-shake-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Oreo Shake (320 ml)",
    "category": "Beverages",
    "price": 359,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-kitkat-shake-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "KitKat Shake (320 ml)",
    "category": "Beverages",
    "price": 359,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-ferrero-rocher-shake-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Ferrero Rocher Shake (320 ml)",
    "category": "Beverages",
    "price": 479,
    "veg": true
  },
  {
    "id": "makeba-cg-beverages-peach-iced-tea-320-ml",
    "restaurantId": "makeba-cg",
    "restaurant": "The House of Makeba (CG Road)",
    "name": "Peach Iced Tea (320 ml)",
    "category": "Beverages",
    "price": 279,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-panki-chatni",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Panki Chatni",
    "category": "Traditional Specialities",
    "price": 305,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-oat-paneer-chilla",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Oat Paneer Chilla",
    "category": "Traditional Specialities",
    "price": 360,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-satpadi-roti-gatta-nu-shak",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Satpadi Roti - Gatta Nu Shak",
    "category": "Traditional Specialities",
    "price": 420,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-thalipith-pitla",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Thalipith - Pitla",
    "category": "Traditional Specialities",
    "price": 420,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-bedai-roti-shak-shrikhand",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Bedai Roti - Shak - Shrikhand",
    "category": "Traditional Specialities",
    "price": 530,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-chola-methi-dhokla-kadhi",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Chola Methi Dhokla - Kadhi",
    "category": "Traditional Specialities",
    "price": 325,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-patra",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Patra",
    "category": "Traditional Specialities",
    "price": 350,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-handvo",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Handvo",
    "category": "Traditional Specialities",
    "price": 325,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-roasted-papad",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Roasted Papad",
    "category": "Traditional Specialities",
    "price": 75,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-masala-papad",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Masala Papad",
    "category": "Traditional Specialities",
    "price": 95,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-fada-ni-khichdi",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Fada Ni Khichdi",
    "category": "Traditional Specialities",
    "price": 410,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-baked-masala-khichdi",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Baked Masala Khichdi",
    "category": "Traditional Specialities",
    "price": 410,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-mung-khichdi-kadhi",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Mung Khichdi - Kadhi",
    "category": "Traditional Specialities",
    "price": 410,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-dhan-shak-bhat",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Dhan Shak - Bhat",
    "category": "Traditional Specialities",
    "price": 410,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-sabudana-khichdi-kadhi",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Sabudana Khichdi - Kadhi",
    "category": "Traditional Specialities",
    "price": 320,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-dal-dhokli",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Dal Dhokli",
    "category": "Traditional Specialities",
    "price": 345,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-bajri-khichu",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Bajri Khichu",
    "category": "Traditional Specialities",
    "price": 300,
    "veg": true
  },
  {
    "id": "swati-traditional-specialities-makai-khichu",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Makai Khichu",
    "category": "Traditional Specialities",
    "price": 300,
    "veg": true
  },
  {
    "id": "swati-snacks-bhel-puri",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Bhel Puri",
    "category": "Snacks",
    "price": 220,
    "veg": true
  },
  {
    "id": "swati-snacks-sev-puri",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Sev Puri",
    "category": "Snacks",
    "price": 220,
    "veg": true
  },
  {
    "id": "swati-snacks-dahi-sev-puri",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Dahi Sev Puri",
    "category": "Snacks",
    "price": 245,
    "veg": true
  },
  {
    "id": "swati-snacks-dahi-batata-puri",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Dahi Batata Puri",
    "category": "Snacks",
    "price": 260,
    "veg": true
  },
  {
    "id": "swati-snacks-pani-puri",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Pani Puri",
    "category": "Snacks",
    "price": 240,
    "veg": true
  },
  {
    "id": "swati-snacks-ragda-patties",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Ragda Patties",
    "category": "Snacks",
    "price": 320,
    "veg": true
  },
  {
    "id": "swati-snacks-paneer-lifafa",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Paneer Lifafa",
    "category": "Snacks",
    "price": 365,
    "veg": true
  },
  {
    "id": "swati-snacks-falafel",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Falafel",
    "category": "Snacks",
    "price": 370,
    "veg": true
  },
  {
    "id": "swati-snacks-pizza-margherita",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Pizza Margherita",
    "category": "Snacks",
    "price": 520,
    "veg": true
  },
  {
    "id": "swati-snacks-pizza-supreme",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Pizza Supreme",
    "category": "Snacks",
    "price": 550,
    "veg": true
  },
  {
    "id": "swati-snacks-dosa",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Dosa",
    "category": "Snacks",
    "price": 245,
    "veg": true
  },
  {
    "id": "swati-snacks-mysore-dosa",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Mysore Dosa",
    "category": "Snacks",
    "price": 265,
    "veg": true
  },
  {
    "id": "swati-snacks-rava-dosa",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Rava Dosa",
    "category": "Snacks",
    "price": 270,
    "veg": true
  },
  {
    "id": "swati-snacks-rava-idli-sambhar",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Rava Idli Sambhar",
    "category": "Snacks",
    "price": 210,
    "veg": true
  },
  {
    "id": "swati-snacks-tomato-onion-uttapam",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Tomato Onion Uttapam",
    "category": "Snacks",
    "price": 295,
    "veg": true
  },
  {
    "id": "swati-snacks-dabeli",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Dabeli",
    "category": "Snacks",
    "price": 155,
    "veg": true
  },
  {
    "id": "swati-snacks-vada-pav",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Vada Pav",
    "category": "Snacks",
    "price": 155,
    "veg": true
  },
  {
    "id": "swati-snacks-pav-bhaji",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Pav Bhaji",
    "category": "Snacks",
    "price": 385,
    "veg": true
  },
  {
    "id": "swati-snacks-masala-pav",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Masala Pav",
    "category": "Snacks",
    "price": 400,
    "veg": true
  },
  {
    "id": "swati-beverages-sugarcane-juice",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Sugarcane Juice",
    "category": "Beverages",
    "price": 230,
    "veg": true
  },
  {
    "id": "swati-beverages-coconut-punch",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Coconut Punch",
    "category": "Beverages",
    "price": 260,
    "veg": true
  },
  {
    "id": "swati-beverages-sweet-lassi",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Sweet Lassi",
    "category": "Beverages",
    "price": 270,
    "veg": true
  },
  {
    "id": "swati-beverages-chaas",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Chaas",
    "category": "Beverages",
    "price": 215,
    "veg": true
  },
  {
    "id": "swati-beverages-limbu-pani",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Limbu Pani",
    "category": "Beverages",
    "price": 150,
    "veg": true
  },
  {
    "id": "swati-beverages-masala-tea",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Masala Tea",
    "category": "Beverages",
    "price": 175,
    "veg": true
  },
  {
    "id": "swati-beverages-filter-cold-coffee",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Filter Cold Coffee",
    "category": "Beverages",
    "price": 325,
    "veg": true
  },
  {
    "id": "swati-beverages-cold-coffee",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Cold Coffee",
    "category": "Beverages",
    "price": 265,
    "veg": true
  },
  {
    "id": "swati-beverages-cold-coffee-with-ice-cream",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Cold Coffee With Ice Cream",
    "category": "Beverages",
    "price": 300,
    "veg": true
  },
  {
    "id": "swati-beverages-bottled-water",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Bottled Water",
    "category": "Beverages",
    "price": 75,
    "veg": true
  },
  {
    "id": "swati-ice-creams-desserts-assorted-flavours",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Assorted Flavours",
    "category": "Ice Creams & Desserts",
    "price": 285,
    "veg": true
  },
  {
    "id": "swati-ice-creams-desserts-seasonal-flavours",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Seasonal Flavours",
    "category": "Ice Creams & Desserts",
    "price": 305,
    "veg": true
  },
  {
    "id": "swati-ice-creams-desserts-sukhdi",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Sukhdi",
    "category": "Ice Creams & Desserts",
    "price": 325,
    "veg": true
  },
  {
    "id": "swati-ice-creams-desserts-shrikhand",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Shrikhand",
    "category": "Ice Creams & Desserts",
    "price": 200,
    "veg": true
  },
  {
    "id": "swati-swati-s-lunch-lunch",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Lunch",
    "category": "Swati'S Lunch",
    "price": 730,
    "veg": true
  },
  {
    "id": "swati-swati-s-lunch-lunch-for-children",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Lunch For Children",
    "category": "Swati'S Lunch",
    "price": 470,
    "veg": true
  },
  {
    "id": "swati-swati-s-lunch-light-lunch",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Light Lunch",
    "category": "Swati'S Lunch",
    "price": 550,
    "veg": true
  },
  {
    "id": "swati-swati-s-lunch-lunch-box-take-away",
    "restaurantId": "swati",
    "restaurant": "Swati Snacks",
    "name": "Lunch Box Take-Away",
    "category": "Swati'S Lunch",
    "price": 485,
    "veg": true
  },
  {
    "id": "iscon-family-food-packs-premium-family-food-pack",
    "restaurantId": "iscon",
    "restaurant": "Iscon Thal",
    "name": "Premium family food pack",
    "category": "Family food packs",
    "price": 1299,
    "veg": true
  },
  {
    "id": "iscon-family-food-packs-mini-family-food-pack",
    "restaurantId": "iscon",
    "restaurant": "Iscon Thal",
    "name": "Mini family food pack",
    "category": "Family food packs",
    "price": 749,
    "veg": true
  },
  {
    "id": "blue-oven-pizzas-1889",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "1889",
    "category": "Pizzas",
    "price": 460,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-burrata-bomb",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Burrata Bomb",
    "category": "Pizzas",
    "price": 560,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-four-cheese",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Four Cheese",
    "category": "Pizzas",
    "price": 540,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-hot-boi",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Hot Boi",
    "category": "Pizzas",
    "price": 540,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-angry",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Angry",
    "category": "Pizzas",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-el-loco",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "El Loco",
    "category": "Pizzas",
    "price": 540,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-supreme",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Supreme",
    "category": "Pizzas",
    "price": 520,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-veggie-overload",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Veggie Overload",
    "category": "Pizzas",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-indian-masala",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Indian Masala",
    "category": "Pizzas",
    "price": 480,
    "veg": null
  },
  {
    "id": "blue-oven-pizzas-truffle-d",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Truffle'd",
    "category": "Pizzas",
    "price": 540,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-aglio-olio",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Aglio Olio",
    "category": "Pastas",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-pink",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Pink",
    "category": "Pastas",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-arrabbiata",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Arrabbiata",
    "category": "Pastas",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-pesto",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Pesto",
    "category": "Pastas",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-alfredo",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Alfredo",
    "category": "Pastas",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-four-cheese-ravioli",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Four Cheese Ravioli",
    "category": "Pastas",
    "price": 540,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-spicy-rosa-rigatoni",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Spicy Rosa Rigatoni",
    "category": "Pastas",
    "price": 540,
    "veg": null
  },
  {
    "id": "blue-oven-pastas-burnt-lasagna",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Burnt Lasagna",
    "category": "Pastas",
    "price": 540,
    "veg": null
  },
  {
    "id": "blue-oven-bowls-mains-burrito-bowl",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Burrito Bowl",
    "category": "Bowls & mains",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-bowls-mains-harissa-bowl",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Harissa Bowl",
    "category": "Bowls & mains",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-bowls-mains-enchiladas",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Enchiladas",
    "category": "Bowls & mains",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-bowls-mains-creamy-chipotle-bowl",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Creamy Chipotle Bowl",
    "category": "Bowls & mains",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-salads-santa-fe-crunch-salad",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Santa Fe Crunch Salad",
    "category": "Salads",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-salads-greek-salad",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Greek Salad",
    "category": "Salads",
    "price": 490,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-tear-share-garlic-bread",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Tear & Share Garlic Bread",
    "category": "Appetizers",
    "price": 280,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-dough-balls",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Dough Balls",
    "category": "Appetizers",
    "price": 340,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-fresh-dough-sandwich",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Fresh Dough Sandwich",
    "category": "Appetizers",
    "price": 380,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-falafel-pita-pockets",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Falafel Pita Pockets",
    "category": "Appetizers",
    "price": 380,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-hummus-warm-pita",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Hummus & Warm Pita",
    "category": "Appetizers",
    "price": 320,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-nachos",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Nachos",
    "category": "Appetizers",
    "price": 380,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-avo-toast",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Avo Toast",
    "category": "Appetizers",
    "price": 340,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-bang-bang-cauliflower",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Bang Bang Cauliflower",
    "category": "Appetizers",
    "price": 360,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-fries",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Fries",
    "category": "Appetizers",
    "price": 290,
    "veg": null
  },
  {
    "id": "blue-oven-appetizers-paneer-shakshuka",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Paneer Shakshuka",
    "category": "Appetizers",
    "price": 380,
    "veg": null
  },
  {
    "id": "blue-oven-desserts-cheesecake",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Cheesecake",
    "category": "Desserts",
    "price": 340,
    "veg": null
  },
  {
    "id": "blue-oven-desserts-tiramisu-eggless",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Tiramisu (eggless)",
    "category": "Desserts",
    "price": 380,
    "veg": null
  },
  {
    "id": "blue-oven-desserts-chocolate-basque",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Chocolate Basque",
    "category": "Desserts",
    "price": 380,
    "veg": null
  },
  {
    "id": "blue-oven-desserts-strawberry-mascarpone-cloud",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Strawberry Mascarpone Cloud",
    "category": "Desserts",
    "price": 380,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-iced-cranberry-espresso",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Iced Cranberry & Espresso",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-vietnamese-coffee",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Vietnamese Coffee",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-chocolate",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Chocolate",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-dirty-cloud",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Dirty Cloud",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-tiramisu-iced-latte",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Tiramisu Iced Latte",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-mango-strawberry-cloud",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Mango Strawberry Cloud",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-strawberry-matcha",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Strawberry Matcha",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-peach-cold-brew",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Peach Cold Brew",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-frostie",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Frostie",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-after-five",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "After Five",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-signatures-coconut-cloud-coffee",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Coconut Cloud Coffee",
    "category": "Coffee signatures",
    "price": 230,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-espresso",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Espresso",
    "category": "Coffee classics",
    "price": 120,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-iced-americano",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Iced Americano",
    "category": "Coffee classics",
    "price": 160,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-masala-chai",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Masala Chai",
    "category": "Coffee classics",
    "price": 150,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-cortado",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Cortado",
    "category": "Coffee classics",
    "price": 150,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-jasmine-green-tea",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Jasmine Green Tea",
    "category": "Coffee classics",
    "price": 180,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-cappuccino",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Cappuccino",
    "category": "Coffee classics",
    "price": 210,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-latte",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Latte",
    "category": "Coffee classics",
    "price": 220,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-mocha",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Mocha",
    "category": "Coffee classics",
    "price": 220,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-nutella-shake",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Nutella Shake",
    "category": "Coffee classics",
    "price": 240,
    "veg": null
  },
  {
    "id": "blue-oven-coffee-classics-classic-cold-coffee",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Classic Cold Coffee",
    "category": "Coffee classics",
    "price": 240,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-homemade-lemonade",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Homemade Lemonade",
    "category": "Mocktails",
    "price": 190,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-mojito",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Mojito",
    "category": "Mocktails",
    "price": 190,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-blueberry-mint-sparkler",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Blueberry Mint Sparkler",
    "category": "Mocktails",
    "price": 220,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-frozen-strawberry-margherita",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Frozen Strawberry Margherita",
    "category": "Mocktails",
    "price": 220,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-lemon-iced-tea",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Lemon Iced Tea",
    "category": "Mocktails",
    "price": 190,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-masala-thums-up",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Masala Thums Up",
    "category": "Mocktails",
    "price": 190,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-white-peach-cloud",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "White Peach Cloud",
    "category": "Mocktails",
    "price": 240,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-slow-burn",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Slow Burn",
    "category": "Mocktails",
    "price": 220,
    "veg": null
  },
  {
    "id": "blue-oven-mocktails-smoked-orange",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Smoked Orange",
    "category": "Mocktails",
    "price": 220,
    "veg": null
  },
  {
    "id": "blue-oven-soft-drinks-water-soft-drink",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Soft Drink",
    "category": "Soft drinks & water",
    "price": 85,
    "veg": null
  },
  {
    "id": "blue-oven-soft-drinks-water-mineral-water",
    "restaurantId": "blue-oven",
    "restaurant": "The Blue Oven",
    "name": "Mineral Water",
    "category": "Soft drinks & water",
    "price": 30,
    "veg": null
  }
];
/* Public Pages fallback for evaluation only: no backend, no real orders. */
(function(){
"use strict";
const key="tadaa-demo-orders-v1",cities=["Ahmedabad"];
const transitions={placed:["accepted","cancelled"],accepted:["preparing","cancelled"],preparing:["ready"],ready:["completed"],completed:[],cancelled:[]};
function read(){try{const data=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(data)?data:[]}catch{return []}}
function write(orders){try{localStorage.setItem(key,JSON.stringify(orders));}catch{throw new Error("Local storage is unavailable. Enable it to save demo orders.")}}
window.tadaaDemoApi=async function(path,opts={}){
 if(path==="/menu")return {restaurants:DEMO_RESTAURANTS,menu:DEMO_MENU,cities,demo:true};
 const rows=read();
 if(path==="/orders"&&opts.method!=="POST")return {orders:rows,demo:true};
 const b=JSON.parse(opts.body||"{}");
 if(path==="/orders"&&opts.method==="POST"){
   const prior=rows.find(o=>o.request_id===b.request_id);if(prior)return {order:prior,demo:true};
   if(!cities.includes(b.city)||!["delivery","pickup"].includes(b.fulfillment)||!Array.isArray(b.items)||!b.items.length||b.items.length>20)throw new Error("Invalid basket.");
   let restaurantId;const used=new Set(),lines=b.items.map(x=>{const dish=DEMO_MENU.find(d=>d.id===x.id);if(!dish||used.has(x.id)||!Number.isInteger(x.qty)||x.qty<1||x.qty>10)throw new Error("Invalid item.");if(restaurantId&&restaurantId!==dish.restaurantId)throw new Error("Choose one restaurant per basket.");restaurantId=dish.restaurantId;used.add(x.id);return {id:dish.id,name:dish.name,restaurant:dish.restaurant,price:dish.price,qty:x.qty}});
   const subtotal=lines.reduce((a,x)=>a+x.price*x.qty,0),fee=b.fulfillment==="delivery"?35:0,now=new Date().toISOString();
   const o={id:crypto.randomUUID(),request_id:b.request_id,city:b.city,fulfillment:b.fulfillment,lines,subtotal,delivery_fee:fee,total:subtotal+fee,status:"placed",created_at:now,updated_at:now};
   write([o,...rows].slice(0,100));return {order:o,demo:true};
 }
 if(path==="/orders/status"&&opts.method==="POST"){const o=rows.find(x=>x.id===b.id);if(!o||!transitions[o.status]?.includes(b.status))throw new Error("Invalid status change.");o.status=b.status;o.updated_at=new Date().toISOString();write(rows);return {order:o,demo:true}}
 throw new Error("Demo route not found.");
};
})();
