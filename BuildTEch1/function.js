// ===== START CHAT FROM CUSTOMER SIDE =====
function startChatWithAdmin() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!currentUser) {
    showPopupMessage('Please login first', 'warning');
    window.location.href = 'Login.html';
    return;
  }
  
  // Use fixed admin ID
  const adminId = 'admin-default';
  
  // Create chat for customer
  const chatId = `${currentUser.id}-${adminId}`;
  const customerChatsKey = `chats-${currentUser.id}`;
  let customerChats = JSON.parse(localStorage.getItem(customerChatsKey)) || {};
  
  if (!customerChats[chatId]) {
    customerChats[chatId] = {
      otherUserId: adminId,
      otherUserName: 'BuildTech Support',
      messages: [],
      lastMessage: { text: 'Start conversation', time: new Date().toISOString() }
    };
    localStorage.setItem(customerChatsKey, JSON.stringify(customerChats));
  }
  
  // Create chat for admin
  const adminChatsKey = `chats-${adminId}`;
  let adminChats = JSON.parse(localStorage.getItem(adminChatsKey)) || {};
  
  if (!adminChats[chatId]) {
    adminChats[chatId] = {
      otherUserId: currentUser.id,
      otherUserName: currentUser.name || currentUser.email,
      messages: [],
      lastMessage: { text: 'Customer initiated chat', time: new Date().toISOString() }
    };
    localStorage.setItem(adminChatsKey, JSON.stringify(adminChats));
  }
  
  console.log('Chat started with Admin');
  showPopupMessage('Chat opened! 💬', 'success');
  window.location.href = 'Chat.html';
}


// ===== START CHAT FROM CUSTOMER SIDE =====
function startChatWithAdmin() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!currentUser) {
    showPopupMessage('Please login first', 'warning');
    window.location.href = 'Login.html';
    return;
  }
  
  // Create unique chat ID
  const chatId = `${currentUser.id}-admin`;
  
  // Customer chat storage
  const customerChatsKey = `customer-chats-${currentUser.id}`;
  let customerChats = JSON.parse(localStorage.getItem(customerChatsKey)) || {};
  
  if (!customerChats[chatId]) {
    customerChats[chatId] = {
      otherUserId: 'admin',
      otherUserName: 'BuildTech Support',
      messages: [],
      lastMessage: { text: 'Start conversation', time: new Date().toISOString() }
    };
    localStorage.setItem(customerChatsKey, JSON.stringify(customerChats));
  }
  
  // Admin chat storage
  let adminChats = JSON.parse(localStorage.getItem('admin-chats')) || {};
  const adminChatId = `${currentUser.id}-admin`;
  
  if (!adminChats[adminChatId]) {
    adminChats[adminChatId] = {
      otherUserId: currentUser.id,
      otherUserName: currentUser.name || currentUser.email,
      messages: [],
      lastMessage: { text: 'Customer initiated chat', time: new Date().toISOString() }
    };
    localStorage.setItem('admin-chats', JSON.stringify(adminChats));
  }
  
  console.log('Chat started with Admin');
  showPopupMessage('Chat with support opened!', 'success');
  window.location.href = 'Chat.html';
}

// ===== ADMIN - GET ALL CUSTOMER CHATS =====
function getAdminChats() {
  return JSON.parse(localStorage.getItem('admin-chats')) || {};
}

// ===== ADMIN - CREATE NEW CHAT WITH CUSTOMER =====
function adminCreateChatWithCustomer(customerId, customerName) {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!currentUser || currentUser.role !== 'admin') {
    console.error('Only admins can create chats');
    return;
  }
  
  const chatId = `${customerId}-admin`;
  let adminChats = JSON.parse(localStorage.getItem('admin-chats')) || {};
  
  if (!adminChats[chatId]) {
    adminChats[chatId] = {
      otherUserId: customerId,
      otherUserName: customerName,
      messages: [],
      lastMessage: { text: 'Chat created', time: new Date().toISOString() }
    };
    localStorage.setItem('admin-chats', JSON.stringify(adminChats));
  }
  
  console.log('Admin created chat with customer:', customerId);
}


