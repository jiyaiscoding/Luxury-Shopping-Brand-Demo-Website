// Global cart object
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Intersection Observer for fade-in animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Cart functions
function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
    
    const cartItems = document.querySelector('.cart-items');
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <span>${item.name}</span>
                <span>₹${item.price.toLocaleString()}</span>
            `;
            cartItems.appendChild(itemDiv);
            total += item.price;
        });
        document.querySelector('.cart-total').textContent = `Total: ₹${total.toLocaleString()}`;
    }
}

function addToCart(product) {
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    alert('Added to cart!');
}

function toggleCart() {
    document.querySelector('.cart-drawer').classList.toggle('open');
}

// Chat functions
function toggleChat() {
    document.querySelector('.chat-window').classList.toggle('open');
}

async function sendMessage() {
    const input = document.querySelector('.chat-input input');
    const message = input.value.trim();
    if (!message) return;
    
    // Add user message
    const messagesDiv = document.querySelector('.chat-messages');
    const userMessage = document.createElement('div');
    userMessage.className = 'message user';
    userMessage.textContent = message;
    messagesDiv.appendChild(userMessage);
    
    input.value = '';
    
    // Send to backend
    try {
        const response = await fetch('https://ala-mode-backend-cup7wcaxea-uc.a.run.app/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message }),
        });
        const data = await response.json();
        
        // Add bot response
        const botMessage = document.createElement('div');
        botMessage.className = 'message bot';
        botMessage.textContent = data.response;
        messagesDiv.appendChild(botMessage);
        
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    } catch (error) {
        console.error('Error:', error);
    }
}

// Contact form submission
async function submitContactForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
    };
    
    try {
        const response = await fetch('https://ala-mode-backend-cup7wcaxea-uc.a.run.app/contact-submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        alert(result.status);
    } catch (error) {
        console.error('Error:', error);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartDisplay();
    
    // Event listeners
    document.querySelector('.cart-toggle')?.addEventListener('click', toggleCart);
    document.querySelector('.close-cart')?.addEventListener('click', toggleCart);
    document.querySelector('.chat-fab')?.addEventListener('click', toggleChat);
    document.querySelector('.close-chat')?.addEventListener('click', toggleChat);
    document.querySelector('.chat-input button')?.addEventListener('click', sendMessage);
    document.querySelector('.chat-input input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    document.querySelector('#contact-form')?.addEventListener('submit', submitContactForm);
});