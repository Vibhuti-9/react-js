const baseProducts = [
  { _id: '1', name: 'Relaxed Linen Shirt', categoryName: 'Women', price: 2499, compareAtPrice: 2999, badge: 'Bestseller', rating: 4.8, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85', images: [{ url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85' }], sizes: ['XS','S','M','L','XL'], colors: ['Sand','Black','White'] },
  { _id: '2', name: 'Classic Cotton Overshirt', categoryName: 'Men', price: 3299, compareAtPrice: 3999, badge: 'New', rating: 4.7, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85', images: [{ url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85' }], sizes: ['S','M','L','XL'], colors: ['Olive','Stone'] },
  { _id: '3', name: 'Everyday Pleated Trouser', categoryName: 'Women', price: 2799, rating: 4.9, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85', images: [{ url: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85' }], sizes: ['XS','S','M','L'], colors: ['Black','Beige'] },
  { _id: '4', name: 'Structured Denim Jacket', categoryName: 'Men', price: 4499, compareAtPrice: 5200, badge: 'Limited', rating: 4.6, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', images: [{ url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85' }], sizes: ['S','M','L','XL'], colors: ['Indigo','Charcoal'] },
  { _id: '5', name: 'Textured Knit Polo', categoryName: 'Men', price: 2199, rating: 4.5, image: 'https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=900&q=85', images: [{ url: 'https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=900&q=85' }], sizes: ['S','M','L','XL'], colors: ['Cream','Navy'] },
  { _id: '6', name: 'Soft Midi Dress', categoryName: 'Women', price: 3999, compareAtPrice: 4500, badge: 'New', rating: 4.8, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85', images: [{ url: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85' }], sizes: ['XS','S','M','L'], colors: ['Red','Black'] },
];