// ===== CUSTOM POPUP NOTIFICATION FUNCTION (MUST BE FIRST) =====
function showPopupMessage(message, type = 'info') {
  // Create popup container if it doesn't exist
  let popupContainer = document.getElementById('popup-container');
  if (!popupContainer) {
    popupContainer = document.createElement('div');
    popupContainer.id = 'popup-container';
    popupContainer.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;
    document.body.appendChild(popupContainer);
  }

  // Create popup element
  const popup = document.createElement('div');
  const colors = {
    'success': '#28a745',
    'error': '#dc3545',
    'warning': '#ffc107',
    'info': '#667eea'
  };
  
  popup.style.cssText = `
    background: ${colors[type] || colors['info']};
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    margin-bottom: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    animation: slideIn 0.3s ease;
    min-width: 300px;
    word-wrap: break-word;
  `;
  
  popup.textContent = message;
  popupContainer.appendChild(popup);

  // Auto remove after 4 seconds
  setTimeout(() => {
    popup.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => popup.remove(), 300);
  }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Keep this alias for backward compatibility
function showCustomAlert(message, type = 'info') {
  showPopupMessage(message, type);
}

// ===== AUTH CHECK FUNCTION =====

function checkAuth() {
  console.log("Checking authentication status...");
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn;
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser')) || null;
}

function logout() {
  console.log("Logging out user...");
  localStorage.removeItem('currentUser');
  sessionStorage.removeItem('isLoggedIn');
  showPopupMessage('✅ Logged out successfully!', 'success');
  setTimeout(() => {
    window.location.href = 'Home.html';
  }, 1500);
}

// ...existing code continues...

// ===== AUTH CHECK FUNCTION =====

function checkAuth() {
  console.log("Checking authentication status...");
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn;
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser')) || null;
}

function logout() {
  console.log("Logging out user...");
  localStorage.removeItem('currentUser');
  sessionStorage.removeItem('isLoggedIn');
  window.location.href = 'Home.html';
}

// Function to show a custom alert/popup
function showCustomAlert(message, type = 'info') {
  const alertBox = document.createElement('div');
  alertBox.className = `custom-alert ${type}`;
  alertBox.textContent = message;
  document.body.appendChild(alertBox);
  setTimeout(() => alertBox.remove(), 3000); // Remove after 3 seconds

}

// ===== PROFILE ICON CLICK HANDLER =====
document.addEventListener('DOMContentLoaded', function() {
  const profileIcon = document.getElementById('profile-icon');
  
  if (profileIcon) {
    profileIcon.addEventListener('click', function() {
      const isLoggedIn = checkAuth();
      
      if (isLoggedIn) { 
        console.log("User is logged in. Redirecting to Profile page.");
        // Show profile menu or redirect to profile
        window.location.href = 'Profile.html';
      } else {
        console.log("User is not logged in. Redirecting to Login page.");
        // Redirect to login
        window.location.href = 'Login.html';
      }
    });
  }
});

// ===== UPDATE PROFILE ICON BASED ON LOGIN STATE =====
function updateProfileIcon() {
  const isLoggedIn = checkAuth();
  const profileIcon = document.getElementById('profile-icon');
  
  if (profileIcon) {
    if (isLoggedIn) {
      console.log("User is logged in. Updating profile icon to 'View Profile'.");
      profileIcon.title = 'View Profile';
      profileIcon.style.background = '#28a745';
    } else {
      console.log("User is not logged in. Updating profile icon to 'Login Required'.");
      profileIcon.title = 'Login Required';
      profileIcon.style.background = '#ff6600';
    }
  }
}

document.addEventListener('DOMContentLoaded', updateProfileIcon);

// ===== REVIEW SECTION =====
const reviews = document.querySelector('.reviews');
let scrollPosition = 0;

function switchReviews() {
  const reviewWidth = reviews?.children[0].offsetWidth + 20;
  const visibleBoxes = 5;
  const totalBoxes = reviews?.children.length;

  if (!reviews || !reviewWidth) return;

  scrollPosition += reviewWidth;

  if (scrollPosition >= reviewWidth * (totalBoxes - visibleBoxes + 1)) {
    console.log("Resetting review scroll position.");
    scrollPosition = 0;
  }

  reviews.style.transform = `translateX(-${scrollPosition}px)`;
}

if (reviews) {
  setInterval(switchReviews, 3000);
}

// ===== TOGGLE DESCRIPTION =====
const toggleBtn = document.getElementById("toggle-description-btn");
const descriptionMore = document.getElementById("description-more");

if (toggleBtn && descriptionMore) {
  toggleBtn.addEventListener("click", () => {
    if (descriptionMore.style.display === "none" || descriptionMore.style.display === "") {
      console.log("Showing more description.");
      descriptionMore.style.display = "block";
      toggleBtn.textContent = "Show Less";
    } else {
      console.log("Hiding description.");
      descriptionMore.style.display = "none";
      toggleBtn.textContent = "Show More";
    }
  });
}

// ===== PRODUCT POPUP FUNCTIONS =====
function showProductPopup(name, img, price, desc) {
  console.log(`Showing product popup for: ${name}`);
  document.getElementById('popupName').textContent = name;
  document.getElementById('popupImg').src = img;
  document.getElementById('popupPrice').textContent = price;
  document.getElementById('popupDesc').textContent = desc;
  document.getElementById('productPopup').classList.add('active');
}

function closeProductPopup() {
  console.log("Closing product popup.");
  document.getElementById('productPopup').classList.remove('active');
}

function addToCartFromPopup() {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  
  console.log("Attempting to add item to cart from popup...");
  if (!isLoggedIn) {
    showCustomAlert('⚠️ You must login to add items to cart! Please login first.', 'warning');
    window.location.href = 'Login.html';
    return;
  }

  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  console.log("Current user:", currentUser);
  if (!currentUser) {
    showCustomAlert('⚠️ Please login to your account first!', 'warning');
    window.location.href = 'Login.html';
    return;
  }

  const cartKey = `cart-${currentUser.id}`;
  
  const productName = document.getElementById('popupName').textContent;
  const productPrice = document.getElementById('popupPrice').textContent;
  const productImg = document.getElementById('popupImg').src;
  const productDesc = document.getElementById('popupDesc') ? document.getElementById('popupDesc').textContent : '';
  
  const cartItem = {
    name: productName,
    price: productPrice,
    img: productImg,
    desc: productDesc,
    qty: 1
  };
  
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
  
  const existingItem = cart.find(item => item.name === productName);
  if (existingItem) {
    console.log(`Increasing quantity for existing item: ${productName}`);
    existingItem.qty += 1;
    showCustomAlert(`✅ ${productName} quantity increased!`, 'success');
  } else {
    console.log(`Adding new item to cart: ${productName}`);
    cart.push(cartItem);
    showCustomAlert('✅ Item added to cart!', 'success');
  }
  
  localStorage.setItem(cartKey, JSON.stringify(cart));
  closeProductPopup();
}

// Close popup when clicking outside
document.addEventListener('click', function(event) {
  const popup = document.getElementById('productPopup');
  console.log("Checking for outside click to close popup.");
  if (popup && event.target === popup) {
    closeProductPopup();
  }
});

// ===== CART DISPLAY CODE =====
document.addEventListener('DOMContentLoaded', function() {
  const cartBody = document.getElementById('cartBody');
  const cartTotal = document.getElementById('cartTotal');
  
  if (!cartBody || !cartTotal) return;
  console.log("Loading cart display...");
  
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  console.log("Current cart items:", cart);
  if (cart.length === 0) {
    cartBody.innerHTML = '<tr><td colspan="4">Your cart is empty</td></tr>';
    cartTotal.textContent = '0';
    return;
  }
  
  let total = 0;
  
  cart.forEach((item, index) => {
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, ''));
    const itemTotal = priceNum * item.qty;
    total += itemTotal;
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <img src="${item.img}" alt="${item.name}" style="width:40px;vertical-align:middle;margin-right:8px;">
        <div>
          <strong>${item.name}</strong><br>
          <small style="color: #666;">${item.desc || ''}</small>
        </div>
      </td>
      <td><input type="number" value="${item.qty}" min="1" class="cart-qty" onchange="updateQty(${index}, this.value)"></td>
      <td>₱${priceNum.toLocaleString()}</td>
      <td><button class="cart-delete" onclick="removeItem(${index})">Delete</button></td>
    `;
    cartBody.appendChild(row);
  });
  
  cartTotal.textContent = total.toLocaleString();
});

function updateQty(index, newQty) {
  console.log(`Updating quantity for item at index ${index} to ${newQty}`);
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart[index].qty = parseInt(newQty);
  localStorage.setItem('cart', JSON.stringify(cart));
  location.reload();
}

function removeItem(index) {
  console.log(`Removing item at index ${index} from cart.`);
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  location.reload();
}


// ===== PRODUCT DATA =====
const laptopProducts = [
  { name: 'UltraBook Pro Laptop', price: 45000, cpu: 'Intel', tier: 'High-end', img: 'Products/product5.jpg' },
  { name: 'Gaming Beast Laptop', price: 65000, cpu: 'Intel', tier: 'High-end', img: 'Products/Product6.jpg' },
  { name: 'Student Essential Laptop', price: 28000, cpu: 'AMD', tier: 'Mid-range', img: 'Products/product7.webp' },
  { name: 'Budget Laptop', price: 25000, cpu: 'AMD', tier: 'Entry-level', img: 'Products/product8.webp' }
];

const asusProducts = [
  { name: 'ASUS GPU 3060', price: 12000, type: 'GPU', img: 'Products/as1.jpg' },
  { name: 'ASUS Motherboard', price: 22000, type: 'Motherboard', img: 'Products/as2.png' },
  { name: 'ASUS RAM', price: 18000, type: 'RAM', img: 'Products/as3.jpg' },
  { name: 'ASUS PSU', price: 15000, type: 'PSU', img: 'Products/as4.webp' }
];

const nvidiaProducts = [
  { name: 'RTX 4090 GPU', price: 95000, type: 'GPU', img: 'Products/NV1.PNG' },
  { name: 'RTX 4080 GPU', price: 65000, type: 'GPU', img: 'Products/product10.jpg' },
  { name: 'RTX 4070 GPU', price: 45000, type: 'GPU', img: 'Products/NV2.JPEG' },
  { name: 'RTX 4060 GPU', price: 28000, type: 'GPU', img: 'Products/NV3.png' }
];

const amdProducts = [
  { name: 'Ryzen 9 CPU', price: 55000, type: 'CPU', img: 'Products/product9.jpg' },
  { name: 'Ryzen 7 CPU', price: 38000, type: 'CPU', img: 'Products/ry7.jpg' },
  { name: 'Radeon RX 7900 GPU', price: 75000, type: 'GPU', img: 'Products/ry1.WEBP' },
  { name: 'Radeon RX 7700 GPU', price: 42000, type: 'GPU', img: 'Products/ry2.PNG' }
];

const msiProducts = [
  { name: 'MSI Motherboard B850', price: 28000, type: 'Motherboard', img: 'Products/ms1.png' },
  { name: 'MSI GPU RTX 4080', price: 68000, type: 'GPU', img: 'Products/ms2.png' },
  { name: 'MSI Cooler Master', price: 18000, type: 'Cooler', img: 'Products/ms3.jpg' },
  { name: 'MSI RAM 32GB DDR5', price: 32000, type: 'RAM', img: 'Products/ms4.png' }
];

const gigabyteProducts = [
  { name: 'Gigabyte Motherboard X870', price: 32000, type: 'Motherboard', img: 'Products/gg1.webp' },
  { name: 'Gigabyte GPU RTX 4090', price: 98000, type: 'GPU', img: 'Products/gg2.png' },
  { name: 'Gigabyte PSU 1000W', price: 22000, type: 'PSU', img: 'Products/gg3.webp' },
  { name: 'Gigabyte RAM 64GB DDR5', price: 45000, type: 'RAM', img: 'Products/gg4.jpg' }
];

const pcPartsProducts = [
  // CPUs
  { name: 'Intel i9-13900K CPU', price: 45000, type: 'CPU', img: 'Products/in1.jpg' },
  { name: 'AMD Ryzen 9 7950X CPU', price: 55000, type: 'CPU', img: 'Products/product9.jpg' },
  { name: 'AMD Ryzen 7 CPU', price: 38000, type: 'CPU', img: 'Products/ry7.jpg' },
  
  // GPUs
  { name: 'RTX 4090 GPU', price: 95000, type: 'GPU', img: 'Products/NV1.PNG' },
  { name: 'RTX 4080 GPU', price: 65000, type: 'GPU', img: 'Products/product10.jpg' },
  { name: 'RTX 4070 GPU', price: 45000, type: 'GPU', img: 'Products/NV2.JPEG' },
  { name: 'RTX 4060 GPU', price: 28000, type: 'GPU', img: 'Products/NV3.png' },
  { name: 'Radeon RX 7900 GPU', price: 75000, type: 'GPU', img: 'Products/ry1.WEBP' },
  { name: 'Radeon RX 7700 GPU', price: 42000, type: 'GPU', img: 'Products/ry2.PNG' },
  { name: 'ASUS GPU 3060', price: 12000, type: 'GPU', img: 'Products/as1.jpg' },
  { name: 'MSI GPU RTX 4080', price: 68000, type: 'GPU', img: 'Products/ms2.png' },
  { name: 'Gigabyte GPU RTX 4090', price: 98000, type: 'GPU', img: 'Products/gg2.png' },
  
  // RAM
  { name: 'DDR5 RAM 32GB', price: 28000, type: 'RAM', img: 'Products/product11.webp' },
  { name: 'DDR5 RAM 64GB', price: 45000, type: 'RAM', img: 'Products/gg4.jpg' },
  { name: 'ASUS RAM', price: 18000, type: 'RAM', img: 'Products/as3.jpg' },
  { name: 'MSI RAM 32GB DDR5', price: 32000, type: 'RAM', img: 'Products/ms4.png' },
  
  // Storage
  { name: '2TB NVMe SSD', price: 25000, type: 'Storage', img: 'Products/product12.png' },
  { name: '4TB NVMe SSD', price: 48000, type: 'Storage', img: 'Products/product12.png' },
  
  // Motherboards
  { name: 'MSI B850 Motherboard', price: 28000, type: 'Motherboard', img: 'Products/ms1.png' },
  { name: 'Gigabyte X870 Motherboard', price: 32000, type: 'Motherboard', img: 'Products/gg1.webp' },
  { name: 'ASUS Motherboard', price: 22000, type: 'Motherboard', img: 'Products/as2.png' },
  
  // PSU
  { name: '1000W Power Supply', price: 22000, type: 'PSU', img: 'Products/ps2.webp' },
  { name: '1200W Gold Power Supply', price: 28000, type: 'PSU', img: 'Products/gg3.webp' },
  { name: 'ASUS PSU', price: 15000, type: 'PSU', img: 'Products/as4.webp' },
  { name: 'Gigabyte PSU 1000W', price: 22000, type: 'PSU', img: 'Products/gg3.webp' },
  
  // Coolers
  { name: 'Liquid Cooler 360mm', price: 18000, type: 'Cooler', img: 'Products/cl1.avif' },
  { name: 'Noctua Air Cooler Premium', price: 15000, type: 'Cooler', img: 'Products/cl2.jpg' },
  { name: 'MSI Cooler Master', price: 18000, type: 'Cooler', img: 'Products/ms3.jpg' },
  
  // Monitors
  { name: 'RGB Gaming Monitor 27"', price: 32000, type: 'Monitor', img: 'Products/moni1.jpg' },
  { name: 'Ultra HD Monitor 32"', price: 58000, type: 'Monitor', img: 'Products/moni2.webp' },
  
  // Keyboards
  { name: 'Mechanical Gaming Keyboard', price: 12000, type: 'Keyboard', img: 'Products/ky1.png' },
  { name: 'Professional Keyboard USB', price: 18000, type: 'Keyboard', img: 'Products/ky2.webp' },
  
  // Mouse
  { name: 'Gaming Mouse RGB', price: 8000, type: 'Mouse', img: 'Products/ms5.jpg' },
  { name: 'Precision Gaming Mouse', price: 9500, type: 'Mouse', img: 'Products/ms6.jpg' },
  
  // Cases (from PC Builder)
  { name: 'Gaming PC Case', price: 15000, type: 'Case', img: 'Products/case1.jpg' },
  { name: 'Workstation PC Case', price: 20000, type: 'Case', img: 'Products/case2.WEBP' }
];
const powerBuildProducts = [
  { name: 'Entry-Level PC', price: 45000, tier: 'Entry-level', img: 'Products/product1.avif' },
  { name: 'Mid-Range PC', price: 65000, tier: 'Mid-range', img: 'Products/product2.jpg' },
  { name: 'High-End PC', price: 95000, tier: 'High-end', img: 'Products/product3.webp' },
  { name: 'Workstation PC', price: 125000, tier: 'High-end', img: 'Products/product4.webp' }
];

const pcGalleryProducts = [
  { name: 'Office Build', price: 45000, tier: 'Entry-level', img: 'Products/product1.avif' },
  { name: 'Gaming Build', price: 85000, tier: 'High-end', img: 'Products/product2.jpg' },
  { name: 'Streaming Build', price: 75000, tier: 'Mid-range', img: 'Products/product3.webp' },
  { name: 'Budget Build', price: 35000, tier: 'Entry-level', img: 'Products/product4.webp' }
];

// ===== LAPTOP FILTERS =====
document.getElementById('applyFilters')?.addEventListener('click', function() {
  console.log("Applying laptop filters...");
  const sortPrice = document.getElementById('sortPrice').value;
  const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('maxPrice').value) || 999999;
  const selectedCPU = Array.from(document.querySelectorAll('.cpu-filter:checked')).map(el => el.value);
  const selectedTier = Array.from(document.querySelectorAll('.tier-filter:checked')).map(el => el.value);
  
  let filtered = laptopProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const cpuMatch = selectedCPU.length === 0 || selectedCPU.includes(product.cpu);
    const tierMatch = selectedTier.length === 0 || selectedTier.includes(product.tier);
    return priceInRange && cpuMatch && tierMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayLaptopProducts(filtered);
});

document.getElementById('resetFilters')?.addEventListener('click', function() {
  console.log("Resetting laptop filters.");
  document.getElementById('sortPrice').value = '';
  document.getElementById('minPrice').value = '';
  document.getElementById('maxPrice').value = '';
  document.querySelectorAll('.cpu-filter, .tier-filter').forEach(el => el.checked = false);
  displayLaptopProducts(laptopProducts);
});

function displayLaptopProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  console.log("Displaying laptop products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of laptop products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('productCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `${product.cpu} - ${product.tier}`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('productCount').textContent = products.length;
}

// ===== ASUS FILTERS =====
document.getElementById('asusApplyFilters')?.addEventListener('click', function() {
  console.log("Applying ASUS filters...");
  const sortPrice = document.getElementById('asusSort').value;
  const minPrice = parseInt(document.getElementById('asusMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('asusMaxPrice').value) || 999999;
  const selectedTypes = Array.from(document.querySelectorAll('.asus-type:checked')).map(el => el.value);
  
  let filtered = asusProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.type);
    return priceInRange && typeMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayAsusProducts(filtered);
});

document.getElementById('asusResetFilters')?.addEventListener('click', function() {
  console.log("Resetting ASUS filters.");
  document.getElementById('asusSort').value = '';
  document.getElementById('asusMinPrice').value = '';
  document.getElementById('asusMaxPrice').value = '';
  document.querySelectorAll('.asus-type').forEach(el => el.checked = false);
  displayAsusProducts(asusProducts);
});

function displayAsusProducts(products) {
  const grid = document.getElementById('asusProductsGrid');
  if (!grid) return;
  console.log("Displaying ASUS products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of ASUS products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('asusProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `Premium ASUS component`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('asusProductCount').textContent = products.length;
}

// ===== NVIDIA FILTERS =====
document.getElementById('nvidiaApplyFilters')?.addEventListener('click', function() {
  console.log("Applying NVIDIA filters...");
  const sortPrice = document.getElementById('nvidiaSort').value;
  const minPrice = parseInt(document.getElementById('nvidiaMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('nvidiaMaxPrice').value) || 999999;
  const selectedTypes = Array.from(document.querySelectorAll('.nvidia-type:checked')).map(el => el.value);
  
  let filtered = nvidiaProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.type);
    return priceInRange && typeMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayNvidiaProducts(filtered);
});

document.getElementById('nvidiaResetFilters')?.addEventListener('click', function() {
  console.log("Resetting NVIDIA filters.");
  document.getElementById('nvidiaSort').value = '';
  document.getElementById('nvidiaMinPrice').value = '';
  document.getElementById('nvidiaMaxPrice').value = '';
  document.querySelectorAll('.nvidia-type').forEach(el => el.checked = false);
  displayNvidiaProducts(nvidiaProducts);
});

function displayNvidiaProducts(products) {
  const grid = document.getElementById('nvidiaProductsGrid');
  if (!grid) return;
  console.log("Displaying NVIDIA products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of NVIDIA products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('nvidiaProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `Premium NVIDIA ${product.type}`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('nvidiaProductCount').textContent = products.length;
}

// ===== AMD FILTERS =====
document.getElementById('amdApplyFilters')?.addEventListener('click', function() {
  console.log("Applying AMD filters...");
  const sortPrice = document.getElementById('amdSort').value;
  const minPrice = parseInt(document.getElementById('amdMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('amdMaxPrice').value) || 999999;
  const selectedTypes = Array.from(document.querySelectorAll('.amd-type:checked')).map(el => el.value);
  
  let filtered = amdProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.type);
    return priceInRange && typeMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayAmdProducts(filtered);
});

document.getElementById('amdResetFilters')?.addEventListener('click', function() {
  console.log("Resetting AMD filters.");
  document.getElementById('amdSort').value = '';
  document.getElementById('amdMinPrice').value = '';
  document.getElementById('amdMaxPrice').value = '';
  document.querySelectorAll('.amd-type').forEach(el => el.checked = false);
  displayAmdProducts(amdProducts);
});

function displayAmdProducts(products) {
  const grid = document.getElementById('amdProductsGrid');
  if (!grid) return;
  console.log("Displaying AMD products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of AMD products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('amdProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `Premium AMD ${product.type}`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('amdProductCount').textContent = products.length;
}

// ===== MSI FILTERS =====
document.getElementById('msiApplyFilters')?.addEventListener('click', function() {
  console.log("Applying MSI filters...");
  const sortPrice = document.getElementById('msiSort').value;
  const minPrice = parseInt(document.getElementById('msiMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('msiMaxPrice').value) || 999999;
  const selectedTypes = Array.from(document.querySelectorAll('.msi-type:checked')).map(el => el.value);
  
  let filtered = msiProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.type);
    return priceInRange && typeMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayMsiProducts(filtered);
});

document.getElementById('msiResetFilters')?.addEventListener('click', function() {
  console.log("Resetting MSI filters.");
  document.getElementById('msiSort').value = '';
  document.getElementById('msiMinPrice').value = '';
  document.getElementById('msiMaxPrice').value = '';
  document.querySelectorAll('.msi-type').forEach(el => el.checked = false);
  displayMsiProducts(msiProducts);
});

function displayMsiProducts(products) {
  const grid = document.getElementById('msiProductsGrid');
  if (!grid) return;
  console.log("Displaying MSI products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of MSI products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('msiProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `Quality MSI ${product.type}`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('msiProductCount').textContent = products.length;
}

// ===== GIGABYTE FILTERS =====
document.getElementById('gigabyteApplyFilters')?.addEventListener('click', function() {
  console.log("Applying Gigabyte filters...");
  const sortPrice = document.getElementById('gigabyteSort').value;
  const minPrice = parseInt(document.getElementById('gigabyteMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('gigabyteMaxPrice').value) || 999999;
  const selectedTypes = Array.from(document.querySelectorAll('.gigabyte-type:checked')).map(el => el.value);
  
  let filtered = gigabyteProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.type);
    return priceInRange && typeMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayGigabyteProducts(filtered);
});

document.getElementById('gigabyteResetFilters')?.addEventListener('click', function() {
  console.log("Resetting Gigabyte filters.");
  document.getElementById('gigabyteSort').value = '';
  document.getElementById('gigabyteMinPrice').value = '';
  document.getElementById('gigabyteMaxPrice').value = '';
  document.querySelectorAll('.gigabyte-type').forEach(el => el.checked = false);
  displayGigabyteProducts(gigabyteProducts);
});

function displayGigabyteProducts(products) {
  const grid = document.getElementById('gigabyteProductsGrid');
  if (!grid) return;
  console.log("Displaying Gigabyte products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of Gigabyte products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('gigabyteProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `Reliable Gigabyte ${product.type}`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('gigabyteProductCount').textContent = products.length;
}

// ===== PC PARTS FILTERS =====
document.getElementById('partsApplyFilters')?.addEventListener('click', function() {
  console.log("Applying PC Parts filters...");
  const sortPrice = document.getElementById('partsSort').value;
  const minPrice = parseInt(document.getElementById('partsMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('partsMaxPrice').value) || 999999;
  const selectedTypes = Array.from(document.querySelectorAll('.parts-type:checked')).map(el => el.value);
  
  let filtered = pcPartsProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.type);
    return priceInRange && typeMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayPcPartsProducts(filtered);
});

document.getElementById('partsResetFilters')?.addEventListener('click', function() {
  console.log("Resetting PC Parts filters.");
  document.getElementById('partsSort').value = '';
  document.getElementById('partsMinPrice').value = '';
  document.getElementById('partsMaxPrice').value = '';
  document.querySelectorAll('.parts-type').forEach(el => el.checked = false);
  displayPcPartsProducts(pcPartsProducts);
});

function displayPcPartsProducts(products) {
  const grid = document.getElementById('partsProductsGrid');
  if (!grid) return;
  console.log("Displaying PC Parts products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of PC Parts products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('partsProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `${product.type} component`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('partsProductCount').textContent = products.length;
}

// ===== POWER BUILD FILTERS =====
document.getElementById('buildApplyFilters')?.addEventListener('click', function() {
  console.log("Applying Power Build filters...");
  const sortPrice = document.getElementById('buildSort').value;
  const minPrice = parseInt(document.getElementById('buildMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('buildMaxPrice').value) || 999999;
  const selectedTiers = Array.from(document.querySelectorAll('.build-tier:checked')).map(el => el.value);
  
  let filtered = powerBuildProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const tierMatch = selectedTiers.length === 0 || selectedTiers.includes(product.tier);
    return priceInRange && tierMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayPowerBuildProducts(filtered);
});

document.getElementById('buildResetFilters')?.addEventListener('click', function() {
  console.log("Resetting Power Build filters.");
  document.getElementById('buildSort').value = '';
  document.getElementById('buildMinPrice').value = '';
  document.getElementById('buildMaxPrice').value = '';
  document.querySelectorAll('.build-tier').forEach(el => el.checked = false);
  displayPowerBuildProducts(powerBuildProducts);
});

function displayPowerBuildProducts(products) {
  const grid = document.getElementById('buildProductsGrid');
  if (!grid) return;
  console.log("Displaying Power Build products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of Power Build products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('buildProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `${product.tier} PC Build`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('buildProductCount').textContent = products.length;
}

// ===== PC GALLERY FILTERS =====
document.getElementById('galleryApplyFilters')?.addEventListener('click', function() {
  console.log("Applying PC Gallery filters...");
  const sortPrice = document.getElementById('gallerySort').value;
  const minPrice = parseInt(document.getElementById('galleryMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('galleryMaxPrice').value) || 999999;
  const selectedTiers = Array.from(document.querySelectorAll('.gallery-tier:checked')).map(el => el.value);
  
  let filtered = pcGalleryProducts.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const tierMatch = selectedTiers.length === 0 || selectedTiers.includes(product.tier);
    return priceInRange && tierMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displayPcGalleryProducts(filtered);
});

document.getElementById('galleryResetFilters')?.addEventListener('click', function() {
  console.log("Resetting PC Gallery filters.");
  document.getElementById('gallerySort').value = '';
  document.getElementById('galleryMinPrice').value = '';
  document.getElementById('galleryMaxPrice').value = '';
  document.querySelectorAll('.gallery-tier').forEach(el => el.checked = false);
  displayPcGalleryProducts(pcGalleryProducts);
});

function displayPcGalleryProducts(products) {
  const grid = document.getElementById('galleryProductsGrid');
  if (!grid) return;
  console.log("Displaying PC Gallery products:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of PC Gallery products found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('galleryProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `${product.tier} PC Build`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('galleryProductCount').textContent = products.length;
}

// ===== INITIALIZE ALL PRODUCTS ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
  console.log("Initializing product displays on page load...");
  if (document.getElementById('productsGrid')) {
    displayLaptopProducts(laptopProducts);
  }
  if (document.getElementById('asusProductsGrid')) {
    displayAsusProducts(asusProducts);
  }
  if (document.getElementById('nvidiaProductsGrid')) {
    displayNvidiaProducts(nvidiaProducts);
  }
  if (document.getElementById('amdProductsGrid')) {
    displayAmdProducts(amdProducts);
  }
  if (document.getElementById('msiProductsGrid')) {
    displayMsiProducts(msiProducts);
  }
  if (document.getElementById('gigabyteProductsGrid')) {
    displayGigabyteProducts(gigabyteProducts);
  }
  if (document.getElementById('partsProductsGrid')) {
    displayPcPartsProducts(pcPartsProducts);
  }
  if (document.getElementById('buildProductsGrid')) {
    displayPowerBuildProducts(powerBuildProducts);
  }
  if (document.getElementById('galleryProductsGrid')) {
    displayPcGalleryProducts(pcGalleryProducts);
  }
});

// ===== PRODUCT DATA WITH CATEGORIES =====
const allProductsWithCategory = [
  ...laptopProducts.map(p => ({ ...p, category: 'Laptop' })),
  ...asusProducts.map(p => ({ ...p, category: 'ASUS' })),
  ...nvidiaProducts.map(p => ({ ...p, category: 'NVIDIA' })),
  ...amdProducts.map(p => ({ ...p, category: 'AMD' })),
  ...msiProducts.map(p => ({ ...p, category: 'MSI' })),
  ...gigabyteProducts.map(p => ({ ...p, category: 'Gigabyte' })),
  ...pcPartsProducts.map(p => ({ ...p, category: 'PC Parts' })),
  ...powerBuildProducts.map(p => ({ ...p, category: 'Power Build' })),
  ...pcGalleryProducts.map(p => ({ ...p, category: 'PC Gallery' }))
];

let searchResults = [];

// ===== SEARCH BAR FUNCTIONALITY - FIXED =====
const searchBar = document.querySelector('.search-bar');
const searchBtn = document.querySelector('.search-btn');

// Map keywords to categories - MOVE THIS OUTSIDE
const categoryKeywords = {
  // Brands
  'laptop': ['Laptop'],
  'asus': ['ASUS', 'PC Parts'],
  'nvidia': ['NVIDIA', 'PC Parts'],
  'amd': ['AMD', 'PC Parts'],
  'msi': ['MSI', 'PC Parts'],
  'gigabyte': ['Gigabyte', 'PC Parts'],
  
  // Component Types
  'gpu': ['NVIDIA', 'AMD', 'ASUS', 'MSI', 'Gigabyte', 'PC Parts'],
  'graphics card': ['NVIDIA', 'AMD', 'ASUS', 'MSI', 'Gigabyte', 'PC Parts'],
  'video card': ['NVIDIA', 'AMD', 'ASUS', 'MSI', 'Gigabyte', 'PC Parts'],
  'cpu': ['PC Parts', 'Laptop', 'AMD', 'Intel'],
  'processor': ['PC Parts', 'Laptop', 'AMD'],
  'ram': ['ASUS', 'PC Parts', 'MSI', 'Gigabyte'],
  'memory': ['ASUS', 'PC Parts', 'MSI', 'Gigabyte'],
  'ssd': ['PC Parts'],
  'storage': ['PC Parts'],
  'monitor': ['PC Parts'],
  'keyboard': ['PC Parts'],
  'mouse': ['PC Parts'],
  'motherboard': ['PC Parts', 'MSI', 'Gigabyte', 'ASUS'],
  'mobo': ['PC Parts', 'MSI', 'Gigabyte', 'ASUS'],
  'psu': ['ASUS', 'Gigabyte', 'PC Parts'],
  'power supply': ['PC Parts', 'ASUS', 'Gigabyte'],
  'cooler': ['MSI', 'PC Parts'],
  'cooling': ['MSI', 'PC Parts'],
  'case': ['PC Parts'],
  'casing': ['PC Parts'],
  
  // General Categories
  'pc parts': ['PC Parts'],
  'parts': ['PC Parts'],
  'components': ['PC Parts'],
  'pc': ['PC Parts', 'Power Build', 'PC Gallery'],
  'build': ['Power Build', 'PC Gallery'],
  'gaming': ['Laptop', 'Power Build', 'PC Gallery', 'PC Parts', 'NVIDIA', 'AMD'],
  'office': ['Laptop', 'PC Gallery'],
  'budget': ['Laptop', 'Power Build', 'PC Gallery'],
  'workstation': ['Laptop', 'Power Build', 'PC Parts'],
  'power': ['Power Build'],
  
  // Specific Product Names/Series
  'rtx': ['NVIDIA', 'PC Parts', 'MSI', 'Gigabyte'],
  'rtx 4090': ['NVIDIA', 'PC Parts', 'Gigabyte'],
  'rtx 4080': ['NVIDIA', 'PC Parts', 'MSI'],
  'rtx 4070': ['NVIDIA', 'PC Parts'],
  'rtx 4060': ['NVIDIA', 'PC Parts'],
  'rtx 3060': ['ASUS', 'PC Parts'],
  'ryzen': ['AMD', 'PC Parts'],
  'ryzen 9': ['AMD', 'PC Parts'],
  'ryzen 7': ['AMD', 'PC Parts'],
  'radeon': ['AMD', 'PC Parts'],
  'rx 7900': ['AMD', 'PC Parts'],
  'rx 7700': ['AMD', 'PC Parts'],
  'intel': ['PC Parts', 'Laptop'],
  'i9': ['PC Parts'],
  'i7': ['PC Parts'],
  'i5': ['PC Parts'],
  'ddr5': ['PC Parts', 'ASUS', 'MSI', 'Gigabyte'],
  'ddr4': ['PC Parts'],
  'nvme': ['PC Parts'],
  '1000w': ['PC Parts', 'Gigabyte', 'ASUS'],
  '1200w': ['PC Parts', 'Gigabyte']
};

// ===== SEARCH FUNCTION (UPDATED TO INCLUDE ALL BRANDS) =====
function performSearch(query) {
  const queryLower = query.toLowerCase().trim();
  console.log(`Performing search for query: "${query}"`);
  
  // Clear previous results
  searchResults = [];
  
  // First, search by exact product name match
  let nameMatches = allProductsWithCategory.filter(product => 
    product.name.toLowerCase().includes(queryLower)
  );
  
  // If we found product name matches, use those
  if (nameMatches.length > 0) {
    searchResults = nameMatches;
    sessionStorage.setItem('searchQuery', query);
    console.log("Found name matches. Storing results and redirecting.");
    sessionStorage.setItem('searchResults', JSON.stringify(searchResults));
    window.location.href = 'SearchResults.html';
    return;
  }
  
  // If no product name match, search by category keywords
  let matchedCategories = [];
  
  // Check for exact keyword match FIRST
  if (categoryKeywords[queryLower]) {
    matchedCategories = categoryKeywords[queryLower];
    console.log(`Found exact category keyword match for "${queryLower}":`, matchedCategories);
    searchResults = allProductsWithCategory.filter(product => 
      matchedCategories.includes(product.category)
    );
  } else {
    // Try partial keyword matching
    console.log("No exact category keyword match. Trying partial matching.");
    for (const [keyword, categories] of Object.entries(categoryKeywords)) {
      if (queryLower.includes(keyword) || keyword.includes(queryLower)) {
        matchedCategories = [...new Set([...matchedCategories, ...categories])];
      }
    }
    console.log("Matched categories from partial keywords:", matchedCategories);
    
    if (matchedCategories.length > 0) {
      searchResults = allProductsWithCategory.filter(product => 
        matchedCategories.includes(product.category)
      );
    }
  }
  
  // Store search query in session and redirect
  console.log("Storing search results and redirecting to SearchResults.html.");
  sessionStorage.setItem('searchQuery', query);
  sessionStorage.setItem('searchResults', JSON.stringify(searchResults));
  window.location.href = 'SearchResults.html';
}

// Search on button click
searchBtn?.addEventListener('click', function() {
  const query = searchBar.value.trim();
  console.log("Search button clicked.");
  if (query) {
    performSearch(query);
  } else {
    showPopupMessage('Please enter a product name', 'warning');
  }
});

// Search on Enter key
searchBar?.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    console.log("Enter key pressed in search bar.");
    const query = searchBar.value.trim();
    if (query) {
      performSearch(query);
    }
  }
});

// ===== SEARCH RESULTS PAGE FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
  // Only run on SearchResults.html
  if (!document.getElementById('searchProductsGrid')) return;
  console.log("Loading search results page...");
  
  const query = sessionStorage.getItem('searchQuery') || '';
  const results = JSON.parse(sessionStorage.getItem('searchResults')) || [];
  
  console.log(`Displaying search results for query: "${query}"`);
  document.getElementById('searchQuery').textContent = query;
  searchResults = results;
  
  displaySearchResults(results);
});

// ===== SEARCH FILTERS =====
document.getElementById('searchApplyFilters')?.addEventListener('click', function() {
  console.log("Applying search results filters...");
  const sortPrice = document.getElementById('searchSort').value;
  const minPrice = parseInt(document.getElementById('searchMinPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('searchMaxPrice').value) || 999999;
  const selectedTypes = Array.from(document.querySelectorAll('.search-type:checked')).map(el => el.value);
  
  let filtered = searchResults.filter(product => {
    const priceInRange = product.price >= minPrice && product.price <= maxPrice;
    const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.category);
    return priceInRange && typeMatch;
  });
  
  if (sortPrice === 'high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortPrice === 'low') {
    filtered.sort((a, b) => a.price - b.price);
  }
  
  displaySearchResults(filtered);
});

document.getElementById('searchResetFilters')?.addEventListener('click', function() {
  console.log("Resetting search results filters.");
  document.getElementById('searchSort').value = '';
  document.getElementById('searchMinPrice').value = '';
  document.getElementById('searchMaxPrice').value = '';
  document.querySelectorAll('.search-type').forEach(el => el.checked = false);
  displaySearchResults(searchResults);
});

function displaySearchResults(products) {
  const grid = document.getElementById('searchProductsGrid');
  if (!grid) return;
  console.log("Displaying search results:", products);
  
  grid.innerHTML = '';
  
  console.log("Number of search results found:", products.length);
  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
    document.getElementById('searchProductCount').textContent = '0';
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'pcgallerysection1-box';
    div.onclick = () => showProductPopup(product.name, product.img, `₱${product.price.toLocaleString()}`, `From ${product.category}`);
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <p class="product-name">${product.name}</p>
      <p class="product-price">₱${product.price.toLocaleString()}</p>
      <p class="product-category" style="font-size: 12px; color: #666; margin: 5px 0;">Category: ${product.category}</p>
      <button class="see-more-btn">See More</button>
    `;
    grid.appendChild(div);
  });
  
  document.getElementById('searchProductCount').textContent = products.length;
}

