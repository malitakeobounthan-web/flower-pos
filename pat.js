// ຂໍ້ມູນສິນຄ້າ 10 ຢ່າງ
const productsData = [
    { id: 1, name: "ດອກຄາເນຊັນ Carnation", price: 20000, img: "https://jm.com.sg/cdn/shop/files/112_333f8896-bb4e-4bcb-aa33-2a916da8bfef.png?v=1749033663&width=1214" },
    { id: 2, name: "ດອກໄວໂອເລັດ Violet", price: 25000, img: "https://thumbs.dreamstime.com/b/bouquet-violets-24721241.jpg" },
    { id: 3, name: "ດອກແດຟດິນ Daffodil", price: 40000, img: "https://www.416-flowers.com/image/product/3000/3600/3682/8854pd_800x800.jpg" },
    { id: 4, name: "ດອກເດຊີ່ Daisy", price: 25000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5u4z1onSnIkByCROoPnKZhmuEKCZBoMOpQQ&s" },
    { id: 5, name: "ດອກລີລີ່ Lily", price: 35000, img: "https://secretblooms.com.au/wp-content/uploads/2023/05/Lily_Asiatic_Pink.jpg" },
    { id: 6, name: "ດອກກຸຫລາບ Rose", price: 95000, img: "https://direct-florist-supplies.myshopify.com/cdn/shop/files/roza-welwetowa_2d2b-1000x1000_930x.jpg?v=1697020102" },
    { id: 7, name: "ດອກລາກສະເປີ Larkspur", price: 50000, img: "https://cdn11.bigcommerce.com/s-f4i4ivgp6d/images/stencil/664x848/products/290/961/00960A1C-1037-4558-8701-E2DA61500787__51843.1694205614.jpg?c=1" },
    { id: 8, name: "ດອກປັອບປີ້ Poppy", price: 55000, img: "https://helloblooms.com.au/cdn/shop/files/poppy-vase-HB-12_800x.jpg?v=1759472392" },
    { id: 9, name: "ດອກແອສເຕີ Aster", price: 40000, img: "https://bunchesdirect.com/cdn/shop/files/PURPLEMONTECASINO.jpg?v=1686030199" },
    { id: 10, name: "ດອກດາວເຮືອງ Marigold", price: 35000, img: "https://cdn11.bigcommerce.com/s-f4i4ivgp6d/images/stencil/1280x1280/products/238/786/8F5AEBD1-778D-4E9B-B5E9-4E328367DDD1__23636.1692992666.jpg?c=1" }
];

let basket = [];
let discountPercent = 0; 

const productList = document.getElementById('product-list');
productsData.forEach(p => {
    productList.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h2>${p.name}</h2>
            <p>${p.price.toLocaleString()} ກີບ</p>
            <button onclick="addToCart('${p.name}', ${p.price})">ເພີ່ມໃສ່ກະຕ່າ</button>
        </div>
    `;
});

function addToCart(pName, pPrice) {
    basket.push({ name: pName, price: pPrice });
    renderUI();
}

function removeFromCart(index) {
    basket.splice(index, 1);
    renderUI();
}

function applyCoupon() {
    const couponInput = document.getElementById('couponInput');
    if (couponInput && couponInput.value === 'FS') {
        discountPercent = 0.05; 
        alert("ນຳໃຊ້ສ່ວນຫຼຸດ 5% ສຳເລັດ!");
    } else {
        discountPercent = 0; 
        alert("ລະຫັດສ່ວນຫຼຸດບໍ່ຖືກຕ້ອງ");
    }
    renderUI(); 
}

function renderUI() {
    document.getElementById('cart-count').innerText = basket.length;
    let subtotal = basket.reduce((s, i) => s + i.price, 0);
    let discountAmount = subtotal * discountPercent;
    let finalTotal = subtotal - discountAmount;
    
    document.getElementById('final-total-text').innerText = finalTotal.toLocaleString() + " ກີບ";
    
    const cartListText = document.getElementById('cart-list-text');
    if (basket.length > 0) {
        cartListText.innerHTML = basket.map((item, index) => `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 0.9rem; padding: 5px; border-radius: 8px; background: #FFFAF5;">
                <span style="color: #7D6B69;">• ${item.name} (${item.price.toLocaleString()} ກີບ)</span>
                <button type="button" onclick="removeFromCart(${index})" style="background: #EF4444; color: white; border: none; padding: 3px 8px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">ລຶບ</button>
            </div>
        `).join('');
    } else {
        cartListText.innerText = "ຍັງບໍ່ມີສິນຄ້າ";
    }
}

function resetCart() {
    if(confirm("ລ້າງລາຍການບໍ?")) { 
        basket = [];
        discountPercent = 0; 
        if(document.getElementById('couponInput')) document.getElementById('couponInput').value = ''; 
        if(document.getElementById('custEmail')) document.getElementById('custEmail').value = ''; 
        renderUI(); 
    }
}

function confirmPurchase() {
    const name = document.getElementById('custName').value;
    const tel = document.getElementById('custTel').value;
    const email = document.getElementById('custEmail').value;
    const loc = document.getElementById('custLoc').value;
    const total = document.getElementById('final-total-text').innerText; 

    if (!name || !tel || !email || basket.length === 0) {
        alert("ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບ (ຊື່, ເບີໂທ, ອີເມວ) ແລະ ເລືອກສິນຄ້າ!");
        return;
    }

    const orderData = { name, tel, email, loc, items: basket, total, date: new Date().toLocaleString() };
    localStorage.setItem("myOrder", JSON.stringify(orderData));
    window.location.href = 'pat1.html';
}