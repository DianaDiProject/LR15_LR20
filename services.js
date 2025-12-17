// services.js - Основной файл для каталога услуг и корзины

// Глобальные переменные:
// cart - массив товаров в корзине, загружается из localStorage при старте
let cart = JSON.parse(localStorage.getItem('medicalCart')) || [];
// services - массив всех услуг, загружается из services.json
let services = [];

// Загрузка услуг из JSON файла
async function loadServices() {
    try {
        // 1. Запрашиваем данные услуг с сервера (файл services.json)
        const response = await fetch('services.json');
        // 2. Парсим JSON ответ в объект JavaScript
        const data = await response.json();
        // 3. Сохраняем массив услуг в глобальную переменную
        services = data.services;
        // 4. Отображаем все услуги на странице
        renderAllServices();
        // 5. Обновляем счетчик товаров в корзине
        updateCartCount();
    } catch (error) {
        // Обработка ошибки загрузки: показываем сообщение пользователю
        console.error('Ошибка загрузки услуг:', error);
        document.getElementById('catalog-container').innerHTML =
            '<p class="error">Не удалось загрузить услуги. Пожалуйста, попробуйте позже.</p>';
    }
}

// Отображение ВСЕХ услуг на странице (без фильтрации)
function renderAllServices() {
    // Находим контейнер для услуг в HTML
    const container = document.getElementById('catalog-container');

    // Генерируем HTML для каждой услуги и вставляем в контейнер
    container.innerHTML = services.map(service => `
        <div class="service-card">
            <div class="service-image">
                <span>${service.icon || '🏥'}</span>
            </div>
            <div class="service-content">
                <h3 class="service-name">${service.name}</h3>
                <p class="service-description">${service.description}</p>
                
                <div class="service-details">
                    <div class="service-price">${service.price} ₽</div>
                    <div class="service-duration">${service.duration}</div>
                </div>
                
                <button class="add-to-cart ${isInCart(service.id) ? 'in-cart' : ''}" 
                        onclick="addToCart(${service.id})" 
                        ${isInCart(service.id) ? 'disabled' : ''}>
                    ${isInCart(service.id) ? '✓ В корзине' : 'Добавить в корзину'}
                </button>
            </div>
        </div>
    `).join(''); // Преобразуем массив строк в одну строку
}

// ========== РАБОТА С КОРЗИНОЙ ==========

// Добавление услуги в корзину
function addToCart(serviceId) {
    // 1. Находим услугу по ID в массиве services
    const service = services.find(s => s.id === serviceId);
    // 2. Проверяем, что услуга найдена и ее еще нет в корзине
    if (service && !isInCart(serviceId)) {
        // 3. Добавляем услугу в корзину с количеством 1
        cart.push({
            ...service, // Копируем все свойства услуги
            quantity: 1 // Добавляем поле количества
        });
        // 4. Обновляем отображение корзины
        updateCart();
        // 5. Сохраняем корзину в localStorage
        saveCartToStorage();
        // 6. Перерисовываем все услуги (обновляем кнопки)
        renderAllServices();
    }
}

// Удаление услуги из корзины
function removeFromCart(serviceId) {
    // Фильтруем массив корзины, оставляем только те товары, у которых id не равен удаляемому
    cart = cart.filter(item => item.id !== serviceId);
    updateCart();
    saveCartToStorage();
    renderAllServices();
}

// Изменение количества услуги в корзине
function updateQuantity(serviceId, change) {
    // 1. Находим товар в корзине по ID
    const item = cart.find(item => item.id === serviceId);
    if (item) {
        // 2. Изменяем количество (change может быть -1 или +1)
        item.quantity += change;
        // 3. Если количество стало меньше 1, удаляем товар из корзины
        if (item.quantity < 1) {
            removeFromCart(serviceId);
        } else {
            // 4. Иначе обновляем корзину
            updateCart();
            saveCartToStorage();
        }
    }
}

// Проверка, находится ли услуга в корзине
function isInCart(serviceId) {
    // some() возвращает true, если хотя бы один элемент массива удовлетворяет условию
    return cart.some(item => item.id === serviceId);
}