// ===== PC BUILDER DATA =====
const builderComponents = {
  processor: [
    { name: 'Intel i9-13900K CPU', price: 45000, type: 'CPU', brand: 'Intel', img: 'Products/in1.jpg' },
    { name: 'AMD Ryzen 9 7950X CPU', price: 55000, type: 'CPU', brand: 'AMD', img: 'Products/product9.jpg' }
  ],
  motherboard: [
    { name: 'Intel B850 Motherboard', price: 28000, type: 'Motherboard', brand: 'Intel', img: 'Products/ms1.png' },
    { name: 'AMD X870 Motherboard', price: 32000, type: 'Motherboard', brand: 'AMD', img: 'Products/gg1.webp' }
  ],
  memory: [
    { name: 'DDR5 RAM 32GB', price: 28000, type: 'RAM', brand: 'Universal', img: 'Products/product11.webp' },
    { name: 'DDR5 RAM 64GB', price: 45000, type: 'RAM', brand: 'Universal', img: 'Products/gg4.jpg' }
  ],
  gpu: [
    { name: 'RTX 4090 GPU', price: 95000, type: 'GPU', brand: 'NVIDIA', img: 'Products/gg2.png' },
    { name: 'RTX 4080 GPU', price: 65000, type: 'GPU', brand: 'NVIDIA', img: 'Products/product10.jpg' },
    { name: 'Radeon RX 7900 GPU', price: 75000, type: 'GPU', brand: 'AMD', img: 'Products/ry1.WEBP' }
  ],
  ssd: [
    { name: '2TB NVMe SSD', price: 25000, type: 'Storage', brand: 'Universal', img: 'Products/product12.png' },
    { name: '4TB NVMe SSD', price: 48000, type: 'Storage', brand: 'Universal', img: 'Products/product12.png' }
  ],
  psu: [
    { name: '1000W Power Supply', price: 22000, type: 'PSU', brand: 'Universal', img: 'Products/ps2.webp' },
    { name: '1200W Gold Power Supply', price: 28000, type: 'PSU', brand: 'Universal', img: 'Products/gg3.webp' }
  ],
  cooler: [
    { name: 'Liquid Cooler 360mm', price: 18000, type: 'Cooler', brand: 'Universal', img: 'Products/cl1.avif' },
    { name: 'Noctua Air Cooler Premium', price: 15000, type: 'Cooler', brand: 'Universal', img: 'Products/cl2.jpg' }
  ],
  monitor: [
    { name: 'RGB Gaming Monitor 27"', price: 32000, type: 'Monitor', brand: 'Universal', img: 'Products/moni1.jpg' },
    { name: 'Ultra HD Monitor 32"', price: 58000, type: 'Monitor', brand: 'Universal', img: 'Products/moni2.webp' }
  ],
  keyboard: [
    { name: 'Mechanical Gaming Keyboard', price: 12000, type: 'Keyboard', brand: 'Universal', img: 'Products/ky1.png' },
    { name: 'Professional Keyboard USB', price: 18000, type: 'Keyboard', brand: 'Universal', img: 'Products/ky2.webp' }
  ],
  mouse: [
    { name: 'Gaming Mouse RGB', price: 8000, type: 'Mouse', brand: 'Universal', img: 'Products/ms5.jpg' },
    { name: 'Precision Gaming Mouse', price: 9500, type: 'Mouse', brand: 'Universal', img: 'Products/ms6.jpg' }
  ],
  casing: [
    { name: 'Gaming PC Case', price: 15000, type: 'Case', brand: 'Universal', img: 'Products/case1.jpg' },
    { name: 'Workstation PC Case', price: 20000, type: 'Case', brand: 'Universal', img: 'Products/case2.WEBP' }
  ]
};

// ===== BUILDER STATE =====
let builderBuild = {
  processor: null,
  motherboard: null,
  memory: null,
  gpu: null,
  ssd: null,
  psu: null,
  cooler: null,
  casing: null,
  monitor: null,
  keyboard: null,
  mouse: null
};

let currentBrand = null; // Track Intel or AMD selection

// ===== OPEN COMPONENT SELECTION POPUP =====
function openComponentSelection(componentType) {
  const selectedProcessor = builderBuild.processor;
  
  // Only allow motherboard, memory selection if processor is selected
  console.log(`Opening component selection for: ${componentType}`);
  if ((componentType === 'motherboard' || componentType === 'memory') && !selectedProcessor) {
    showCustomAlert('Please select a Processor first!', 'warning');
    return;
  }
  
  // Filter components based on brand compatibility
  let filteredComponents = builderComponents[componentType];
  console.log("Initial components for selection:", filteredComponents);
  
  if ((componentType === 'motherboard' || componentType === 'memory') && selectedProcessor) {
    currentBrand = selectedProcessor.brand;
    if (componentType === 'motherboard') {
      filteredComponents = builderComponents[componentType].filter(c => c.brand === currentBrand || c.brand === 'Universal');
      console.log(`Filtered motherboards for brand ${currentBrand}:`, filteredComponents);
    }
  }
  
  // Show modal popup
  showComponentModal(componentType, filteredComponents);
}

