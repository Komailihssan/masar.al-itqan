// Data Storage
let currentUser = null;
let customers = [];
let editingCustomerId = null;

// Car Parts for Paint and Bodywork
const carParts = [
    { id: 'hood', name: 'الكبوت', price: 0 },
    { id: 'roof', name: 'السقف', price: 0 },
    { id: 'trunk', name: 'الشنطة', price: 0 },
    { id: 'frontBumper', name: 'الصدام الأمامي', price: 0 },
    { id: 'rearBumper', name: 'الصدام الخلفي', price: 0 },
    { id: 'frontRightDoor', name: 'الباب الأمامي الأيمن', price: 0 },
    { id: 'frontLeftDoor', name: 'الباب الأمامي الأيسر', price: 0 },
    { id: 'rearRightDoor', name: 'الباب الخلفي الأيمن', price: 0 },
    { id: 'rearLeftDoor', name: 'الباب الخلفي الأيسر', price: 0 },
    { id: 'frontRightFender', name: 'الرفرف الأمامي الأيمن', price: 0 },
    { id: 'frontLeftFender', name: 'الرفرف الأمامي الأيسر', price: 0 },
    { id: 'rearRightFender', name: 'الرفرف الخلفي الأيمن', price: 0 },
    { id: 'rearLeftFender', name: 'الرفرف الخلفي الأيسر', price: 0 }
];

// Initialize App
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('splashScreen').style.display = 'none';
        document.getElementById('loginScreen').classList.remove('hidden');
    }, 3500);

    loadData();
    initCarSections();
    
    // Set default dates
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('receiveDate').value = today;
    
    // Set report month to current month
    const currentMonth = new Date().toISOString().slice(0, 7);
    document.getElementById('reportMonth').value = currentMonth;
});

// Login
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple authentication (you can enhance this)
    if (username && password) {
        currentUser = username;
        document.getElementById('currentUser').textContent = username;
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        loadCustomers();
    }
});

// Logout
function logout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        currentUser = null;
        document.getElementById('mainApp').classList.add('hidden');
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('loginForm').reset();
    }
}

// Tab Navigation
function showTab(tabName) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
    
    event.target.classList.add('active');
    document.getElementById(tabName + 'Tab').classList.remove('hidden');
    
    if (tabName === 'customers') {
        loadCustomers();
    } else if (tabName === 'newCustomer') {
        resetForm();
    }
}

// Initialize Car Sections
function initCarSections() {
    const paintSection = document.getElementById('paintSection');
    const bodyworkSection = document.getElementById('bodyworkSection');
    
    const carHTML = createCarVisualization();
    paintSection.innerHTML = carHTML;
    bodyworkSection.innerHTML = carHTML;
}

