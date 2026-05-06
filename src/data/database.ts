//Types
export type ProductCategory = {
  id: number;
  name: string;
  image: string;
}

export type Blog = {
  id: number;
  title: string;
  description: string;
  imgLink: string;
  bodyLink: string;
}

export type Product = {
  name: string;
  price: number;
  images: string[];
  description: string;
  category?: number;
}

export type CartItem = {
  product: Product;
  quantity: number;
}

//Data
export const categories: ProductCategory[] =[
  {id: 1, name: "French", image: "/imgs/french1.webp"},
  {id: 2, name: "Arabic", image: "/imgs/yara_lattafa.jpg"},
  {id: 3, name: "Unboxed", image: "/imgs/TFO (3).webp"}
]

export const blogs: Blog[] = [
  {id: 1, title: "", imgLink: "#", description: "", bodyLink: ""},
  {id: 2, title: "", imgLink: "#", description: "", bodyLink: ""},
  {id: 3, title: "", imgLink: "#", description: "", bodyLink: ""}
]


export const products: Product[] = [
  {
    name: "Afnan Supremacy - Not Only Intense Extrait de Parfum 150ml",
    price: 90000,
    description:
      "Top note: Apple, Pineapple, Bergamot Heart: Birch, Rose, Patchouli Base: Musk, Ambergris, Vanilla",
    images: [
      "/imgs/afnan_s (1).webp",
      "/imgs/afnan_s (3).webp",
      "/imgs/afnan_s (4).webp",
      "/imgs/afnan_s (5).webp"
    ]
  },
  {
    name: "Club de Nuit Limited Edition",
    price: 160000,
    description:
      "Dark and Addictive - Top: Lemon • Pineapple • Bergamot Heart: Birch • Jasmine • Rose Base: Musk • Ambergris • Vanilla Make a statement",
    images: ["/imgs/armaf (2).webp", "/imgs/armaf (1).webp", "/imgs/armaf (3).webp"]
  },
  {
    name: "Azzaro The Most Wanted Parfum 100ml",
    price: 200000,
    description:
      "Bold, charismatic, confident. Perfect for Night-out, date-night. | Top Note: Cardamom Heart Note: Toffee | Base Note: Amberwood",
    images: ["/imgs/Azzaro (1).webp", "/imgs/Azzaro (2).webp"]
  },
  {
    name: "Christian Dior J’adore (Edp 100ml)",
    price: 210000,
    description:
      "Graceful, luminous, and confidently feminine. | Fragrance Notes: Top: Ylang-ylang Heart: Damask Rose, Jasmine Sambac | Base: Warm Woods, Musk",
    images: ["/imgs/CD (2).webp", "/imgs/CD (1).webp", "/imgs/CD (3).webp"]
  },
  {
    name: "Dior Sauvage (Edp 100ml)",
    price: 289000,
    description:
      "Raw, magnetic, and unapologetically masculine. | Fragrance Notes: Top: Calabrian Bergamot|Heart: Sichuan Pepper, Lavender Base: Ambroxan, Cedarwood, Labdanum",
    images: [
      "/imgs/CDS1.webp",
      "/imgs/CDS2.webp",
      "/imgs/CDS3.webp",
      "/imgs/CDS5.webp"
    ]
  },
  {
    name: "Creed Aventus (Edp 100ml)",
    price: 645000,
    description:
      "Bold, legendary, and made for those who command greatness.fragrance Notes:Top: Pineapple, Blackcurrant, Apple, BergamotHeart: Birch, Jasmine, Patchouli, RoseBase: Oakmoss, Musk, Ambergris, Vanilla",
    images: ["/imgs/CA1.webp", "/imgs/CA2.webp"]
  },
  {
    name: "Elizabeth Arden Red Door (Edp 100ml)",
    price: 80000,
    description:
      "Classic, elegant, and unmistakably feminine. | Fragrance Notes: Top: Freesia, Lily of the Valley, Wild Violets | Heart: Red Rose, Moroccan Orange Flower, Jasmine, Ylang-Ylang | Base: Honey, Sandalwood, Oakmoss",
    images: ["/imgs/EARED1.webp", "/imgs/EARED2.webp"]
  },
  {
    name: "Giorgio Armani Acqua di Giò Profumo (parfum, 125ml )",
    price: 320000,
    description:
      "Deep, refined, and irresistibly fresh with a dark edge. | Fragrance Notes: Top: Bergamot, Marine Notes Heart: Geranium, Sage, Rosemary Base: Patchouli, Incense",
    images: ["/imgs/GIO3.webp", "/imgs/GIO1.webp", "/imgs/GIO2.webp", "/imgs/GIO4.webp"]
  },
  {
    name: "Giorgio Armani Acqua di Giò Absolu (Parfum 125ml)",
    price: 315000,
    description:
      "Sensual, modern, and effortlessly sophisticated. | Fragrance Notes: Top: Bergamot, Grapefruit, Sea Notes Heart: Lavender, Geranium, Rosemary Base: Tonka Bean, Patchouli, Woody Notes",
    images: ["/imgs/GIOA1.webp", "/imgs/GIOA2.webp", "/imgs/CD (3).webp"]
  },
  {
    name: "Gucci Bloom (Edp) 100ml",
    price: 200000,
    description:
      "For the woman who blossoms unapologetically. | Fragrance Notes: Top: Rangoon Creeper Heart: Jasmine Bud, Tuberose Base: Orris Root",
    images: ["/imgs/GB1.webp", "/imgs/GB2.webp", "/imgs/GB3.webp"]
  },
  {
    name: "Gucci guilty (Edp) 90ml",
    price: 250000,
    description:
      "Bold, magnetic and Oriental | Fragrance Notes: Top: Pink Pepper, Mandarin Heart: Lilac, Geranium, Peach Base: Amber, Patchouli",
    images: ["/imgs/GG1.webp", "/imgs/GG2.webp", "/imgs/GG3.webp", "/imgs/GG4.webp"]
  },
  {
    name: "Gucci Intense Oud",
    price: 250000,
    description:
      "For the mysterious soul drawn to depth, smoke, and sensual luxury. | Fragrance Notes: Top: Incense, Pear Heart: Orange Blossom, Rose Base: Oud, Leather, Amber, Patchouli",
    images: ["/imgs/GI1.webp", "/imgs/GI2.webp"]
  },
  {
    name: "ANGEL mugler EDP 100ml",
    price: 210000,
    description:
      "A groundbreaking gourmand fragrance that redefined femininity. Angel is sweet yet dark, playful yet powerful | Fragrance Notes: Top: Bergamot Heart: Praline, Red Berries Base: Patchouli, Vanilla",
    images: ["/imgs/AM4.webp", "/imgs/AM2.webp", "/imgs/AM3.webp", "/imgs/AM1.webp"]
  },
  {
    name: "Parfum de marly - Layton Royal essence (EDP)",
    price: 380000,
    description:
      "For the man who carries quiet power and refined presence. | Fragrance Notes: Top: Apple, Bergamot Heart: Lavender, Violet Base: Vanilla, Cardamom, Sandalwood",
    images: ["/imgs/LP1.webp", "/imgs/LP2.webp", "/imgs/LP3.webp", "/imgs/LP4.webp"]
  },
  {
    name: "Stronger With You – Absolutely (Emporio Armani) (EDP 100ML)",
    price: 225000,
    description:
      "For the bold romantic who leads with warmth and charm. | Fragrance Notes: Top: Rum, Bergamot Heart: Lavender, Chestnut Base: Vanilla, Cedarwood",
    images: ["/imgs/SW1.webp", "/imgs/SW4.webp", "/imgs/SW2.webp", "/imgs/SW3.webp"]
  },
  {
    name: "Stronger With You – Intensely (Emporio Armani) (EDP 100ML)",
    price: 225000,
    description:
      "For the passionate soul with a love for spice and sensuality. | Fragrance Notes: Top: Pink Pepper, Juniper Heart: Toffee, Cinnamon Base: Vanilla, Suede, Amber",
    images: [
      "/imgs/GAintensely (1).webp",
      "/imgs/GAintensely (2).webp",
      "/imgs/GAintensely (3).webp",
      "/imgs/GAintensely (4).webp",
      "/imgs/GAintensely (5).webp"
    ]
  },
  {
    name: "Tom Ford – Tobacco Vanille (EDP) 100ML",
    price: 750000,
    description:
      "Classic luxury. Deep indulgence. | Fragrance Notes: Top: Tobacco Leaf, Spices Heart: Tonka Bean, Vanilla, Cocoa Base: Dried Fruits, Woody Notes",
    images: ["/imgs/TB (4).webp", "/imgs/TB (1).webp"]
  },
  {
    name: "Tom Ford – Ombré Leather (Parfum) 100ml",
    price: 400000,
    description:
      "Untamed spirit. Smooth dominance. | Fragrance Notes: Top: Cardamom Heart: Jasmine Sambac, Leather Base: Patchouli, Amber, Moss",
    images: [
      "/imgs/TFO (3).webp",
      "/imgs/TFO (1).webp",
      "/imgs/TFO (2).webp",
      "/imgs/TFO (1).webp"
    ]
  },
  {
    name: "Tom Ford – Black Orchid (Edp) 100ml",
    price: 260000,
    description:
      "Dark. Opulent. Magnetic. | Fragrance Notes: Top: Truffle, Ylang-Ylang, Blackcurrant Heart: Black Orchid, Lotus Wood Base: Incense, Vetiver, Patchouli, Vanilla, Balsam",
    images: [
      "/imgs/ORCHID (2).webp",
      "/imgs/ORCHID (1).webp",
      "/imgs/ORCHID (4).webp"
    ]
  },
  {
    name: "Creed – Queen of Silk EDP (75ml )",
    price: 450000,
    description:
      "Delicate strength. Regal sensuality. | Fragrance Notes: Top: Saffron, Osmanthus, Magnolia Heart: Tuberose, Passion Fruit, Agarwood Base: Madagascar Vanilla, Myrrh, Ambroxan",
    images: ["/imgs/creed1.webp", "/imgs/creed1.webp"]
  },
  {
    name: "Thierry Mugler Alien EDP – 90ml",
    price: 22000,
    description:
      "The Mysterious Enchantressbold, an otherworldly scent that radiates feminine power and magnetic sensuality. Fragrance Notes: Top: Jasmine Sambac Heart: Cashmeran Wood Base: White Amber",
    images: [
      "/imgs/TM (2).webp",
      "/imgs/TM (1).webp",
      "/imgs/TM (5).webp",
      "/imgs/TM (4).webp"
    ]
  },
  {
    name: "Creed Green Irish Tweed EDP – 100ml",
    price: 720000,
    description:
      "The Classic Gentleman’s Stroll, A timeless scent that evokes the fresh countryside breeze and crisp tailored suits. Green Irish Tweed is the choice of the well-dressed man who blends tradition with charm. Fragrance Notes: Top: Lemon, Verbena, Peppermint Heart: Violet Leaves Base: Sandalwood, Iris, Ambergris",
    images: ["/imgs/GIT (1).webp", "/imgs/GIT (2).webp", "/imgs/GIT (1).webp"]
  },
  {
    name: "YSL Y Eau de Parfum",
    price: 180000,
    description:
      "For the driven visionary who commands attention. Fragrance Notes: Top: Bergamot, Ginger, Apple Heart: Sage, Geranium, Juniper Berries Base: Vetiver, Tonka Bean, AmberwoodBold, charismatic, confident. Perfect for Night-out, date-night. | Top Note: Cardamom Heart Note: Toffee | Base Note: Amberwood",
    images: [
      "/imgs/YSLD (2).webp",
      "/imgs/YSLD (1).webp"
    ]
  },
  {
    name: "Versace Blue Jeans",
    price: 90000,
    description:
      "For the laid-back rebel with a vintage soul.Blue Jeans is a classic throwback with youthful energy. Fragrance Notes: Top: Bergamot, Juniper, Anise, Basil Heart: Lavender, Jasmine, Rose, Sage Base: Vanilla, Amber, Sandalwood, Cedarwood",
    images: ["/imgs/BLUEJ (2).webp", "/imgs/BLUEJ (1).webp", "/imgs/BLUEJ (1).webp"]
  },
  {
    name: "YSL Libre Eau de Parfum 90ml",
    price: 175000,
    description:
      "For the bold woman who lives by her own rules, its freedom in a bottle Fragrance Notes: Top: Lavender, Mandarin Orange, Blackcurrant Heart: Jasmine, Orange Blossom Base: Vanilla, Cedarwood, Amberg",
    images: ["/imgs/libre1.webp", "/imgs/libre2.webp", "/imgs/libre3.webp"]
  },
  {
    name: "YSL MYSLF Eau de Parfum (90ml)",
    price: 210000,
    description:
      "MYSLF is a celebration of individuality, a clean, floral woody fragrance that evolves with you. Fragrance Notes: Top: Calabrian Bergamot Heart: Tunisian Orange Blossom Base: Ambrofix™, Patchouli",
    images: ["/imgs/myself3.webp", "/imgs/myself2.webp", "/imgs/myself.webp"]
  },
  {
    name: "Versace Eros (EDP)",
    price: 150000,
    description:
      "Eros is seductive and bold, inspired by Greek mythology’s god of love. It’s the perfect balance of freshness and sensuality. For the passionate man born to conquer. Fragrance Notes: Top: Mint, Green Apple, Lemon Heart: Tonka Bean, Geranium, Ambroxan Base: Vanilla, Vetiver, Oakmoss, Cedarwood",
    images: ["/imgs/VE.webp", "/imgs/VE.png"]
  },
  {
    name: "Viktor&Rolf Spicebomb Extreme EDP 90ml",
    price: 210000,
    description:
      "A bold, magnetic scent that fuses smoldering spices with smooth tobacco and warm vanilla. Intense, seductive, and built to make a statement. Fragrance Notes: Top: Grapefruit, Black Pepper Heart: Lavender, Cumin, Cinnamon Base: Tobacco, Vanilla, Amber",
    images: [
      "/imgs/Viktor&Rolf Spicebomb Extreme EDP 90ml  (1).webp",
      "/imgs/Viktor&Rolf Spicebomb Extreme EDP 90ml  (3).webp",
      "/imgs/spicebomb-extreme.webp"
    ]
  },
  {
    name: "Viktor&Rolf Spicebomb Infrared EDP 90ml",
    price: 190000,
    description:
      "Spicebomb Infrared ignites the senses with a surge of red spices and sensual warmth. Vibrant, daring, and irresistibly hot. Fragrance Notes: Top: Red Berries, Saffron Heart: Cinnamon, Red Pepper Base: Tobacco, Benzoin",
    images: [
      "/imgs/VRS-infrared-edp-m-90-mL (1).webp",
      "/imgs/VRS-infrared-edp-m-90-mL (2).webp",
      "/imgs/VRS-infrared-edp-m-90-mL (4).webp"
    ]
  },
  {
    name: "Viktor&Rolf Spicebomb Black Leather EDP 90ml",
    price: 190000,
    description:
      "A dark, luxurious take on the original—Black Leather blends smoky spices with rich leather and warm woods. Sophisticated, intense, and unapologetically bold. Fragrance Notes: Top: Bergamot, Grapefruit Heart: Cinnamon, Saffron, Paprika Base: Leather, Vetiver, Tobacco",
    images: [
      "/imgs/Viktor&Rolf Spicebomb Black Leather EDP 90ml (2).webp",
      "/imgs/Viktor&Rolf Spicebomb Black Leather EDP 90ml (1).webp",
      "/imgs/Viktor&Rolf Spicebomb Black Leather EDP 90ml (1).webp"
    ]
  },
  {
    name: "Terre d’Hermès – Hermès | 100ml | EDT",
    price: 120000,
    description:
      "An earthy, grounded fragrance with a spark of citrus fire. Terre d’Hermès is timeless, masculine, and refined. Top Notes: Orange, Grapefruit Heart Notes: Flint, Pepper, Geranium Base Notes: Vetiver, Cedar, Benzoin",
    images: [
      "/imgs/Terre d’Hermès Hermès  100ml  EDT.webp",
      "/imgs/Terre d’Hermès Hermès  100ml  EDT.webp"
    ]
  },
  {
    name: "Phantom – Paco Rabanne | 100ml | EDP",
    price: 195000,
    description:
      "A tech-driven scent with creamy lavender and futuristic citrus. Phantom is youthful, daring, and undeniably different. Top Notes: Lemon Zest, Lavender Heart Notes: Apple, Patchouli, Smoke Base Notes: Vanilla, VetiverFor the mysterious soul drawn to depth, smoke, and sensual luxury. | Fragrance Notes: Top: Incense, Pear Heart: Orange Blossom, Rose Base: Oud, Leather, Amber, Patchouli",
    images: ["/imgs/phantom.webp", "/imgs/phantom.webp"]
  },
  {
    name: "Invictus – Paco Rabanne | 100ml | EDP",
    price: 210000,
    description:
      "Fresh, bold, and built for the man who never backs down. Invictus is a clash of marine brightness and smoky woods that commands attention. Top Notes: Grapefruit, Marine Accord Heart Notes: Bay Leaf, Jasmine Base Notes: Guaiac Wood, Oakmoss, Ambergris",
    images: ["/imgs/invictus.webp", "/imgs/invictus.webp"]
  },
  {
    name: "Bad Boy – Carolina Herrera | 100ml | EDP",
    price: 160000,
    description:
      "A rebellious blend of spice and sweet warmth. Bad Boy strikes the perfect balance between danger and charm. Top Notes: Black Pepper, White Pepper, Bergamot Heart Notes: Cedarwood, Sage Base Notes: Tonka Bean, Cacao, Amberwood",
    images: ["/imgs/BadBoy.webp", "/imgs/BadBoy.webp"]
  },
  {
    name: "Bleu de Chanel – Chanel | 100ml | EDP",
    price: 230000,
    description:
      "Cool, clean, and endlessly confident. Bleu de Chanel is a modern classic that blends freshness with warm depth. Top Notes: Grapefruit, Lemon, Mint Heart Notes: Ginger, Nutmeg, Jasmine Base Notes: Sandalwood, Cedar, Incense, Vetiver",
    images: ["/imgs/Blue De Chanel.webp", "/imgs/Blue De Chanel.webp"]
  },
  {
    name: "Stronger With You – Intensely (Emporio Armani) (EDP 100ML)",
    price: 225000,
    description:
      "For the passionate soul with a love for spice and sensuality. | Fragrance Notes: Top: Pink Pepper, Juniper Heart: Toffee, Cinnamon Base: Vanilla, Suede, Amber",
    images: [
      "/imgs/GAintensely (1).webp",
      "/imgs/GAintensely (2).webp",
      "/imgs/GAintensely (3).webp",
      "/imgs/GAintensely (4).webp",
      "/imgs/GAintensely (5).webp"
    ]
  },
  {
    name: "Delina – Parfums de Marly | 75ml | EDP",
    price: 380000,
    description:
      "Feminine, flirty, and irresistibly luxurious. Delina is a velvety bouquet of rose with a juicy, spicy twist. Top Notes: Lychee, Rhubarb, Bergamot Heart Notes: Turkish Rose, Peony, Musk Base Notes: Vanilla, Cashmeran, Incense",
    images: ["/imgs/delina.webp", "/imgs/delinas.webp"]
  },
  {
    name: "L’Interdit – Givenchy | 80ml | EDP",
    price: 260000,
    description:
      "Dark elegance meets white florals in this daring composition. L’Interdit is bold, sensual, and utterly addictive. Top Notes: Pear, Bergamot Heart Notes: Tuberose, Orange Blossom, Jasmine Base Notes: Patchouli, Vetiver, Vanilla",
    images: ["/imgs/LAbsolu.webp", "/imgs/LAbsolu1.webp"]
  },
  {
    name: "Si – Giorgio Armani Passion | 100ml | EDP",
    price: 370000,
    description:
      "Chic and romantic with a whisper of mystery. Si is the scent of modern femininity — elegant, warm, and effortlessly sensual. Top Notes: Blackcurrant Nectar Heart Notes: Rose de Mai, Freesia Base Notes: Patchouli, Vanilla, Ambroxan",
    images: ["/imgs/sgap (1).webp", "/imgs/sgap (1).webp", "/imgs/sgap (2).webp"]
  },
  {
    name: "Black Opium – Yves Saint Laurent | 90ml",
    price: 255000,
    description:
      "Sweet, bold, and addictive like your favorite late-night secret. Black Opium is a shot of coffee wrapped in warm vanilla and florals. Top Notes: Pink Pepper, Orange Blossom, Pear Heart Notes: Coffee, Jasmine, Bitter Almond Base Notes: Vanilla, Patchouli, Cedarwood",
    images: ["/imgs/BOpium.webp", "/imgs/BOpium1.webp"]
  },
  {
    name: "Good Girl – Carolina Herrera | 80ml | EDP",
    price: 255000,
    description:
      "Bold and glamorous with a dual personality. Good Girl is sweet elegance wrapped in seductive darkness. Top Notes: Almond, Coffee Heart Notes: Jasmine Sambac, Tuberose Base Notes: Tonka Bean, Cocoa, Vanilla",
    images: ["/imgs/goodgirl.webp", "/imgs/goodgirl.webp"]
  },
  {
    name: "Miss Dior – Dior | 100ml | EDP",
    price: 360000,
    description:
      "Romantic, radiant, and full of charm. Miss Dior is a blooming floral with a soft, elegant trail. Top Notes: Blood Orange, Mandarin, Bergamot Heart Notes: Grasse Rose, Peony, Lily-of-the-Valley Base Notes: Musk, Tonka Bean, Vanilla",
    images: ["/imgs/missdior.webp", "/imgs/missdior.webp"]
  },
  {
    name: "Chanel No. 5 – Chanel | 50ml | EDP",
    price: 250000,
    description:
      "Timeless, iconic, and unmistakably feminine. Chanel No. 5 is a masterpiece of soft florals and powdery warmth. Top Notes: Aldehydes, Ylang-Ylang, Neroli Heart Notes: Jasmine, Rose, Iris Base Notes: Sandalwood, Vetiver, Vanilla",
    images: ["/imgs/coco5.webp", "/imgs/coco5.webp"]
  },
  {
    name: "Coco Mademoiselle – Chanel | 100ml | EDP",
    price: 475000,
    description:
      "Effortlessly chic and boldly feminine. Coco Mademoiselle is a fresh floral with an irresistible amber base. Top Notes: Orange, Bergamot, Grapefruit Heart Notes: Rose, Jasmine, Litchi Base Notes: Patchouli, Vetiver, Vanilla, White Musk",
    images: ["/imgs/cocom.webp", "/imgs/cocom.webp"]
  },
  {
    name: "Al Haramain Amber Oud Gold Edition",
    price: 155000,
    description:
      "A rich, golden blend of smoky oud and soft amber. Amber Oud is warmth, power, and luxury in one elegant bottle. Top Notes: Bergamot, Green Notes Heart Notes: Melon, Pineapple, Amber Base Notes: Vanilla, Musk, Woodsy Notes",
    images: ["/imgs/perfume (12).webp"]
  },
  {
    name: "9pm Afnan | 100ml | EDP",
    price: 50000,
    description:
      "Smooth and warm with a hint of mystery. 9pm blends spices and amber for a captivating evening scent. Top Notes: Bergamot, Lavender Heart Notes: Cinnamon, Rose Base Notes: Amber, Musk, Vanilla",
    images: ["/imgs/9PM.webp", "/imgs/9pm 1.webp"]
  },
  {
    name: "Nebras Lattafa | 100ml | EDP",
    price: 55000,
    description:
      "An enchanting fusion of sweet and woody notes. Nebras Lattafa offers a luxurious aroma that lasts all day. Top Notes: Bergamot, Orange Heart Notes: Jasmine, Cedarwood Base Notes: Musk, Amber, Oud",
    images: ["/imgs/perfume (14).webp"]
  },
  {
    name: "Bade’e Al Oud (Oud for Glory) Lattafa | 100ml ",
    price: 62000,
    description:
      "Rich oud and smoky incense wrapped in sweet spices. A regal and bold fragrance that commands respect. Top Notes: Spices, Saffron Heart Notes: Oud, Rose Base Notes: Amber, Musk, Vanilla",
    images: ["/imgs/Arabic perf 1.webp"]
  },
  {
    name: "Khamrah Lattafa | 100ml | EDP",
    price: 55000,
    description:
      "A warm blend of honeyed fruits and precious oud. Khamrah is a sweet yet smoky signature scent. Top Notes: Plum, Saffron Heart Notes: Oud, Amber Base Notes: Musk, Vanilla",
    images: ["/imgs/perfume (15).webp"]
  },
  {
    name: "Swiss Arabian – Shaghaf Oud | 100ml | EDP",
    price: 120000,
    description:
      "Opulent oud layered with spices and vanilla sweetness. Shaghaf Oud is a seductive, long-lasting masterpiece. Top Notes: Saffron, Raspberry Heart Notes: Agarwood (Oud), Patchouli Base Notes: Vanilla, Amber",
    images: [
      "/imgs/perfume (16).webp",
      "/imgs/swiss arabian.webp",
      "/imgs/swiss arabian.webp"
    ]
  },
  {
    name: "Zaffiro – Maison Alhambra | 100ml | EDP",
    price: 50000,
    description:
      "A rich leather and spice blend with floral undertones. Zaffiro is bold, sophisticated, and crafted for those who dare. Top Notes: Saffron, Black Pepper Heart Notes: Turkish Rose, Sage, Carnation Base Notes: Leather, Cypriol (Nagarmotha)",
    images: ["/imgs/zaffiro.webp", "/imgs/zaffiro 1.webp"]
  },
  {
    name: "Yara – Lattafa | 100ml | EDP",
    price: 45000,
    description:
      "A radiant floral burst with a warm, sensual base. Yara captures the essence of elegance and charm with every spray. Top Notes: Bergamot, Orange Blossom Heart Notes: Jasmine, Rose Base Notes: Musk, Amber, Vanilla",
    images: ["/imgs/yara.webp", "/imgs/yara 2.webp"]
  },
  {
    name: "Giorgio Armani Acqua di Giò Absolu (Parfum 125ml)",
    price: 315000,
    description:
      "Sensual, modern, and effortlessly sophisticated. | Fragrance Notes: Top: Bergamot, Grapefruit, Sea Notes Heart: Lavender, Geranium, Rosemary Base: Tonka Bean, Patchouli, Woody Notes",
    images: ["/imgs/GIOA1.webp", "/imgs/GIOA2.webp", "/imgs/CD (3).webp"]
  },
  {
    name: "Gucci Bloom (Edp) 100ml",
    price: 200000,
    description:
      "For the woman who blossoms unapologetically. | Fragrance Notes: Top: Rangoon Creeper Heart: Jasmine Bud, Tuberose Base: Orris Root",
    images: ["/imgs/GB1.webp", "/imgs/GB2.webp", "/imgs/GB3.webp"]
  },
  {
    name: "Gucci Guilty Unboxed",
    price: 110000,
    description: "UNBOXED",
    images: ["/imgs/GG unboxed.webp"]
  },
  {
    name: "Blu de Chanel",
    price: 160000,
    description:
      "Dark and Addictive - Top: Lemon • Pineapple • Bergamot Heart: Birch • Jasmine • Rose Base: Musk • Ambergris • Vanilla Make a statement",
    images: ["/imgs/blu de channel unboxed (1).webp"]
  },
  {
    name: "Tomford Ombré leather Unboxed",
    price: 900000,
    description: "UNBOXED",
    images: ["/imgs/unboxed (2).webp"]
  },
  {
    name: "Spicebomb Infared",
    price: 90000,
    description:
      "Graceful, luminous, and confidently feminine. | Fragrance Notes: Top: Ylang-ylang Heart: Damask Rose, Jasmine Sambac | Base: Warm Woods, Musk",
    images: ["/imgs/unboxed (3).webp"]
  },
  {
    name: "Dior Sauvage unboxed (Edp 100ml)",
    price: 110000,
    description:
      "Raw, magnetic, and unapologetically masculine. | Fragrance Notes: Top: Calabrian Bergamot|Heart: Sichuan Pepper, Lavender Base: Ambroxan, Cedarwood, Labdanum",
    images: [
      "/imgs/CDS1.webp",
      "/imgs/CDS2.webp",
      "/imgs/CDS3.webp",
      "/imgs/CDS5.webp"
    ]
  }
];
