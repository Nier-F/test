function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert("已加入购物车");
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let list = document.getElementById('cart-items');
    let total = 0;
    list.innerHTML = '';
    cart.forEach(item => {
        let li = document.createElement('li');
        li.textContent = `${item.name} - ¥${item.price}`;
        list.appendChild(li);
        total += item.price;
    });
    document.getElementById('cart-total').textContent = `总价：¥${total}`;
}

function clearCart() {
    localStorage.removeItem('cart');
    loadCart();
}

// 如果在购物车页面，加载数据
if (document.getElementById('cart-items')) {
    loadCart();
}