const catalog = [
  ['7','Women','Linen Blend Blazer','4999','4999','Bestseller','4.9','photo-1591047139829-d91aecb6caea','XS,S,M,L,XL','Ivory,Tan'],
  ['8','Women','Satin Slip Dress','3599','4199','New','4.7','photo-1539109136881-3be0616acf4b','XS,S,M,L','Champagne,Black'],
  ['9','Women','High-Rise Wide Jeans','2899','3299','New','4.8','photo-1541099649105-f69ad21f3246','26,28,30,32,34','Blue,Black'],
  ['10','Women','Classic Trench Coat','6299','6999','Limited','4.9','photo-1548624149-f6fe9ebd7b7e','XS,S,M,L','Beige,Black'],
  ['11','Women','Cotton Poplin Dress','3799','4299','Bestseller','4.6','photo-1515372039744-b8f02a3ae446','XS,S,M,L','White,Blue'],
  ['12','Women','Soft Cashmere Cardigan','4499','4999','New','4.8','photo-1434389677669-e08b4cac3105','XS,S,M,L','Camel,Grey'],
  ['13','Women','Tailored Column Skirt','2799','3199','New','4.5','photo-1583496661160-fb5886a0aaaa','XS,S,M,L','Black,Stone'],
  ['14','Women','Silk Button-Up Shirt','3899','4499','Bestseller','4.7','photo-1551232864-3f0890e580d9','XS,S,M,L','Cream,Black'],
  ['15','Women','Lightweight Summer Knit','2299','2699','New','4.6','photo-1576566588028-4147f3842f27','XS,S,M,L','White,Sage'],
  ['16','Women','Minimal Wool Coat','7499','8199','Limited','4.9','photo-1539533018447-63fcce2678e3','XS,S,M,L','Camel,Charcoal'],
  ['17','Women','Striped Cotton Tee','1299','1599','Essential','4.5','photo-1521572163474-6864f9cf17ab','XS,S,M,L,XL','Navy,Red'],
  ['18','Women','Day-to-Night Jumpsuit','4199','4799','New','4.7','photo-1595777457583-95e059d581b8','XS,S,M,L','Black,Rust'],
  ['19','Men','Oxford Cotton Shirt','2799','3299','Bestseller','4.8','photo-1603252109303-2751441dd157','S,M,L,XL','White,Blue'],
  ['20','Men','Relaxed Chino Pants','2999','3499','Essential','4.6','photo-1473966968600-fa801b869a1a','30,32,34,36','Khaki,Navy'],
  ['21','Men','Premium Crewneck Sweater','3499','3999','New','4.8','photo-1614975058789-41316d0e2e9c','S,M,L,XL','Grey,Navy'],
  ['22','Men','Tailored Linen Suit','8999','9999','Limited','4.9','photo-1594938298603-c8148c4dae35','38,40,42,44','Stone,Black'],
  ['23','Men','Oversized Cotton Tee','1499','1799','Bestseller','4.7','photo-1527719327859-c6ce80353573','S,M,L,XL','Black,Grey'],
  ['24','Men','Modern Field Jacket','5699','6499','New','4.6','photo-1551028719-00167b16eac5','S,M,L,XL','Green,Black'],
  ['25','Men','Straight Leg Denim','3199','3699','Essential','4.7','photo-1542272604-787c3835535d','30,32,34,36','Indigo,Washed Blue'],
  ['26','Men','Merino Zip Cardigan','3999','4499','New','4.8','photo-1576566588028-4147f3842f27','S,M,L,XL','Navy,Olive'],
  ['27','Men','Minimal Bomber Jacket','4799','5499','Limited','4.6','photo-1559561853-08451507cbe7','S,M,L,XL','Black,Olive'],
  ['28','Men','Textured Cuban Shirt','2899','3399','New','4.5','photo-1602810318383-e386cc2a3ccf','S,M,L,XL','Cream,Black'],
  ['29','Men','Cotton Utility Vest','3299','3799','New','4.4','photo-1617127360653-c9f8f8a2a7d5','S,M,L,XL','Beige,Black'],
  ['30','Men','Premium Formal Trouser','3799','4299','Essential','4.7','photo-1507679799987-c73779587ccf','30,32,34,36','Charcoal,Navy'],
  ['31','Accessories','Leather Crossbody Bag','3499','3999','Bestseller','4.8','photo-1584917865442-de89df76afd3','One size','Tan,Black'],
  ['32','Accessories','Woven Shoulder Bag','2999','3499','New','4.6','photo-1559563458-527698bf5295','One size','Natural,Black'],
  ['33','Accessories','Classic Leather Belt','1899','2299','Essential','4.7','photo-1624222247344-550fb60583dc','S,M,L,XL','Brown,Black'],
  ['34','Accessories','Minimal Sunglasses','1599','1999','New','4.5','photo-1511499767150-a48a237f0083','One size','Black,Tortoise'],
  ['35','Accessories','Silk Printed Scarf','1399','1699','New','4.6','photo-1601924928377-4c1b8e05cc7c','One size','Blue,Red'],
  ['36','Accessories','Canvas Tote Bag','1199','1499','Bestseller','4.8','photo-1544816155-12df9643f363','One size','Natural,Black'],
];