// ===== COMPONENT SELECTION MODAL =====
function showComponentModal(componentType, components) {
  let modal = document.getElementById('componentModal');
  console.log(`Showing component modal for ${componentType}.`);
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'componentModal';
    modal.className = 'component-modal';
    document.body.appendChild(modal);
  }
  
  const componentLabel = componentType.charAt(0).toUpperCase() + componentType.slice(1);
  
  let html = `
    <div class="component-modal-content">
      <div class="component-modal-header">
        <h2>Select ${componentLabel}</h2>
        <button class="component-modal-close" onclick="closeComponentModal()">×</button>
      </div>
      <div class="component-modal-grid">
  `;
  
  components.forEach((component, index) => {
    html += `
      <div class="component-card" onclick="selectComponent('${componentType}', ${index})">
        <img src="${component.img}" alt="${component.name}">
        <h3>${component.name}</h3>
        <p class="component-brand">${component.brand}</p>
        <p class="component-price">₱${component.price.toLocaleString()}</p>
        <button class="component-select-btn">Select</button>
      </div>
    `;
  });
  
  html += `
      </div>
    </div>
  `;
  
  modal.innerHTML = html;
  modal.style.display = 'flex';
}

function closeComponentModal() {
  const modal = document.getElementById('componentModal');
  console.log("Closing component modal.");
  if (modal) {
    modal.style.display = 'none';
  }
}

// ===== SELECT COMPONENT =====
function selectComponent(componentType, componentIndex) {
  console.log('Selected:', componentType, 'Index:', componentIndex);

  // Get the original array
  let components = builderComponents[componentType];
  
  // Apply brand filtering for motherboard if needed
  if (componentType === 'motherboard' && builderBuild.processor) {
    currentBrand = builderBuild.processor.brand;
    components = builderComponents['motherboard'].filter(c => c.brand === currentBrand || c.brand === 'Universal');
  }
  
  // Get component by index
  const selectedComponent = components[componentIndex];
  
  if (selectedComponent) { // Check if selectedComponent is not undefined
    builderBuild[componentType] = selectedComponent;
    console.log('Added to build:', selectedComponent.name);
    
    closeComponentModal();
    updateBuilderDisplay();
    checkBuildCompletion();
  } else {
    console.error('Component not found at index:', componentIndex);
    closeComponentModal();
  }
}

// ===== UPDATE BUILDER DISPLAY (FIXED - THIS WAS MISSING!) =====
function updateBuilderDisplay() {
  // Update each component in the table
  console.log("Updating PC builder display...");
  Object.keys(builderBuild).forEach(componentType => {
    const component = builderBuild[componentType];
    
    // Get the table cells for this component
    const productCell = document.getElementById(`${componentType}-product`);
    const detailsCell = document.getElementById(`${componentType}-details`);
    const priceCell = document.getElementById(`${componentType}-price`);
    
    if (component) {
      console.log(`Displaying selected ${componentType}: ${component.name}`);
      // Component is selected - show its details
      if (productCell) {
        productCell.textContent = component.name;
        productCell.classList.add('selected');
      }
      
      if (detailsCell) {
        detailsCell.textContent = `${component.brand} - ${component.type}`;
      }
      
      if (priceCell) {
        priceCell.textContent = `₱${component.price.toLocaleString()}`;
      }
    } else {
      console.log(`No ${componentType} selected.`);
      // No component selected - show placeholder
      if (productCell) {
        productCell.textContent = '-';
        productCell.classList.remove('selected');
      }
      
      if (detailsCell) {
        detailsCell.textContent = '-';
      }
      
      if (priceCell) {
        priceCell.textContent = '₱0';
      }
    }
  });
  
  // Update total price
  updateTotalPrice();
}

// ===== UPDATE TOTAL PRICE =====
function updateTotalPrice() {
  let total = 0;
  console.log("Calculating total price for the build...");
  
  Object.keys(builderBuild).forEach(componentType => {
    if (builderBuild[componentType]) {
      total += builderBuild[componentType].price;
    }
  });
  
  const subtotalElement = document.getElementById('subtotal');
  if (subtotalElement) {
    subtotalElement.textContent = `₱${total.toLocaleString()}`;
  }
}

// ===== CHECK IF BUILD IS COMPLETE =====
function checkBuildCompletion() {
  const essentialComponents = ['processor', 'motherboard', 'memory', 'gpu', 'ssd', 'psu', 'cooler', 'casing'];
  console.log("Checking if essential components for the build are selected...");
  
  const isComplete = essentialComponents.every(comp => builderBuild[comp] !== null);
  
  const addToCartBtn = document.getElementById('addBuilderToCartBtn');
  console.log("Build complete status:", isComplete);
  if (addToCartBtn) {
    if (isComplete) {
      addToCartBtn.style.display = 'block';
      addToCartBtn.disabled = false;
    } else {
      addToCartBtn.style.display = 'none';
      addToCartBtn.disabled = true;
    }
  }
}

// ===== ADD COMPLETE BUILD TO CART =====
function addBuilderToCart() {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  console.log("Attempting to add custom build to cart...");
  
  if (!isLoggedIn) {
    showCustomAlert('⚠️ You must login to add items to cart!', 'warning');
    window.location.href = 'Login.html';
    return;
  }

  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const cartKey = `cart-${currentUser.id}`;

  // Check if build is complete
  const essentialComponents = ['processor', 'motherboard', 'memory', 'gpu', 'ssd', 'psu', 'cooler', 'casing'];
  const isComplete = essentialComponents.every(comp => builderBuild[comp] !== null);
  console.log("Build completion status:", isComplete);
  
  if (!isComplete) {
    showCustomAlert('Please complete your PC build (CPU, Motherboard, RAM, GPU, SSD, PSU, Cooler, Case)', 'warning');
    return;
  }
  
  // Calculate total price
  let totalPrice = 0;
  let buildName = `Custom PC Build (${builderBuild.processor.brand})`;
  let buildDetails = [];
  console.log("Calculating total price and gathering build details...");
  
  Object.keys(builderBuild).forEach(comp => {
    if (builderBuild[comp]) {
      totalPrice += builderBuild[comp].price;
      buildDetails.push(builderBuild[comp].name);
    }
  });
  
  // Use first component image as build image
  console.log("Build image:", builderBuild.processor.img);
  const buildImage = builderBuild.processor.img;
  
  // Create unique ID for this build
  const uniqueId = 'CustomBuild-' + Date.now();
  
  const cartItem = {
    id: uniqueId,
    name: buildName,
    price: `₱${totalPrice}`,
    img: buildImage,
    desc: `${Object.values(builderBuild).filter(v => v).length} Components Bundle`,
    qty: 1,
    details: buildDetails
  };
  
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
  console.log("Adding custom build to cart:", cartItem);
  cart.push(cartItem);
  localStorage.setItem(cartKey, JSON.stringify(cart));

  showCustomAlert('Custom PC Build added to cart!', 'success');
  
  // Reset builder
  builderBuild = {
    processor: null,
    motherboard: null,
    memory: null,
    gpu: null,
    ssd: null,
    psu: null,
    cooler: null,
    casing: null,
    monitor: null,
    keyboard: null,
    mouse: null
  };
  console.log("Resetting PC builder state.");
  
  updateBuilderDisplay();
  checkBuildCompletion();
}

// ===== TAB SWITCHING =====
function switchTab(tabName) {
  console.log(`Switching to tab: ${tabName}`);
  const tabs = document.querySelectorAll('.tab-panel');
  tabs.forEach(tab => tab.classList.remove('active'));
  
  const buttons = document.querySelectorAll('.builder-tab');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  const activeTab = document.getElementById(tabName);
  if (activeTab) {
    activeTab.classList.add('active');
    event.target.classList.add('active');
  }
}

// ===== INITIALIZE BUILDER ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('addBuilderToCartBtn')) {
    console.log("Initializing PC builder on page load.");
    updateBuilderDisplay();
    checkBuildCompletion();
  }
});

// ===== CHECKOUT & PAYMENT SYSTEM =====

// ===== CHECKOUT PAGE FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('checkoutContainer')) {
    loadCheckoutPage();
  }
  
  // Small delay to ensure DOM is fully ready
  setTimeout(() => {
    if (document.getElementById('gcashPaymentContainer')) {
      loadGCashPayment();
    }
    if (document.getElementById('bankPaymentContainer')) {
      loadBankPayment();
    }
    if (document.getElementById('codPaymentContainer')) {
      loadCODPayment();
    }
  }, 100);
});

