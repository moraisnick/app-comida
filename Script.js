// Lista de comidas mais variadas
const foods = [
    { name: "Pizza Margherita", price: 25 },
    { name: "Hambúrguer Clássico", price: 20 },
    { name: "Salada Caesar", price: 15 },
    { name: "Sushi Combo", price: 40 },
    { name: "Spaghetti Bolonhesa", price: 30 },
    { name: "Sorvete", price: 10 },
    { name: "Tacos Mexicanos", price: 22 },
    { name: "Frango Frito", price: 18 },
    { name: "Coxinha", price: 8 },
    { name: "Pastel de Carne", price: 12 }
];

let cart = [];

const menuDiv = document.getElementById('menu');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const trackingDiv = document.getElementById('tracking');
const mapIframe = document.getElementById('map');

// Criar menu dinamicamente
foods.forEach(food => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
        <h3>🍴 ${food.name}</h3>
        <p>R$ ${food.price.toFixed(2)}</p>
        <button onclick="addToCart('${food.name}', ${food.price})">Adicionar ao carrinho</button>
    `;
    menuDiv.appendChild(div);
});

// Adicionar item ao carrinho
function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCart();
}

// Atualizar contagem e total
function updateCart() {
    let count = 0;
    let total = 0;
    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;
    });
    cartCount.textContent = count;
    cartTotal.textContent = total.toFixed(2);
}

// Simulação de rastreamento com localização
function placeOrder() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    trackingDiv.textContent = "Pedido recebido!";
    mapIframe.src = "https://maps.google.com/maps?q=av.+paulista,+sao+paulo,+brasil&output=embed";

    let stages = ["Preparando o pedido...", "Pedido saiu para entrega...", "Entregador a caminho...", "Pedido entregue!"];
    let i = 0;

    const interval = setInterval(() => {
        trackingDiv.textContent = stages[i];

        // Atualiza mapa com localização simulada
        if (i === 2) {
            mapIframe.src = "https://maps.google.com/maps?q=av.+brigadeiro+faria+lima,+sao+paulo,+brasil&output=embed";
        }

        i++;
        if (i === stages.length) {
            clearInterval(interval);
            cart = [];
            updateCart();
        }
    }, 3000); // muda o status a cada 3 segundos
}