// Create Car Visualization
function createCarVisualization() {
    let html = '<div class="car-container">';
    html += '<svg class="car-svg" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">';
    
    // Simple car representation
    // Hood
    html += '<rect class="car-part" data-part="hood" x="250" y="100" width="300" height="80" rx="10"/>';
    html += '<text x="400" y="145" text-anchor="middle" fill="white" font-size="14">الكبوت</text>';
    
    // Roof
    html += '<rect class="car-part" data-part="roof" x="280" y="180" width="240" height="60" rx="10"/>';
    html += '<text x="400" y="215" text-anchor="middle" fill="white" font-size="14">السقف</text>';
    
    // Trunk
    html += '<rect class="car-part" data-part="trunk" x="250" y="240" width="300" height="80" rx="10"/>';
    html += '<text x="400" y="285" text-anchor="middle" fill="white" font-size="14">الشنطة</text>';
    
    // Front Right Door
    html += '<rect class="car-part" data-part="frontRightDoor" x="520" y="180" width="100" height="60" rx="5"/>';
    html += '<text x="570" y="215" text-anchor="middle" fill="white" font-size="12">باب أمامي أيمن</text>';
    
    // Front Left Door
    html += '<rect class="car-part" data-part="frontLeftDoor" x="180" y="180" width="100" height="60" rx="5"/>';
    html += '<text x="230" y="215" text-anchor="middle" fill="white" font-size="12">باب أمامي أيسر</text>';
    
    // Rear Right Door
    html += '<rect class="car-part" data-part="rearRightDoor" x="620" y="180" width="100" height="60" rx="5"/>';
    html += '<text x="670" y="215" text-anchor="middle" fill="white" font-size="12">باب خلفي أيمن</text>';
    
    // Rear Left Door
    html += '<rect class="car-part" data-part="rearLeftDoor" x="80" y="180" width="100" height="60" rx="5"/>';
    html += '<text x="130" y="215" text-anchor="middle" fill="white" font-size="12">باب خلفي أيسر</text>';
    
    // Bumpers
    html += '<rect class="car-part" data-part="frontBumper" x="250" y="50" width="300" height="40" rx="20"/>';
    html += '<text x="400" y="75" text-anchor="middle" fill="white" font-size="12">صدام أمامي</text>';
    
    html += '<rect class="car-part" data-part="rearBumper" x="250" y="330" width="300" height="40" rx="20"/>';
    html += '<text x="400" y="355" text-anchor="middle" fill="white" font-size="12">صدام خلفي</text>';
    
    html += '</svg>';
    
    // Parts list with prices
    html += '<div class="service-grid" style="margin-top: 20px;">';
    carParts.forEach(part => {
        html += `
            <div class="service-option" id="${part.id}-option" onclick="toggleCarPart('${part.id}')">
                <h3>${part.name}</h3>
                <div class="price-input-container">
                    <input type="number" class="price-input" id="${part.id}-price" 
                           placeholder="السعر" onclick="event.stopPropagation()" 
                           oninput="updateTotalPrice()">
                </div>
            </div>
        `;
    });
    html += '</div>';
    html += '</div>';
    
    return html;
}

// Toggle Car Part Selection
function toggleCarPart(partId) {
    const parts = document.querySelectorAll(`[data-part="${partId}"]`);
    const option = document.getElementById(`${partId}-option`);
    
    parts.forEach(part => {
        part.classList.toggle('selected');
    });
    option.classList.toggle('selected');
    
    updateTotalPrice();
}

// Toggle Service
function toggleService(element, serviceName) {
    element.classList.toggle('selected');
    updateTotalPrice();
}

// Update Total Price
function updateTotalPrice() {
    let total = 0;
    
    // Get prices from all selected services
    document.querySelectorAll('.service-option.selected .price-input').forEach(input => {
        const price = parseFloat(input.value) || 0;
        total += price;
    });
    
    // Get prices from car parts
    carParts.forEach(part => {
        const priceInput = document.getElementById(`${part.id}-price`);
        if (priceInput) {
            const option = document.getElementById(`${part.id}-option`);
            if (option && option.classList.contains('selected')) {
                const price = parseFloat(priceInput.value) || 0;
                total += price;
            }
        }
    });
    
    document.getElementById('totalPrice').textContent = total.toFixed(2);
}

// Handle Image Upload
function handleImageUpload(input, previewId) {
    const preview = document.getElementById(previewId);
    preview.innerHTML = '';
    
    const files = Array.from(input.files);
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.className = 'uploaded-image';
            preview.appendChild(img);
        };
        reader.readAsDataURL(file);
    });
}

// Customer Form Submit
document.getElementById('customerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const customerData = {
        id: editingCustomerId || Date.now().toString(),
        name: document.getElementById('customerName').value,
        carType: document.getElementById('carType').value,
        carModel: document.getElementById('carModel').value,
        plateNumber: document.getElementById('plateNumber').value,
        phoneNumber: document.getElementById('phoneNumber').value,
        receiveDate: document.getElementById('receiveDate').value,
        deliveryDate: document.getElementById('deliveryDate').value,
        services: collectServices(),
        totalPrice: parseFloat(document.getElementById('totalPrice').textContent),
        beforeImages: getImagesData('beforeImages'),
        afterImages: getImagesData('afterImages'),
        createdBy: currentUser,
        createdAt: new Date().toISOString()
    };
    
    if (editingCustomerId) {
        const index = customers.findIndex(c => c.id === editingCustomerId);
        customers[index] = customerData;
    } else {
        customers.push(customerData);
    }
    
    saveData();
    alert('✅ تم حفظ بيانات العميل بنجاح!');
    showTab('customers');
    resetForm();
});