function loadCheckoutPage() {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    showCustomAlert('⚠️ You must login to checkout!', 'warning');
    window.location.href = 'Login.html';
    return;
  }

  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const cartKey = `cart-${currentUser.id}`;
  const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
  
  if (cart.length === 0) {
    document.getElementById('checkoutContainer').innerHTML = '<p>Your cart is empty. <a href="PcGalery.html">Continue Shopping</a></p>';
    return;
  }
  
  let subtotal = 0;
  let orderItems = '';
  
  cart.forEach((item, index) => {
    const priceNum = parseInt(item.price.toString().replace(/[^0-9]/g, ''));
    const itemTotal = priceNum * item.qty;
    subtotal += itemTotal;
    
    orderItems += `
      <div class="order-item">
        <img src="${item.img}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">
        <div class="order-item-details">
          <h4>${item.name}</h4>
          <p style="font-size: 12px; color: #666;">${item.desc || ''}</p>
          <p>Qty: <strong>${item.qty}</strong> × ₱${priceNum.toLocaleString()}</p>
        </div>
        <div class="order-item-total">
          ₱${itemTotal.toLocaleString()}
        </div>
      </div>
    `;
  });
  
  const shipping = 100;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + shipping + tax;
  
  const checkoutHTML = `
    <div class="checkout-wrapper">
      <!-- Left Side: Order Summary -->
      <div class="checkout-section order-summary-section">
        <h2>Order Summary</h2>
        <div class="order-items-list">
          ${orderItems}
        </div>
        
        <div class="order-calculation">
          <div class="calc-row">
            <span>Subtotal:</span>
            <span>₱${subtotal.toLocaleString()}</span>
          </div>
          <div class="calc-row">
            <span>Shipping:</span>
            <span>₱${shipping}</span>
          </div>
          <div class="calc-row">
            <span>Tax (12%):</span>
            <span>₱${tax}</span>
          </div>
          <div class="calc-row total-row">
            <span>TOTAL:</span>
            <span id="totalAmount">₱${total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <!-- Right Side: Checkout Form -->
      <div class="checkout-section checkout-form-section">
        <!-- Customer Information -->
        <div class="form-group">
          <h3>Customer Information</h3>
          <input type="text" id="customerName" placeholder="Full Name" required>
          <input type="email" id="customerEmail" placeholder="Email Address" required>
          <input type="tel" id="customerPhone" placeholder="Phone Number" required>
        </div>

        <!-- Delivery Address -->
        <div class="form-group">
          <h3>Delivery Address</h3>
          <input type="text" id="addressStreet" placeholder="Street Address" required>
          <input type="text" id="addressCity" placeholder="City" required>
          <input type="text" id="addressProvince" placeholder="Province" required>
          <input type="text" id="addressZip" placeholder="ZIP Code" required>
        </div>

        <!-- Payment Method Selection -->
        <div class="form-group">
          <h3>Payment Method</h3>
          <div class="payment-options">
            <label class="payment-option">
              <input type="radio" name="paymentMethod" value="gcash" required>
              <div class="payment-option-content">
                <span>💳 GCash</span>
              </div>
            </label>
            
            <label class="payment-option">
              <input type="radio" name="paymentMethod" value="bank" required>
              <div class="payment-option-content">
                <span>🏦 Bank Transfer</span>
              </div>
            </label>
            
            <label class="payment-option">
              <input type="radio" name="paymentMethod" value="cod" required>
              <div class="payment-option-content">
                <span>🚚 Cash on Delivery</span>
              </div>
            </label>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="checkout-actions">
          <button class="btn-secondary" onclick="goBackToCart()">Back to Cart</button>
          <button class="btn-primary" onclick="proceedToPayment()">Proceed to Payment</button>
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('checkoutContainer').innerHTML = checkoutHTML;
}

function goBackToCart() {
  window.location.href = 'Cart.html';
}

function proceedToPayment() {
  // Validate customer information
  const customerName = document.getElementById('customerName').value.trim();
  const customerEmail = document.getElementById('customerEmail').value.trim();
  const customerPhone = document.getElementById('customerPhone').value.trim();
  const addressStreet = document.getElementById('addressStreet').value.trim();
  const addressCity = document.getElementById('addressCity').value.trim();
  const addressProvince = document.getElementById('addressProvince').value.trim();
  const addressZip = document.getElementById('addressZip').value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
  
  if (!customerName || !customerEmail || !customerPhone || !addressStreet || !addressCity || !addressProvince || !addressZip || !paymentMethod) {
    showCustomAlert('Please fill in all required fields', 'warning');
    return;
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(customerEmail)) {
    showCustomAlert('Please enter a valid email address', 'warning');
    return;
  }
  
  // Get current user and their cart
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const cartKey = `cart-${currentUser.id}`;
  const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  // Store checkout data
  const checkoutData = {
    customer: {
      name: customerName,
      email: customerEmail,
      phone: customerPhone
    },
    address: {
      street: addressStreet,
      city: addressCity,
      province: addressProvince,
      zip: addressZip
    },
    paymentMethod: paymentMethod,
    cart: cart,
    orderDate: new Date().toISOString(),
    status: 'pending'
  };
  
  // Save to session storage for payment page
  sessionStorage.setItem('checkoutData', JSON.stringify(checkoutData));
  
  // Redirect to payment page based on method
  if (paymentMethod === 'gcash') {
    window.location.href = 'PaymentGCash.html';
  } else if (paymentMethod === 'bank') {
    window.location.href = 'PaymentBank.html';
  } else if (paymentMethod === 'cod') {
    window.location.href = 'PaymentCOD.html';
  }
}

// ===== GCASH PAYMENT PAGE =====
function loadGCashPayment() {
  const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
  
  if (!checkoutData) {
    showCustomAlert('No checkout data found. Please start from the cart.', 'warning');
    window.location.href = 'Cart.html';
    return;
  }

  const cart = checkoutData.cart;
  let subtotal = 0;
  
  cart.forEach(item => {
    const priceNum = parseInt(item.price.toString().replace(/[^0-9]/g, ''));
    subtotal += priceNum * item.qty;
  });
  
  const shipping = 100;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + shipping + tax;

  const gcashHTML = `
    <div class="payment-container" style="max-width: 600px; margin: 50px auto; padding: 30px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
      <h2 style="text-align: center; color: #007bff; margin-bottom: 20px;">💳 GCash Payment</h2>
      
      <div class="payment-info-box" style="background: #e3f2fd; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
        <h3 style="color: #1976d2; margin-bottom: 15px;">Total Amount: ₱${total.toLocaleString()}</h3>
        <p style="margin: 8px 0;"><strong>GCash Number:</strong> 0917-123-4567</p>
        <p style="margin: 8px 0;"><strong>Account Name:</strong> BuildTech Store</p>
        <p style="margin: 15px 0 0; font-size: 13px; color: #666;">Please send the exact amount to the GCash number above</p>
      </div>

      <div class="payment-form">
        <h3 style="margin-bottom: 15px;">Payment Confirmation</h3>
        
        <label style="display: block; margin-bottom: 8px; font-weight: 500;">GCash Reference Number:</label>
        <input type="text" id="gcashReference" placeholder="Enter 13-digit reference number" required 
               style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
        
        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Your GCash Number:</label>
        <input type="tel" id="gcashSender" placeholder="09XX-XXX-XXXX" required 
               style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
        
        <label class="checkbox-label" style="display: flex; align-items: center; margin: 20px 0; font-size: 14px;">
          <input type="checkbox" id="confirmGCash" required style="margin-right: 10px; width: 18px; height: 18px;">
          I confirm that I have sent the payment via GCash
        </label>

        <div class="payment-actions" style="display: flex; gap: 15px; margin-top: 25px;">
          <button class="btn-secondary" onclick="goBackCheckout()" 
                  style="flex: 1; padding: 12px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 15px;">
            Back
          </button>
          <button class="btn-primary" onclick="completeGCashPayment()" 
                  style="flex: 1; padding: 12px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 15px;">
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('gcashPaymentContainer').innerHTML = gcashHTML;
}

// ===== BANK PAYMENT PAGE =====
function loadBankPayment() {
  const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
  
  if (!checkoutData) {
    showCustomAlert('No checkout data found. Please start from the cart.', 'warning');
    window.location.href = 'Cart.html';
    return;
  }

  const cart = checkoutData.cart;
  let subtotal = 0;
  
  cart.forEach(item => {
    const priceNum = parseInt(item.price.toString().replace(/[^0-9]/g, ''));
    subtotal += priceNum * item.qty;
  });
  
  const shipping = 100;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + shipping + tax;

  const bankHTML = `
    <div class="payment-container" style="max-width: 600px; margin: 50px auto; padding: 30px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
      <h2 style="text-align: center; color: #007bff; margin-bottom: 20px;">🏦 Bank Transfer Payment</h2>
      
      <div class="payment-info-box" style="background: #e8f5e9; padding: 20px; border-radius: 8px; margin-bottom: 25px;">
        <h3 style="color: #2e7d32; margin-bottom: 15px;">Total Amount: ₱${total.toLocaleString()}</h3>
        <p style="margin: 8px 0;"><strong>Bank:</strong> BDO</p>
        <p style="margin: 8px 0;"><strong>Account Number:</strong> 1234-5678-9012</p>
        <p style="margin: 8px 0;"><strong>Account Name:</strong> BuildTech Corporation</p>
        <p style="margin: 15px 0 0; font-size: 13px; color: #666;">Please transfer the exact amount to the bank account above</p>
      </div>

      <div class="payment-form">
        <h3 style="margin-bottom: 15px;">Payment Confirmation</h3>
        
        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Bank Reference Number:</label>
        <input type="text" id="bankReference" placeholder="Enter reference number" required 
               style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
        
        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Your Account Name:</label>
        <input type="text" id="bankAccountName" placeholder="Name as shown in bank" required 
               style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
        
        <label class="checkbox-label" style="display: flex; align-items: center; margin: 20px 0; font-size: 14px;">
          <input type="checkbox" id="confirmBank" required style="margin-right: 10px; width: 18px; height: 18px;">
          I confirm that I have completed the bank transfer
        </label>

        <div class="payment-actions" style="display: flex; gap: 15px; margin-top: 25px;">
          <button class="btn-secondary" onclick="goBackCheckout()" 
                  style="flex: 1; padding: 12px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 15px;">
            Back
          </button>
          <button class="btn-primary" onclick="completeBankPayment()" 
                  style="flex: 1; padding: 12px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 15px;">
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('bankPaymentContainer').innerHTML = bankHTML;
}

// ===== COD PAYMENT PAGE =====
function loadCODPayment() {
  const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
  
  if (!checkoutData) {
    showCustomAlert('No checkout data found. Please start from the cart.', 'warning');
    window.location.href = 'Cart.html';
    return;
  }

  const cart = checkoutData.cart;
  let subtotal = 0;
  
  cart.forEach(item => {
    const priceNum = parseInt(item.price.toString().replace(/[^0-9]/g, ''));
    subtotal += priceNum * item.qty;
  });
  
  const shipping = 100;
  const tax = Math.round(subtotal * 0.12);
  const total = subtotal + shipping + tax;

  const codHTML = `
    <div class="payment-container" style="max-width: 600px; margin: 50px auto; padding: 30px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
      <h2 style="text-align: center; color: #007bff; margin-bottom: 20px;">🚚 Cash on Delivery</h2>
      
      <div class="payment-info-box" style="background: #fff3cd; padding: 20px; border-radius: 8px; margin-bottom: 25px; border: 1px solid #ffc107;">
        <h3 style="color: #856404; margin-bottom: 15px;">Total Amount: ₱${total.toLocaleString()}</h3>
        <p style="margin: 8px 0; font-weight: 500; color: #856404;">⚠️ Please prepare exact amount upon delivery</p>
      </div>

      <div class="payment-form">
        <h3 style="margin-bottom: 15px;">Order Confirmation</h3>
        
        <div class="cod-terms" style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <p style="margin: 10px 0; display: flex; align-items: center;"><span style="margin-right: 10px;">✅</span> You will pay when your order is delivered</p>
          <p style="margin: 10px 0; display: flex; align-items: center;"><span style="margin-right: 10px;">✅</span> Make sure someone is available to receive the order</p>
          <p style="margin: 10px 0; display: flex; align-items: center;"><span style="margin-right: 10px;">✅</span> Please prepare the exact amount</p>
          <p style="margin: 10px 0; display: flex; align-items: center;"><span style="margin-right: 10px;">⚠️</span> Delivery will be within 3-5 business days</p>
        </div>
        
        <label class="checkbox-label" style="display: flex; align-items: center; margin: 20px 0; font-size: 14px;">
          <input type="checkbox" id="confirmCOD" required style="margin-right: 10px; width: 18px; height: 18px;">
          I agree to the Cash on Delivery terms and will pay upon delivery
        </label>

        <div class="payment-actions" style="display: flex; gap: 15px; margin-top: 25px;">
          <button class="btn-secondary" onclick="goBackCheckout()" 
                  style="flex: 1; padding: 12px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 15px;">
            Back
          </button>
          <button class="btn-primary" onclick="completeCODPayment()" 
                  style="flex: 1; padding: 12px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 15px;">
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('codPaymentContainer').innerHTML = codHTML;
}

