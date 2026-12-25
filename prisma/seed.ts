import { PrismaClient, CocktailDifficulty } from "@prisma/client";

const prisma = new PrismaClient();

// ── Cloudinary asset map ──────────────────────────────────────────────────────
const C = {
  // Brand logos
  sulaLogo:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/sulalogo_p0vtn9.png",
  whistlerLogo:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/whistler_n5mlx3.png",
  luxardoLogo:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/Luxardologo_xfui74.png",

  // Carousel
  carousel1:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/carousel3_draf1u.jpg",
  carousel2:
    "/sula/Maraschino-Cherries.jpg",
  carousel3:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/carousel3_draf1u.jpg",
  carousel4:
    "/sula/Maraschino-Cherries.jpg",

  // Product bottles
  whistlerBottle:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/whistlerbottle_tmoco5.png",
  cheninBlanc:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/cheninBlanc_zlx7mv.png",
  // Not in the 2026 catalogue.
  sulaMerlot:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798201063/Sula_Merlot_ujfrry.png",
  sulaMuscatBlanc:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798201064/Sula_Muscat_Blanc_dt8a9k.png",
  lateHarvest:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/lateharvest_ey1vzi.png",
  shirazCabernet:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/shirazCabernet_fvpbdo.png",
  tropical:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/Tropical_ppxtzy.png",
  brut: "https://res.cloudinary.com/dvhoi2xg1/image/upload/brute_kkksvd.png",
  seco: "https://res.cloudinary.com/dvhoi2xg1/image/upload/seco_spiifp.png",
  sparklingShiraz:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/Sprakling_gsdlph.png",
  zinfRose: "https://res.cloudinary.com/dvhoi2xg1/image/upload/Rose_lzpao5.png",
  zinfRed:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/Zinfadel_a07apw.png",
  maraschCherries:
    "/sula/Maraschino-Cherries.jpg",
  maraschOriginale:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo_maraschino_originale_tklhqm.png",
  sambuca:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo_sambuca-1_qpmyts.png",
  bitterRosso:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo_bitter_h4rycz.png",
  aperitivo:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo_aperitivo_rhr7wx.png",
  cherryLiqueur:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo-cherry_hlnyxc.webp",
  tripleSec:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820418/triplesec_jbjalj.png",
  hazelnut:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/angioletto_tzd5nh.png",
  absinthe:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820417/absinthe-la-fata_beqj2b.png",
  rhubarbBitter:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820418/rhubarb_ptcehb.png",
  chamomileBitter:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820417/chamomile_zefg8u.png",
  orangeBitter:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820418/orange_hhcmzm.png",
  coffeeBitter:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820417/coffee_j6jsqm.png",
  merrysIrishCream:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820417/irishcream_ugipjv.png",
  merrysWhiteChocolate:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820418/whitechocolate_hx1qdl.png",
  broCode:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820417/brocodebottle_c4dd3b.png",
  bongaBonga:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1778820417/bongabongab_giwncn.png",

  // VOGA Italia
  vogaLogo:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051069/VOGA_logo_q7rwzy.png",
  vogaPinotGrigio:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051072/VOGA_Pinot_Grigio_mfuwug.png",
  vogaMoscatoGold:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051071/VOGA_moscatoGold_Rev_cktgno.png",
  vogaMerlot:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051069/VOGA_Merlot_bjbwou.png",
  vogaMoscatoIgp:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785052338/VOGA%20MOSCATO%20IGP.webp",

  // Galanti
  galantiLogo:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051070/GALANTI_logo_lkkqr1.png",
  galantiCuveePrivata:
    "/sula/galantiSpumante.png",

  // Ca' del Lago
  caDelLagoLogo:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051068/CA_DEL_LAGO_logo_bxb96i.png",
  caDelLagoPinotGrigio:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051068/CA_DEL_LAGO_Pinot_Grigio_jwptxe.png",
  caDelLagoSoave:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051068/CA_DEL_LAGO_soave_doc_hdoq9c.png",
  caDelLagoChardonnay:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051068/CA_DEL_LAGO_chardonnay_l0tymi.png",
  caDelLagoChianti:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051067/CA_DEL_LAGO_chianti_DOCG_lpw6yx.png",
  caDelLagoCabernet:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1785051067/CA_DEL_LAGO_cabernet_sauvignon_cznqni.png",

  luxardoGin: "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1796463586/luxardo_london_dry_gin_g0gopd.png",
  bitterBianco: "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1796463586/43308934598627314809703447808805305471819_muvwjg.png",
  delSanto: "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1796463586/Del-Santo-24LUX3752-B_t1lgna.webp",

  // Featured / hero images
  featLuxardoGin:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1796466366/Screenshot_2026-12-05_at_4.10.04_PM_sp8mt4.png",
  featWhistler:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1775727766/featured_whistler_rmxvbs.jpg",
  featMaraschino:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/featuredLux_rbv8jd.png",
  featBitter:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/featuredBitter_djr1y0.png",
  featTropical:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/tropicalFeature_bf6cbd.webp",
  featCheninBlanc:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/cheninFeature_r47hfo.webp",
  featShiraz:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/shirazFeature_xvbze8.jpg",

  // Cocktail images
  aviation:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/aviation_pktxrb.jpg",
  negroni:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/negroni_mh5xj1.jpg",
  shakerato:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/shakerato_bbpcfx.png",
  jungleSamba:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/junglesamba_catz5m.jpg",
  vacanza:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/vacanza_scf946.jpg",
  bicicletta:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/bicicletta_nhfzze.jpg",
  hemingway:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/featuredLux_rbv8jd.png",
  maratonic:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo_maraschino_originale_tklhqm.png",
  morlaccoFizz:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo-cherry_hlnyxc.webp",
  cherryNegroni:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798201041/images-9_kqn1kd.jpg",
  luxiStyle:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo-cherry_hlnyxc.webp",
  whiteLady:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798204993/0835d9dc5df19cb1d4032e71400a125c_tmu4kr.jpg",
  margarita:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardotriple_eaimmo.jpg",
  boulevardier:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798201062/Lux200-Boulevadier-WEBSITE_xiskw7.jpg",
  lastWord:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798201051/Last_Word-Del_Santo-Website_m22b2w.jpg",
  biancoNegroni:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798201052/Lux200-Bianco_Negroni-WEBSITE_ytpgmr.jpg",
  biancoSpritz:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798201052/Lux200-Bianco_Spritz-WEBSITE_ogm8q3.jpg",
  sorrentino:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/luxardo_aperitivo_rhr7wx.png",
  aperitivoSpritz:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1798204873/206a40_f6427ee88ca644a3859e9604072cf6f0_mv2_jqd0rg.jpg",
  ilSanto:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/featuredLux_rbv8jd.png",
  angiolettoLime:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/angioletto_tzd5nh.png",

  // Amrit's signature cocktails
  summerScandal: "/signature/summerscandal.jpeg",
  underTheFigTree: "/signature/underthefigtree.jpeg",
  midNightOffering: "/signature/midnightoffering.jpeg",
  ohMami: "/signature/ohmami.jpeg",
  wildSeduction: "/signature/wildseduction.jpeg",
  purpleTease: "/signature/purpletree.jpeg",
  smokeAndDust: "/signature/smokeanddust.jpeg",

  // Unassigned — assign when cocktail recipes are ready
  broCodeSpritz:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1781087516/brocodespritz_dyq5pa.jpg",
  luxardoAperitivoCocktail:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1781087516/luxardoaperitivo_irbpyx.jpg",
  pandorasBox:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1781087516/pandorasbox_xabkpq.jpg",
  velvetEspresso:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1781087517/velvetespresso_d3ywej.jpg",
  whistlersFashioned:
    "https://res.cloudinary.com/dvhoi2xg1/image/upload/v1781087517/whistlersfashioned_gfcwt8.jpg",
} as const;

// ── Brands ────────────────────────────────────────────────────────────────────
const brands = [
  {
    slug: "sula",
    name: "Sula",
    logo: C.sulaLogo,
    description: "India's leading wine brand, crafted in the Nashik Valley.",
    country: "India",
  },
  {
    slug: "the-whistler",
    name: "The Whistler",
    logo: C.whistlerLogo,
    description: "Triple-distilled Irish whiskey from County Louth, Ireland.",
    country: "Ireland",
  },
  {
    slug: "luxardo",
    name: "Luxardo",
    logo: C.luxardoLogo,
    description: "Family-owned Italian liqueur house producing since 1821.",
    country: "Italy",
  },
  {
    slug: "merrys",
    name: "Merry's",
    logo: "/home/Merrys_Logo.png",
    description:
      "Robert A. Merry & Co. Ltd, premium Irish cream liqueurs blended with Irish whiskey and fresh dairy cream.",
    country: "Ireland",
  },
  {
    slug: "bro-code",
    name: "Bro Code",
    logo: "/home/brocode.png",
    description:
      "India's boldest high-strength beer, brewed from premium barley malt for those who don't compromise.",
    country: "India",
  },
  {
    slug: "bonga-bonga",
    name: "Bonga Bonga",
    logo: "/home/Bongalogo.png",
    description:
      "A vibrant mystery liqueur with a playful, fruity character that defies easy categorization.",
    country: "India",
  },
  {
    slug: "voga-italia",
    name: "VOGA Italia",
    logo: C.vogaLogo,
    description:
      "Contemporary Italian wines in the iconic cylindrical bottle with re-sealable cap, modern design meets classic Italian winemaking.",
    country: "Italy",
  },
  {
    slug: "galanti",
    name: "Galanti",
    logo: C.galantiLogo,
    description:
      "Italian sparkling wine house from the Veneto, celebratory spumante and Prosecco crafted in an approachable, elegant style.",
    country: "Italy",
  },
  {
    slug: "ca-del-lago",
    name: "Ca' del Lago",
    logo: C.caDelLagoLogo,
    description:
      "Classic regional Italian wines, honest, food-friendly expressions of Italy's great appellations, from the Veneto to Tuscany.",
    country: "Italy",
  },
];

// ── Products ──────────────────────────────────────────────────────────────────
const products = [


  // ── The Whistler ───────────────────────────────────────────────────────────
  {
    slug: "the-whistler-irish-whiskey",
    name: "The Whistler Triple Oak Irish Whiskey",
    brandSlug: "the-whistler",
    category: "whiskey",
    description:
      "A premium Irish whiskey matured in three different oak casks for added depth and complexity. The Whistler Triple Oak balances sweetness and spice in equal measure, honey, vanilla, and salted caramel over a warm oak frame. Approachable enough for newcomers, considered enough for the serious drinker.",
    image: C.whistlerBottle,
    featuredImage: C.featWhistler,
    volume: "700ml",
    alcoholPercentage: "40% ABV",
    country: "Ireland",
    region: "County Louth, Ireland",
    flavors: "Honey, Vanilla, Salted Caramel, Toasted Oak, Dried Fruit",
    tastingNotes:
      "Gentle honey and vanilla on the nose with a soft toasted grain quality. Smooth on the palate, caramel sweetness, a touch of oak, and subtle dried fruit. Clean, mellow finish with a balance of sweetness and gentle spice.",
    servingSuggestion:
      "Best served neat, with ice, or with a splash of water. Equally suited to classic whiskey cocktails, exceptional in an Old Fashioned with a good Demerara syrup and a fat orange peel.",
    priceWholesale: 5740.91,
    priceMrp: 6315,
    awards: [],
    pairings: ["Dark chocolate", "Smoked salmon", "Hard aged cheeses"],
    highlights: [
      "Matured in three different oak casks",
      "Balanced sweetness and spice",
      "Premium Irish whiskey from County Louth",
    ],
    isFeatured: true,
    featuredOrder: 2,
  },

  // ── Sula wines ─────────────────────────────────────────────────────────────
  {
    slug: "sula-merlot",
    name: "Sula Merlot",
    brandSlug: "sula",
    category: "wine",
    description:
      "A soft, approachable red from Sula's estate vineyards in Nashik. Ripe plum and red berry fruit with gentle tannins and a smooth, rounded finish, an easy-drinking Merlot made for everyday meals.",
    image: C.sulaMerlot,
    volume: "750ml",
    alcoholPercentage: "13% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Ripe Plum, Red Cherry, Blackberry, Mild Spice, Vanilla",
    tastingNotes:
      "Deep ruby red. Aromas of ripe plum and red berries with a hint of spice. Medium-bodied and fruit-forward on the palate, with soft, supple tannins and a smooth, gently spiced finish.",
    servingSuggestion:
      "Serve slightly below room temperature at 16–18°C. Pairs well with grilled meats, mutton curry, pasta in tomato sauce, and mild cheeses.",
    priceWholesale: 1995.45,
    priceMrp: 2195,
    awards: [],
    grapeVarietal: "100% Merlot",
    pairings: ["Grilled meats", "Mutton curry", "Tomato-based pasta", "Mild cheeses"],
    highlights: [
      "Soft, fruit-forward red with gentle tannins",
      "Estate bottled in Nashik",
      "Versatile with Nepali and Indian cuisine",
    ],
  },
  {
    slug: "sula-muscat-blanc",
    name: "Sula Muscat Blanc",
    brandSlug: "sula",
    category: "wine",
    description:
      "A fragrant, aromatic white from Sula's Nashik vineyards. Muscat's signature floral perfume of rose petal and orange blossom leads into juicy grape and stone fruit, fresh, lightly off-dry, and easy to love.",
    image: C.sulaMuscatBlanc,
    volume: "750ml",
    alcoholPercentage: "7.5% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Rose Petal, Orange Blossom, Fresh Grape, Peach, Lychee",
    tastingNotes:
      "Pale straw. Intensely aromatic nose of rose petal, orange blossom, and fresh grapes. Light-bodied with juicy peach and lychee, a touch of sweetness balanced by crisp acidity, and a clean floral finish.",
    servingSuggestion:
      "Serve well chilled at 8–10°C. Lovely as an aperitif and with spicy Asian dishes, fruit salads, and light desserts.",
    priceWholesale: 1995.45,
    priceMrp: 2195,
    awards: [],
    grapeVarietal: "100% Muscat Blanc",
    pairings: ["Spicy Asian dishes", "Thai curries", "Fruit salads", "Light desserts"],
    highlights: [
      "Aromatic, floral Muscat style",
      "Lightly off-dry and refreshing",
      "Estate bottled in Nashik",
    ],
  },
  {
    slug: "sula-chenin-blanc",
    name: "Sula Chenin Blanc",
    brandSlug: "sula",
    category: "wine",
    description:
      "India's best-selling white wine. Refreshing and easy-drinking, with slight residual sweetness smartly balanced by bright acidity. Made with genuine respect for the environment under strict sustainable practices.",
    image: C.cheninBlanc,
    featuredImage: C.featCheninBlanc,
    volume: "750ml",
    alcoholPercentage: "12.5% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Ripe Tropical Fruit, Honey, Fresh Citrus, Lychee, Green Apple",
    tastingNotes:
      "Aromas of tropical fruit with hints of honey and beeswax. Off-dry palate with ripe guava and lychee, balanced by refreshing acidity. Clean, fruit-forward finish that lingers gently.",
    servingSuggestion:
      "Serve chilled at 8–10°C. Pairs beautifully with light salads, fried seafood, vegetarian Indian dishes, and Gujarati thali.",
    priceWholesale: 1995.45,
    priceMrp: 2195,
    priceNote: "375ml — NPR 1,210",
    awards: [],
    grapeVarietal: "100% Chenin Blanc",
    pairings: [
      "Light salads",
      "Gujarati thali",
      "Vegetable quiche",
      "Rawa fried fish",
    ],
    highlights: [
      "India's best-selling white wine",
      "Off-dry style, ideal for first-time wine drinkers",
      "Sustainably farmed grapes",
    ],
  },
  {
    slug: "sula-late-harvest",
    name: "Sula Late Harvest Chenin Blanc",
    brandSlug: "sula",
    category: "wine",
    description:
      "India's first still dessert wine and its first ever Late Harvest Chenin Blanc. Concentrated, honeyed, and luxuriously sweet with a defining streak of acidity that keeps it from tipping into excess.",
    image: C.lateHarvest,
    volume: "750ml",
    alcoholPercentage: "11% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Dried Apricot, Mango, Golden Raisins, Honey, Luscious Acidity",
    tastingNotes:
      "Rich aromas of apricot, mango, and raisins. Full-bodied palate with concentrated sweetness balanced by luscious acidity. Long, complex finish with layers of stone fruit.",
    servingSuggestion:
      "Serve well chilled at 6–8°C. A natural match for cheese cake, panna cotta, qubani-ka-meetha, gulab jamun, and blue cheese.",
    priceWholesale: 2150,
    priceMrp: 2365,
    awards: ["Indian Consumer Choice Award"],
    grapeVarietal: "100% Chenin Blanc",
    pairings: [
      "Cheese cake",
      "Panna cotta",
      "Qubani-ka-meetha",
      "Gulab jamun",
      "Blue cheese",
    ],
    highlights: [
      "India's first still dessert wine",
      "India's first ever Late Harvest Chenin Blanc",
      "Indian consumer choice award winning",
    ],
  },
  {
    slug: "sula-shiraz-cabernet",
    name: "Sula Shiraz Cabernet",
    brandSlug: "sula",
    category: "wine",
    description:
      "India's best-selling red wine. Silky and earthy with dark cherries, black pepper, and mocha. A food-friendly structure that works equally well with a spiced curry or a chargrilled steak.",
    image: C.shirazCabernet,
    featuredImage: C.featShiraz,
    volume: "750ml",
    alcoholPercentage: "13% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Blackberry, Dark Cherry, Black Plum, Black Pepper, Mocha, Olive",
    tastingNotes:
      "Deep ruby. Aromas of dark cherry, blackberry, and black pepper with mocha undertones. Medium-full body with silky tannins and an earthy, persistent finish.",
    servingSuggestion:
      "Serve at 16–18°C. An excellent partner for barbecued meats, chicken tikka masala, rajma masala, and mutton roganjosh.",
    priceWholesale: 1995.45,
    priceMrp: 2195,
    priceNote: "375ml — NPR 1,210",
    awards: [],
    grapeVarietal: "85% Shiraz, 15% Cabernet Sauvignon",
    pairings: [
      "Barbecued meats",
      "Chicken tikka masala",
      "Rajma masala",
      "Aged cheese",
    ],
    highlights: [
      "India's best-selling red wine",
      "Silky, food-friendly tannin structure",
    ],
  },
  {
    slug: "sula-tropical-rose",
    name: "Sula Brut Tropicale",
    brandSlug: "sula",
    category: "wine",
    description:
      "A special edition sparkling rosé that delivers an exuberant burst of tropical fruit, peach and passion fruit with hints of guava on the finish, in a vibrant, celebratory package.",
    image: C.tropical,
    featuredImage: C.featTropical,
    volume: "750ml",
    alcoholPercentage: "12% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Peach, Passion Fruit, Guava, Watermelon, Fresh Citrus",
    tastingNotes:
      "Vibrant salmon-pink with fine bubbles. Exuberant aromas of peach and passion fruit with a hint of guava. Light-bodied with refreshing citrus acidity and a clean, tropical finish.",
    servingSuggestion:
      "Serve very well chilled at 6–8°C. A perfect aperitif. Great with fried seafood appetizers, salads, anda masala, and white sauce pasta.",
    priceWholesale: 2400,
    priceMrp: 2640,
    awards: [],
    grapeVarietal: "70% Chenin Blanc, 30% Riesling and Syrah",
    pairings: [
      "Fried seafood appetizers",
      "Salads",
      "Anda masala",
      "White sauce pasta",
    ],
    highlights: ["Special edition sparkling rosé"],
    isFeatured: true,
    featuredOrder: 5,
  },
  {
    slug: "sula-brut",
    name: "Sula Brut",
    brandSlug: "sula",
    category: "wine",
    description:
      "Lively and celebratory. Sula Brut is a light sparkling fruity wine offering crisp apple and pear aromas with a dry, refreshing finish. Perfect for everyday celebrations and versatile enough to carry a meal from appetizers to mains.",
    image: C.brut,
    volume: "750ml",
    alcoholPercentage: "12% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Green Apple, Ripe Pear, Fresh Citrus, Toasted Brioche",
    tastingNotes:
      "Fine, persistent bubbles. Aromas of crisp green apple and pear with a subtle toasty note. Dry palate with lively citrus acidity and a clean, fresh finish.",
    servingSuggestion:
      "Serve well chilled at 6–8°C as an aperitif. Works beautifully alongside salad, French fries, smoked salmon, fried chicken, Indian pakoras, and hara bhara kebab.",
    priceWholesale: 2500,
    priceMrp: 2750,
    awards: [],
    grapeVarietal: "Up to 80% Chenin Blanc, 20% Riesling and Viognier",
    pairings: [
      "Smoked salmon",
      "Fried chicken",
      "Indian pakoras",
      "Hara bhara kebab",
      "French fries",
    ],
    highlights: [
      "Light sparkling fruity wine",
      "Perfect for everyday celebrations",
      "Pairs with a range of food, from appetizers to mains",
    ],
  },
  {
    slug: "sula-seco",
    name: "Sula Seco",
    brandSlug: "sula",
    category: "wine",
    description:
      "Citrusy, delicious, and endearingly versatile. Seco is a semi-sparkling wine made from Chenin Blanc, built for easy drinking and even easier cocktail making.",
    image: C.seco,
    volume: "750ml",
    alcoholPercentage: "12% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Melon, Passion Fruit, Ripe Pear, Citrus Zest",
    tastingNotes:
      "Delicate aromas of ripe melon and passion fruit. Light-bodied with gentle fruitiness, refreshing citrus acidity, and a clean, lingering finish.",
    servingSuggestion:
      "Serve chilled. Ideal as a spritz base, top with tonic and a squeeze of lime. Works as a light aperitif on its own.",
    priceWholesale: 2100,
    priceMrp: 2310,
    awards: [],
    grapeVarietal: "100% Chenin Blanc",
    pairings: [
      "South Asian curries",
      "Indian pakoras",
      "Frittata",
      "Aperitifs",
    ],
    highlights: [
      "Semi-sparkling, softer fizz than a full Brut",
      "Ideal for sparkling wine cocktails",
      "100% Chenin Blanc from Nashik",
    ],
  },
  {
    slug: "sula-sparkling-shiraz",
    name: "Sula Sparkling Shiraz",
    brandSlug: "sula",
    category: "wine",
    description:
      "India's first and only sparkling red wine, a Gold Medal winner at the India Wine Awards. Pomegranate, dark berries, and warming spice in an effervescent, celebratory format.",
    image: C.sparklingShiraz,
    volume: "750ml",
    alcoholPercentage: "12.5% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Pomegranate, Dark Berries, Black Pepper, Smoke, Warm Spice",
    tastingNotes:
      "Deep ruby with energetic bubbles. Aromas of pomegranate and dark berries with smoky spice complexity. Full-flavored palate with vibrant fruitiness and a warm, spiced finish.",
    servingSuggestion:
      "Serve lightly chilled at 12–14°C. Pairs boldly with dark chocolate desserts, chili chicken, and dabeli.",
    priceWholesale: 2400,
    priceMrp: 2640,
    awards: ["Gold - India Wine Awards"],
    grapeVarietal: "100% Shiraz",
    pairings: [
      "Dark chocolate dessert",
      "Chili chicken",
      "Dabeli",
      "Mutton rahra",
    ],
    highlights: [
      "India's first and only sparkling red wine",
      "Gold Medal at the India Wine Awards",
      "Prosecco method, fruit-forward and vibrant",
    ],
  },
  {
    slug: "sula-zinfandel-rose",
    name: "Sula Zinfandel Rosé",
    brandSlug: "sula",
    category: "wine",
    description:
      "India's first Zinfandel Rosé. Cranberry, citrus, and ripe stone fruit with residual sweetness smartly balanced by refreshing acidity. Light, vibrant, and made for Indian summers.",
    image: C.zinfRose,
    volume: "750ml",
    alcoholPercentage: "12% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Cranberry, Citrus, Strawberry, Ripe Stone Fruit, Watermelon",
    tastingNotes:
      "Bright pink. Fresh cranberry and citrus on the nose. Off-dry palate with juicy strawberry and stone fruit, crisp acidity, and a clean, refreshing finish.",
    servingSuggestion:
      "Serve well chilled. Great with salad, Chinese appetizers, Indian pakoras, and chicken or paneer chilli.",
    priceWholesale: 1995.45,
    priceMrp: 2195,
    awards: [],
    grapeVarietal: "100% Zinfandel",
    pairings: [
      "Salad",
      "Chinese appetizers",
      "Indian pakoras",
      "Chicken / paneer chilli",
    ],
    highlights: [
      "India's first ever Zinfandel Rosé",
      "Light, refreshing wine with a great mouthfeel",
      "Perfect for Indian summers",
    ],
  },
  {
    slug: "sula-zinfandel-red",
    name: "Sula Zinfandel Red",
    brandSlug: "sula",
    category: "wine",
    description:
      "Generous, fruit-forward, and playful. India's first Zinfandel, with 15% of the blend aged in American oak barrels to add complexity to the wine. Red berries, blackberries, plums, and a warm hint of cinnamon.",
    image: C.zinfRed,
    volume: "750ml",
    alcoholPercentage: "12.5% ABV",
    country: "India",
    region: "Nashik Valley, Maharashtra, India",
    flavors: "Red Berries, Blackberry, Dark Plum, Cinnamon, Warm Spice",
    tastingNotes:
      "Aromas of red berries, blackberry, and dark plum with hints of cinnamon. Medium-bodied with soft tannins, vibrant fruitiness, and a clean, easy finish.",
    servingSuggestion:
      "Serve at 16°C. Naturally food-friendly, works with curries, cold cuts, spicy noodles, and teriyaki.",
    priceWholesale: 1995.45,
    priceMrp: 2195,
    priceNote: "375ml — NPR 1,210",
    awards: [],
    grapeVarietal: "100% Zinfandel",
    pairings: ["Curries", "Cold cuts", "Spicy noodles", "Teriyaki"],
    highlights: [
      "India's first Zinfandel",
      "15% of the blend aged in American oak barrels",
      "Soft tannins, great food wine",
    ],
  },

  // ── Luxardo ────────────────────────────────────────────────────────────────
  {
    slug: "luxardo-maraschino-cherries",
    name: "Luxardo Maraschino Cherries",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "The cocktail world's most coveted garnish. Candied marasca cherries soaked in Luxardo's own syrup, no artificial colors, no thickening agents, no preservatives. Just the pure, deep flavor of the fruit.",
    image: C.maraschCherries,
    volume: "400g can",
    alcoholPercentage: "0% ABV (alcohol-free)",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Marasca Cherry, Dark Fruit Syrup, Almond, Vanilla",
    tastingNotes:
      "Intensely sweet dark cherry flavor with a rich, thick syrup. Notes of almond and subtle bitterness from the marasca skin give balance. Concentrated and complex, nothing like a grocery store cherry.",
    servingSuggestion:
      "The essential garnish for Manhattans, Old Fashioneds, and Whiskey Sours. Also extraordinary over vanilla ice cream or folded into a clafoutis.",
    priceWholesale: 2080.6,
    priceMrp: 2288.66,
    awards: [],
    pairings: [],
    highlights: [
      "No artificial colors, thickeners, or preservatives",
      "All-natural dark red color from the fruit itself",
      "Made from Luxardo's own marasca cherry orchards",
    ],
  },
  {
    slug: "luxardo-maraschino-originale",
    name: "Luxardo Maraschino Originale",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "The original. Produced since 1821, Luxardo Maraschino is crystal clear with a character unlike any other liqueur, marasca cherry distillate, roasted nuttiness, dark chocolate, and a touch of orange marmalade. The backbone of some of history's greatest cocktails.",
    image: C.maraschOriginale,
    featuredImage: C.featMaraschino,
    volume: "750ml",
    alcoholPercentage: "32% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors:
      "Marasca Cherry, Roasted Almond, Dark Chocolate, Vanilla, Orange Marmalade",
    tastingNotes:
      "Crystal clear. Distinctive marasca cherry distillate on the nose with roasted nuttiness and a strong spirit character. Smooth but sharp on the palate, dark chocolate, vanilla, and a bright orange marmalade note. Long, complex finish.",
    servingSuggestion:
      "Essential in the Aviation, Hemingway Daiquiri, and Tuxedo. Can be served straight over ice as a digestif, or used to macerate fruit for dessert.",
    priceWholesale: 6304.55,
    priceMrp: 6935,
    awards: ["Gold - International Spirits Challenge"],
    pairings: [],
    highlights: [
      "Produced continuously since 1821",
      "Made from Luxardo's own marasca cherry orchards in Torreglia",
      "GMO Free · Kosher Certified · Vegan Friendly",
    ],
    isFeatured: true,
    featuredOrder: 3,
  },
  {
    slug: "luxardo-sambuca",
    name: "Luxardo Sambuca dei Cesari",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "A traditional Italian liqueur rooted in star anise, herbs, and pure volcanic water from Luxardo's own springs. The Italian ritual of 'con la mosca', three coffee beans, a flame, and a shot, was made for this.",
    image: C.sambuca,
    volume: "750ml",
    alcoholPercentage: "38% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors:
      "Star Anise, Liquorice, Fennel Seed, Subtle Coriander, Sweet Herbs",
    tastingNotes:
      "Intensely sweet with a bold, clean anise character on the nose. Syrupy mouthfeel with rich liquorice and fennel. Long, warming herbal finish that lingers.",
    servingSuggestion:
      "The classic ritual: serve neat at room temperature with three coffee beans ('con la mosca'), light briefly, extinguish, swirl, and sip. Also works beautifully in coffee cocktails.",
    priceWholesale: 5981.82,
    priceMrp: 6580,
    awards: [],
    pairings: [],
    highlights: [
      "Made with star anise and pure volcanic spring water",
      "The original Italian 'con la mosca' ritual",
    ],
  },
  {
    slug: "luxardo-bitter-rosso",
    name: "Luxardo Bitter Rosso",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "Vibrant red, intensely herbal, and genuinely complex. Luxardo Bitter is made by separately infusing citrus fruits, bitter herbs, and fragrant plants before blending, a method that preserves the integrity of each botanical. The foundation of a proper Negroni.",
    image: C.bitterRosso,
    featuredImage: C.featBitter,
    volume: "750ml",
    alcoholPercentage: "25% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Gentian Root, Wormwood, Blood Orange Zest, Quinine, Bitter Herbs",
    tastingNotes:
      "Bright red with an intense herbal and citrus aroma. Complex gentian bitterness balanced with blood orange and sweet herbs on the palate. Persistent, gently bitter finish with a clean herbal warmth.",
    servingSuggestion:
      "The foundation of a proper Negroni or Boulevardier. Equally excellent over ice with soda and an orange slice as a standalone aperitif.",
    priceWholesale: 5376.36,
    priceMrp: 5914,
    awards: [],
    pairings: [],
    highlights: [
      "Botanicals infused separately to preserve individual character",
      "Naturally vibrant red, no artificial color",
      "Lower ABV makes it versatile as a Campari alternative",
    ],
    isFeatured: true,
    featuredOrder: 4,
  },
  {
    slug: "luxardo-aperitivo",
    name: "Luxardo Aperitivo",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "A lighter-style Italian aperitivo made from a balanced infusion of citrus fruits, herbs, and roots. Zesty orange, pink grapefruit, and a gentle rhubarb bitterness, built for the Spritz.",
    image: C.aperitivo,
    volume: "750ml",
    alcoholPercentage: "11% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors:
      "Orange Marmalade, Pink Grapefruit, Rhubarb, Gentian, Floral Herbs",
    tastingNotes:
      "Vibrant orange-amber. Zesty orange marmalade and grapefruit on the nose with a floral, herbal lift. Lightly bitter palate with a clean, refreshing finish that invites the next sip.",
    servingSuggestion:
      "Build the classic Aperitivo Spritz: 3 parts Prosecco, 2 parts Luxardo Aperitivo, 1 part soda. Serve over ice with an orange wheel. Lower ABV than Aperol.",
    priceWholesale: 4578.18,
    priceMrp: 5036,
    awards: [],
    pairings: [],
    highlights: [
      "Lower ABV than Aperol, lighter and more refreshing",
      "Made from a balanced infusion of citrus, herbs, and roots",
      "The ideal Spritz base",
    ],
  },
  {
    slug: "luxardo-cherry-liqueur",
    name: "Luxardo Cherry Liqueur",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "Produced since 1821, Luxardo's second speciality after Maraschino Originale. Sangue Morlacco, 'Morlacco Blood', is a deep, concentrated cherry liqueur with the perfume of freshly squeezed cherry juice and a thick, syrupy body.",
    image: C.cherryLiqueur,
    volume: "750ml",
    alcoholPercentage: "30% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors:
      "Marasca Cherry, Cherry Jam, Black Pepper Spice, Dark Fruit, Tartness",
    tastingNotes:
      "Intense cherry-red. Aroma of freshly squeezed cherry juice with a warming pepper note. Thick and syrupy on the palate, concentrated cherry jam flavor with fruit tartness partially cutting the sweetness. Warm, spiced finish.",
    servingSuggestion:
      "Key ingredient in the Blood & Sand and Singapore Sling. A Cherry Negroni built with this is extraordinary. Also excellent drizzled over vanilla panna cotta.",
    priceWholesale: 5732.73,
    priceMrp: 6306,
    awards: [],
    pairings: [],
    highlights: [
      "Produced since 1821 · Luxardo's second oldest recipe",
      "Made from Luxardo's own marasca cherry orchards",
    ],
  },
  {
    slug: "luxardo-triple-sec",
    name: "Luxardo Triple Sec",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "Produced since the first half of the 1800s, Luxardo Triplum is a traditional triple sec made from the dried and distilled peels of curaçao oranges, sweet oranges, and mandarins. Smooth, rounded, and properly citrusy.",
    image: C.tripleSec,
    volume: "750ml",
    alcoholPercentage: "39% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Curaçao Orange, Sweet Orange, Mandarin, Dried Citrus Peel",
    tastingNotes:
      "Crystal clear with vibrant orange and mandarin aromas. Smooth, rounded citrus flavor on the palate with a natural sweetness and a clean, dry orange finish. More depth than most triple secs.",
    servingSuggestion:
      "Essential in a Margarita, Cosmopolitan, White Lady, and Sidecar. Use anywhere Cointreau is called for, and at a higher ABV it carries further in the glass.",
    priceWholesale: 5363.64,
    priceMrp: 5900,
    awards: [],
    pairings: [],
    highlights: [
      "Made from three varieties of orange peel, curaçao, sweet, and mandarin",
      "Higher ABV than most triple secs, better carry in cocktails",
      "Produced continuously since the 1800s",
    ],
  },
  {
    slug: "luxardo-hazelnut-liqueur",
    name: "Luxardo Hazelnut Liqueur",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "Angioletto is made from a blending process of real hazelnut infusion with natural extracts of cocoa and vanilla. Rich, indulgent, and surprisingly complex, closer to praline in a glass than a simple nut liqueur.",
    image: C.hazelnut,
    volume: "750ml",
    alcoholPercentage: "22% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Toasted Hazelnut, Cocoa, Vanilla, Almond, Walnut, Mocha",
    tastingNotes:
      "Rich, lightly syrupy. Intense toasted hazelnut on the nose with cocoa and warm biscuit. Walnut, almond, and mocha notes on the palate, with hints of vanilla and citrus. Long, indulgent finish.",
    servingSuggestion:
      "Serve neat as a digestif over a single ice cube. Excellent in espresso cocktails and extraordinary poured warm over vanilla gelato.",
    priceWholesale: 5654.55,
    priceMrp: 6220,
    awards: [],
    pairings: [],
    highlights: [
      "Made from real hazelnut infusion with natural cocoa and vanilla",
      "Lower ABV, ideal as a dessert digestif",
    ],
  },
  {
    slug: "luxardo-absinthe-fata-verde",
    name: "Luxardo Absinthe Fata Verde",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "The 'Green Fairy.' A classic-style absinthe built from grand wormwood, green anise, and Florence fennel. High in ABV, intensely herbal, and steeped in ritual, the traditional louche is half the experience.",
    image: C.absinthe,
    volume: "750ml",
    alcoholPercentage: "60% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors:
      "Grand Wormwood, Green Anise, Florence Fennel, Swiss Star Anise, Herbs",
    tastingNotes:
      "Brilliant green, going milky white on the louche. Intense herbal and anise aromatics with a distinctly medicinal, complex nose. Bold anise leads the palate with wormwood bitterness, fennel, and a long herbal finish.",
    servingSuggestion:
      "Pour 30ml into a glass. Place a sugar cube on a slotted spoon. Slowly drip 90ml of ice-cold water over the cube to trigger the louche. A few drops in a Sazerac or Corpse Reviver No. 2 are transformative.",
    priceWholesale: 8500,
    priceMrp: 9350,
    awards: [],
    pairings: [],
    highlights: [
      "60% ABV, handle with respect",
      "Traditional louche ritual with iced water and a sugar cube",
      "A few drops elevate a Sazerac beyond recognition",
    ],
  },

  // ── Luxardo bitters ────────────────────────────────────────────────────────
  {
    slug: "luxardo-rhubarb-bitter",
    name: "Luxardo Rhubarb Bitter",
    brandSlug: "luxardo",
    category: "bitter",
    description:
      "A bittersweet rhubarb-forward bitter with earthy gentian complexity. Tart, herbal, and intriguing, a distinctive addition to any bitter-forward cocktail or Spritz variation.",
    image: C.rhubarbBitter,
    volume: "200ml",
    alcoholPercentage: "44% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Rhubarb, Gentian Root, Chinese Rhubarb, Earthy Herbs",
    tastingNotes:
      "Tart rhubarb and earthy bitter herbs on the nose. Fresh and slightly sweet on entry, turning drier with gentian bitterness mid-palate. Clean, mildly bitter finish.",
    servingSuggestion:
      "Add a few dashes to a whiskey sour for a tart twist. Works in Negroni variations and Aperol Spritz substitutions. Try it with prosecco and soda.",
    priceWholesale: 3063.64,
    priceMrp: 3370,
    awards: [],
    pairings: [],
    highlights: [
      "Rhubarb-forward profile, distinctive and tart",
      "Versatile in cocktails as a Campari or Aperol alternative",
    ],
  },
  {
    slug: "luxardo-chamomile-bitter",
    name: "Luxardo Chamomile Bitter",
    brandSlug: "luxardo",
    category: "bitter",
    description:
      "A delicate, floral bitter built around chamomile with herbal complexity. Softer than most bitters and uniquely approachable, an unexpected and elegant cocktail ingredient.",
    image: C.chamomileBitter,
    volume: "200ml",
    alcoholPercentage: "44% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Chamomile, Honey, Floral Herbs, Gentle Bitterness",
    tastingNotes:
      "Floral chamomile tea aroma with a light honey sweetness. Soft and approachable on the palate with gentle herbal bitterness. Clean, subtly floral finish.",
    servingSuggestion:
      "Pairs beautifully with gin in a White Negroni variation. Add to gin and tonic for a floral dimension, or sip straight over ice as a gentle aperitif.",
    priceWholesale: 3063.64,
    priceMrp: 3370,
    awards: [],
    pairings: [],
    highlights: [
      "Chamomile-forward, softer and more floral than traditional bitters",
      "Elegant in White Negroni variations",
    ],
  },
  {
    slug: "luxardo-orange-bitter",
    name: "Luxardo Orange Bitter",
    brandSlug: "luxardo",
    category: "bitter",
    description:
      "Vibrant, citrus-forward bitter made from orange peel infusions. Bright and zesty with a dry, herbal backbone, brings immediacy and lift to cocktails that need a citrus edge.",
    image: C.orangeBitter,
    volume: "200ml",
    alcoholPercentage: "44% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Orange Peel, Blood Orange, Citrus Zest, Bitter Herbs",
    tastingNotes:
      "Bright orange peel on the nose with a clean zesty lift. Orange marmalade on the palate balanced by herbal bitterness. Dry, clean, citrus-driven finish.",
    servingSuggestion:
      "Excellent in a Spritz with prosecco and soda. Add to a gin and tonic for citrus depth, or use in any cocktail where you'd reach for a citrus bitter.",
    priceWholesale: 3063.64,
    priceMrp: 3370,
    awards: [],
    pairings: [],
    highlights: [
      "Orange peel forward, bright and immediately citrusy",
      "Versatile aperitif and cocktail component",
    ],
  },
  {
    slug: "luxardo-coffee-bitter",
    name: "Luxardo Coffee Bitter",
    brandSlug: "luxardo",
    category: "bitter",
    description:
      "Rich, dark, and deeply coffee-forward. Made from coffee infusions with complementary herbal bitterness. A serious ingredient for espresso cocktails and after-dinner serves.",
    image: C.coffeeBitter,
    volume: "200ml",
    alcoholPercentage: "44% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Roasted Coffee, Dark Chocolate, Espresso, Bitter Herbs",
    tastingNotes:
      "Intense roasted coffee and dark chocolate on the nose. Rich espresso on the palate with herbal bitterness and a hint of cocoa. Long, warming, coffee-driven finish.",
    servingSuggestion:
      "The foundation of a proper Espresso Martini or Coffee Negroni. Excellent poured over vanilla ice cream, or stirred into an Old Fashioned with bourbon.",
    priceWholesale: 3063.64,
    priceMrp: 3370,
    awards: [],
    pairings: [],
    highlights: [
      "Coffee-forward, rich and immediately expressive",
      "Essential for espresso cocktails",
    ],
  },

  // ── Luxardo gin, bianco & herbal ─────────────────────────────────────────
  {
    slug: "luxardo-london-dry-gin",
    name: "Luxardo London Dry Gin",
    brandSlug: "luxardo",
    category: "gin",
    description:
      "A premium Italian London Dry Gin from the house that has been distilling in the Veneto since 1821. Classic juniper-led structure with bright citrus and a clean, dry finish, made for the Martini and the Negroni alike.",
    image: C.luxardoGin,
    featuredImage: C.featLuxardoGin,
    volume: "750ml",
    alcoholPercentage: "39.9% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Juniper, Coriander, Lemon Peel, Orange Peel, Angelica Root",
    tastingNotes:
      "Fresh juniper and citrus peel on the nose. Dry and crisp on the palate, with coriander spice and a light floral lift. Clean, long, gently peppery finish.",
    servingSuggestion:
      "Stir into a classic Dry Martini or build a Negroni with Luxardo Bitter Rosso. In a G&T, serve with premium tonic and a twist of lemon.",
    priceWholesale: 5454.55,
    priceMrp: 6000,
    awards: [],
    pairings: [],
    highlights: [
      "Premium Italian London Dry Gin",
      "From a family distillery producing since 1821",
      "Pairs naturally with Luxardo Bitter for an all-Luxardo Negroni",
    ],
    isFeatured: true,
    featuredOrder: 0,
  },
  {
    slug: "luxardo-bitter-bianco",
    name: "Luxardo Bitter Bianco",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "A clear Italian bitter, the white counterpart to Luxardo Bitter Rosso. Bitter herbs, roots, and citrus give it the same aperitivo backbone without the red color, the natural base for a White Negroni.",
    image: C.bitterBianco,
    volume: "750ml",
    alcoholPercentage: "30% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Bitter Herbs, Wormwood, Citrus Peel, Gentian, Rhubarb",
    tastingNotes:
      "Crystal clear with a herbal, citrus-peel aroma. Bittersweet on the palate, with wormwood and gentian balanced by soft citrus. Dry, lingering bitter finish.",
    servingSuggestion:
      "The base of a White Negroni with gin and dry vermouth. Also excellent long over ice with tonic or soda and a lemon twist.",
    priceWholesale: 5532.73,
    priceMrp: 6086,
    awards: [],
    pairings: [],
    highlights: [
      "Clear bitter, the white sibling of Bitter Rosso",
      "Built for the White Negroni",
    ],
  },
  {
    slug: "luxardo-del-santo",
    name: "Luxardo Del Santo",
    brandSlug: "luxardo",
    category: "liqueur",
    description:
      "A premium Italian green herbal liqueur. Del Santo draws on a blend of herbs and botanicals for a vivid, aromatic liqueur that works as a digestif or as a bold cocktail modifier.",
    image: C.delSanto,
    volume: "750ml",
    alcoholPercentage: "40% ABV",
    country: "Italy",
    region: "Torreglia, Padova, Italy",
    flavors: "Alpine Herbs, Mint, Anise, Citrus, Honeyed Sweetness",
    tastingNotes:
      "Vivid green. Intensely herbal on the nose with mint and anise. Sweet and aromatic on the palate, with a warm, lingering herbal finish.",
    servingSuggestion:
      "Serve chilled as a digestif, or use as the herbal liqueur in a Last Word or other classic green-liqueur cocktails.",
    priceWholesale: 6086.36,
    priceMrp: 6695,
    awards: [],
    pairings: [],
    highlights: [
      "Premium Italian green herbal liqueur",
      "Versatile as a digestif or cocktail modifier",
    ],
  },

  // ── Merry's ────────────────────────────────────────────────────────────────
  {
    slug: "merrys-irish-cream",
    name: "Merry's Irish Cream Original",
    brandSlug: "merrys",
    category: "liqueur",
    description:
      "Smooth, indulgent Irish cream liqueur from Robert A. Merry & Co. Ltd. Blended from Irish whiskey, fresh dairy cream, and natural cocoa, rich enough to sip alone, versatile enough for cocktails.",
    image: C.merrysIrishCream,
    volume: "700ml",
    alcoholPercentage: "17% ABV",
    country: "Ireland",
    region: "Ireland",
    flavors: "Irish Whiskey, Fresh Cream, Cocoa, Vanilla, Toffee",
    tastingNotes:
      "Velvety smooth on the nose with rich cream and cocoa. The palate delivers warm Irish whiskey, chocolate toffee, and a hint of vanilla. Long, luscious finish with lingering cream.",
    servingSuggestion:
      "Serve neat over ice, stirred into coffee, or blended into a Mudslide. Also extraordinary poured over vanilla ice cream as a simple dessert.",
    priceWholesale: 4450,
    priceMrp: 4895,
    awards: [],
    pairings: ["Coffee", "Dark chocolate", "Vanilla ice cream"],
    highlights: [
      "Blended from Irish whiskey and fresh dairy cream",
      "Rich cocoa and vanilla character",
      "Versatile, neat, on ice, or in cocktails",
    ],
  },
  {
    slug: "merrys-white-chocolate",
    name: "Merry's Irish Cream White Chocolate",
    brandSlug: "merrys",
    category: "liqueur",
    description:
      "A luxuriously sweet Irish cream liqueur with a white chocolate twist from Robert A. Merry & Co. Ltd. The same smooth, whiskey-cream base as the original, elevated with rich white chocolate and cocoa butter.",
    image: C.merrysWhiteChocolate,
    volume: "700ml",
    alcoholPercentage: "17% ABV",
    country: "Ireland",
    region: "Ireland",
    flavors: "White Chocolate, Fresh Cream, Cocoa Butter, Vanilla, Irish Whiskey",
    tastingNotes:
      "Sweet white chocolate and cream on the nose with a warm whiskey underpinning. Rich and indulgent on the palate, cocoa butter, vanilla, and cream in perfect balance. Long, sweet, creamy finish.",
    servingSuggestion:
      "Serve chilled over ice or use as a base for dessert cocktails. Extraordinary poured over strawberry or vanilla ice cream.",
    priceWholesale: 4450,
    priceMrp: 4895,
    awards: [],
    pairings: ["White chocolate desserts", "Vanilla ice cream", "Coffee"],
    highlights: [
      "White chocolate variant of the classic Irish cream",
      "Smooth, indulgent, and dessert-ready",
      "From Robert A. Merry & Co. Ltd, Ireland",
    ],
  },

  // ── Bro Code ───────────────────────────────────────────────────────────────
  {
    slug: "bro-code-beer",
    name: "Bro Code",
    brandSlug: "bro-code",
    category: "carbonated beverage",
    description:
      "A sweet, fruity, lightly fizzy carbonated alcoholic beverage in a 250ml beer-style glass bottle. At 15% ABV it carries far more punch than its size suggests, clear to light-coloured, easy-drinking, and built for the night out rather than the tasting room.",
    image: C.broCode,
    volume: "250ml",
    alcoholPercentage: "15% ABV",
    country: "India",
    region: "India",
    flavors: "Sweet, Fruity, Fizzy",
    tastingNotes:
      "Clear to light-coloured with visible carbonation. Sweet and fruity on the nose and palate, with a slight fizz carrying the flavour and a clean, quick finish.",
    servingSuggestion:
      "Serve well chilled straight from the bottle. Best over ice on a hot day, or as a ready-made mixer base with lime and soda.",
    priceWholesale: 509.3,
    priceMrp: 560.23,
    awards: [],
    pairings: ["Spiced street food", "Grilled meats", "Indian snacks"],
    highlights: [
      "15% ABV in a 250ml bottle",
      "Sweet, fruity, and slightly fizzy",
      "Beer-style glass bottle, carbonated alcoholic beverage",
    ],
  },

  // ── Bonga Bonga ────────────────────────────────────────────────────────────
  {
    slug: "bonga-bonga-mystery-liqueur",
    name: "Bonga Bonga Mystery Liqueur",
    brandSlug: "bonga-bonga",
    category: "liqueur",
    description:
      "The mystery is half the fun. Bonga Bonga is built on a blend of more than 40 herbs and botanicals, sweet and herbal up front, fruity through the middle, with spicy notes on the finish. A genuine mystery liqueur at a serious 30% ABV, poured from an unmistakable twin-necked bottle.",
    image: C.bongaBonga,
    volume: "750ml",
    alcoholPercentage: "30% ABV",
    country: "India",
    region: "India",
    flavors: "Sweet Herbs, Botanicals, Fruit, Warm Spice",
    tastingNotes:
      "Complex herbal aromatics from a base of 40+ herbs and botanicals. Sweet and herbal on entry, turning fruity mid-palate, with spicy notes lifting a long, warming finish.",
    servingSuggestion:
      "Serve chilled as a shot straight from the twin-necked bottle, or over ice as a herbal digestif. Also mixes well with cola, ginger beer, or citrus soda.",
    priceWholesale: 6431.82,
    priceMrp: 7075,
    awards: [],
    pairings: ["Light snacks", "Spiced appetizers", "Grilled meats"],
    highlights: [
      "Mystery liqueur built on 40+ herbs and botanicals",
      "Sweet, herbal, and fruity with spicy notes",
      "Iconic twin-necked bottle, made for sharing",
    ],
  },

  // ── VOGA Italia ────────────────────────────────────────────────────────────
  {
    slug: "voga-pinot-grigio",
    name: "VOGA Pinot Grigio",
    brandSlug: "voga-italia",
    category: "wine",
    description:
      "VOGA's flagship white in the iconic cylindrical bottle. Crafted from fruit grown in delle Venezie, the Veneto, Friuli-Venezia Giulia, and Trentino Alto Adige, Italy's top regions for Pinot Grigio. Subtle, elegant, and mineral-clean.",
    image: C.vogaPinotGrigio,
    volume: "750ml",
    alcoholPercentage: "12% ABV",
    country: "Italy",
    region: "Delle Venezie DOC, Italy",
    flavors: "White Peach, Yellow Apple, Ripe Pear, Citrus Zest, White Flowers",
    tastingNotes:
      "Subtle, elegant aromas of peach pulp, yellow apples, and white flowers. The palate is light and clean with vibrant lemon, green apple, and melon, balanced acidity, and a mineral, spring-water-like finish.",
    servingSuggestion:
      "Serve well chilled at 8–10°C. Delicious as an aperitivo, and pairs with light seafood, chicken, and rich, creamy pasta dishes.",
    priceWholesale: 3200,
    priceMrp: 3520,
    awards: ["Gold - Asia Wine Trophy 2023", "Gold - Mundus Vini 2023"],
    grapeVarietal: "100% Pinot Grigio",
    pairings: ["Light seafood", "Grilled chicken", "Creamy pasta", "Aperitivo"],
    highlights: [
      "Iconic cylindrical bottle with re-sealable cap",
      "Fruit from delle Venezie, Italy's top Pinot Grigio regions",
      "Light, clean, and mineral-driven",
    ],
  },
  {
    slug: "voga-moscato-gold",
    name: "VOGA Moscato Spumante Gold Edition",
    brandSlug: "voga-italia",
    category: "wine",
    description:
      "A naturally sweet sparkling Moscato in VOGA's signature gold cylindrical bottle. Crisp and lusciously sweet, with concentrated flavours of nectarine, peach, and apple balanced by a vibrant acidity. Low in alcohol, high in charm.",
    image: C.vogaMoscatoGold,
    volume: "750ml",
    alcoholPercentage: "7.5% ABV",
    country: "Italy",
    region: "Piemonte, Italy",
    flavors: "Spiced Peach, Ripe Apricot, Golden Raisin, Honeysuckle, Fresh Citrus",
    tastingNotes:
      "Vibrant and spritzy with aromas of spiced peach, golden raisin, and honeysuckle. Fruity-sweet medium body with fresh citrus and ripe apricot, finishing on green apple and a delicate chalky note.",
    servingSuggestion:
      "Serve well chilled at 6–8°C. Perfect as an aperitif or dessert wine, a natural match for spicy Asian cuisine, fresh berries, and lemon meringue pie.",
    priceWholesale: 4000,
    priceMrp: 4400,
    awards: [],
    grapeVarietal: "100% Moscato",
    pairings: ["Spicy Asian cuisine", "Fresh berries", "Lemon meringue pie", "Fruit desserts"],
    highlights: [
      "Naturally sweet sparkling Moscato at just 7.5% ABV",
      "Concentrated peach and nectarine, balanced by vibrant acidity",
      "Signature gold cylindrical bottle",
    ],
  },
  {
    slug: "voga-moscato-igp",
    name: "VOGA Moscato Provincia di Pavia IGT Frizzante",
    brandSlug: "voga-italia",
    category: "wine",
    description:
      "VOGA's classic frizzante Moscato in the chic cylindrical bottle. Naturally sweet with a lively, gentle sparkle, grapes from the Pavia hills of Lombardy deliver absolute refreshment at just 7.5% ABV.",
    image: C.vogaMoscatoIgp,
    volume: "750ml",
    alcoholPercentage: "7.5% ABV",
    country: "Italy",
    region: "Provincia di Pavia IGP, Lombardy, Italy",
    flavors: "Spiced Peach, Golden Raisin, Honeysuckle, Green Apple, Fresh Citrus",
    tastingNotes:
      "Aromas of spiced peach, golden raisin, and honeysuckle. Vibrant and spritzy with a fruity-sweet medium body, finishing on green apple, white nut, and a delicate chalky note. Unoaked and refreshingly clean.",
    servingSuggestion:
      "Serve well chilled at 6–8°C. A versatile sweet sipper, pair with spicy Asian dishes, fresh berries, lemon meringue pie, and fruit cobblers.",
    priceWholesale: 3200,
    priceMrp: 3520,
    awards: ["Gold - Berliner Wine Trophy 2023"],
    grapeVarietal: "100% Moscato",
    pairings: ["Spicy Asian dishes", "Fresh berries", "Lemon meringue pie", "Fruit cobblers"],
    highlights: [
      "Frizzante style, gently sparkling and naturally sweet",
      "Just 7.5% ABV, light and endlessly refreshing",
      "Chic cylindrical bottle with re-sealable cap",
    ],
  },
  {
    slug: "voga-merlot",
    name: "VOGA Merlot",
    brandSlug: "voga-italia",
    category: "wine",
    description:
      "A smooth, sun-ripened Merlot from Sicily in VOGA's unmistakable cylindrical bottle. Unoaked and fruit-forward, juicy dark berries, soft tannins, and a rounded vanilla warmth that makes it dangerously easy to drink.",
    image: C.vogaMerlot,
    volume: "750ml",
    alcoholPercentage: "13% ABV",
    country: "Italy",
    region: "Terre Siciliane, Sicily, Italy",
    flavors: "Dark Berries, Black Plum, Vanilla, Soft Spice, Hint of Tobacco",
    tastingNotes:
      "Deep ruby with bluish reflections. Fruity berry aromas lead to a smooth, rounded palate of dark plum and vanilla with a subtle tobacco note. Balanced body, gentle acidity, and soft tannins on the finish.",
    servingSuggestion:
      "Serve at 16–18°C. A versatile red for grilled meats, pasta with tomato-based sauces, pizza, and medium-aged cheeses.",
    priceWholesale: 3200,
    priceMrp: 3520,
    awards: [],
    grapeVarietal: "100% Merlot",
    pairings: ["Grilled meats", "Tomato-based pasta", "Pizza", "Medium-aged cheese"],
    highlights: [
      "Sun-ripened Sicilian fruit, smooth and generous",
      "Unoaked, fruit-forward style",
      "Iconic cylindrical bottle with re-sealable cap",
    ],
  },

  // ── Galanti ────────────────────────────────────────────────────────────────
  {
    slug: "galanti-cuvee-privata-spumante",
    name: "Galanti Sparkling Private Cuvée",
    brandSlug: "galanti",
    category: "wine",
    description:
      "Galanti's celebratory extra dry spumante from the Veneto. Pale yellow with brilliant reflections and extremely fine bubbles, citrus, white flowers, and a touch of toasted brioche in an elegant, approachable style.",
    image: C.galantiCuveePrivata,
    volume: "750ml",
    alcoholPercentage: "11% ABV",
    country: "Italy",
    region: "Veneto, Italy",
    flavors:
      "Green Apple, Lime, White Flowers, Apricot, Toasted Brioche",
    tastingNotes:
      "Pale, almost transparent yellow with extremely fine bubbles. Expressive aromas of Granny Smith apple, lime, and white flowers with a touch of toasted brioche. Lively, refreshing attack with creamy mousse and a pleasantly long, fluid finish.",
    servingSuggestion:
      "Serve well chilled at 6–8°C in a flute. A perfect celebratory aperitif, pairs with light seafood, fried appetizers, and soft cheeses. Also an excellent Spritz base.",
    grapeVarietal: "Italian white varietals",
    priceWholesale: 2330,
    priceMrp: 2563,
    awards: [],
    pairings: ["Light seafood", "Fried appetizers", "Soft cheeses", "Aperitivo"],
    highlights: [
      "Extra dry spumante, crisp with a hint of softness",
      "Extremely fine, persistent bubbles",
      "Elegant celebratory style from the Veneto",
    ],
  },

  // ── Ca' del Lago ───────────────────────────────────────────────────────────
  {
    slug: "ca-del-lago-pinot-grigio",
    name: "Ca' del Lago Pinot Grigio Provincia di Pavia IGT",
    brandSlug: "ca-del-lago",
    category: "wine",
    description:
      "A crisp, fresh Pinot Grigio from delle Venezie with a fuller-bodied, unoaked style. Pear drops, white peaches, and a hint of elderflower, an honest, food-friendly Italian white for everyday drinking.",
    image: C.caDelLagoPinotGrigio,
    volume: "750ml",
    alcoholPercentage: "11% ABV",
    country: "Italy",
    region: "Provincia di Pavia IGT, Lombardia, Italy",
    flavors: "Pear Drops, White Peach, Elderflower, Citrus, Stone Fruit",
    tastingNotes:
      "Radiant pale golden hue. Delicious balance of pear drops, white peach, and hints of elderflower on the nose. Crisp and fresh on the palate with good mouth-feel and a lovely balance of fruit and acidity.",
    servingSuggestion:
      "Serve chilled at 8–10°C. Pairs with light salads, grilled fish, chicken, and antipasti, or simply as a crisp aperitif.",
    priceWholesale: 2180,
    priceMrp: 2398,
    awards: [],
    grapeVarietal: "100% Pinot Grigio",
    pairings: ["Grilled fish", "Light salads", "Antipasti", "Chicken dishes"],
    highlights: [
      "Fuller-bodied yet unoaked style",
      "Provincia di Pavia IGT, Northern Italy",
      "Crisp, fresh, and food-friendly",
    ],
  },
  {
    slug: "ca-del-lago-soave",
    name: "Ca' del Lago Soave DOC",
    brandSlug: "ca-del-lago",
    category: "wine",
    description:
      "A classic Soave from the volcanic hills east of Verona, made from the Garganega grape. Zesty citrus, white peach, and the appellation's signature bitter-almond finish, one of Italy's great-value white wines.",
    image: C.caDelLagoSoave,
    volume: "750ml",
    alcoholPercentage: "11.5% ABV",
    country: "Italy",
    region: "Soave DOC, Veneto, Italy",
    flavors: "Citrus, White Peach, Green Apple, White Flowers, Bitter Almond",
    tastingNotes:
      "Pale straw yellow. Delicate aromas of white flowers, apple, and citrus. Zesty and fresh on the palate with white peach, a saline mineral streak, and Soave's signature bitter-almond note on the finish.",
    servingSuggestion:
      "Serve chilled at 6–8°C. A natural partner for seafood risotto, grilled white fish, fresh cheeses, and light vegetarian dishes.",
    priceWholesale: 2180,
    priceMrp: 2398,
    awards: [],
    grapeVarietal: "Garganega",
    pairings: ["Seafood risotto", "Grilled white fish", "Fresh cheeses", "Light vegetarian dishes"],
    highlights: [
      "Classic Garganega from the volcanic hills of Soave",
      "Signature bitter-almond finish",
      "One of Italy's great-value DOC whites",
    ],
  },
  {
    slug: "ca-del-lago-chardonnay",
    name: "Ca' del Lago Chardonnay d'Italia",
    brandSlug: "ca-del-lago",
    category: "wine",
    description:
      "An unoaked Italian Chardonnay that lets the fruit do the talking. Ripe orchard fruit, melon, and citrus with a soft, rounded texture, approachable, versatile, and built for the table.",
    image: C.caDelLagoChardonnay,
    volume: "750ml",
    alcoholPercentage: "11% ABV",
    country: "Italy",
    region: "Veneto, Italy",
    flavors: "Yellow Apple, Melon, Citrus, Peach, White Blossom",
    tastingNotes:
      "Bright straw yellow. Inviting aromas of yellow apple, melon, and white blossom. Soft and rounded on the palate with ripe peach and citrus, fresh balancing acidity, and a clean, fruit-driven finish.",
    servingSuggestion:
      "Serve chilled at 8–10°C. Pairs with roast chicken, creamy pasta, grilled prawns, and mild cheeses.",
    priceWholesale: 2180,
    priceMrp: 2398,
    awards: [],
    grapeVarietal: "100% Chardonnay",
    pairings: ["Roast chicken", "Creamy pasta", "Grilled prawns", "Mild cheeses"],
    highlights: [
      "Unoaked, pure, fruit-forward Chardonnay",
      "Soft, rounded, and versatile at the table",
    ],
  },
  {
    slug: "ca-del-lago-chianti",
    name: "Ca' del Lago Chianti DOCG",
    brandSlug: "ca-del-lago",
    category: "wine",
    description:
      "A Sangiovese-based Chianti from the heart of Tuscany. Dark cherry, blackcurrant, and a savory earthy edge with lively acidity, the honest, food-loving red that built Italy's reputation at the dinner table.",
    image: C.caDelLagoChianti,
    volume: "750ml",
    alcoholPercentage: "12.5% ABV",
    country: "Italy",
    region: "Chianti DOCG, Tuscany, Italy",
    flavors: "Dark Cherry, Blackcurrant, Red Plum, Dried Herbs, Earthy Spice",
    tastingNotes:
      "Bright ruby red. Aromas of ripe dark cherry and blackcurrant open up with air, revealing subtle earthy and strawberry notes. Medium-bodied with lively acidity, dusty tannins, and a savory, persistent finish.",
    servingSuggestion:
      "Serve at 16–18°C. Made for Italian food, red meats, lasagne, pizza, and tomato-based dishes.",
    priceWholesale: 2574.55,
    priceMrp: 2832,
    awards: [],
    grapeVarietal: "Sangiovese",
    pairings: ["Red meats", "Lasagne", "Pizza", "Tomato-based dishes"],
    highlights: [
      "DOCG certified, Tuscany's benchmark appellation",
      "Sangiovese-led, food-loving structure",
      "Lively acidity and a savory finish",
    ],
  },
  {
    slug: "ca-del-lago-cabernet-sauvignon",
    name: "Ca' del Lago Cabernet Sauvignon",
    brandSlug: "ca-del-lago",
    category: "wine",
    description:
      "An approachable Italian Cabernet Sauvignon, ripe blackcurrant and dark plum with a gentle herbal edge and smooth tannins. Everything you want from the grape, in an easy-drinking, food-friendly style.",
    image: C.caDelLagoCabernet,
    volume: "750ml",
    alcoholPercentage: "11% ABV",
    country: "Italy",
    region: "Veneto, Italy",
    flavors: "Blackcurrant, Dark Plum, Black Cherry, Green Herbs, Sweet Spice",
    tastingNotes:
      "Deep ruby red. Ripe blackcurrant and dark plum on the nose with a subtle herbaceous lift. Medium-bodied with smooth, supple tannins, juicy dark fruit, and a warm, gently spiced finish.",
    servingSuggestion:
      "Serve at 16–18°C. Pairs with grilled steak, roast lamb, hard cheeses, and hearty pasta dishes.",
    priceWholesale: 2180,
    priceMrp: 2398,
    awards: [],
    grapeVarietal: "100% Cabernet Sauvignon",
    pairings: ["Grilled steak", "Roast lamb", "Hard cheeses", "Hearty pasta"],
    highlights: [
      "Ripe, approachable Cabernet character",
      "Smooth tannins, easy-drinking and food-friendly",
    ],
  },
];