// Collect Services Data
function collectServices() {
    const services = {
        paint: [],
        bodywork: [],
        polishing: [],
        upholstery: []
    };
    
    // Collect car parts
    carParts.forEach(part => {
        const option = document.getElementById(`${part.id}-option`);
        const priceInput = document.getElementById(`${part.id}-price`);
        if (option && option.classList.contains('selected') && priceInput) {
            services.paint.push({
                name: part.name,
                price: parseFloat(priceInput.value) || 0
            });
            services.bodywork.push({
                name: part.name,
                price: parseFloat(priceInput.value) || 0
            });
        }
    });
    
    // Collect other services
    document.querySelectorAll('#polishingSection .service-option.selected').forEach(option => {
        const name = option.querySelector('h3').textContent;
        const price = parseFloat(option.querySelector('.price-input').value) || 0;
        services.polishing.push({ name, price });
    });
    
    document.querySelectorAll('#upholsterySection .service-option.selected').forEach(option => {
        const name = option.querySelector('h3').textContent.replace(/\n/g, ' - ');
        const price = parseFloat(option.querySelector('.price-input').value) || 0;
        services.upholstery.push({ name, price });
    });
    
    return services;
}

// Get Images Data
function getImagesData(inputId) {
    const input = document.getElementById(inputId);
    const images = [];
    
    if (input.files) {
        Array.from(input.files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                images.push(e.target.result);
            };
            reader.readAsDataURL(file);
        });
    }
    
    return images;
}

// Load Customers
function loadCustomers() {
    const customersList = document.getElementById('customersList');
    customersList.innerHTML = '';
    
    if (customers.length === 0) {
        customersList.innerHTML = '<p style="text-align: center; padding: 40px; opacity: 0.6;">لا يوجد عملاء مسجلين</p>';
        return;
    }
    
    customers.forEach(customer => {
        const div = document.createElement('div');
        div.className = 'customer-item';
        div.innerHTML = `
            <div class="customer-info">
                <div class="info-item">
                    <span class="info-label">اسم العميل</span>
                    <span class="info-value">${customer.name}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">السيارة</span>
                    <span class="info-value">${customer.carType} - ${customer.carModel}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">رقم اللوحة</span>
                    <span class="info-value">${customer.plateNumber}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">رقم الجوال</span>
                    <span class="info-value">${customer.phoneNumber}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">تاريخ التسليم</span>
                    <span class="info-value">${customer.deliveryDate}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">الإجمالي</span>
                    <span class="info-value" style="color: var(--primary); font-size: 1.2rem;">${customer.totalPrice} ريال</span>
                </div>
            </div>
            <div class="btn-group">
                <button class="btn btn-primary" onclick="editCustomer('${customer.id}')">✏️ تعديل</button>
                <button class="btn btn-secondary" onclick="viewCustomer('${customer.id}')">👁️ عرض</button>
                <button class="btn btn-secondary" onclick="generateCustomerInvoice('${customer.id}')">🖨️ فاتورة</button>
                <button class="btn btn-danger" onclick="deleteCustomer('${customer.id}')">🗑️ حذف</button>
            </div>
        `;
        customersList.appendChild(div);
    });
}