// Обновление отображения корзины
function updateCart() {
    // Находим элементы DOM для обновления
    const cartItems = document.getElementById('cart-items'); // Контейнер товаров
    const cartCount = document.getElementById('cart-count'); // Счетчик товаров
    const cartTotal = document.getElementById('cart-total'); // Итоговая сумма

    // Если корзина пуста, показываем сообщение
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Корзина пуста</p>';
    } else {
        // Генерируем HTML для каждого товара в корзине
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price} ₽ × ${item.quantity}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
                </div>
            </div>
        `).join('');
    }

    // Рассчитываем общее количество товаров (сумма всех quantity)
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    // Рассчитываем общую стоимость (цена × количество для каждого товара)
    cartTotal.textContent = cart.reduce((total, item) => total + (item.price * item.quantity), 0) + ' ₽';
}

// Сохранение корзины в localStorage
function saveCartToStorage() {
    // Преобразуем массив cart в JSON строку и сохраняем в localStorage
    localStorage.setItem('medicalCart', JSON.stringify(cart));
}

// Показать/скрыть модальное окно корзины
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    // Переключаем класс 'active' для показа/скрытия модального окна
    modal.classList.toggle('active');
}

// Очистка всей корзины
function clearCart() {
    // Запрашиваем подтверждение у пользователя
    if (confirm('Вы уверены, что хотите очистить корзину?')) {
        cart = []; // Обнуляем массив корзины
        updateCart();
        saveCartToStorage();
        renderAllServices();
    }
}

// Оформление заказа (показ окна подтверждения вместо перенаправления)
function checkout() {
    // Проверяем, что корзина не пуста
    if (cart.length === 0) {
        showNotification('Корзина пуста. Добавьте услуги перед оформлением.', 'error');
        return;
    }

    // Рассчитываем общую сумму заказа
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Создаем HTML-список всех услуг в заказе
    const servicesList = cart.map(item =>
        `<li>${item.name} (${item.quantity} шт.) - ${item.price * item.quantity} ₽</li>`
    ).join('');

    // Создаем HTML для модального окна подтверждения
    const modalHTML = `
        <div class="confirmation-modal" id="confirmation-modal">
            <div class="confirmation-content">
                <h3>Заказ успешно оформлен!</h3>
                <div class="order-summary">
                    <h4>Детали заказа:</h4>
                    <ul>${servicesList}</ul>
                    <div class="order-total">
                        <strong>Итого к оплате:</strong> ${total} ₽
                    </div>
                </div>
        
                <div class="confirmation-buttons">
                    <button onclick="closeConfirmation()" class="confirm-btn">Понятно</button>
                </div>
            </div>
        </div>
    `;

    // Вставляем модальное окно в конец body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Закрываем окно корзины
    toggleCart();

    // Очищаем корзину через 100мс (после закрытия корзины)
    setTimeout(() => {
        cart = [];
        updateCart();
        saveCartToStorage();
        renderAllServices();
    }, 100);
}

// Показать уведомление (всплывающее сообщение)
function showNotification(message, type = 'success') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    // Настраиваем стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
    `;

    // Добавляем уведомление на страницу
    document.body.appendChild(notification);

    // Автоматически удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Закрытие модального окна подтверждения заказа
function closeConfirmation() {
    const modal = document.getElementById('confirmation-modal');
    if (modal) {
        // Добавляем анимацию исчезновения
        modal.style.animation = 'fadeOut 0.3s ease-out';
        // Удаляем элемент после завершения анимации
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Обновление счетчика товаров в корзине (в шапке)
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Создаем и добавляем стили для анимаций
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    .confirmation-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    }
    
    .confirmation-content {
        background: white;
        padding: 30px;
        border-radius: 10px;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    }
    
    .confirmation-content h3 {
        color: #4CAF50;
        margin-bottom: 20px;
    }
    
    .order-summary {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        margin: 20px 0;
    }
    
    .order-summary ul {
        margin: 10px 0;
        padding-left: 20px;
    }
    
    .order-total {
        margin-top: 15px;
        padding-top: 15px;
        border-top: 2px solid #ddd;
        font-size: 18px;
    }
    
    .confirm-btn {
        background: #4CAF50;
        color: white;
        border: none;
        padding: 12px 30px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 16px;
        font-weight: bold;
        margin-top: 20px;
    }
    
    .confirm-btn:hover {
        background: #45a049;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;

// Добавляем стили в head документа
document.head.appendChild(style);

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
    // 1. Загружаем услуги из JSON
    loadServices();

    // 2. Восстанавливаем корзину из localStorage (если есть сохраненная)
    const savedCart = localStorage.getItem('medicalCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
});