// ── Cocktails ─────────────────────────────────────────────────────────────────
// productSlug is resolved to productId at seed time
type IngredientInput = {
  amount: string;
  name: string;
  order: number;
  productSlug?: string;
};

const cocktails: Array<{
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  difficulty: CocktailDifficulty;
  category: string;
  base: string;
  method: string;
  garnish?: string;
  isFeatured?: boolean;
  featuredOrder?: number;
  ingredients: IngredientInput[];
}> = [
  {
    slug: "hemingway-special",
    title: "Hemingway Special",
    description:
      "A daiquiri variation created for Ernest Hemingway himself, tart and complex with maraschino and grapefruit, no sugar added.",
    imageUrl: C.hemingway,
    difficulty: CocktailDifficulty.Medium,
    category: "Classic",
    base: "Maraschino Originale",
    method: "Shake and double strain",
    garnish: "Lime zest",
    ingredients: [
      { amount: "60ml", name: "White rum", order: 0 },
      { amount: "30ml", name: "Fresh pink grapefruit juice", order: 1 },
      {
        amount: "15ml",
        name: "Luxardo Maraschino Originale",
        productSlug: "luxardo-maraschino-originale",
        order: 2,
      },
      { amount: "15ml", name: "Fresh lime juice", order: 3 },
      { amount: "7.5ml", name: "Simple syrup", order: 4 },
    ],
  },
  {
    slug: "maratonic",
    title: "Maratonic",
    description:
      "A simple, elegant highball showcasing the nutty cherry notes of Maraschino Originale, lengthened with tonic and lifted with absinthe.",
    imageUrl: C.maratonic,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Maraschino Originale",
    method: "Build",
    garnish: "Rosemary sprig, cucumber slice",
    ingredients: [
      {
        amount: "45ml",
        name: "Luxardo Maraschino Originale",
        productSlug: "luxardo-maraschino-originale",
        order: 0,
      },
      { amount: "7.5ml", name: "Fresh lemon juice", order: 1 },
      { amount: "Top with", name: "Tonic water", order: 2 },
      {
        amount: "Spray of",
        name: "Luxardo Absinthe",
        productSlug: "luxardo-absinthe-fata-verde",
        order: 3,
      },
    ],
  },
  {
    slug: "aviation",
    title: "Aviation",
    description:
      "A pre-Prohibition classic with a pale sky-blue hue. Gin, maraschino, and lemon, floral, complex, and effortlessly beautiful in the glass.",
    imageUrl: C.aviation,
    difficulty: CocktailDifficulty.Medium,
    category: "Classic",
    base: "Maraschino Originale",
    method: "Shake and double strain",
    garnish: "Lemon zest, Luxardo cherry",
    isFeatured: true,
    featuredOrder: 1,
    ingredients: [
      {
        amount: "45ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "30ml",
        name: "Luxardo Maraschino Originale",
        productSlug: "luxardo-maraschino-originale",
        order: 1,
      },
      { amount: "15ml", name: "Fresh lemon juice", order: 2 },
    ],
  },
  {
    slug: "morlacco-fizz",
    title: "Morlacco Fizz",
    description:
      "A lively, blood-red fizz built around the intense cherry character of Sangue Morlacco, brightened with lemon and gin.",
    imageUrl: C.morlaccoFizz,
    difficulty: CocktailDifficulty.Medium,
    category: "Modern",
    base: "Cherry Liqueur",
    method: "Shake and fine strain",
    garnish: "Luxardo cherry",
    ingredients: [
      {
        amount: "45ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      { amount: "20ml", name: "Fresh lemon juice", order: 1 },
      { amount: "20ml", name: "Maraschino cherry juice", order: 2 },
      {
        amount: "15ml",
        name: "Luxardo Cherry Liqueur",
        productSlug: "luxardo-cherry-liqueur",
        order: 3,
      },
    ],
  },
  {
    slug: "cherry-negroni",
    title: "Cherry Negroni",
    description:
      "A rich, deeply fruited twist on the Negroni, Sangue Morlacco stands in for Campari, adding a concentrated cherry sweetness alongside the vermouth.",
    imageUrl: C.cherryNegroni,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Cherry Liqueur",
    method: "Stir",
    garnish: "Lemon zest, Luxardo cherry",
    isFeatured: true,
    featuredOrder: 2,
    ingredients: [
      {
        amount: "45ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "25ml",
        name: "Luxardo Cherry Liqueur",
        productSlug: "luxardo-cherry-liqueur",
        order: 1,
      },
      { amount: "25ml", name: "Sweet vermouth", order: 2 },
    ],
  },
  {
    slug: "luxi-style",
    title: "Luxi Style",
    description:
      "A breezy, cherry-forward highball, gin and Sangue Morlacco lengthened with soda. A perfect long drink for a warm evening.",
    imageUrl: C.luxiStyle,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Cherry Liqueur",
    method: "Build",
    garnish: "Rosemary, lemon zest",
    ingredients: [
      {
        amount: "45ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "15ml",
        name: "Luxardo Cherry Liqueur",
        productSlug: "luxardo-cherry-liqueur",
        order: 1,
      },
      { amount: "Top with", name: "Soda water", order: 2 },
    ],
  },
  {
    slug: "vacanza",
    title: "Vacanza",
    description:
      "Holiday in a glass. Luxardo Aperitivo and Triple Sec shake together with fresh pink grapefruit for a bright, bittersweet serve.",
    imageUrl: C.vacanza,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Triple Sec",
    method: "Shake and strain",
    garnish: "Grapefruit zest",
    ingredients: [
      {
        amount: "40ml",
        name: "Luxardo Aperitivo",
        productSlug: "luxardo-aperitivo",
        order: 0,
      },
      { amount: "40ml", name: "Fresh pink grapefruit juice", order: 1 },
      {
        amount: "20ml",
        name: "Luxardo Triple Sec",
        productSlug: "luxardo-triple-sec",
        order: 2,
      },
    ],
  },
  {
    slug: "white-lady",
    title: "White Lady",
    description:
      "A silky, sharp pre-Prohibition classic. Gin, triple sec, and fresh lemon, elegant in its simplicity and properly citrusy.",
    imageUrl: C.whiteLady,
    difficulty: CocktailDifficulty.Medium,
    category: "Classic",
    base: "Triple Sec",
    method: "Shake and strain",
    garnish: "Lemon zest",
    isFeatured: true,
    featuredOrder: 3,
    ingredients: [
      {
        amount: "60ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "30ml",
        name: "Luxardo Triple Sec",
        productSlug: "luxardo-triple-sec",
        order: 1,
      },
      { amount: "10ml", name: "Fresh lemon juice", order: 2 },
    ],
  },
  {
    slug: "margarita",
    title: "Margarita",
    description:
      "The world's most ordered cocktail. Earthy tequila, bright lime, and orange liqueur, deceptively simple, deceptively hard to get right.",
    imageUrl: C.margarita,
    difficulty: CocktailDifficulty.Easy,
    category: "Classic",
    base: "Triple Sec",
    method: "Shake and double strain",
    garnish: "Lime zest, salt rim",
    ingredients: [
      { amount: "60ml", name: "Tequila Blanco", order: 0 },
      {
        amount: "10ml",
        name: "Luxardo Triple Sec",
        productSlug: "luxardo-triple-sec",
        order: 1,
      },
      { amount: "10ml", name: "Fresh lime juice", order: 2 },
    ],
  },
  {
    slug: "negroni",
    title: "Negroni",
    description:
      "The iconic Italian aperitivo. Equal parts gin, vermouth, and bitter, perfectly balanced, bittersweet, and impossible to improve upon.",
    imageUrl: C.negroni,
    difficulty: CocktailDifficulty.Easy,
    category: "Classic",
    base: "Luxardo Bitter",
    method: "Build over ice",
    garnish: "Orange peel",
    isFeatured: true,
    featuredOrder: 0,
    ingredients: [
      {
        amount: "40ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "40ml",
        name: "Luxardo Bitter Rosso",
        productSlug: "luxardo-bitter-rosso",
        order: 1,
      },
      { amount: "40ml", name: "Sweet vermouth", order: 2 },
    ],
  },
  {
    slug: "bitter-shakerato",
    title: "Bitter Shakerato",
    description:
      "An Italian institution. Luxardo Bitter shaken hard with ice until cold and frothy, strained into a coupe, intensely herbal and refreshing.",
    imageUrl: C.shakerato,
    difficulty: CocktailDifficulty.Easy,
    category: "Classic",
    base: "Luxardo Bitter",
    method: "Shake hard and double strain",
    garnish: "Lemon zest",
    ingredients: [
      {
        amount: "60ml",
        name: "Luxardo Bitter Rosso",
        productSlug: "luxardo-bitter-rosso",
        order: 0,
      },
    ],
  },
  {
    slug: "boulevardier",
    title: "Boulevardier",
    description:
      "The Negroni's autumnal cousin, rye whisky replaces gin, adding a spicy warmth that pairs beautifully with Luxardo Bitter and sweet vermouth.",
    imageUrl: C.boulevardier,
    difficulty: CocktailDifficulty.Easy,
    category: "Classic",
    base: "Luxardo Bitter",
    method: "Stir",
    garnish: "Orange peel",
    ingredients: [
      { amount: "45ml", name: "Rye whisky", order: 0 },
      {
        amount: "30ml",
        name: "Luxardo Bitter Rosso",
        productSlug: "luxardo-bitter-rosso",
        order: 1,
      },
      { amount: "30ml", name: "Sweet vermouth", order: 2 },
    ],
  },
  {
    slug: "bianco-negroni",
    title: "Bianco Negroni",
    description:
      "The Negroni gone clear. Luxardo Bitter Bianco brings the same bittersweet backbone without the red, paired with gin and dry vermouth for a crisp, elegant aperitivo.",
    imageUrl: C.biancoNegroni,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Luxardo Bitter Bianco",
    method: "Stir",
    garnish: "Lemon or grapefruit peel",
    ingredients: [
      {
        amount: "30ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "30ml",
        name: "Luxardo Bitter Bianco",
        productSlug: "luxardo-bitter-bianco",
        order: 1,
      },
      { amount: "30ml", name: "Dry vermouth", order: 2 },
    ],
  },
  {
    slug: "bianco-spritz",
    title: "Bianco Spritz",
    description:
      "A bright, sunny spritz built on Luxardo Bitter Bianco, lengthened with sparkling wine and soda. Bittersweet citrus and fine bubbles, made for long afternoons.",
    imageUrl: C.biancoSpritz,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Luxardo Bitter Bianco",
    method: "Build over ice",
    garnish: "Orange slice",
    ingredients: [
      {
        amount: "45ml",
        name: "Luxardo Bitter Bianco",
        productSlug: "luxardo-bitter-bianco",
        order: 0,
      },
      {
        amount: "90ml",
        name: "Galanti Sparkling Private Cuvée",
        productSlug: "galanti-cuvee-privata-spumante",
        order: 1,
      },
      { amount: "30ml", name: "Soda water", order: 2 },
    ],
  },
  {
    slug: "last-word",
    title: "Last Word",
    description:
      "A Prohibition-era classic of equal parts, with Luxardo Del Santo standing in for the usual herbal liqueur. Gin, herbs, maraschino, and lime in sharp, perfect balance.",
    imageUrl: C.lastWord,
    difficulty: CocktailDifficulty.Medium,
    category: "Classic",
    base: "Luxardo Del Santo",
    method: "Shake and strain",
    garnish: "Luxardo Maraschino cherry",
    ingredients: [
      {
        amount: "22.5ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "22.5ml",
        name: "Luxardo Del Santo",
        productSlug: "luxardo-del-santo",
        order: 1,
      },
      {
        amount: "22.5ml",
        name: "Luxardo Maraschino Originale",
        productSlug: "luxardo-maraschino-originale",
        order: 2,
      },
      { amount: "22.5ml", name: "Fresh lime juice", order: 3 },
    ],
  },
  {
    slug: "sorrentino",
    title: "Sorrentino",
    description:
      "A Spritz-style serve layering Limoncello, Luxardo Bitter, and sweet vermouth, bright, complex, and topped with soda for lift.",
    imageUrl: C.sorrentino,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Luxardo Bitter",
    method: "Build over ice",
    garnish: "Orange peel",
    ingredients: [
      { amount: "30ml", name: "Luxardo Limoncello", order: 0 },
      {
        amount: "30ml",
        name: "Luxardo Bitter Rosso",
        productSlug: "luxardo-bitter-rosso",
        order: 1,
      },
      { amount: "30ml", name: "Sweet vermouth", order: 2 },
      { amount: "Top with", name: "Soda water", order: 3 },
    ],
  },
  {
    slug: "jungle-samba",
    title: "Jungle Samba",
    description:
      "A tropical explosion of rum, pineapple, and lime with the anise punch of Sambuca and the herbal edge of Luxardo Bitter.",
    imageUrl: C.jungleSamba,
    difficulty: CocktailDifficulty.Advanced,
    category: "Modern",
    base: "Luxardo Sambuca",
    method: "Shake and strain",
    garnish: "Orange peel",
    ingredients: [
      { amount: "35ml", name: "White rum", order: 0 },
      {
        amount: "15ml",
        name: "Luxardo Bitter Rosso",
        productSlug: "luxardo-bitter-rosso",
        order: 1,
      },
      {
        amount: "10ml",
        name: "Luxardo Sambuca dei Cesari",
        productSlug: "luxardo-sambuca",
        order: 2,
      },
      { amount: "45ml", name: "Fresh pineapple juice", order: 3 },
      { amount: "15ml", name: "Fresh lime juice", order: 4 },
      { amount: "1 bar spoon", name: "Demerara sugar", order: 5 },
    ],
  },
  {
    slug: "aperitivo-spritz",
    title: "Aperitivo Spritz",
    description:
      "The quintessential sunset drink. Luxardo Aperitivo and Prosecco with soda, light, bubbly, and bittersweet. Named after the city, made for the moment.",
    imageUrl: C.aperitivoSpritz,
    difficulty: CocktailDifficulty.Easy,
    category: "Classic",
    base: "Luxardo Aperitivo",
    method: "Build over ice",
    garnish: "Orange wheel",
    isFeatured: true,
    featuredOrder: 4,
    ingredients: [
      {
        amount: "60ml",
        name: "Luxardo Aperitivo",
        productSlug: "luxardo-aperitivo",
        order: 0,
      },
      { amount: "50ml", name: "Prosecco", order: 1 },
      { amount: "Top with", name: "Soda water", order: 2 },
    ],
  },
  {
    slug: "bicicletta",
    title: "Bicicletta",
    description:
      "Drier and more bitter than the Spritz, Luxardo Aperitivo with Aranciata Amara, named after the wobbly bicycle rides home.",
    imageUrl: C.bicicletta,
    difficulty: CocktailDifficulty.Easy,
    category: "Classic",
    base: "Luxardo Aperitivo",
    method: "Build over ice",
    garnish: "Orange zest",
    ingredients: [
      {
        amount: "50ml",
        name: "Luxardo Aperitivo",
        productSlug: "luxardo-aperitivo",
        order: 0,
      },
      {
        amount: "Top with",
        name: "Aranciata Amara (or fresh orange juice)",
        order: 1,
      },
    ],
  },
  {
    slug: "il-santo",
    title: "Il Santo",
    description:
      "Complex and layered, gin, aperitivo, and maraschino with lime. A house cocktail that shows what Luxardo's range can do together.",
    imageUrl: C.ilSanto,
    difficulty: CocktailDifficulty.Advanced,
    category: "Modern",
    base: "Luxardo Aperitivo",
    method: "Shake and strain",
    garnish: "Orange zest",
    ingredients: [
      {
        amount: "45ml",
        name: "Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      {
        amount: "15ml",
        name: "Luxardo Aperitivo",
        productSlug: "luxardo-aperitivo",
        order: 1,
      },
      { amount: "15ml", name: "Fresh lime juice", order: 2 },
      {
        amount: "10ml",
        name: "Luxardo Maraschino Originale",
        productSlug: "luxardo-maraschino-originale",
        order: 3,
      },
    ],
  },
  {
    slug: "angioletto-and-lime",
    title: "Angioletto & Lime",
    description:
      "Simple and indulgent, Luxardo's hazelnut liqueur with fresh lime. The citrus cuts the sweetness and makes it unexpectedly easy to drink.",
    imageUrl: C.angiolettoLime,
    difficulty: CocktailDifficulty.Easy,
    category: "Modern",
    base: "Luxardo Angioletto",
    method: "Stir over ice",
    garnish: "Lime wedges",
    ingredients: [
      {
        amount: "60ml",
        name: "Luxardo Hazelnut Liqueur",
        productSlug: "luxardo-hazelnut-liqueur",
        order: 0,
      },
      { amount: "15ml", name: "Fresh lime juice", order: 1 },
    ],
  },
];

// ── Bartenders ────────────────────────────────────────────────────────────────
// TODO: move to admin UI once the Bartender model is fully established
const bartenders = [
  {
    // TODO: confirm full legal name spelling
    name: "Amrit Tamang Waiba",
    slug: "amrit-tamang-waiba",
    role: "Brand Ambassador",
    // TODO: replace with real bio
    bio: "Brand Ambassador for Drink It Nepal. A passionate cocktail creator known for boundary-pushing, flavour-forward signature serves across Kathmandu.",
    // TODO: replace with real quote
    quote: "Every great cocktail tells a story, I just help you find yours.",
    // TODO: add real Instagram handle
    instagramHandle: null as string | null,
    photoUrl: "/home/bartender.jpg",
  },
];

// ── Amrit's signature cocktails ───────────────────────────────────────────────
// TODO: add real cocktail photography to Cloudinary and replace all imageUrl placeholders
type AmritCocktailInput = {
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  difficulty: CocktailDifficulty;
  category: string;
  base: string;
  method: string;
  garnish?: string;
  ingredients: IngredientInput[];
};

const amritCocktails: AmritCocktailInput[] = [
  {
    slug: "summer-scandal",
    title: "Summer Scandal",
    base: "Gin",
    method: "Shake and double strain",
    garnish: "3 drops basil oil",
    difficulty: CocktailDifficulty.Easy,
    category: "Signature",
    description:
      "A smoky, tangy twist featuring strawberry infused gin with smoked tomato water and dry vermouth.",
    imageUrl: C.summerScandal,
    ingredients: [
      {
        amount: "45ml",
        name: "Strawberry Infused Gin",
        order: 0,
      },
      { amount: "20ml", name: "Dry Vermouth", order: 1 },
      { amount: "20ml", name: "Smoked Tomato Water Cordial", order: 2 },
      { amount: "15ml", name: "Lime Juice", order: 3 },
    ],
  },
  {
    slug: "under-the-fig-tree",
    title: "Under The Fig Tree",
    base: "Gin",
    method: "Batched & stirred",
    garnish: "Fig leaf circle & orange zest",
    difficulty: CocktailDifficulty.Medium,
    category: "Signature",
    description:
      "Fig leaf infused gin meets toasted coconut Luxardo Bitter Rosso, a deeply aromatic, contemplative serve.",
    imageUrl: C.underTheFigTree,
    ingredients: [
      {
        amount: "45ml",
        name: "Fig Leaf Infused Gin",
        order: 0,
      },
      {
        amount: "20ml",
        name: "Toasted Coconut Infused Luxardo Bitter Rosso",
        productSlug: "luxardo-bitter-rosso",
        order: 1,
      },
      {
        amount: "10ml",
        name: "Luxardo Angioletto Hazelnut Liqueur",
        productSlug: "luxardo-hazelnut-liqueur",
        order: 2,
      },
      { amount: "10ml", name: "Dry Vermouth", order: 3 },
      { amount: "1 drop", name: "Saline Solution", order: 4 },
    ],
  },
  {
    slug: "mid-night-offering",
    title: "Mid Night Offering",
    base: "The Whistler",
    method: "Batched and stirred",
    garnish: "Dates & orange zest",
    difficulty: CocktailDifficulty.Advanced,
    category: "Signature",
    description:
      "Whistler's Triple Oak Whiskey intensified with black garlic and coffee, a dark, complex ritual in a glass.",
    imageUrl: C.midNightOffering,
    ingredients: [
      {
        amount: "60ml",
        name: "Whistler's Triple Oak Whiskey",
        productSlug: "the-whistler-irish-whiskey",
        order: 0,
      },
      { amount: "10ml", name: "Black Garlic & Coffee Cordial", order: 1 },
      { amount: "2 dsh", name: "Saline Solution", order: 2 },
      {
        amount: "3 dsh",
        name: "Coffee Bitter",
        productSlug: "luxardo-coffee-bitter",
        order: 3,
      },
      {
        amount: "2 dsh",
        name: "Orange Bitter",
        productSlug: "luxardo-orange-bitter",
        order: 4,
      },
    ],
  },
  {
    slug: "oh-mami",
    title: "Oh Mami",
    base: "Gin",
    method: "Batched and stirred",
    garnish: "Burnt cherry tomatoes",
    difficulty: CocktailDifficulty.Advanced,
    category: "Signature",
    description:
      "A clarified, umami-forward cocktail, gin meets tomato, fig, timmur and milk for an unforgettable savoury serve.",
    imageUrl: C.ohMami,
    ingredients: [
      {
        amount: "50ml",
        name: "Gin",
        order: 0,
      },
      { amount: "22.5ml", name: "Fig & Timmur Cordial", order: 1 },
      { amount: "22.5ml", name: "Lime Juice", order: 2 },
      { amount: "22.5ml", name: "Tomato Juice", order: 3 },
      { amount: "3 dsh", name: "Tabasco Sauce", order: 4 },
      { amount: "3 dsh", name: "Worcestershire Sauce", order: 5 },
      { amount: "25ml", name: "Milk", order: 6 },
    ],
  },
  {
    slug: "wild-seduction",
    title: "Wild Seduction",
    base: "The Whistler",
    method: "Stir",
    garnish: "Mushroom",
    difficulty: CocktailDifficulty.Medium,
    category: "Signature",
    description:
      "Whiskey stirred with shiitake cordial and MSG, deeply savoury, umami-rich, and utterly unexpected.",
    imageUrl: C.wildSeduction,
    ingredients: [
      {
        amount: "60ml",
        name: "Whistler's Triple Oak Whiskey",
        productSlug: "the-whistler-irish-whiskey",
        order: 0,
      },
      { amount: "10ml", name: "Shiitake Cordial", order: 1 },
      { amount: "4 drops", name: "MSG Solution", order: 2 },
      {
        amount: "2 dsh",
        name: "Rhubarb Bitters",
        productSlug: "luxardo-rhubarb-bitter",
        order: 3,
      },
    ],
  },
  {
    slug: "purple-tease",
    title: "Purple Tease",
    base: "Gin",
    method: "Shake",
    garnish: "Lavender",
    difficulty: CocktailDifficulty.Easy,
    category: "Signature",
    description:
      "Lavender infused gin shaken with tropical fruits and strawberry foam, vibrant, playful and aromatic.",
    imageUrl: C.purpleTease,
    ingredients: [
      {
        amount: "60ml",
        name: "Lavender Infused Luxardo London Dry Gin",
        productSlug: "luxardo-london-dry-gin",
        order: 0,
      },
      { amount: "20ml", name: "Orange Oleo Saccharum", order: 1 },
      { amount: "20ml", name: "Lime Juice", order: 2 },
      { amount: "20ml", name: "Pineapple Juice", order: 3 },
      { amount: "30ml", name: "Mango Puree", order: 4 },
      { amount: "top", name: "Strawberry Foam", order: 5 },
    ],
  },
  {
    slug: "smoke-and-dust",
    title: "Smoke & Dust",
    base: "Gin",
    method: "Shake and strain",
    garnish: "Smoked orange peel",
    difficulty: CocktailDifficulty.Advanced,
    category: "Signature",
    description:
      "Gin and Sangue Morlacco lifted with liquid smoke and orange, a theatrical, complex cocktail with depth.",
    imageUrl: C.smokeAndDust,
    ingredients: [
      {
        amount: "20ml",
        name: "Gin",
        order: 0,
      },
      {
        amount: "20ml",
        name: "Luxardo Sangue Morlacco",
        productSlug: "luxardo-cherry-liqueur",
        order: 1,
      },
      { amount: "2 drops", name: "Liquid Smoke", order: 2 },
      { amount: "20ml", name: "Orange Juice", order: 3 },
      {
        amount: "20ml",
        name: "Luxardo Maraschino Originale",
        productSlug: "luxardo-maraschino-originale",
        order: 4,
      },
      {
        amount: "2 dash",
        name: "Luxardo Orange Bitters",
        productSlug: "luxardo-orange-bitter",
        order: 5,
      },
      { amount: "10ml", name: "Lime Juice", order: 6 },
    ],
  },
];

// ── Carousel slides ───────────────────────────────────────────────────────────
const carouselSlides = [
  {
    image: C.carousel1,
    altText: "Premium spirits collection",
    order: 0,
    isActive: true,
  },
  {
    image: C.carousel2,
    altText: "Luxury drinks experience",
    order: 1,
    isActive: true,
  },
  {
    image: C.carousel3,
    altText: "Fine wines and gins",
    order: 2,
    isActive: true,
  },
  {
    image: C.carousel4,
    altText: "Luxardo Maraschino",
    order: 3,
    isActive: true,
  },
];

// ── Company stats ─────────────────────────────────────────────────────────────
const companyStats = [
  { value: "27+", label: "Premium Spirits", icon: "Wine", order: 0 },
  { value: "3+", label: "Years Operating", icon: "Award", order: 1 },
  { value: "1000+", label: "Happy Clients", icon: "Users", order: 2 },
  { value: "50+", label: "Expert Reviews", icon: "Star", order: 3 },
];

// ── Contact info ──────────────────────────────────────────────────────────────
const contactInfo = [
  {
    type: "address",
    title: "Our Location",
    value: "Mandikhatar, Kathmandu",
    subValue: null,
  },
  {
    type: "email",
    title: "Email Us",
    value: "Drinkitimportandexport@gmail.com",
    subValue: null,
  },
  {
    type: "phone",
    title: "Call Us",
    value: "+977 9801359489",
    subValue: "Mon–Fri, 9am – 6pm",
  },
];

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  console.log("🌱 Seeding database…");

  // ── Removed brands (seed only upserts, so delete leftovers) ───────────────
  console.log("  → Removing Hapusa & Greater Than");
  const removedProductSlugs = [
    "hapusa-himalayan-dry-gin",
    "greater-than-london-dry-gin",
  ];
  await prisma.cocktail.deleteMany({
    where: {
      slug: {
        in: [
          "himalayan-negroni",
          "apricot-smash",
          "himalayan-gimlet",
          "ny-sour",
          "southside",
          "greater-martini",
          "greater-gin-basil-smash",
          "greater-salty-dog",
        ],
      },
    },
  });
  await prisma.cocktailIngredient.updateMany({
    where: { product: { slug: { in: removedProductSlugs } } },
    data: { productId: null },
  });
  await prisma.product.deleteMany({
    where: { slug: { in: removedProductSlugs } },
  });
  await prisma.brand.deleteMany({
    where: { slug: { in: ["hapusa", "greater-than"] } },
  });

  // ── Brands ────────────────────────────────────────────────────────────────
  console.log("  → Brands");
  for (const brand of brands) {
    await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: brand,
      create: brand,
    });
  }

  // ── Products ──────────────────────────────────────────────────────────────
  console.log("  → Products");
  for (const { brandSlug, ...product } of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: { ...product, brand: { connect: { slug: brandSlug } } },
      create: { ...product, brand: { connect: { slug: brandSlug } } },
    });
  }

  // Build product slug → id map for wiring cocktail ingredient productIds
  const productRows = await prisma.product.findMany({
    select: { id: true, slug: true },
  });
  const productIdBySlug = new Map(productRows.map((p) => [p.slug, p.id]));

  // ── Cocktails ─────────────────────────────────────────────────────────────
  console.log("  → Cocktails");
  for (const { ingredients, ...cocktail } of cocktails) {
    const existing = await prisma.cocktail.findUnique({
      where: { slug: cocktail.slug },
      select: { id: true },
    });
    if (existing) {
      await prisma.cocktailIngredient.deleteMany({
        where: { cocktailId: existing.id },
      });
    }

    const resolvedIngredients = ingredients.map(({ productSlug, ...rest }) => ({
      ...rest,
      ...(productSlug && productIdBySlug.has(productSlug)
        ? { productId: productIdBySlug.get(productSlug) }
        : {}),
    }));

    await prisma.cocktail.upsert({
      where: { slug: cocktail.slug },
      update: { ...cocktail, ingredients: { create: resolvedIngredients } },
      create: { ...cocktail, ingredients: { create: resolvedIngredients } },
    });
  }

  // ── Bartenders ────────────────────────────────────────────────────────────
  console.log("  → Bartenders");
  for (const bartender of bartenders) {
    await prisma.bartender.upsert({
      where: { slug: bartender.slug },
      update: bartender,
      create: bartender,
    });
  }

  const bartenderRows = await prisma.bartender.findMany({
    select: { id: true, slug: true },
  });
  const bartenderIdBySlug = new Map(bartenderRows.map((b) => [b.slug, b.id]));

  // ── Amrit's signature cocktails ───────────────────────────────────────────
  console.log("  → Amrit's signature cocktails");
  const amritId = bartenderIdBySlug.get("amrit-tamang-waiba")!;
  for (const { ingredients, ...cocktail } of amritCocktails) {
    const existing = await prisma.cocktail.findUnique({
      where: { slug: cocktail.slug },
      select: { id: true },
    });
    if (existing) {
      await prisma.cocktailIngredient.deleteMany({
        where: { cocktailId: existing.id },
      });
    }
    const resolvedIngredients = ingredients.map(({ productSlug, ...rest }) => ({
      ...rest,
      ...(productSlug && productIdBySlug.has(productSlug)
        ? { productId: productIdBySlug.get(productSlug) }
        : {}),
    }));
    await prisma.cocktail.upsert({
      where: { slug: cocktail.slug },
      update: {
        ...cocktail,
        bartenderId: amritId,
        ingredients: { create: resolvedIngredients },
      },
      create: {
        ...cocktail,
        bartenderId: amritId,
        ingredients: { create: resolvedIngredients },
      },
    });
  }

  // ── Carousel ──────────────────────────────────────────────────────────────
  console.log("  → Carousel slides");
  await prisma.carouselSlide.deleteMany();
  await prisma.carouselSlide.createMany({ data: carouselSlides });

  // ── Company stats ─────────────────────────────────────────────────────────
  console.log("  → Company stats");
  await prisma.companyStat.deleteMany();
  await prisma.companyStat.createMany({ data: companyStats });

  // ── Contact info ──────────────────────────────────────────────────────────
  console.log("  → Contact info");
  await prisma.contactInfo.deleteMany();
  await prisma.contactInfo.createMany({ data: contactInfo });

  console.log("✅ Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