// Search Customers
function searchCustomers(query) {
    const customersList = document.getElementById('customersList');
    const filtered = customers.filter(c => 
        c.name.includes(query) || 
        c.plateNumber.includes(query) ||
        c.phoneNumber.includes(query)
    );
    
    customersList.innerHTML = '';
    filtered.forEach(customer => {
        // Same rendering logic as loadCustomers
        const div = document.createElement('div');
        div.className = 'customer-item';
        div.innerHTML = `
            <div class="customer-info">
                <div class="info-item">
                    <span class="info-label">اسم العميل</span>
                    <span class="info-value">${customer.name}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">السيارة</span>
                    <span class="info-value">${customer.carType} - ${customer.carModel}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">رقم اللوحة</span>
                    <span class="info-value">${customer.plateNumber}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">رقم الجوال</span>
                    <span class="info-value">${customer.phoneNumber}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">تاريخ التسليم</span>
                    <span class="info-value">${customer.deliveryDate}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">الإجمالي</span>
                    <span class="info-value" style="color: var(--primary);">${customer.totalPrice} ريال</span>
                </div>
            </div>
            <div class="btn-group">
                <button class="btn btn-primary" onclick="editCustomer('${customer.id}')">✏️ تعديل</button>
                <button class="btn btn-secondary" onclick="viewCustomer('${customer.id}')">👁️ عرض</button>
                <button class="btn btn-secondary" onclick="generateCustomerInvoice('${customer.id}')">🖨️ فاتورة</button>
                <button class="btn btn-danger" onclick="deleteCustomer('${customer.id}')">🗑️ حذف</button>
            </div>
        `;
        customersList.appendChild(div);
    });
}

// Edit Customer
function editCustomer(id) {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;
    
    editingCustomerId = id;
    
    // Fill form
    document.getElementById('customerName').value = customer.name;
    document.getElementById('carType').value = customer.carType;
    document.getElementById('carModel').value = customer.carModel;
    document.getElementById('plateNumber').value = customer.plateNumber;
    document.getElementById('phoneNumber').value = customer.phoneNumber;
    document.getElementById('receiveDate').value = customer.receiveDate;
    document.getElementById('deliveryDate').value = customer.deliveryDate;
    
    // Fill services
    // (This would require more complex logic to restore selected services)
    
    document.getElementById('formTitle').textContent = 'تعديل بيانات العميل';
    showTab('newCustomer');
}

// Delete Customer
function deleteCustomer(id) {
    if (confirm('هل أنت متأكد من حذف هذا العميل؟')) {
        customers = customers.filter(c => c.id !== id);
        saveData();
        loadCustomers();
    }
}

// View Customer
function viewCustomer(id) {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;
    
    alert(`عرض تفاصيل العميل: ${customer.name}\n\nهذه الميزة قيد التطوير...`);
}

// Generate Invoice
function generateCustomerInvoice(id) {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;
    
    generateInvoicePDF(customer);
}

function generateInvoice() {
    const customerData = {
        name: document.getElementById('customerName').value,
        carType: document.getElementById('carType').value,
        carModel: document.getElementById('carModel').value,
        plateNumber: document.getElementById('plateNumber').value,
        phoneNumber: document.getElementById('phoneNumber').value,
        receiveDate: document.getElementById('receiveDate').value,
        deliveryDate: document.getElementById('deliveryDate').value,
        services: collectServices(),
        totalPrice: parseFloat(document.getElementById('totalPrice').textContent)
    };
    
    generateInvoicePDF(customerData);
}

// Generate PDF Invoice
function generateInvoicePDF(customer) {
    const invoiceWindow = window.open('', '_blank');
    const invoiceHTML = `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <title>فاتورة - ${customer.name}</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Segoe UI', Arial, sans-serif;
                    padding: 40px;
                    background: white;
                    color: #333;
                }
                .invoice-header {
                    text-align: center;
                    border-bottom: 3px solid #ff6b35;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }
                .invoice-header h1 {
                    color: #ff6b35;
                    font-size: 2.5rem;
                    margin-bottom: 10px;
                }
                .invoice-info {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    margin-bottom: 30px;
                }
                .info-section h3 {
                    color: #ff6b35;
                    margin-bottom: 10px;
                    border-bottom: 2px solid #eee;
                    padding-bottom: 5px;
                }
                .info-row {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid #f