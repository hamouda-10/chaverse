export type CropBox = [number, number, number, number, number, number];

export interface TeaIngredient {
  key: string;
  sheetIndex: number; // 0..17 in 6x3 sheet
  label: string;
}

export interface TeaSlideData {
  id: string;
  num: string;
  region: string;
  jp: string;
  kanji: string;
  title: string;
  menuTitle: string;
  tagline: string;
  description: string;
  pairingOfferId: string;
  pairingCallout: string;
  menuCaptionLine1: string;
  menuCaptionLine2: string;
  theme: 'light' | 'dark';
  plateUrl: string;
  bowlUrl: string;
  bowlBox: CropBox;
  ingredients: TeaIngredient[];
}

export type OfferCategory = 'all' | 'banquets' | 'dimsum' | 'sichuan' | 'hotpot';
export type DiningWindow = 'all' | 'lunch' | 'dinner' | 'weekend';

export interface ChineseOffer {
  id: string;
  title: string;
  subtitle: string;
  chineseName: string;
  category: Exclude<OfferCategory, 'all'>;
  categoryLabel: string;
  diningWindow: Exclude<DiningWindow, 'all'>;
  validHours: string;
  serves: string;
  spiceLevel: 'Mild' | 'Medium' | 'Fiery Sichuan' | 'Customizable';
  savingsLabel: string;
  regularPrice: string;
  offerPrice: string;
  voucherCode: string;
  imageUrl: string;
  description: string;
  includedDishes: string[];
  teaPairingNote: string;
  featured?: boolean;
}

export interface WeeklySpecial {
  day: string;
  title: string;
  detail: string;
  highlight: string;
  offerId: string;
}

export const ASSETS = {
  walkVideo:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261208_115443_f580f493-7fee-42ce-91e8-cfd200136740.mp4',
  walkPoster:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115308_ac215374-b8b4-4d19-8079-322427461560.png&w=1920&q=85',
  heroScene:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115323_13a1dac7-9035-4580-abb6-a770c958ba07.png&w=2400&q=85',
  plumCorner:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115617_0032bc3d-bd1c-4d83-aa64-6ba1b65f2b56.png&w=1344&q=85',
  ingredientSheet:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261208_115611_f651ea88-1d14-4ef3-8354-74d5f71655d1.png',
  inkBrushSource:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261208_115615_03bbd920-0609-4b82-a508-fa299f30aa00.png',
  chineseFood: {
    pekingDuck: '/src/assets/images/chinese_peking_duck_feast_1796761235326.jpg',
    dimSum: '/src/assets/images/chinese_dim_sum_platter_1796761235915.jpg',
    sichuanFeast: '/src/assets/images/chinese_sichuan_feast_1796761235313.jpg',
    wokKungPao: '/src/assets/images/chinese_wok_kung_pao_1796761237171.jpg',
    hotPot: '/src/assets/images/chinese_hotpot_table_1796761239165.jpg',
    cantoneseRoast: '/src/assets/images/chinese_cantonese_roast_1796761239443.jpg',
  },
} as const;

