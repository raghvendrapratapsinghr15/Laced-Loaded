import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Products from './models/productModel.js';

dotenv.config();

const knownGoodUnsplashIds = [
  '1542291026-7eec264c27ff', '1600185365483-26d7a4cc7519', '1605348532760-6753d2c43329', 
  '1491553895911-0055eca6402d', '1514989940723-e8e51635b782', '1539185441755-769473a23570',
  '1575537302964-96cd47c06b1b', '1587563871167-1ee9c731aefb', '1556906781-9a412961a6ac',
  '1608231387042-66d1773070a5', '1543508282-6319a3e2621f', '1529810313688-44ea1c2d81d3',
  '1512374382149-233c42b6a83b', '1560769629-975ec94e6a86', '1465453869711-7e174808ace9', 
  '1525966222134-fcfa99b8ae77', '1511556532299-8f662fc26c06', '1606107557195-0e29a4b5b4aa',
  '1562183241-b937e9108680', '1576672843344-f01907a9d40c', '1542291031-1076d4b20e24',
  '1584464491033-06628f3a6b7b', '1551107696-a4b0c5a0d9a2', '1571945153237-4929e783af4a',
  '1520639888713-7851133b1ed0', '1519098901909-b1553a1190af', '1603787081207-362bcef7c144',
  '1463100099107-aa0980c362e6', '1494496195158-c3bc5a0e57c1', '1607522370275-f14206abe5d3',
  '1595950653106-6c9ebd614d3a', '1549298916-b41d501d3772'
];

let globalImagesPool = knownGoodUnsplashIds.map(id => `https://images.unsplash.com/photo-${id}?w=500&auto=format&fit=crop`);

let currentImgIndex = 0;
const getImg = () => {
  const imgUrl = globalImagesPool[currentImgIndex];
  currentImgIndex = (currentImgIndex + 1) % globalImagesPool.length;
  return imgUrl;
};