// ===== COMPLETE GCASH PAYMENT =====
function completeGCashPayment() {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    showCustomAlert('⚠️ You must be logged in to complete payment!', 'warning');
    window.location.href = 'Login.html';
    return;
  }

  const reference = document.getElementById('gcashReference').value.trim();
  const senderPhone = document.getElementById('gcashSender').value.trim();
  const confirmed = document.getElementById('confirmGCash').checked;
  
  if (!reference || !senderPhone || !confirmed) { 
    showCustomAlert('Please fill in all fields and confirm the payment', 'warning');
    return;
  }
  
  const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!checkoutData || !currentUser) {
    showCustomAlert('Session expired. Please try again.', 'error');
    window.location.href = 'Cart.html';
    return;
  }
  
  const orderData = {
    ...checkoutData,
    paymentDetails: {
      method: 'GCash',
      reference: reference,
      senderPhone: senderPhone,
      completedAt: new Date().toISOString()
    },
    orderNumber: generateOrderNumber(),
    status: 'completed',
    orderDate: new Date().toISOString()
  };
  
  // ✅ Save order to user-specific storage
  const ordersKey = `orders-${currentUser.id}`;
  let allOrders = JSON.parse(localStorage.getItem(ordersKey)) || [];
  allOrders.push(orderData);
  localStorage.setItem(ordersKey, JSON.stringify(allOrders));
  
  console.log('✅ Order saved for user:', currentUser.id);
  
  // ✅ Clear user's cart
  const cartKey = `cart-${currentUser.id}`;
  localStorage.removeItem(cartKey);
  console.log('✅ Cart cleared for user:', currentUser.id);
  
  // Clear session data
  sessionStorage.removeItem('checkoutData');
  sessionStorage.removeItem('selectedCart');
  sessionStorage.removeItem('userProfile');
  sessionStorage.removeItem('currentUserId');
  
  // Redirect to success page
  sessionStorage.setItem('lastOrder', JSON.stringify(orderData));
  window.location.href = 'PaymentSuccess.html';
}

// ===== COMPLETE BANK PAYMENT =====
function completeBankPayment() {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    showCustomAlert('⚠️ You must be logged in to complete payment!', 'warning');
    window.location.href = 'Login.html';
    return;
  }

  const reference = document.getElementById('bankReference').value.trim();
  const accountName = document.getElementById('bankAccountName').value.trim();
  const confirmed = document.getElementById('confirmBank').checked;
  
  if (!reference || !accountName || !confirmed) { 
    showCustomAlert('Please fill in all fields and confirm the payment', 'warning');
    return;
  }
  
  const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!checkoutData || !currentUser) {
    showCustomAlert('Session expired. Please try again.', 'error');
    window.location.href = 'Cart.html';
    return;
  }
  
  const orderData = {
    ...checkoutData,
    paymentDetails: {
      method: 'Bank Transfer',
      reference: reference,
      accountName: accountName,
      completedAt: new Date().toISOString()
    },
    orderNumber: generateOrderNumber(),
    status: 'pending_verification',
    orderDate: new Date().toISOString()
  };
  
  // ✅ Save order to user-specific storage
  const ordersKey = `orders-${currentUser.id}`;
  let allOrders = JSON.parse(localStorage.getItem(ordersKey)) || [];
  allOrders.push(orderData);
  localStorage.setItem(ordersKey, JSON.stringify(allOrders));
  
  console.log('✅ Order saved for user:', currentUser.id);
  
  // ✅ Clear user's cart
  const cartKey = `cart-${currentUser.id}`;
  localStorage.removeItem(cartKey);
  console.log('✅ Cart cleared for user:', currentUser.id);
  
  // Clear session data
  sessionStorage.removeItem('checkoutData');
  sessionStorage.removeItem('selectedCart');
  sessionStorage.removeItem('userProfile');
  sessionStorage.removeItem('currentUserId');
  
  // Redirect to success page
  sessionStorage.setItem('lastOrder', JSON.stringify(orderData));
  window.location.href = 'PaymentSuccess.html';
}

// ===== COMPLETE COD PAYMENT =====
function completeCODPayment() {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    showCustomAlert('⚠️ You must be logged in to complete payment!', 'warning');
    window.location.href = 'Login.html';
    return;
  }

  const confirmed = document.getElementById('confirmCOD').checked;
  
  if (!confirmed) {
    showCustomAlert('Please confirm that you understand the COD terms', 'warning');
    return;
  }
  
  const checkoutData = JSON.parse(sessionStorage.getItem('checkoutData'));
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!checkoutData || !currentUser) {
    showCustomAlert('Session expired. Please try again.', 'error');
    window.location.href = 'Cart.html';
    return;
  }
  
  const orderData = {
    ...checkoutData,
    paymentDetails: {
      method: 'Cash on Delivery',
      completedAt: new Date().toISOString()
    },
    orderNumber: generateOrderNumber(),
    status: 'pending_payment',
    orderDate: new Date().toISOString()
  };
  
  // ✅ Save order to user-specific storage
  const ordersKey = `orders-${currentUser.id}`;
  let allOrders = JSON.parse(localStorage.getItem(ordersKey)) || [];
  allOrders.push(orderData);
  localStorage.setItem(ordersKey, JSON.stringify(allOrders));
  
  console.log('✅ Order saved for user:', currentUser.id);
  
  // ✅ Clear user's cart
  const cartKey = `cart-${currentUser.id}`;
  localStorage.removeItem(cartKey);
  console.log('✅ Cart cleared for user:', currentUser.id);
  
  // Clear session data
  sessionStorage.removeItem('checkoutData');
  sessionStorage.removeItem('selectedCart');
  sessionStorage.removeItem('userProfile');
  sessionStorage.removeItem('currentUserId');
  
  // Redirect to success page
  sessionStorage.setItem('lastOrder', JSON.stringify(orderData));
  window.location.href = 'PaymentSuccess.html';
}

// ===== HELPER FUNCTIONS =====
function generateOrderNumber() {
  return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function goBackCheckout() {
  window.location.href = 'Checkout.html';
}

function saveOrderToAdmin(orderData) {
  // In a real application, this would send data to a server/database
  // For now, we'll save it to localStorage as a demo
  
  let allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
  allOrders.push(orderData);
  localStorage.setItem('allOrders', JSON.stringify(allOrders));
  
  // Log to console (for admin to see in browser)
  console.log('Order saved:', orderData);
}

// ===== CHAT SYSTEM - REAL-TIME MESSAGING (FIXED) =====

let currentChatUser = null;
let chatInterval = null;

document.addEventListener('DOMContentLoaded', function() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  if (!currentUser) return;
  
  currentChatUser = currentUser;
  initializeChat();
});

function initializeChat() {
  if (!document.getElementById('chatList')) return;
  
  console.log("Initializing chat system...");
  loadChatList();
  
  // Auto-refresh chat every 1 second
  chatInterval = setInterval(loadChatList, 1000);
}

function loadChatList() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) return;
  
  const chatListContainer = document.getElementById('chatList');
  
  // Get all chats for this user
  const chatsKey = `chats-${currentUser.id}`;
  const allChats = JSON.parse(localStorage.getItem(chatsKey)) || {};
  
  if (Object.keys(allChats).length === 0) {
    chatListContainer.innerHTML = '<li class="chat-item" style="padding: 20px; text-align: center; color: #999;">No conversations yet</li>';
    return;
  }
  
  let html = '';
  
  Object.keys(allChats).forEach(chatId => {
    const chat = allChats[chatId];
    const unreadCount = chat.messages.filter(m => !m.isRead && m.sender !== currentUser.id).length;
    const lastMsg = chat.lastMessage || { text: 'No messages', time: new Date().toISOString() };
    const msgTime = new Date(lastMsg.time).toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' });
    
    html += `
      <li class="chat-item ${currentChatId === chatId ? 'active' : ''}" onclick="selectChat('${chatId}')">
        <div class="chat-item-content">
          <div class="chat-item-name">${chat.otherUserName}</div>
          <div class="chat-item-message">${lastMsg.text.substring(0, 40)}...</div>
        </div>
        <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 5px;">
          <div class="chat-item-time">${msgTime}</div>
          ${unreadCount > 0 ? `<div class="chat-unread">${unreadCount}</div>` : ''}
        </div>
      </li>
    `;
  });
  
  chatListContainer.innerHTML = html;
}

let currentChatId = null;

function selectChat(chatId) {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) return;
  
  currentChatId = chatId;
  const chatsKey = `chats-${currentUser.id}`;
  const allChats = JSON.parse(localStorage.getItem(chatsKey)) || {};
  const chat = allChats[chatId];
  
  if (!chat) return;
  
  console.log("Selected chat:", chatId);
  
  // Mark messages as read
  chat.messages.forEach(m => {
    if (m.sender !== currentUser.id) {
      m.isRead = true;
    }
  });
  
  // Save updated chat
  allChats[chatId] = chat;
  localStorage.setItem(chatsKey, JSON.stringify(allChats));
  
  // Update header
  document.getElementById('chatWindowTitle').textContent = chat.otherUserName;
  document.getElementById('chatWindowStatus').textContent = 'Active';
  
  // Enable input
  document.getElementById('messageInput').disabled = false;
  document.getElementById('sendBtn').disabled = false;
  
  // Display messages
  displayChatMessages();
  
  // Update chat list
  loadChatList();
}

function displayChatMessages() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser || !currentChatId) return;
  
  const chatsKey = `chats-${currentUser.id}`;
  const allChats = JSON.parse(localStorage.getItem(chatsKey)) || {};
  const chat = allChats[currentChatId];
  
  if (!chat) return;
  
  const messagesDiv = document.getElementById('chatMessages');
  
  if (chat.messages.length === 0) {
    messagesDiv.innerHTML = `
      <div class="chat-empty">
        <div>
          <div class="chat-empty-icon">💬</div>
          <p>Start a conversation with ${chat.otherUserName}</p>
        </div>
      </div>
    `;
    return;
  }
  
  let html = '';
  chat.messages.forEach(msg => {
    const msgTime = new Date(msg.time).toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' });
    const isFromCurrentUser = msg.sender === currentUser.id;
    
    html += `
      <div class="message ${isFromCurrentUser ? 'sent' : 'received'}">
        <div>
          <div class="message-bubble">${escapeHtml(msg.text)}</div>
          <div class="message-time">${msgTime}</div>
        </div>
      </div>
    `;
  });
  
  messagesDiv.innerHTML = html;
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function sendMessage() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  const messageInput = document.getElementById('messageInput');
  const messageText = messageInput.value.trim();
  
  if (!messageText || !currentUser || !currentChatId) return;
  
  // Get current user's chats
  const chatsKey = `chats-${currentUser.id}`;
  let allChats = JSON.parse(localStorage.getItem(chatsKey)) || {};
  
  const chat = allChats[currentChatId];
  if (!chat) return;
  
  const message = {
    sender: currentUser.id,
    text: messageText,
    time: new Date().toISOString(),
    isRead: false
  };
  
  chat.messages.push(message);
  chat.lastMessage = { text: messageText, time: new Date().toISOString() };
  allChats[currentChatId] = chat;
  localStorage.setItem(chatsKey, JSON.stringify(allChats));
  
  // Also save to other user's chats (IMPORTANT FOR ADMIN TO SEE)
  const otherUserId = chat.otherUserId;
  const otherChatsKey = `chats-${otherUserId}`;
  let otherChats = JSON.parse(localStorage.getItem(otherChatsKey)) || {};
  
  // Find the matching chat in admin's storage
  const adminChatId = `${currentUser.id}-${otherUserId}`;
  
  if (!otherChats[adminChatId]) {
    otherChats[adminChatId] = {
      otherUserId: currentUser.id,
      otherUserName: currentUser.name || currentUser.email,
      messages: [],
      lastMessage: {}
    };
  }
  
  otherChats[adminChatId].messages.push(message);
  otherChats[adminChatId].lastMessage = { text: messageText, time: new Date().toISOString() };
  localStorage.setItem(otherChatsKey, JSON.stringify(otherChats));
  
  console.log('Message sent:', messageText);
  
  messageInput.value = '';
  displayChatMessages();
  loadChatList();
}

function handleKeyPress(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}


// ===== CREATE DEFAULT ADMIN ACCOUNT (AUTO-RUN) =====
function createDefaultAdmin() {
  const adminId = 'admin-default';
  const existingAdmin = localStorage.getItem(`user-${adminId}`);
  
  if (!existingAdmin) {
    const adminUser = {
      id: adminId,
      name: 'Administrator',
      email: 'admin@buildtech.com',
      password: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem(`user-${adminId}`, JSON.stringify(adminUser));
    console.log('✅ Admin account created!');
  }
}

// Run this when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createDefaultAdmin);
} else {
  createDefaultAdmin();
}

// ===== ADD THIS TO YOUR EXISTING CODE =====

// ===== ORDER CANCELLATION SYSTEM =====

// Function to cancel order (Customer side)
function cancelOrder(orderId) {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) return;

  const ordersKey = `orders-${currentUser.id}`;
  let allOrders = JSON.parse(localStorage.getItem(ordersKey)) || [];
  
  const orderIndex = allOrders.findIndex(o => o.orderNumber === orderId);
  if (orderIndex === -1) return;

  const order = allOrders[orderIndex];

  // Can only cancel if status is pending_payment or pending_verification
  if (order.status !== 'pending_payment' && order.status !== 'pending_verification') {
    showPopupMessage('❌ Cannot cancel confirmed orders. Contact support.', 'error');
    return;
  }

  if (confirm('Are you sure you want to cancel this order?')) {
    order.status = 'cancelled';
    order.cancelledAt = new Date().toISOString();
    order.cancelledBy = 'customer';
    
    allOrders[orderIndex] = order;
    localStorage.setItem(ordersKey, JSON.stringify(allOrders));
    
    showPopupMessage('✅ Order cancelled successfully!', 'success');
    
    // Reload orders after 1.5 seconds
    setTimeout(() => {
      location.reload();
    }, 1500);
  }
}

// Function to process order (Admin side)
function processOrder(orderNumber, action) {
  console.log(`Processing order ${orderNumber} with action: ${action}`);
  
  // Find the order in all user orders
  const allKeys = Object.keys(localStorage);
  let orderFound = false;

  allKeys.forEach(key => {
    if (key.startsWith('orders-') && !orderFound) {
      const orders = JSON.parse(localStorage.getItem(key)) || [];
      const orderIndex = orders.findIndex(o => o.orderNumber === orderNumber);
      
      if (orderIndex !== -1) {
        const order = orders[orderIndex];
        
        if (action === 'confirm') {
          if (order.status === 'pending_payment' || order.status === 'pending_verification') {
            order.status = 'confirmed';
            order.confirmedAt = new Date().toISOString();
            order.confirmedBy = 'admin';
            showPopupMessage('✅ Order confirmed successfully!', 'success');
          } else {
            showPopupMessage('❌ Order cannot be confirmed in this status', 'warning');
            return;
          }
        } 
        else if (action === 'reject') {
          if (order.status === 'pending_verification') {
            order.status = 'rejected';
            order.rejectedAt = new Date().toISOString();
            order.rejectedBy = 'admin';
            showPopupMessage('✅ Order rejected', 'info');
          } else {
            showPopupMessage('❌ Only pending verification orders can be rejected', 'warning');
            return;
          }
        }
        else if (action === 'cancel') {
          // Admin can only cancel if still pending
          if (order.status !== 'confirmed' && order.status !== 'shipped') {
            order.status = 'cancelled';
            order.cancelledAt = new Date().toISOString();
            order.cancelledBy = 'admin';
            showPopupMessage('✅ Order cancelled by admin', 'info');
          } else {
            showPopupMessage('❌ Cannot cancel confirmed or shipped orders', 'error');
            return;
          }
        }
        else if (action === 'ship') {
          if (order.status === 'confirmed') {
            order.status = 'shipped';
            order.shippedAt = new Date().toISOString();
            showPopupMessage('✅ Order marked as shipped!', 'success');
          } else {
            showPopupMessage('❌ Only confirmed orders can be shipped', 'warning');
            return;
          }
        }
        else if (action === 'complete') {
          if (order.status === 'shipped') {
            order.status = 'completed';
            order.completedAt = new Date().toISOString();
            showPopupMessage('✅ Order completed!', 'success');
          } else {
            showPopupMessage('❌ Only shipped orders can be completed', 'warning');
            return;
          }
        }
        
        orders[orderIndex] = order;
        localStorage.setItem(key, JSON.stringify(orders));
        orderFound = true;
        
        // Refresh admin display after 1.5 seconds
        setTimeout(() => {
          if (window.loadAllOrders) {
            window.loadAllOrders();
          }
        }, 1500);
      }
    }
  });

  if (!orderFound) {
    showPopupMessage('❌ Order not found', 'error');
  }
}

// ===== UPDATE ADMIN ORDER DISPLAY WITH CANCEL BUTTONS =====
// Add this to your Admin.html displayOrders function

function displayOrdersWithCancelButtons(orders) {
  const tbody = document.getElementById('ordersTableBody');
  const tbody2 = document.getElementById('ordersTableBody2');
  
  if (orders.length === 0) {
    const emptyRow = '<tr><td colspan="9" class="no-orders">No orders found</td></tr>';
    if (tbody) tbody.innerHTML = emptyRow;
    if (tbody2) tbody2.innerHTML = emptyRow;
    return;
  }

  let html = '';
  orders.forEach(order => {
    const itemCount = order.cart.length;
    const total = calculateOrderTotal(order);
    const orderDate = new Date(order.orderDate).toLocaleDateString('en-PH');
    
    // Determine if cancel button should show
    const canCancelByAdmin = order.status !== 'confirmed' && order.status !== 'shipped' && order.status !== 'completed';
    const canProcessOrder = order.status === 'pending_payment' || order.status === 'pending_verification';
    
    html += `
      <tr>
        <td class="order-id">${order.orderNumber}</td>
        <td>${order.customer.name}</td>
        <td>${itemCount} item${itemCount !== 1 ? 's' : ''}</td>
        <td>₱${total.toLocaleString()}</td>
        <td>
          <span class="status-badge status-${order.status}">
            ${order.status.replace(/_/g, ' ')}
          </span>
        </td>
        <td>${order.paymentDetails.method}</td>
        <td>${orderDate}</td>
        <td>
          <div style="display: flex; gap: 5px; flex-wrap: wrap;">
            <button class="order-details-btn" onclick="viewOrderDetails('${order.orderNumber}')">
              Details
            </button>
            ${canProcessOrder ? `
              <button class="order-action-btn confirm" onclick="processOrder('${order.orderNumber}', 'confirm')" title="Confirm Order">
                ✅ Confirm
              </button>
            ` : ''}
            ${order.status === 'pending_verification' ? `
              <button class="order-action-btn reject" onclick="processOrder('${order.orderNumber}', 'reject')" title="Reject Payment">
                ❌ Reject
              </button>
            ` : ''}
            ${order.status === 'confirmed' ? `
              <button class="order-action-btn ship" onclick="processOrder('${order.orderNumber}', 'ship')" title="Mark as Shipped">
                🚚 Ship
              </button>
            ` : ''}
            ${order.status === 'shipped' ? `
              <button class="order-action-btn complete" onclick="processOrder('${order.orderNumber}', 'complete')" title="Mark as Completed">
                ✔️ Complete
              </button>
            ` : ''}
            ${canCancelByAdmin ? `
              <button class="order-action-btn cancel" onclick="processOrder('${order.orderNumber}', 'cancel')" title="Cancel Order">
                ✖️ Cancel
              </button>
            ` : ''}
          </div>
        </td>
      </tr>
    `;
  });

  if (tbody) tbody.innerHTML = html;
  if (tbody2) tbody2.innerHTML = html;
}

// ===== ADD CSS FOR ORDER ACTION BUTTONS =====
// Add this to your style.css

const orderActionStyles = `
  .order-action-btn {
    padding: 6px 12px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 11px;
    font-weight: 600;
    transition: all 0.3s;
    display: inline-block;
    white-space: nowrap;
  }

  .order-action-btn.confirm {
    background: #28a745;
    color: white;
  }

  .order-action-btn.confirm:hover {
    background: #218838;
    transform: translateY(-1px);
  }

  .order-action-btn.reject {
    background: #dc3545;
    color: white;
  }

  .order-action-btn.reject:hover {
    background: #c82333;
    transform: translateY(-1px);
  }

  .order-action-btn.ship {
    background: #17a2b8;
    color: white;
  }

  .order-action-btn.ship:hover {
    background: #138496;
    transform: translateY(-1px);
  }

  .order-action-btn.complete {
    background: #20c997;
    color: white;
  }

  .order-action-btn.complete:hover {
    background: #1aa179;
    transform: translateY(-1px);
  }

  .order-action-btn.cancel {
    background: #ffc107;
    color: #333;
  }

  .order-action-btn.cancel:hover {
    background: #e0a800;
    transform: translateY(-1px);
  }

  .order-action-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// ===== UPDATE PROFILE PAGE - ADD CANCEL BUTTON TO ORDERS =====
// Update the loadMyOrders function in Profile.html

function loadMyOrders() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) return;
  
  const ordersKey = `orders-${currentUser.id}`;
  const allOrders = JSON.parse(localStorage.getItem(ordersKey)) || [];
  const ordersContainer = document.getElementById('ordersContainer');

  if (allOrders.length === 0) {
    ordersContainer.innerHTML = '<p>You have no orders yet. <a href="PcGalery.html">Start Shopping</a></p>';
    return;
  }

  let ordersHTML = '<div class="orders-list">';

  allOrders.forEach(order => {
    let itemsHTML = '';
    order.cart.forEach(item => {
      itemsHTML += `<li>• ${item.name} (Qty: ${item.qty})</li>`;
    });

    const canCancel = order.status === 'pending_payment' || order.status === 'pending_verification';
    const statusColor = {
      'pending_payment': '#ffc107',
      'pending_verification': '#17a2b8',
      'confirmed': '#28a745',
      'shipped': '#007bff',
      'completed': '#6c757d',
      'cancelled': '#dc3545',
      'rejected': '#721c24'
    };

    ordersHTML += `
      <div class="order-card" style="border-left: 4px solid ${statusColor[order.status] || '#6c757d'}; padding: 20px; margin-bottom: 15px; background: #f8f9fa; border-radius: 8px;">
        <div class="order-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #e0e0e0;">
          <div>
            <h3 style="margin: 0; color: #333;">${order.orderNumber}</h3>
            <p class="order-date" style="margin: 5px 0 0; color: #999; font-size: 12px;">${new Date(order.orderDate).toLocaleDateString()}</p>
          </div>
          <div style="display: flex; align-items: center; gap: 15px;">
            <div class="order-status" style="padding: 8px 12px; background: ${statusColor[order.status] || '#6c757d'}; color: white; border-radius: 4px; font-size: 12px; font-weight: 600; text-transform: uppercase;">
              ${order.status.replace(/_/g, ' ')}
            </div>
            ${canCancel ? `
              <button onclick="cancelOrder('${order.orderNumber}')" style="padding: 8px 12px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 12px;">
                Cancel Order
              </button>
            ` : ''}
          </div>
        </div>
        <div class="order-items" style="margin-bottom: 15px;">
          <ul style="margin: 0; padding-left: 20px; color: #666; font-size: 13px;">${itemsHTML}</ul>
        </div>
        <div class="order-footer" style="display: flex; justify-content: space-between; color: #666; font-size: 13px;">
          <span><strong>Payment:</strong> ${order.paymentDetails.method}</span>
          <span><strong>Delivery:</strong> ${order.address.city}, ${order.address.province}</span>
        </div>
      </div>
    `;
  });

  ordersHTML += '</div>';
  ordersContainer.innerHTML = ordersHTML;
}

// ===== CREATE DEFAULT ADMIN =====
function initializeDefaultAdmin() {
  const adminId = 'admin-default';
  const existingAdmin = JSON.parse(localStorage.getItem(`user-${adminId}`));

  if (!existingAdmin) {
    const defaultAdmin = {
      id: adminId,
      email: 'admin@buildtech.com',
      password: 'admin123',
      name: 'Administrator',
      role: 'admin',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(`user-${adminId}`, JSON.stringify(defaultAdmin));
  }
}

// Call this on every page load
window.addEventListener('load', initializeDefaultAdmin);

// ...rest of existing code...