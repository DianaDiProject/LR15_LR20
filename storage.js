// storage.js - Работа с Cookie и Local Storage (все записи)

// ========== COOKIE ФУНКЦИИ ==========

// Установка Cookie: создает cookie с именем, значением и сроком жизни
function setCookie(name, value, days = 7) {
    const date = new Date();
    // Устанавливаем дату истечения срока (текущее время + days дней)
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    // Формируем строку cookie: имя=значение;expires=дата;path=/
    document.cookie = name + "=" + encodeURIComponent(JSON.stringify(value)) + ";" + expires + ";path=/";
}

// Получение Cookie: извлекает значение cookie по имени
function getCookie(name) {
    const nameEQ = name + "="; // Формируем строку для поиска
    const ca = document.cookie.split(';'); // Разбиваем все cookies на массив
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1); // Убираем пробелы в начале
        if (c.indexOf(nameEQ) === 0) { // Если нашли нужный cookie
            const value = c.substring(nameEQ.length); // Получаем значение
            try {
                // Пытаемся распарсить JSON (данные сохраняются как JSON строка)
                return JSON.parse(decodeURIComponent(value));
            } catch {
                // Если не JSON, возвращаем как строку
                return decodeURIComponent(value);
            }
        }
    }
    return null; // Cookie не найден
}

// Удаление Cookie: устанавливает cookie с истекшим сроком
function deleteCookie(name) {
    // Устанавливаем срок истечения на 1 января 1970 (прошлое время)
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// Получение ВСЕХ Cookie данных пользователей: собирает все cookie с префиксом userData_
function getAllCookieData() {
    const cookies = document.cookie.split(';');
    const userData = []; // Массив для хранения всех данных из cookie

    cookies.forEach(cookie => {
        cookie = cookie.trim();
        // Ищем только cookie пользователей (начинаются с userData_)
        if (cookie.startsWith('userData_')) {
            const cookieName = cookie.split('=')[0]; // Получаем имя cookie
            const data = getCookie(cookieName); // Получаем данные из cookie
            if (data) {
                // Добавляем данные в массив с пометкой источника
                userData.push({
                    source: 'Cookie', // Указываем, что данные из Cookie
                    ...data // Распаковываем все поля из data
                });
            }
        }
    });

    return userData; // Возвращаем массив всех данных из Cookie
}

// ========== LOCAL STORAGE ФУНКЦИИ ==========

// Сохранение в Local Storage: сохраняет данные формы в Local Storage
function saveToLocalStorage() {
    const form = document.getElementById('personal-data-form');
    // Проверяем валидность формы (заполнены ли обязательные поля)
    if (!form.checkValidity()) {
        alert('Пожалуйста, заполните обязательные поля (ФИО и Email)');
        return;
    }

    const formData = new FormData(form); // Собираем данные из формы
    const data = {}; // Объект для хранения данных

    // Преобразуем FormData в обычный объект
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }

    // Генерируем уникальный ключ для записи: userData_email_timestamp
    const timestamp = new Date().getTime(); // Текущее время в миллисекундах
    const email = data.email || 'unknown'; // Email пользователя или 'unknown'
    const storageKey = `userData_${email}_${timestamp}`; // Формируем уникальный ключ

    // Добавляем метаданные к записи
    data.savedAt = new Date().toLocaleString('ru-RU'); // Дата сохранения
    data.id = storageKey; // Уникальный ID для возможности удаления

    // Получаем все существующие данные из Local Storage
    let allUsersData = JSON.parse(localStorage.getItem('allUsersData')) || [];
    // Добавляем новую запись в массив
    allUsersData.push(data);
    // Сохраняем обновленный массив в Local Storage
    localStorage.setItem('allUsersData', JSON.stringify(allUsersData));
    // Также сохраняем отдельно последнюю запись для быстрого доступа
    localStorage.setItem('lastUserData', JSON.stringify(data));

    showNotification('Данные успешно сохранены в Local Storage');
    form.reset(); // Очищаем форму после сохранения
    loadFromStorage(); // Показываем все данные (включая только что сохраненные)
}

// Загрузка ВСЕХ данных из Local Storage: получает все записи пользователей
function getAllLocalStorageData() {
    // Получаем массив всех данных или создаем пустой массив если данных нет
    const allUsersData = JSON.parse(localStorage.getItem('allUsersData')) || [];
    // Добавляем пометку источника данных к каждой записи
    return allUsersData.map(data => ({
        source: 'Local Storage', // Указываем источник данных
        ...data // Копируем все поля из записи
    }));
}

// Очистка Local Storage: удаляет все данные пользователей из Local Storage
function clearLocalStorage() {
    // Запрашиваем подтверждение у пользователя
    if (confirm('Вы уверены, что хотите удалить ВСЕ данные из Local Storage?')) {
        // Удаляем основные данные
        localStorage.removeItem('allUsersData');
        // Удаляем последнюю запись
        localStorage.removeItem('lastUserData');
        showNotification('Все данные из Local Storage удалены');
        loadFromStorage(); // Обновляем отображение (покажем пустой список)
    }
}

// ========== УНИВЕРСАЛЬНЫЕ ФУНКЦИИ ==========