export const TEA_SLIDES: TeaSlideData[] = [
  {
    id: 'uji-matcha',
    num: '01',
    region: 'KANSAI · UJI',
    jp: '宇治抹茶',
    kanji: '抹茶',
    title: 'UJI MATCHA',
    menuTitle: 'MATCHA',
    tagline: 'Whisked Slow, Sipped Slower.',
    description:
      'From the misty hills of Uji, this matcha carries a centuries-old tradition, yielding a smooth, rich flavour and a quiet energy.',
    pairingOfferId: 'offer-dimsum-unlimited',
    pairingCallout: 'Paired Offer: Bamboo Dim Sum Feast — 2-for-1 Steamer Baskets',
    menuCaptionLine1: 'Vibrant, fresh and full of life.',
    menuCaptionLine2: 'A moment of pure clarity.',
    theme: 'light',
    plateUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115617_0032bc3d-bd1c-4d83-aa64-6ba1b65f2b56.png&w=1920&q=85',
    bowlUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_135932_9334e059-e226-46f9-b6df-240ce459e6b6.png&w=1600&q=85',
    bowlBox: [305, 340, 1435, 1372, 2048, 2048],
    ingredients: [
      { key: 'tencha', sheetIndex: 0, label: 'TENCHA LEAF' },
      { key: 'chasen', sheetIndex: 1, label: 'BAMBOO WHISK' },
      { key: 'nerikiri', sheetIndex: 2, label: 'WAGASHI' },
    ],
  },
  {
    id: 'kyoto-hojicha',
    num: '02',
    region: 'KANSAI · KYOTO',
    jp: '京都ほうじ茶',
    kanji: '焙茶',
    title: 'KYOTO HOJICHA',
    menuTitle: 'HOJICHA',
    tagline: 'Roasted Low, Poured Warm.',
    description:
      'Leaves and stems roasted over charcoal until they turn copper, for a toasty cup with almost no bitterness and a gentle, late-night calm.',
    pairingOfferId: 'offer-peking-duck',
    pairingCallout: 'Paired Offer: Imperial Peking Duck Banquet — Save 30%',
    menuCaptionLine1: 'Roasted, mellow and comforting.',
    menuCaptionLine2: 'A quiet end to the day.',
    theme: 'dark',
    plateUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115619_79a972dc-fde2-43c8-9f9c-558c859458cc.png&w=1920&q=85',
    bowlUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_141440_65fa08b3-0fb8-4486-94f4-40a56fad5d65.png&w=1600&q=85',
    bowlBox: [347, 489, 1332, 1217, 2048, 2048],
    ingredients: [
      { key: 'hoji-stems', sheetIndex: 3, label: 'ROASTED STEMS' },
      { key: 'chashaku', sheetIndex: 4, label: 'TEA SCOOP' },
      { key: 'monaka', sheetIndex: 5, label: 'MONAKA' },
    ],
  },
  {
    id: 'shizuoka-sencha',
    num: '03',
    region: 'CHŪBU · SHIZUOKA',
    jp: '静岡煎茶',
    kanji: '煎茶',
    title: 'SHIZUOKA SENCHA',
    menuTitle: 'SENCHA',
    tagline: 'Steamed Bright, Drunk Young.',
    description:
      'Steamed within hours of picking beneath Mount Fuji, these needle-thin leaves brew a clear golden cup, grassy, sweet and gently brisk.',
    pairingOfferId: 'offer-sichuan-spice',
    pairingCallout: 'Paired Offer: Fiery Sichuan Mapo & Dan Dan Feast — Save 25%',
    menuCaptionLine1: 'Bright, grassy and clean.',
    menuCaptionLine2: 'The everyday cup of Japan.',
    theme: 'dark',
    plateUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115623_c84f44c3-a80e-4744-9cd7-ae899b091fde.png&w=1920&q=85',
    bowlUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_141444_081ea6e4-476e-45da-a09a-f8e25b2242ff.png&w=1600&q=85',
    bowlBox: [363, 306, 1294, 1411, 2048, 2048],
    ingredients: [
      { key: 'sencha-leaves', sheetIndex: 6, label: 'SENCHA NEEDLES' },
      { key: 'yuzu', sheetIndex: 7, label: 'YUZU' },
      { key: 'kyusu', sheetIndex: 8, label: 'KYUSU POT' },
    ],
  },
  {
    id: 'tokyo-genmaicha',
    num: '04',
    region: 'KANTŌ · TOKYO',
    jp: '東京玄米茶',
    kanji: '玄米',
    title: 'TOKYO GENMAICHA',
    menuTitle: 'GENMAICHA',
    tagline: 'Toasted Rice, Easy Comfort.',
    description:
      "Green tea folded with fire-toasted brown rice, a few grains popped open, for a nutty, honest cup that once kept tea within everyone's reach.",
    pairingOfferId: 'offer-wok-kungpao',
    pairingCallout: 'Paired Offer: Wok-Seared Kung Pao & Jasmine Combo — Save 35%',
    menuCaptionLine1: 'Nutty, toasty and warm.',
    menuCaptionLine2: 'Comfort in every sip.',
    theme: 'light',
    plateUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115745_7daad0b5-1b1a-4f16-a5c5-9a7f4aea758e.png&w=1920&q=85',
    bowlUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_141450_e1ab6a79-6397-4898-bab8-f33e921cdf7a.png&w=1600&q=85',
    bowlBox: [234, 320, 1562, 1419, 2048, 2048],
    ingredients: [
      { key: 'genmai', sheetIndex: 9, label: 'TOASTED RICE' },
      { key: 'senbei', sheetIndex: 10, label: 'SENBEI' },
      { key: 'tea-sprig', sheetIndex: 11, label: 'TEA LEAF' },
    ],
  },
  {
    id: 'nara-sakura-yu',
    num: '05',
    region: 'KINKI · NARA',
    jp: '奈良桜湯',
    kanji: '桜湯',
    title: 'NARA SAKURA-YU',
    menuTitle: 'SAKURA-YU',
    tagline: 'Spring, Steeped in a Cup.',
    description:
      'Salted cherry blossoms unfurl in hot water, a pale pink cup poured at weddings and spring gatherings, floral, soft and lightly savoury.',
    pairingOfferId: 'offer-xlb-trio',
    pairingCallout: 'Paired Offer: Xiao Long Bao & Blossom Lunch Set — Save 28%',
    menuCaptionLine1: 'Floral, soft and lightly salted.',
    menuCaptionLine2: 'Spring held in both hands.',
    theme: 'light',
    plateUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115631_14bec101-ae27-4c7c-a81e-dff7a3c31744.png&w=1920&q=85',
    bowlUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_141457_701d0955-d177-4870-9d48-45f866849252.png&w=1600&q=85',
    bowlBox: [238, 325, 1556, 1429, 2048, 2048],
    ingredients: [
      { key: 'salted-sakura', sheetIndex: 12, label: 'SALTED SAKURA' },
      { key: 'sakura-branch', sheetIndex: 13, label: 'CHERRY BRANCH' },
      { key: 'sakura-mochi', sheetIndex: 14, label: 'SAKURA MOCHI' },
    ],
  },
  {
    id: 'kagoshima-kuro',
    num: '06',
    region: 'KYŪSHŪ · KAGOSHIMA',
    jp: '鹿児島黒茶',
    kanji: '黒茶',
    title: 'KAGOSHIMA KURO',
    menuTitle: 'KURO',
    tagline: 'Dark Roast, Gold Finish.',
    description:
      'A deep, smoky roast from the volcanic south, served in black raku and finished with a fleck of gold, bold enough for the longest night.',
    pairingOfferId: 'offer-dual-hotpot',
    pairingCallout: 'Paired Offer: Yin-Yang Brass Hot Pot for Two — Save 32%',
    menuCaptionLine1: 'Smoky, deep and bold.',
    menuCaptionLine2: 'A slow cup for the long night.',
    theme: 'dark',
    plateUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_115637_edeecd9a-2a3a-4ee8-b7f5-69e694496ae1.png&w=1920&q=85',
    bowlUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261208_141503_92f8a44a-7883-4404-94a7-c11e7704f00e.png&w=1600&q=85',
    bowlBox: [273, 356, 1497, 1345, 2048, 2048],
    ingredients: [
      { key: 'kuro-leaves', sheetIndex: 15, label: 'DARK ROAST' },
      { key: 'kuromame', sheetIndex: 16, label: 'KUROMAME' },
      { key: 'gold-leaf', sheetIndex: 17, label: 'GOLD LEAF' },
    ],
  },
];