const products = [
  // ── NIKE MEN ──
  { brand:'Nike', title:'Nike Air Max 270 Men Running Shoes', category:'men', sellPrice:8999, mrp:'12999', discount:30, rating:4.5, reviews:2341, orders:'5000+' },
  { brand:'Nike', title:'Nike Revolution 6 Men Training Shoes', category:'men', sellPrice:4499, mrp:'6499', discount:30, rating:4.2, reviews:1876, orders:'3000+' },
  { brand:'Nike', title:'Nike React Infinity Run Men Shoes', category:'men', sellPrice:11999, mrp:'15999', discount:25, rating:4.7, reviews:987, orders:'1000+' },
  { brand:'Nike', title:'Nike Air Force 1 Men Lifestyle Shoes', category:'men', sellPrice:7499, mrp:'9999', discount:25, rating:4.6, reviews:3214, orders:'7000+' },
  { brand:'Nike', title:'Nike Zoom Winflo 8 Men Running Shoes', category:'men', sellPrice:6999, mrp:'9499', discount:26, rating:4.3, reviews:1543, orders:'2000+' },
  { brand:'Nike', title:'Nike Free RN 5.0 Men Training Shoes', category:'men', sellPrice:5499, mrp:'7999', discount:31, rating:4.1, reviews:876, orders:'1500+' },
  { brand:'Nike', title:'Nike Pegasus Trail 3 Men Shoes', category:'men', sellPrice:9499, mrp:'12999', discount:26, rating:4.4, reviews:654, orders:'800+' },
  { brand:'Nike', title:'Nike Metcon 7 Men Training Shoes', category:'men', sellPrice:10499, mrp:'13999', discount:25, rating:4.5, reviews:432, orders:'600+' },
  { brand:'Nike', title:'Nike Blazer Mid 77 Men Shoes', category:'men', sellPrice:7999, mrp:'10999', discount:27, rating:4.3, reviews:2109, orders:'4000+' },
  { brand:'Nike', title:'Nike Court Vision Men Shoes', category:'men', sellPrice:4999, mrp:'6999', discount:28, rating:4.0, reviews:1234, orders:'2500+' },

  // ── ADIDAS MEN ──
  { brand:'Adidas', title:'Adidas Ultraboost 22 Men Running Shoes', category:'men', sellPrice:13999, mrp:'18999', discount:26, rating:4.8, reviews:3456, orders:'6000+' },
  { brand:'Adidas', title:'Adidas NMD_R1 Men Lifestyle Shoes', category:'men', sellPrice:10999, mrp:'14999', discount:26, rating:4.5, reviews:2876, orders:'5000+' },
  { brand:'Adidas', title:'Adidas Stan Smith Men Shoes', category:'men', sellPrice:6499, mrp:'8999', discount:27, rating:4.4, reviews:4321, orders:'9000+' },
  { brand:'Adidas', title:'Adidas Samba OG Men Shoes', category:'men', sellPrice:7999, mrp:'10499', discount:23, rating:4.6, reviews:1987, orders:'3000+' },
  { brand:'Adidas', title:'Adidas Runfalcon 3.0 Men Running Shoes', category:'men', sellPrice:3999, mrp:'5499', discount:27, rating:4.2, reviews:987, orders:'2000+' },
  { brand:'Adidas', title:'Adidas Terrex Free Hiker 2 Men Shoes', category:'men', sellPrice:15999, mrp:'21999', discount:27, rating:4.7, reviews:543, orders:'800+' },
  { brand:'Adidas', title:'Adidas Forum Low Men Shoes', category:'men', sellPrice:6999, mrp:'9499', discount:26, rating:4.3, reviews:1654, orders:'3000+' },

  // ── PUMA MEN ──
  { brand:'Puma', title:'Puma RS-X Men Sneakers', category:'men', sellPrice:5499, mrp:'7999', discount:31, rating:4.2, reviews:1432, orders:'2500+' },
  { brand:'Puma', title:'Puma Suede Classic Men Shoes', category:'men', sellPrice:4999, mrp:'6999', discount:28, rating:4.3, reviews:2109, orders:'4000+' },
  { brand:'Puma', title:'Puma Future Rider Men Shoes', category:'men', sellPrice:4499, mrp:'6499', discount:30, rating:4.1, reviews:876, orders:'1500+' },
  { brand:'Puma', title:'Puma Velocity Nitro Men Running Shoes', category:'men', sellPrice:7999, mrp:'10999', discount:27, rating:4.5, reviews:654, orders:'1000+' },
  { brand:'Puma', title:'Puma Cell Stellar Men Shoes', category:'men', sellPrice:3999, mrp:'5999', discount:33, rating:4.0, reviews:543, orders:'900+' },

  // ── REEBOK MEN ──
  { brand:'Reebok', title:'Reebok Classic Leather Men Shoes', category:'men', sellPrice:5999, mrp:'8499', discount:29, rating:4.4, reviews:1876, orders:'3500+' },
  { brand:'Reebok', title:'Reebok Nano X2 Men Training Shoes', category:'men', sellPrice:9499, mrp:'12999', discount:26, rating:4.5, reviews:876, orders:'1200+' },
  { brand:'Reebok', title:'Reebok Floatride Energy 4 Men Shoes', category:'men', sellPrice:7999, mrp:'10999', discount:27, rating:4.3, reviews:654, orders:'900+' },
  { brand:'Reebok', title:'Reebok Club C 85 Men Shoes', category:'men', sellPrice:5499, mrp:'7499', discount:26, rating:4.2, reviews:1234, orders:'2000+' },

  // ── NEW BALANCE MEN ──
  { brand:'New Balance', title:'New Balance 990v5 Men Running Shoes', category:'men', sellPrice:14999, mrp:'19999', discount:25, rating:4.7, reviews:987, orders:'1500+' },
  { brand:'New Balance', title:'New Balance Fresh Foam 1080v12 Men', category:'men', sellPrice:12999, mrp:'17999', discount:27, rating:4.6, reviews:765, orders:'1000+' },
  { brand:'New Balance', title:'New Balance 574 Men Lifestyle Shoes', category:'men', sellPrice:6999, mrp:'9499', discount:26, rating:4.4, reviews:2109, orders:'4000+' },
  { brand:'New Balance', title:'New Balance FuelCell Propel v3 Men', category:'men', sellPrice:9999, mrp:'13499', discount:25, rating:4.5, reviews:543, orders:'700+' },

  // ── CONVERSE MEN ──
  { brand:'Converse', title:'Converse Chuck Taylor All Star Men Shoes', category:'men', sellPrice:4499, mrp:'5999', discount:25, rating:4.5, reviews:5432, orders:'10000+' },
  { brand:'Converse', title:'Converse Run Star Hike Men Shoes', category:'men', sellPrice:6999, mrp:'9499', discount:26, rating:4.3, reviews:1234, orders:'2000+' },

  // ── NIKE WOMEN ──
  { brand:'Nike', title:'Nike Air Max 90 Women Shoes', category:'women', sellPrice:9499, mrp:'12999', discount:26, rating:4.6, reviews:2876, orders:'5000+' },
  { brand:'Nike', title:'Nike Free Run 5.0 Women Running Shoes', category:'women', sellPrice:5999, mrp:'8499', discount:29, rating:4.4, reviews:1654, orders:'3000+' },
  { brand:'Nike', title:'Nike React Element 55 Women Shoes', category:'women', sellPrice:7999, mrp:'10999', discount:27, rating:4.3, reviews:987, orders:'1800+' },
  { brand:'Nike', title:'Nike Air Zoom Pegasus 39 Women Shoes', category:'women', sellPrice:8499, mrp:'11499', discount:26, rating:4.7, reviews:2109, orders:'4000+' },
  { brand:'Nike', title:'Nike Downshifter 12 Women Running Shoes', category:'women', sellPrice:3999, mrp:'5999', discount:33, rating:4.1, reviews:1432, orders:'2500+' },
  { brand:'Nike', title:'Nike Yoga Shoes Women', category:'women', sellPrice:5499, mrp:'7999', discount:31, rating:4.2, reviews:876, orders:'1200+' },
  { brand:'Nike', title:'Nike Air Huarache Women Shoes', category:'women', sellPrice:8999, mrp:'11999', discount:25, rating:4.5, reviews:1543, orders:'2800+' },
  { brand:'Nike', title:'Nike Court Vision Low Women Shoes', category:'women', sellPrice:4999, mrp:'6999', discount:28, rating:4.3, reviews:1098, orders:'2000+' },
  { brand:'Nike', title:'Nike Roshe G Women Golf Shoes', category:'women', sellPrice:6499, mrp:'8999', discount:27, rating:4.1, reviews:432, orders:'600+' },

  // ── ADIDAS WOMEN ──
  { brand:'Adidas', title:'Adidas Ultraboost 22 Women Running Shoes', category:'women', sellPrice:13499, mrp:'17999', discount:25, rating:4.8, reviews:2345, orders:'4000+' },
  { brand:'Adidas', title:'Adidas Swift Run X Women Shoes', category:'women', sellPrice:5999, mrp:'8499', discount:29, rating:4.3, reviews:1234, orders:'2500+' },
  { brand:'Adidas', title:'Adidas Cloudfoam Pure Women Shoes', category:'women', sellPrice:4999, mrp:'6999', discount:28, rating:4.2, reviews:1876, orders:'3500+' },
  { brand:'Adidas', title:'Adidas Pureboost 22 Women Shoes', category:'women', sellPrice:8999, mrp:'12499', discount:28, rating:4.5, reviews:765, orders:'1200+' },
  { brand:'Adidas', title:'Adidas Ozweego Women Shoes', category:'women', sellPrice:7999, mrp:'10999', discount:27, rating:4.4, reviews:1098, orders:'2000+' },
  { brand:'Adidas', title:'Adidas Originals Forum Bold Women', category:'women', sellPrice:8499, mrp:'11499', discount:26, rating:4.6, reviews:876, orders:'1500+' },
  { brand:'Adidas', title:'Adidas Duramo SL Women Running Shoes', category:'women', sellPrice:3499, mrp:'4999', discount:30, rating:4.1, reviews:2109, orders:'4000+' },
  { brand:'Adidas', title:'Adidas Alphabounce+ Women Shoes', category:'women', sellPrice:5499, mrp:'7999', discount:31, rating:4.2, reviews:654, orders:'1000+' },

  // ── PUMA WOMEN ──
  { brand:'Puma', title:'Puma Cali Star Women Sneakers', category:'women', sellPrice:5999, mrp:'8499', discount:29, rating:4.4, reviews:1543, orders:'2800+' },
  { brand:'Puma', title:'Puma Softride Sophia Women Running Shoes', category:'women', sellPrice:4999, mrp:'6999', discount:28, rating:4.2, reviews:987, orders:'1800+' },
  { brand:'Puma', title:'Puma Mayze Women Platform Shoes', category:'women', sellPrice:6499, mrp:'8999', discount:27, rating:4.5, reviews:765, orders:'1200+' },
  { brand:'Puma', title:'Puma Fierce 2 Women Training Shoes', category:'women', sellPrice:5499, mrp:'7999', discount:31, rating:4.1, reviews:543, orders:'800+' },
  { brand:'Puma', title:'Puma Roma Basic Women Shoes', category:'women', sellPrice:3999, mrp:'5999', discount:33, rating:4.0, reviews:876, orders:'1500+' },

  // ── REEBOK WOMEN ──
  { brand:'Reebok', title:'Reebok Classic Leather Women Shoes', category:'women', sellPrice:5499, mrp:'7999', discount:31, rating:4.3, reviews:1654, orders:'3000+' },
  { brand:'Reebok', title:'Reebok Nano X2 Women Training Shoes', category:'women', sellPrice:8999, mrp:'12499', discount:28, rating:4.5, reviews:765, orders:'1200+' },
  { brand:'Reebok', title:'Reebok Princess Women Shoes', category:'women', sellPrice:4499, mrp:'6499', discount:30, rating:4.2, reviews:1098, orders:'2000+' },
  { brand:'Reebok', title:'Reebok Forever Floatride Energy Women', category:'women', sellPrice:7999, mrp:'10999', discount:27, rating:4.4, reviews:543, orders:'800+' },

  // ── NEW BALANCE WOMEN ──
  { brand:'New Balance', title:'New Balance 327 Women Lifestyle Shoes', category:'women', sellPrice:7499, mrp:'9999', discount:25, rating:4.5, reviews:1432, orders:'2500+' },
  { brand:'New Balance', title:'New Balance Fresh Foam X 860v12 Women', category:'women', sellPrice:10999, mrp:'14999', discount:26, rating:4.6, reviews:765, orders:'1000+' },
  { brand:'New Balance', title:'New Balance 996v4 Women Tennis Shoes', category:'women', sellPrice:8999, mrp:'12499', discount:28, rating:4.4, reviews:543, orders:'800+' },
  { brand:'New Balance', title:'New Balance WX608 Women Training Shoes', category:'women', sellPrice:7999, mrp:'10999', discount:27, rating:4.3, reviews:432, orders:'600+' },

  // ── CONVERSE WOMEN ──
  { brand:'Converse', title:'Converse Chuck Taylor Platform Women', category:'women', sellPrice:5499, mrp:'7499', discount:26, rating:4.5, reviews:3214, orders:'6000+' },
  { brand:'Converse', title:'Converse All Star Move Women Shoes', category:'women', sellPrice:4999, mrp:'6999', discount:28, rating:4.3, reviews:1543, orders:'2500+' },

  // ── NIKE KIDS ──
  { brand:'Nike', title:'Nike Flex Runner 2 Kids Shoes', category:'child', sellPrice:2999, mrp:'4499', discount:33, rating:4.5, reviews:1876, orders:'3500+' },
  { brand:'Nike', title:'Nike Revolution 6 Kids Running Shoes', category:'child', sellPrice:2499, mrp:'3999', discount:37, rating:4.3, reviews:1234, orders:'2000+' },
  { brand:'Nike', title:'Nike Star Runner 3 Kids Shoes', category:'child', sellPrice:2799, mrp:'4299', discount:34, rating:4.4, reviews:987, orders:'1800+' },
  { brand:'Nike', title:'Nike Downshifter 11 Kids Shoes', category:'child', sellPrice:2299, mrp:'3499', discount:34, rating:4.2, reviews:765, orders:'1200+' },
  { brand:'Nike', title:'Nike Air Max 270 Kids Shoes', category:'child', sellPrice:4999, mrp:'6999', discount:28, rating:4.6, reviews:654, orders:'1000+' },
  { brand:'Nike', title:'Nike Court Borough Mid Kids Shoes', category:'child', sellPrice:3499, mrp:'4999', discount:30, rating:4.3, reviews:876, orders:'1500+' },
  { brand:'Nike', title:'Nike Sunray Protect 3 Kids Sandals', category:'child', sellPrice:1999, mrp:'2999', discount:33, rating:4.1, reviews:543, orders:'800+' },
  { brand:'Nike', title:'Nike Grind Lite Kids Shoes', category:'child', sellPrice:2199, mrp:'3299', discount:33, rating:4.0, reviews:432, orders:'700+' },

  // ── ADIDAS KIDS ──
  { brand:'Adidas', title:'Adidas Tensaur Kids Running Shoes', category:'child', sellPrice:2499, mrp:'3999', discount:37, rating:4.4, reviews:1543, orders:'2800+' },
  { brand:'Adidas', title:'Adidas AltaRun Kids Shoes', category:'child', sellPrice:2299, mrp:'3499', discount:34, rating:4.3, reviews:987, orders:'1800+' },
  { brand:'Adidas', title:'Adidas Rapidasport Kids Shoes', category:'child', sellPrice:2799, mrp:'4299', discount:34, rating:4.2, reviews:765, orders:'1200+' },
  { brand:'Adidas', title:'Adidas Grand Court 2.0 Kids Shoes', category:'child', sellPrice:2999, mrp:'4499', discount:33, rating:4.5, reviews:654, orders:'1000+' },
  { brand:'Adidas', title:'Adidas FortaRun Kids Running Shoes', category:'child', sellPrice:2199, mrp:'3499', discount:37, rating:4.1, reviews:876, orders:'1500+' },
  { brand:'Adidas', title:'Adidas Swim Kids Water Shoes', category:'child', sellPrice:1999, mrp:'2999', discount:33, rating:4.0, reviews:432, orders:'600+' },

  // ── PUMA KIDS ──
  { brand:'Puma', title:'Puma Anzarun Lite Kids Sneakers', category:'child', sellPrice:2299, mrp:'3499', discount:34, rating:4.2, reviews:765, orders:'1200+' },
  { brand:'Puma', title:'Puma Softride Vital Clean Kids Shoes', category:'child', sellPrice:2799, mrp:'4299', discount:34, rating:4.1, reviews:543, orders:'800+' },
  { brand:'Puma', title:'Puma Flyer Flex Kids Running Shoes', category:'child', sellPrice:1999, mrp:'3199', discount:37, rating:4.0, reviews:432, orders:'700+' },
  { brand:'Puma', title:'Puma RS-Fast Kids Shoes', category:'child', sellPrice:2499, mrp:'3999', discount:37, rating:4.3, reviews:654, orders:'1000+' },
  { brand:'Puma', title:'Puma Turin 3 Kids Shoes', category:'child', sellPrice:2199, mrp:'3299', discount:33, rating:4.2, reviews:543, orders:'800+' },

  // ── REEBOK KIDS ──
  { brand:'Reebok', title:'Reebok Rush Runner Alt Kids Shoes', category:'child', sellPrice:2499, mrp:'3999', discount:37, rating:4.1, reviews:654, orders:'1000+' },
  { brand:'Reebok', title:'Reebok Sublite Cushion Work Kids', category:'child', sellPrice:2799, mrp:'4299', discount:34, rating:4.2, reviews:432, orders:'600+' },
  { brand:'Reebok', title:'Reebok Classic Leather Kids Shoes', category:'child', sellPrice:2999, mrp:'4499', discount:33, rating:4.4, reviews:765, orders:'1200+' },

  // ── NEW BALANCE KIDS ──
  { brand:'New Balance', title:'New Balance 455 Kids Running Shoes', category:'child', sellPrice:2999, mrp:'4499', discount:33, rating:4.3, reviews:543, orders:'800+' },
  { brand:'New Balance', title:'New Balance 680v6 Kids Shoes', category:'child', sellPrice:3499, mrp:'4999', discount:30, rating:4.4, reviews:432, orders:'600+' },
  { brand:'New Balance', title:'New Balance 888 Kids Shoes', category:'child', sellPrice:2799, mrp:'4299', discount:34, rating:4.2, reviews:321, orders:'500+' },

  // ── CONVERSE KIDS ──
  { brand:'Converse', title:'Converse Chuck Taylor Kids Shoes', category:'child', sellPrice:2799, mrp:'3999', discount:30, rating:4.5, reviews:1876, orders:'3500+' },
  { brand:'Converse', title:'Converse All Star Kids Sneakers', category:'child', sellPrice:2499, mrp:'3499', discount:28, rating:4.3, reviews:1234, orders:'2000+' },

  // ── NIKE ADULT / UNISEX ──
  { brand:'Nike', title:'Nike Dunk Low Retro Unisex Shoes', category:'adult', sellPrice:8499, mrp:'11499', discount:26, rating:4.7, reviews:5432, orders:'10000+' },
  { brand:'Nike', title:'Nike Air Jordan 1 Mid Unisex Shoes', category:'adult', sellPrice:10999, mrp:'14999', discount:26, rating:4.8, reviews:7654, orders:'15000+' },
  { brand:'Nike', title:'Nike Air Force 1 Low Unisex Shoes', category:'adult', sellPrice:7999, mrp:'10999', discount:27, rating:4.6, reviews:4321, orders:'8000+' },
  { brand:'Nike', title:'Nike Cortez Unisex Running Shoes', category:'adult', sellPrice:5999, mrp:'8499', discount:29, rating:4.3, reviews:2109, orders:'4000+' },
  { brand:'Nike', title:'Nike SB Dunk Low Pro Unisex Shoes', category:'adult', sellPrice:9499, mrp:'12999', discount:26, rating:4.5, reviews:3214, orders:'6000+' },

  // ── ADIDAS ADULT / UNISEX ──
  { brand:'Adidas', title:'Adidas Originals Superstar Unisex Shoes', category:'adult', sellPrice:6999, mrp:'9499', discount:26, rating:4.6, reviews:4321, orders:'8000+' },
  { brand:'Adidas', title:'Adidas Yeezy Boost 350 Unisex', category:'adult', sellPrice:19999, mrp:'25999', discount:23, rating:4.9, reviews:2876, orders:'5000+' },
  { brand:'Adidas', title:'Adidas Gazelle Unisex Shoes', category:'adult', sellPrice:6499, mrp:'8999', discount:27, rating:4.5, reviews:1987, orders:'3500+' },
  { brand:'Adidas', title:'Adidas Campus 00s Unisex Shoes', category:'adult', sellPrice:7499, mrp:'9999', discount:25, rating:4.4, reviews:1543, orders:'2500+' },
  { brand:'Adidas', title:'Adidas Handball Spezial Unisex Shoes', category:'adult', sellPrice:7999, mrp:'10999', discount:27, rating:4.6, reviews:987, orders:'1800+' },

  // ── PUMA ADULT ──
  { brand:'Puma', title:'Puma Palermo Unisex Shoes', category:'adult', sellPrice:5999, mrp:'8499', discount:29, rating:4.3, reviews:1234, orders:'2000+' },
  { brand:'Puma', title:'Puma Clyde All-Pro Unisex Basketball', category:'adult', sellPrice:8999, mrp:'12499', discount:28, rating:4.4, reviews:765, orders:'1200+' },
  { brand:'Puma', title:'Puma Mostro Unisex Shoes', category:'adult', sellPrice:6499, mrp:'8999', discount:27, rating:4.2, reviews:543, orders:'800+' },

  // ── REEBOK ADULT ──
  { brand:'Reebok', title:'Reebok Question Mid Unisex Basketball', category:'adult', sellPrice:7999, mrp:'10999', discount:27, rating:4.5, reviews:987, orders:'1800+' },
  { brand:'Reebok', title:'Reebok Freestyle Hi Unisex Shoes', category:'adult', sellPrice:5499, mrp:'7999', discount:31, rating:4.0, reviews:654, orders:'1000+' },
  { brand:'Reebok', title:'Reebok BB 4000 II Unisex Basketball', category:'adult', sellPrice:6999, mrp:'9499', discount:26, rating:4.3, reviews:432, orders:'600+' },

  // ── NEW BALANCE ADULT ──
  { brand:'New Balance', title:'New Balance 550 Unisex Shoes', category:'adult', sellPrice:8999, mrp:'11999', discount:25, rating:4.6, reviews:1876, orders:'3000+' },
  { brand:'New Balance', title:'New Balance ABZORB 9060 Unisex', category:'adult', sellPrice:11999, mrp:'15999', discount:25, rating:4.7, reviews:1098, orders:'1800+' },
  { brand:'New Balance', title:'New Balance 2002R Unisex Shoes', category:'adult', sellPrice:10499, mrp:'13999', discount:25, rating:4.5, reviews:765, orders:'1200+' },
  { brand:'New Balance', title:'New Balance 1906R Unisex Shoes', category:'adult', sellPrice:12999, mrp:'17499', discount:25, rating:4.8, reviews:543, orders:'800+' },

  // ── CONVERSE ADULT ──
  { brand:'Converse', title:'Converse Chuck 70 High Top Unisex', category:'adult', sellPrice:5999, mrp:'7999', discount:25, rating:4.5, reviews:2876, orders:'5000+' },
  { brand:'Converse', title:'Converse One Star Pro Unisex Shoes', category:'adult', sellPrice:5499, mrp:'7499', discount:26, rating:4.2, reviews:1234, orders:'2000+' },
  { brand:'Converse', title:'Converse Pro Leather Unisex Shoes', category:'adult', sellPrice:6999, mrp:'9499', discount:26, rating:4.4, reviews:876, orders:'1500+' },

  // ── EXTRA ENTRIES TO REACH 150+ ──
  { brand:'Nike', title:'Nike Air Zoom Structure 24 Men Shoes', category:'men', sellPrice:8999, mrp:'11999', discount:25, rating:4.5, reviews:1098, orders:'1800+' },
  { brand:'Nike', title:'Nike Kiger 9 Men Trail Running Shoes', category:'men', sellPrice:7499, mrp:'9999', discount:25, rating:4.3, reviews:543, orders:'800+' },
  { brand:'Adidas', title:'Adidas Adizero SL Men Running Shoes', category:'men', sellPrice:7999, mrp:'10999', discount:27, rating:4.4, reviews:876, orders:'1500+' },
  { brand:'Puma', title:'Puma Deviate Nitro 2 Men Running Shoes', category:'men', sellPrice:9999, mrp:'13499', discount:25, rating:4.6, reviews:654, orders:'1000+' },
  { brand:'Nike', title:'Nike W Air Max 97 Women Shoes', category:'women', sellPrice:10999, mrp:'14999', discount:26, rating:4.7, reviews:1543, orders:'2500+' },
  { brand:'Adidas', title:'Adidas Supernova 2.0 Women Running', category:'women', sellPrice:6999, mrp:'9499', discount:26, rating:4.3, reviews:765, orders:'1200+' },
  { brand:'Reebok', title:'Reebok Lite 3.0 Women Running Shoes', category:'women', sellPrice:4999, mrp:'6999', discount:28, rating:4.2, reviews:543, orders:'800+' },
  { brand:'Converse', title:'Converse Chuck Taylor 70 Retrograde Kids', category:'child', sellPrice:3499, mrp:'4999', discount:30, rating:4.4, reviews:432, orders:'700+' },
  { brand:'New Balance', title:'New Balance Roav v2 Kids Shoes', category:'child', sellPrice:2999, mrp:'4499', discount:33, rating:4.3, reviews:321, orders:'500+' },
  { brand:'Nike', title:'Nike Pegasus 40 Unisex Running Shoes', category:'adult', sellPrice:9499, mrp:'12999', discount:26, rating:4.6, reviews:2109, orders:'4000+' },
  { brand:'Adidas', title:'Adidas NMD_V3 Unisex Shoes', category:'adult', sellPrice:9999, mrp:'13499', discount:25, rating:4.5, reviews:1234, orders:'2000+' },
  { brand:'Puma', title:'Puma Suede XL Unisex Shoes', category:'adult', sellPrice:5999, mrp:'7999', discount:25, rating:4.3, reviews:876, orders:'1500+' },
  { brand:'Nike', title:'Nike Invincible 3 Men Running Shoes', category:'men', sellPrice:13999, mrp:'18999', discount:26, rating:4.8, reviews:765, orders:'1200+' },
  { brand:'Adidas', title:'Adidas 4DFWD 2 Men Running Shoes', category:'men', sellPrice:14999, mrp:'19999', discount:25, rating:4.6, reviews:432, orders:'700+' },
  { brand:'Reebok', title:'Reebok Energen Plus Men Shoes', category:'men', sellPrice:4499, mrp:'6499', discount:30, rating:4.1, reviews:654, orders:'1000+' },
  { brand:'Nike', title:'Nike Joyride Run Flyknit Women Shoes', category:'women', sellPrice:9999, mrp:'13499', discount:25, rating:4.4, reviews:876, orders:'1500+' },
  { brand:'Puma', title:'Puma Nrgy Comet Women Shoes', category:'women', sellPrice:3499, mrp:'5499', discount:36, rating:4.0, reviews:543, orders:'800+' },
  { brand:'New Balance', title:'New Balance Zante v4 Women Shoes', category:'women', sellPrice:7499, mrp:'9999', discount:25, rating:4.3, reviews:432, orders:'700+' },
  { brand:'Adidas', title:'Adidas X Speedportal Kids Football', category:'child', sellPrice:2999, mrp:'4499', discount:33, rating:4.3, reviews:543, orders:'900+' },
  { brand:'Nike', title:'Nike Mercurial Kids Football Shoes', category:'child', sellPrice:3499, mrp:'4999', discount:30, rating:4.4, reviews:654, orders:'1000+' },
  { brand:'Reebok', title:'Reebok Zig Kinetica Unisex Shoes', category:'adult', sellPrice:7999, mrp:'10999', discount:27, rating:4.3, reviews:765, orders:'1200+' },
  { brand:'New Balance', title:'New Balance Numeric 480 Unisex Skate', category:'adult', sellPrice:6999, mrp:'9499', discount:26, rating:4.4, reviews:543, orders:'800+' },

  // ── BATCH 2 - REACHING 150+ ──
  { brand:'Nike', title:'Nike Air Max 95 Men Shoes', category:'men', sellPrice:11499, mrp:'14999', discount:23, rating:4.6, reviews:1765, orders:'3000+' },
  { brand:'Adidas', title:'Adidas Predator Edge Men Football Shoes', category:'men', sellPrice:8999, mrp:'12499', discount:28, rating:4.4, reviews:876, orders:'1500+' },
  { brand:'Puma', title:'Puma One 5.4 Men Football Shoes', category:'men', sellPrice:4999, mrp:'7499', discount:33, rating:4.1, reviews:543, orders:'800+' },
  { brand:'Nike', title:'Nike ZoomX Vaporfly Next 2 Men', category:'men', sellPrice:15999, mrp:'21999', discount:27, rating:4.9, reviews:654, orders:'1000+' },
  { brand:'Nike', title:'Nike Air Max SYSTM Women Shoes', category:'women', sellPrice:8499, mrp:'11499', discount:26, rating:4.5, reviews:987, orders:'1800+' },
  { brand:'Adidas', title:'Adidas Terrex Swift R3 Women Hiking', category:'women', sellPrice:9999, mrp:'13499', discount:25, rating:4.6, reviews:432, orders:'700+' },
  { brand:'Puma', title:'Puma Electrify Nitro Women Running', category:'women', sellPrice:7499, mrp:'9999', discount:25, rating:4.4, reviews:543, orders:'900+' },
  { brand:'Reebok', title:'Reebok Floatride Energy Grow Women', category:'women', sellPrice:7499, mrp:'9999', discount:25, rating:4.3, reviews:321, orders:'500+' },
  { brand:'Nike', title:'Nike Pico 5 Kids Shoes', category:'child', sellPrice:2599, mrp:'3999', discount:34, rating:4.3, reviews:876, orders:'1500+' },
  { brand:'Adidas', title:'Adidas Hoops Mid Kids Shoes', category:'child', sellPrice:2299, mrp:'3499', discount:34, rating:4.2, reviews:654, orders:'1000+' },
  { brand:'Puma', title:'Puma Smash 3.0 Kids Shoes', category:'child', sellPrice:1999, mrp:'3199', discount:37, rating:4.1, reviews:432, orders:'700+' },
  { brand:'Nike', title:'Nike Air Max 1 Unisex Shoes', category:'adult', sellPrice:9999, mrp:'13499', discount:25, rating:4.7, reviews:2876, orders:'5000+' },
  { brand:'Adidas', title:'Adidas ZX 8000 Unisex Shoes', category:'adult', sellPrice:8499, mrp:'11499', discount:26, rating:4.4, reviews:987, orders:'1800+' },
  { brand:'Converse', title:'Converse Chuck Taylor Lugged 2.0 Unisex', category:'adult', sellPrice:6999, mrp:'9499', discount:26, rating:4.3, reviews:765, orders:'1200+' },
];

// Add img field dynamically
const productsWithImg = products.map(p => ({
  ...p,
  img: getImg(p.brand),
}));

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB');

    await Products.deleteMany({});
    console.log('Cleared existing products');

    const inserted = await Products.insertMany(productsWithImg);
    console.log(`✅ Successfully inserted ${inserted.length} products into the database!`);

    await mongoose.disconnect();
    console.log('Disconnected from DB');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seed();