// Сохранение в Cookie: сохраняет данные формы в Cookie
function saveToCookie() {
    const form = document.getElementById('personal-data-form');
    if (!form.checkValidity()) {
        alert('Пожалуйста, заполните обязательные поля (ФИО и Email)');
        return;
    }

    const formData = new FormData(form);
    const data = {};

    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }

    // Генерируем уникальное имя для cookie
    const timestamp = new Date().getTime();
    const email = data.email || 'unknown';
    const cookieKey = `userData_${email}_${timestamp}`; // Формируем уникальное имя

    data.savedAt = new Date().toLocaleString('ru-RU');
    data.id = cookieKey; // Сохраняем ID как имя cookie

    // Сохраняем данные в Cookie на 30 дней
    setCookie(cookieKey, data, 30);

    showNotification('Данные успешно сохранены в Cookie на 30 дней');
    form.reset();
    loadFromStorage();
}

// Загрузка ВСЕХ данных из всех хранилищ: основная функция отображения данных
function loadFromStorage() {
    const displayDiv = document.getElementById('data-display'); // Контейнер для отображения

    // Получаем данные из обоих хранилищ
    const localStorageData = getAllLocalStorageData(); // Из Local Storage
    const cookieData = getAllCookieData(); // Из Cookie
    // Объединяем массивы данных из обоих источников
    const allData = [...localStorageData, ...cookieData];

    // Если данных нет, показываем сообщение
    if (allData.length === 0) {
        displayDiv.innerHTML = '<p class="empty-cart">Нет сохраненных данных пользователей</p>';
        return;
    }

    // Сортируем данные по дате сохранения (новые сверху)
    allData.sort((a, b) => {
        if (!a.savedAt || !b.savedAt) return 0;
        // Сравниваем даты: b - a для сортировки по убыванию (новые первыми)
        return new Date(b.savedAt) - new Date(a.savedAt);
    });

    // Начинаем формировать HTML для отображения
    let html = `
        <div class="data-header">
            <h3>Все сохраненные данные пользователей</h3>
            <p class="data-count">Всего записей: ${allData.length}</p>
        </div>
    `;

    // Для каждой записи создаем блок с данными
    allData.forEach((data, index) => {
        // Словарь для русских названий полей
        const fieldNames = {
            'fullName': 'ФИО',
            'email': 'Email',
            'birthDate': 'Дата рождения',
            'birthPlace': 'Место рождения',
            'hobbies': 'Увлечения',
            'phone': 'Телефон',
            'address': 'Адрес'
        };

        // Создаем HTML для записи
        html += `
            <div class="user-record">
                <div class="record-header">
                    <div class="record-title">
                        <h4>Запись #${index + 1}</h4>
                        <span class="record-source">${data.source}</span>
                    </div>
                    <div class="record-actions">
                        <span class="record-date">${data.savedAt || 'Не указано'}</span>
                        <button onclick="deleteRecord('${data.id}', '${data.source}')" class="delete-record-btn" title="Удалить запись">
                            Удалить
                        </button>
                    </div>
                </div>
                
                <div class="record-content">
        `;

        // Добавляем только заполненные поля
        Object.entries(fieldNames).forEach(([key, label]) => {
            // Проверяем, что поле существует и не пустое
            if (data[key] && data[key].toString().trim() !== '') {
                html += `
                    <div class="data-field">
                        <span class="field-label">${label}:</span>
                        <span class="field-value">${data[key]}</span>
                    </div>
                `;
            }
        });

        html += `
                </div>
            </div>
        `;
    });

    // Добавляем кнопку для удаления всех записей
    html += `
        <div class="data-actions">
            <button onclick="clearAllStorage()" class="clear-all-btn">
                Удалить все записи
            </button>
        </div>
    `;

    // Вставляем сгенерированный HTML в контейнер
    displayDiv.innerHTML = html;
    displayDiv.style.display = 'block'; // Показываем контейнер
}

// Удаление конкретной записи: удаляет одну запись из указанного хранилища
function deleteRecord(id, source) {
    // Запрашиваем подтверждение у пользователя
    if (confirm('Вы уверены, что хотите удалить эту запись?')) {
        if (source === 'Local Storage') {
            // Удаляем из Local Storage
            let allUsersData = JSON.parse(localStorage.getItem('allUsersData')) || [];
            // Фильтруем массив, оставляя все записи кроме удаляемой
            allUsersData = allUsersData.filter(data => data.id !== id);
            localStorage.setItem('allUsersData', JSON.stringify(allUsersData));

            // Проверяем и удаляем lastUserData если нужно
            const lastData = JSON.parse(localStorage.getItem('lastUserData') || '{}');
            if (lastData.id === id) {
                localStorage.removeItem('lastUserData');
            }
        } else if (source === 'Cookie') {
            // Удаляем Cookie
            deleteCookie(id);
        }

        showNotification('Запись успешно удалена');
        loadFromStorage(); // Обновляем отображение
    }
}

// Очистка всех хранилищ: удаляет все данные из обоих хранилищ
function clearAllStorage() {
    if (confirm('Вы уверены, что хотите удалить ВСЕ данные из всех хранилищ?')) {
        // Удаляем все Cookie с префиксом userData_
        const cookies = document.cookie.split(';');
        cookies.forEach(cookie => {
            const cookieName = cookie.split('=')[0].trim();
            if (cookieName.startsWith('userData_')) {
                deleteCookie(cookieName);
            }
        });

        // Очищаем Local Storage
        clearLocalStorage();

        showNotification('Все хранилища очищены');
        loadFromStorage();
    }
}

// Функция для отображения уведомлений: показывает всплывающие сообщения
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    // Настраиваем стили уведомления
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

    document.body.appendChild(notification);

    // Автоматически удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Загрузка данных при загрузке страницы: автоматически показывает все данные
document.addEventListener('DOMContentLoaded', function () {
    loadFromStorage(); // Показываем все сохраненные данные при загрузке страницы
});