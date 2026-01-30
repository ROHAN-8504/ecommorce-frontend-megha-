// Seed Products Script for AZONMART Backend
// Run with: node seed-products.mjs

const BASE_URL = 'https://backend-ecom-megha.onrender.com';

const products = [
  {
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    category: "men's clothing"
  },
  {
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
    category: "men's clothing"
  },
  {
    title: "Mens Cotton Jacket",
    price: 55.99,
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
    category: "men's clothing"
  },
  {
    title: "Mens Casual Slim Fit",
    price: 15.99,
    image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg",
    category: "men's clothing"
  },
  {
    title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
    price: 695,
    image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
    category: "jewelery"
  },
  {
    title: "Solid Gold Petite Micropave",
    price: 168,
    image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg",
    category: "jewelery"
  },
  {
    title: "White Gold Plated Princess",
    price: 9.99,
    image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
    category: "jewelery"
  },
  {
    title: "Pierced Owl Rose Gold Plated Stainless Steel Double",
    price: 10.99,
    image: "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_.jpg",
    category: "jewelery"
  },
  {
    title: "WD 2TB Elements Portable External Hard Drive - USB 3.0",
    price: 64,
    image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg",
    category: "electronics"
  },
  {
    title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s",
    price: 109,
    image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg",
    category: "electronics"
  },
  {
    title: "Silicon Power 256GB SSD 3D NAND A55",
    price: 109,
    image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_.jpg",
    category: "electronics"
  },
  {
    title: "WD 4TB Gaming Drive Works with Playstation 4",
    price: 114,
    image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_.jpg",
    category: "electronics"
  },
  {
    title: "Acer SB220Q bi 21.5 inches Full HD IPS Ultra-Thin",
    price: 599,
    image: "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg",
    category: "electronics"
  },
  {
    title: "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor",
    price: 999.99,
    image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_.jpg",
    category: "electronics"
  },
  {
    title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
    price: 56.99,
    image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg",
    category: "women's clothing"
  },
  {
    title: "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
    price: 29.95,
    image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg",
    category: "women's clothing"
  },
  {
    title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
    price: 39.99,
    image: "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2.jpg",
    category: "women's clothing"
  },
  {
    title: "MBJ Women's Solid Short Sleeve Boat Neck V",
    price: 9.85,
    image: "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_.jpg",
    category: "women's clothing"
  },
  {
    title: "Opna Women's Short Sleeve Moisture",
    price: 7.95,
    image: "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_.jpg",
    category: "women's clothing"
  },
  {
    title: "DANVOUY Womens T Shirt Casual Cotton Short",
    price: 12.99,
    image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg",
    category: "women's clothing"
  }
];

async function seedProducts() {
  console.log('🌱 Starting to seed products...\n');
  
  let success = 0;
  let failed = 0;
  
  for (const product of products) {
    try {
      const response = await fetch(`${BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      
      const result = await response.json();
      
      if (result.msg === 'products are added') {
        console.log(`✅ Added: ${product.title.slice(0, 40)}...`);
        success++;
      } else {
        console.log(`⚠️ Issue with: ${product.title.slice(0, 30)}... - ${result.msg}`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ Failed: ${product.title.slice(0, 30)}... - ${error.message}`);
      failed++;
    }
  }
  
  console.log(`\n📊 Results: ${success} added, ${failed} failed`);
}

async function testAPIs() {
  console.log('╔══════════════════════════════════════════════════╗');
  console.log('║         AZONMART API TEST & SEED SCRIPT          ║');
  console.log('╚══════════════════════════════════════════════════╝\n');
  
  // 1. Test server status
  console.log('1️⃣  Testing server status...');
  try {
    const status = await fetch(`${BASE_URL}/status`);
    const statusText = await status.text();
    console.log(`   ✅ Server: ${statusText}\n`);
  } catch (e) {
    console.log(`   ❌ Server offline: ${e.message}\n`);
    return;
  }
  
  // 2. Test registration
  console.log('2️⃣  Testing registration...');
  const testEmail = `test${Date.now()}@example.com`;
  try {
    const regRes = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'TestUser',
        email: testEmail,
        password: 'Test123!',
        role: 'customer'
      })
    });
    const regData = await regRes.json();
    console.log(`   ✅ Registration: ${regData.msg}`);
    console.log(`   📧 Test Email: ${testEmail}\n`);
  } catch (e) {
    console.log(`   ❌ Registration failed: ${e.message}\n`);
  }
  
  // 3. Test login
  console.log('3️⃣  Testing login...');
  try {
    const loginRes = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testEmail,
        password: 'Test123!'
      })
    });
    const loginData = await loginRes.json();
    console.log(`   ✅ Login: ${loginData.msg}`);
    if (loginData.token) {
      console.log(`   🔑 Token: ${loginData.token.slice(0, 50)}...\n`);
    }
  } catch (e) {
    console.log(`   ❌ Login failed: ${e.message}\n`);
  }
  
  // 4. Get existing products
  console.log('4️⃣  Checking existing products...');
  try {
    const prodRes = await fetch(`${BASE_URL}/products`);
    const prodData = await prodRes.json();
    console.log(`   📦 Current products in DB: ${prodData.length}\n`);
    
    if (prodData.length < 5) {
      console.log('5️⃣  Seeding products (DB has few products)...\n');
      await seedProducts();
    } else {
      console.log('5️⃣  Skipping seed (DB already has products)\n');
    }
  } catch (e) {
    console.log(`   ❌ Get products failed: ${e.message}\n`);
  }
  
  // 5. Test AI Chat
  console.log('6️⃣  Testing AI Chat...');
  try {
    const chatRes = await fetch(`${BASE_URL}/aichat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'Hello, recommend a product' })
    });
    const chatData = await chatRes.json();
    console.log(`   ✅ AI Response: ${String(chatData).slice(0, 100)}...\n`);
  } catch (e) {
    console.log(`   ❌ AI Chat failed: ${e.message}\n`);
  }
  
  console.log('╔══════════════════════════════════════════════════╗');
  console.log('║              ALL TESTS COMPLETED! ✅             ║');
  console.log('╚══════════════════════════════════════════════════╝');
}

testAPIs();
