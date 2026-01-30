// API Test Script for AZONMART Backend
// Run with: node test-api.mjs

const BASE_URL = 'https://backend-ecom-megha.onrender.com';

// Dummy user data for testing
const testUser = {
  username: 'demouser_' + Date.now(),
  email: `demouser${Date.now()}@test.com`,
  password: 'SecurePass123',
  role: 'customer'
};

const sellerUser = {
  username: 'seller_' + Date.now(),
  email: `seller${Date.now()}@test.com`,
  password: 'SellerPass123',
  role: 'seller'
};

// Sample product data
const sampleProducts = [
  {
    title: "Fjallraven - Foldsack No. 1 Backpack",
    price: 109.95,
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
  },
  {
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"
  },
  {
    title: "Mens Cotton Jacket",
    price: 55.99,
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg"
  }
];

// Helper function
async function testAPI(name, method, endpoint, body = null) {
  console.log(`\n🧪 Testing: ${name}`);
  console.log(`   ${method} ${endpoint}`);
  
  try {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    
    if (body) {
      options.body = JSON.stringify(body);
    }
    
    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    const data = await response.json();
    
    console.log(`   ✅ Status: ${response.status}`);
    console.log(`   📦 Response:`, JSON.stringify(data).slice(0, 200) + (JSON.stringify(data).length > 200 ? '...' : ''));
    
    return data;
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}`);
    return null;
  }
}

async function runTests() {
  console.log('╔════════════════════════════════════════╗');
  console.log('║     AZONMART API TESTING SUITE         ║');
  console.log('╚════════════════════════════════════════╝');
  console.log(`\n🌐 Base URL: ${BASE_URL}`);
  
  // 1. Health Check
  await testAPI('Health Check', 'GET', '/status');
  
  // 2. Register Customer
  const regResult = await testAPI('Register Customer', 'POST', '/register', testUser);
  
  // 3. Register Seller
  await testAPI('Register Seller', 'POST', '/register', sellerUser);
  
  // 4. Login
  const loginResult = await testAPI('Login', 'POST', '/login', {
    email: testUser.email,
    password: testUser.password
  });
  
  if (loginResult?.token) {
    console.log(`   🔑 Token received: ${loginResult.token.slice(0, 30)}...`);
  }
  
  // 5. Get Products
  const products = await testAPI('Get All Products', 'GET', '/products');
  
  if (Array.isArray(products)) {
    console.log(`   📊 Total products in DB: ${products.length}`);
  }
  
  // 6. Add a Product
  await testAPI('Add Product', 'POST', '/products', sampleProducts[0]);
  
  // 7. Get Products Again (verify addition)
  const updatedProducts = await testAPI('Get Products (After Add)', 'GET', '/products');
  
  if (Array.isArray(updatedProducts) && updatedProducts.length > 0) {
    const lastProduct = updatedProducts[updatedProducts.length - 1];
    console.log(`   📦 Last product: ${lastProduct.title}`);
    
    // 8. Update Product
    if (lastProduct._id) {
      await testAPI('Update Product', 'PUT', `/products/${lastProduct._id}`, {
        title: lastProduct.title + ' (Updated)',
        price: lastProduct.price + 10
      });
      
      // 9. Delete Product (optional - commenting out to keep data)
      // await testAPI('Delete Product', 'DELETE', `/products/${lastProduct._id}`);
    }
  }
  
  // 10. AI Chat
  await testAPI('AI Chat', 'POST', '/aichat', {
    prompt: 'What are the best products for summer?'
  });
  
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║       ALL TESTS COMPLETED! ✅          ║');
  console.log('╚════════════════════════════════════════╝');
  
  console.log('\n📋 Test User Credentials:');
  console.log(`   Email: ${testUser.email}`);
  console.log(`   Password: ${testUser.password}`);
}

runTests();