const listedCatalog = {
  Men: ['T-Shirts','Polo T-Shirts','Casual Shirts','Formal Shirts','Denim Shirts','Jeans','Formal Trousers','Chinos','Shorts','Cargo Pants','Joggers','Track Pants','Hoodies','Sweatshirts','Jackets','Blazers','Suits','Kurtas','Sherwanis','Waistcoats','Dhoti','Nightwear','Innerwear','Vests','Swimwear'],
  Women: ['T-Shirts','Tops','Crop Tops','Shirts','Blouses','Tunics','Kurtis','Kurta Sets','Sarees','Lehenga Choli','Salwar Suits','Anarkali Suits','Gowns','Dresses','Maxi Dresses','Midi Dresses','Mini Dresses','Jeans','Jeggings','Leggings','Trousers','Palazzo Pants','Skirts','Shorts','Jumpsuits','Rompers','Shrugs','Cardigans','Sweaters','Jackets','Blazers','Nightwear','Lingerie','Bras','Panties','Swimwear'],
  Kids: ['Baby Rompers','Baby Suits','Baby T-Shirts','Baby Dresses','Baby Frocks','Boys T-Shirts','Boys Shirts','Boys Jeans','Boys Shorts','Boys Trousers','Girls Tops','Girls Dresses','Girls Skirts','Girls Jeans','Girls Leggings','Kids Hoodies','Kids Jackets','Kids Nightwear','Kids Ethnic Wear','School Uniforms'],
  Ethnic: ['Sarees','Silk Sarees','Cotton Sarees','Designer Sarees','Bridal Sarees','Kurtis','Kurta Sets','Salwar Kameez','Anarkali Suits','Palazzo Suits','Lehenga Choli','Bridal Lehengas','Sharara Sets','Gharara Sets','Sherwanis','Indo-Western Dresses','Dhoti Kurtas','Nehru Jackets'],
  Sportswear: ['Sports T-Shirts','Gym T-Shirts','Sports Shorts','Track Pants','Tracksuits','Leggings','Yoga Pants','Sports Bras','Sweatshirts','Hoodies','Cycling Shorts','Sports Jackets','Compression Wear','Swimwear'],
  Nightwear: ['Night Suits','Night Dresses','Pyjamas','Night T-Shirts','Night Shorts','Night Gowns','Robes','Sleepwear Sets'],
  'Winter Wear': ['Jackets','Coats','Sweaters','Cardigans','Hoodies','Sweatshirts','Blazers','Thermal Wear','Sweatpants','Woollen Dresses'],
  Accessories: ['Caps','Hats','Belts','Wallets','Socks','Scarves','Stoles','Gloves','Ties','Bow Ties','Handbags','Backpacks','Sunglasses'],
  Footwear: ['Sneakers','Casual Shoes','Formal Shoes','Sports Shoes','Sandals','Slippers','Heels','Flats','Boots','Loafers','Flip-Flops','Ethnic Footwear'],
};

const imagePool = [
  'photo-1523381210434-271e8be1f52b',
  'photo-1490481651871-ab68de25d43d',
  'photo-1445205170230-053b83016050',
  'photo-1483985988355-763728e1935b',
  'photo-1548883354-7622d03aca27',
  'photo-1556905055-8f358a7a47b2',
  'photo-1558769132-cb1aea458c5e',
  'photo-1496747611176-843222e1e57c',
];

let nextId = 37;
const listedProducts = Object.entries(listedCatalog).flatMap(([categoryName, names]) =>
  names.map((name, index) => {
    const photo = imagePool[(nextId + index) % imagePool.length];
    const price = 999 + ((nextId * 137 + index * 251) % 6500);
    const sizes = categoryName === 'Accessories' ? ['One size']
      : categoryName === 'Footwear' ? ['5','6','7','8','9','10','11']
      : categoryName === 'Kids' ? ['2Y','4Y','6Y','8Y','10Y','12Y']
      : ['XS','S','M','L','XL'];
    const product = {
      _id: String(nextId++),
      name,
      categoryName,
      subcategoryName: name,
      price,
      compareAtPrice: price + 500,
      badge: index % 7 === 0 ? 'Bestseller' : index % 5 === 0 ? 'New' : 'Classic',
      rating: Number((4.3 + (index % 7) * 0.1).toFixed(1)),
      image: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=85`,
      images: [{ url: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=85` }],
      sizes,
      colors: ['Black','White','Navy','Beige'],
    };
    return product;
  })
);

export const products = [
  ...baseProducts,
  ...listedProducts,
  ...catalog.map(([id, categoryName, name, price, compareAtPrice, badge, rating, photo, sizeList, colorList]) => ({
    _id: id,
    name,
    categoryName,
    price: Number(price),
    compareAtPrice: Number(compareAtPrice),
    badge,
    rating: Number(rating),
    image: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=85`,
    images: [{ url: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=85` }],
    sizes: sizeList.split(','),
    colors: colorList.split(','),
  })),
];