export const OFFER_CATEGORIES: { id: OfferCategory; label: string }[] = [
  { id: 'all', label: 'All Offers' },
  { id: 'banquets', label: 'Imperial Banquets' },
  { id: 'dimsum', label: 'Dim Sum & Steamer' },
  { id: 'sichuan', label: 'Sichuan & Wok' },
  { id: 'hotpot', label: 'Hot Pot & Roasts' },
];

export const DINING_WINDOWS: { id: DiningWindow; label: string }[] = [
  { id: 'all', label: 'All Dining Hours' },
  { id: 'lunch', label: 'Weekday Lunch' },
  { id: 'dinner', label: 'Evening Feasts' },
  { id: 'weekend', label: 'Weekend Sharing' },
];

export const CHINESE_OFFERS: ChineseOffer[] = [
  {
    id: 'offer-peking-duck',
    title: 'Imperial Peking Duck Banquet',
    subtitle: 'Whole wood-fired Beijing duck carved tableside with handmade mandarin pancakes',
    chineseName: '北京烤鸭全席',
    category: 'banquets',
    categoryLabel: 'Imperial Banquets',
    diningWindow: 'dinner',
    validHours: 'Daily · 5:00 PM – 11:00 PM',
    serves: 'Serves 4 Guests',
    spiceLevel: 'Mild',
    savingsLabel: 'Save 30%',
    regularPrice: '$128',
    offerPrice: '$89',
    voucherCode: 'DUCK30',
    imageUrl: ASSETS.chineseFood.pekingDuck,
    description:
      'Air-dried for 48 hours and roasted over fruitwood until the skin turns lacquered mahogany. Carved tableside in two courses with bamboo-steamed pancakes, sweet bean hoisin, cucumber, scallions, and a complimentary pot of Kyoto Hojicha.',
    includedDishes: [
      'Whole Crispy Lacquered Peking Duck (Carved Tableside)',
      '24 Steamed Mandarin Pancakes in Bamboo Steamer',
      'House-Aged Hoisin, Julienne Scallions & Persian Cucumber',
      'Wok-Fried Duck Fried Rice with Golden Garlic',
      'Complimentary Pot of Roasted Kyoto Hojicha Tea',
    ],
    teaPairingNote: 'Best paired with Kyoto Hojicha to balance the rich roasted glaze.',
    featured: true,
  },
  {
    id: 'offer-dimsum-unlimited',
    title: 'Grand Bamboo Dim Sum Tower',
    subtitle: 'Six steaming Cantonese baskets with soup dumplings, shrimp har gow, and BBQ buns',
    chineseName: '广式点心盛宴',
    category: 'dimsum',
    categoryLabel: 'Dim Sum & Steamer',
    diningWindow: 'lunch',
    validHours: 'Mon – Fri · 12:00 PM – 4:00 PM',
    serves: 'Serves 2–3 Guests',
    spiceLevel: 'Mild',
    savingsLabel: '2-for-1 Baskets',
    regularPrice: '$64',
    offerPrice: '$39',
    voucherCode: 'DIMSUM241',
    imageUrl: ASSETS.chineseFood.dimSum,
    description:
      'Hand-pleated every morning by our Cantonese dim sum chefs. Enjoy six stacked bamboo steamers delivered piping hot with black Zhenjiang vinegar, ginger threads, and house chili crisp oil.',
    includedDishes: [
      '8 Pork & Broth Xiao Long Bao Soup Dumplings',
      '6 Crystal Prawn Har Gow Dumplings',
      '6 Pork & Tobiko Roe Golden Siu Mai',
      '4 Fluffy Honey-Glazed Char Siu Bao Buns',
      'Bottomless Jasmine or Uji Matcha Tea Service',
    ],
    teaPairingNote: 'Includes complimentary bottomless tea refills throughout lunch.',
    featured: true,
  },
  {
    id: 'offer-sichuan-spice',
    title: 'Chengdu Mala & Dan Dan Feast',
    subtitle: 'Authentic Sichuan Mapo Tofu, hand-pulled Dan Dan noodles, and Chongqing chili chicken',
    chineseName: '川味麻辣双拼',
    category: 'sichuan',
    categoryLabel: 'Sichuan & Wok',
    diningWindow: 'dinner',
    validHours: 'Daily · 4:00 PM – 11:00 PM',
    serves: 'Serves 2–3 Guests',
    spiceLevel: 'Fiery Sichuan',
    savingsLabel: 'Save 25%',
    regularPrice: '$72',
    offerPrice: '$54',
    voucherCode: 'MALA25',
    imageUrl: ASSETS.chineseFood.sichuanFeast,
    description:
      'Crafted with Pixian fermented broad bean paste and numbing Hanyuan Sichuan peppercorns. A bold three-dish sharing spread for lovers of authentic Chengdu heat.',
    includedDishes: [
      'Clay-Pot Silken Mapo Tofu with Toasted Peppercorns',
      '2 Bowls of Hand-Pulled Dan Dan Noodles & Crushed Peanuts',
      'Chongqing Crispy La Zi Ji Chili Chicken',
      'Chilled Smashed Cucumber Salad with Black Vinegar',
      'Two Cups of Brisk Shizuoka Sencha to Cool the Palate',
    ],
    teaPairingNote: 'Adjust spice from gentle warmth to full Chengdu numbing mala.',
    featured: true,
  },
  {
    id: 'offer-dual-hotpot',
    title: 'Yin-Yang Brass Hot Pot for Two',
    subtitle: 'Simmering dual-broth mala & herbal mushroom hot pot with marbled beef and market greens',
    chineseName: '鸳鸯铜锅火锅',
    category: 'hotpot',
    categoryLabel: 'Hot Pot & Roasts',
    diningWindow: 'weekend',
    validHours: 'Fri – Sun · 12:00 PM – 11:30 PM',
    serves: 'Serves 2 Guests',
    spiceLevel: 'Customizable',
    savingsLabel: 'Save 32%',
    regularPrice: '$98',
    offerPrice: '$66',
    voucherCode: 'HOTPOT32',
    imageUrl: ASSETS.chineseFood.hotPot,
    description:
      'Gather around a hammered brass yin-yang pot simmering with 12-hour herbal mushroom bone broth on one side and aromatic Sichuan tallow mala broth on the other, complete with our custom dipping sauce bar.',
    includedDishes: [
      'Dual Broth: Sichuan Mala Chili & Goji Herbal Mushroom',
      'Hand-Sliced Marbled Ribeye Beef Platter (300g)',
      'Fresh Enoki Mushrooms, Lotus Root & Baby Bok Choy',
      'Silken Tofu, Handmade Shrimp Paste & Glass Noodles',
      'Unlimited Sesame, Garlic & Chili Oil Dipping Station',
    ],
    teaPairingNote: 'Paired with dark-roasted Kagoshima Kuro tea for slow evening dining.',
    featured: true,
  },
  {
    id: 'offer-wok-kungpao',
    title: 'Wok Hei Classic Duo & Rice',
    subtitle: 'Flame-tossed Kung Pao chicken, crispy sweet & sour platter, and fragrant jasmine rice',
    chineseName: '宫保鸡丁经典套餐',
    category: 'sichuan',
    categoryLabel: 'Sichuan & Wok',
    diningWindow: 'lunch',
    validHours: 'Daily · 12:00 PM – 5:00 PM',
    serves: 'Serves 2 Guests',
    spiceLevel: 'Medium',
    savingsLabel: 'Save 35%',
    regularPrice: '$54',
    offerPrice: '$35',
    voucherCode: 'WOK35',
    imageUrl: ASSETS.chineseFood.wokKungPao,
    description:
      'Seared over roaring cast-iron flames for unmistakable wok hei smokiness. Combines our peanut-studded Kung Pao chicken with crisp caramelized sweet and sour bites and steamed jasmine rice.',
    includedDishes: [
      'Wok-Seared Kung Pao Chicken with Roasted Peanuts & Dried Chilies',
      'Golden Crispy Sweet & Sour Glazed Bites with Bell Peppers',
      '2 Steamed Jasmine Rice Bowls with Toasted Sesame',
      '4 Crispy Vegetable Spring Rolls with Plum Sauce',
      'Complimentary Tokyo Genmaicha Toasted Rice Tea',
    ],
    teaPairingNote: 'Available for weekday lunch and early afternoon dining.',
  },
  {
    id: 'offer-cantonese-roast',
    title: 'Cantonese Master Roast Platter',
    subtitle: 'Honey-lacquered Char Siu BBQ and five-spice crackling roast belly with blanched kai-lan',
    chineseName: '港式双拼烧味',
    category: 'hotpot',
    categoryLabel: 'Hot Pot & Roasts',
    diningWindow: 'dinner',
    validHours: 'Daily · 5:00 PM – 10:30 PM',
    serves: 'Serves 2–3 Guests',
    spiceLevel: 'Mild',
    savingsLabel: 'Save 28%',
    regularPrice: '$68',
    offerPrice: '$49',
    voucherCode: 'ROAST28',
    imageUrl: ASSETS.chineseFood.cantoneseRoast,
    description:
      'Roasted fresh every afternoon in our vertical Cantonese oven. Enjoy caramelized maltose-honey char siu alongside shattering golden crackling roast, finished with aromatic ginger-scallion oil.',
    includedDishes: [
      'Honey-Glazed Charcoal Char Siu BBQ Platter',
      'Five-Spice Crispy Crackling Roast Belly',
      'Blanched Cantonese Kai-Lan Greens with Oyster Glaze',
      'House Ginger-Scallion Oil & Sweet Soy Dipping Trio',
      'Steamed Clay-Pot Fragrant Rice for Two',
    ],
    teaPairingNote: 'Ask for complimentary aged Pu-erh or Kyoto Hojicha refills.',
  },
  {
    id: 'offer-emperor-banquet',
    title: "Emperor's 8-Course Family Table",
    subtitle: 'Peking duck, dim sum assortment, Kung Pao wok, and Cantonese roast for large gatherings',
    chineseName: '御膳八道家宴',
    category: 'banquets',
    categoryLabel: 'Imperial Banquets',
    diningWindow: 'weekend',
    validHours: 'Fri – Sun · All Day',
    serves: 'Serves 6 Guests',
    spiceLevel: 'Customizable',
    savingsLabel: 'Save 35%',
    regularPrice: '$260',
    offerPrice: '$169',
    voucherCode: 'EMPEROR35',
    imageUrl: ASSETS.chineseFood.pekingDuck,
    description:
      'Our grandest celebratory Chinese dining offer designed for families and friends. Eight signature courses served banquet-style on lazy Susan stoneware with full tea ceremony service.',
    includedDishes: [
      'Whole Carved Peking Duck with 24 Pancakes',
      '18-Piece Assorted Cantonese Dim Sum Steamer Tower',
      'Sichuan Mapo Tofu & Kung Pao Chicken Wok Bowls',
      'Cantonese Double-Roast Platter with Garlic Kai-Lan',
      'Yangzhou Egg Fried Rice, Seasonal Fruit & Two Tea Pots',
    ],
    teaPairingNote: 'Complimentary celebratory dessert platter for groups of 6.',
  },
  {
    id: 'offer-xlb-trio',
    title: 'Xiao Long Bao Soup Dumpling Flight',
    subtitle: 'Three artisan bamboo baskets: Classic Pork, Crab Roe, and Black Truffle soup dumplings',
    chineseName: '小笼包三重奏',
    category: 'dimsum',
    categoryLabel: 'Dim Sum & Steamer',
    diningWindow: 'lunch',
    validHours: 'Daily · 12:00 PM – 6:00 PM',
    serves: 'Serves 2 Guests',
    spiceLevel: 'Mild',
    savingsLabel: 'Save 28%',
    regularPrice: '$46',
    offerPrice: '$33',
    voucherCode: 'XLB28',
    imageUrl: ASSETS.chineseFood.dimSum,
    description:
      'Eighteen delicate 18-fold soup dumplings brimming with slow-simmered collagen broth across three signature Shanghai fillings, served with aged black vinegar and fresh ginger.',
    includedDishes: [
      '6 Traditional Shanghai Pork Soup Dumplings',
      '6 Golden Crab Roe & Pork Soup Dumplings',
      '6 Aromatic Black Truffle & Mushroom Soup Dumplings',
      'Hot & Sour Bamboo Shoot Soup for Two',
      'Two Cups of Floral Nara Sakura-Yu',
    ],
    teaPairingNote: 'Steamed to order in 8 minutes — crisp, delicate wrappers guaranteed.',
  },
  {
    id: 'offer-midnight-sichuan',
    title: 'Late-Night Noodle & Chili Crisp Deal',
    subtitle: 'Two bowls of hand-pulled Dan Dan noodles, crispy chili chicken, and cold sesame greens',
    chineseName: '深夜担担面套餐',
    category: 'sichuan',
    categoryLabel: 'Sichuan & Wok',
    diningWindow: 'dinner',
    validHours: 'Daily · 8:30 PM – 11:30 PM',
    serves: 'Serves 2 Guests',
    spiceLevel: 'Fiery Sichuan',
    savingsLabel: 'Save 30%',
    regularPrice: '$48',
    offerPrice: '$33',
    voucherCode: 'NIGHT30',
    imageUrl: ASSETS.chineseFood.sichuanFeast,
    description:
      'Unwind after hours with springy hand-pulled noodles tossed in roasted sesame paste, fragrant Sichuan chili oil, pickled mustard greens, and crunchy crushed peanuts.',
    includedDishes: [
      '2 Bowls of Signature Sichuan Dan Dan Noodles',
      'Half-Platter Crispy Chongqing Chili Chicken',
      'Garlic-Tossed Wood Ear Mushroom Salad',
      'House-Made Chili Crisp Jar Refill at the Table',
    ],
    teaPairingNote: 'Includes complimentary bottomless warm oolong or sencha.',
  },
  {
    id: 'offer-weekend-hotpot-family',
    title: 'Sunday Family Hot Pot Feast',
    subtitle: 'Extra-large dual brass hot pot with double marbled beef, handmade dumplings & greens',
    chineseName: '周末阖家火锅宴',
    category: 'hotpot',
    categoryLabel: 'Hot Pot & Roasts',
    diningWindow: 'weekend',
    validHours: 'Sat – Sun · 12:00 PM – 10:00 PM',
    serves: 'Serves 4 Guests',
    spiceLevel: 'Customizable',
    savingsLabel: 'Save 34%',
    regularPrice: '$175',
    offerPrice: '$115',
    voucherCode: 'FAMHOTPOT',
    imageUrl: ASSETS.chineseFood.hotPot,
    description:
      'Built for leisurely weekend afternoons around the simmering brass cauldron. Includes double cuts of marbled beef, hand-rolled pork dumplings, crisp lotus root, and four seasonal vegetable platters.',
    includedDishes: [
      'Large Brass Yin-Yang Pot (Spicy Mala + Herbal Bone Broth)',
      'Double Marbled Beef & Thin-Sliced Lamb Shoulder Platters',
      '12 Handmade Pork & Chive Hot Pot Dumplings',
      'Chef Mushroom & Seasonal Chinese Greens Basket',
      '4 Sesame-Peanut Dipping Bowls & Hand-Cut Wide Noodles',
    ],
    teaPairingNote: 'Free refills on both broths and herbal tea throughout your meal.',
  },
  {
    id: 'offer-express-wok-lunch',
    title: 'Weekday Express Wok & Dim Sum Box',
    subtitle: 'Choice of Kung Pao or Sweet & Sour entrée with 3 steamed dumplings and jasmine rice',
    chineseName: '午市精选中餐盒',
    category: 'sichuan',
    categoryLabel: 'Sichuan & Wok',
    diningWindow: 'lunch',
    validHours: 'Mon – Thu · 12:00 PM – 3:30 PM',
    serves: 'Serves 1 Guest',
    spiceLevel: 'Customizable',
    savingsLabel: 'Lunch Deal',
    regularPrice: '$29',
    offerPrice: '$19',
    voucherCode: 'LUNCH19',
    imageUrl: ASSETS.chineseFood.wokKungPao,
    description:
      'Served hot within 12 minutes for a refined midday escape. Pair your favorite wok-seared classic with steamed dim sum, fragrant rice, and freshly steeped green tea.',
    includedDishes: [
      'Choice of Kung Pao Chicken or Crispy Sweet & Sour',
      '3 Hand-Pleated Shrimp Har Gow & Siu Mai',
      'Steamed Jasmine Rice & Pickled Radish',
      'Fresh Cup of Tokyo Genmaicha or Sencha',
    ],
    teaPairingNote: 'Perfect solo lunch special — zero waiting, dine-in or takeaway.',
  },
  {
    id: 'offer-roast-feast-banquet',
    title: 'Cantonese Roast & Dim Sum Pairing',
    subtitle: 'Double Cantonese BBQ roast platter paired with two steaming bamboo dim sum baskets',
    chineseName: '烧味点心双享宴',
    category: 'banquets',
    categoryLabel: 'Imperial Banquets',
    diningWindow: 'weekend',
    validHours: 'Fri – Sun · 1:00 PM – 9:30 PM',
    serves: 'Serves 3–4 Guests',
    spiceLevel: 'Mild',
    savingsLabel: 'Save 26%',
    regularPrice: '$105',
    offerPrice: '$78',
    voucherCode: 'CANTON26',
    imageUrl: ASSETS.chineseFood.cantoneseRoast,
    description:
      'Brings together the two pillars of Hong Kong dining: glossy charcoal-roasted meats with crackling skin and delicate bamboo-steamed dim sum crafted fresh in-house.',
    includedDishes: [
      'Full Char Siu BBQ & Crispy Roast Belly Platter',
      '2 Bamboo Steamers of Xiao Long Bao & Prawn Har Gow',
      'Wok-Tossed Garlic Kai-Lan & Crispy Egg Noodles',
      'Complimentary Traditional Tea Service for Four',
    ],
    teaPairingNote: 'Show voucher code to your server upon arrival — no prepayment needed.',
  },
];

export const WEEKLY_SPECIALS: WeeklySpecial[] = [
  {
    day: 'Monday',
    title: 'Dim Sum 2-for-1 Afternoon',
    detail: 'Order any bamboo steamer tower and enjoy a second dim sum basket on the house.',
    highlight: '12:00 PM – 4:00 PM',
    offerId: 'offer-dimsum-unlimited',
  },
  {
    day: 'Wednesday',
    title: 'Chengdu Spice Night',
    detail: '25% off all Sichuan wok platters, Mapo Tofu clay pots, and hand-pulled Dan Dan noodles.',
    highlight: '4:00 PM – 11:00 PM',
    offerId: 'offer-sichuan-spice',
  },
  {
    day: 'Friday',
    title: 'Imperial Peking Duck Ritual',
    detail: '30% off our whole tableside Peking Duck banquet with complimentary Hojicha tea.',
    highlight: '5:00 PM – 11:00 PM',
    offerId: 'offer-peking-duck',
  },
  {
    day: 'Sunday',
    title: 'Family Brass Hot Pot Table',
    detail: '34% off our four-guest dual-broth hot pot feast with unlimited broth and tea refills.',
    highlight: 'All Day Sunday',
    offerId: 'offer-weekend-hotpot-family',
  },
];
