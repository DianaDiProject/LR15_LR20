// ЗАДАНИЕ 1: Получение данных из полей пользовательских форм

// Функция для получения данных из формы записи на приём
function getAppointmentData() {
    // получаем значение выбранного направления из выпадающего списка
    const direction = document.querySelector('select[name="direction"]').value;
    // получаем значение поля имени пользователя
    const name = document.querySelector('input[name="name"]').value;
    // получаем значение выбранного врача из выпадающего списка
    const doctor = document.querySelector('select[name="doctor"]').value;
    // получаем значение поля телефона пользователя
    const phone = document.querySelector('input[name="phone"]').value;

    // создаем объект для хранения всех полученных данных
    const data = {
        direction: direction,    // сохраняем выбранное направление
        name: name,              // сохраняем введенное имя
        doctor: doctor,          // сохраняем выбранного врача
        phone: phone             // сохраняем введенный телефон
    };

    // вызываем функцию для отображения собранных данных
    displayData('appointmentData', data);
}

// Функция для получения данных из формы регистрации
function getRegistrationData() {
    // получаем значение поля имени
    const firstName = document.querySelector('input[name="first_name"]').value;
    // получаем значение поля фамилии
    const lastName = document.querySelector('input[name="last_name"]').value;
    // получаем значение поля электронной почты
    const email = document.querySelector('input[name="email"]').value;
    // получаем значение поля телефона
    const phone = document.querySelector('input[name="phone"]').value;
    // получаем значение поля пароля
    const password = document.querySelector('input[name="password"]').value;
    // получаем значение поля подтверждения пароля
    const confirmPassword = document.querySelector('input[name="confirm_password"]').value;

    // создаем объект для хранения всех данных регистрации
    const data = {
        firstName: firstName,        // сохраняем имя
        lastName: lastName,          // сохраняем фамилию
        email: email,                // сохраняем email
        phone: phone,                // сохраняем телефон
        password: password,          // сохраняем пароль
        confirmPassword: confirmPassword // сохраняем подтверждение пароля
    };

    // вызываем функцию отображения данных для формы регистрации
    displayData('registrationData', data);
}

// Функция для получения данных из формы обратной связи
function getFeedbackData() {
    // получаем значение поля имени из формы обратной связи
    const name = document.querySelector('input[name="name"]').value;
    // получаем значение поля email из формы обратной связи
    const email = document.querySelector('input[name="email"]').value;
    // получаем значение выбранной темы обращения
    const topic = document.querySelector('select[name="topic"]').value;
    // получаем значение текстового поля сообщения
    const message = document.querySelector('textarea[name="message"]').value;

    // создаем объект для хранения данных обратной связи
    const data = {
        name: name,        // сохраняем имя отправителя
        email: email,      // сохраняем email отправителя
        topic: topic,      // сохраняем выбранную тему
        message: message   // сохраняем текст сообщения
    };

    // вызываем функцию отображения данных для формы обратной связи
    displayData('feedbackData', data);
}

// Функция для отображения данных
function displayData(formType, data) {
    // создаем начальное сообщение с указанием типа формы
    let message = `Данные из формы ${formType}:\n\n`;

    // перебираем все свойства объекта data с помощью Object.entries
    for (const [key, value] of Object.entries(data)) {
        // добавляем каждую пару ключ-значение в сообщение
        message += `${key}: ${value}\n`;
    }

    // показываем собранное сообщение в всплывающем окне alert
    alert(message);

    // пытаемся найти существующий div для вывода данных на странице
    const outputDiv = document.getElementById('formDataOutput') || createOutputDiv();
    // устанавливаем HTML содержимое div с форматированным выводом данных в виде JSON
    outputDiv.innerHTML = `<h3>Данные из формы ${formType}:</h3><pre>${JSON.stringify(data, null, 2)}</pre>`;
}

// Создаем div для вывода данных на страницу
function createOutputDiv() {
    // создаем новый div элемент
    const outputDiv = document.createElement('div');
    // устанавливаем id для созданного div
    outputDiv.id = 'formDataOutput';
    // задаем стили для позиционирования и внешнего вида div
    outputDiv.style.cssText = `
        position: fixed;           // фиксированное позиционирование
        top: 10%;                  // позиционируем по вертикали по центру
        left: 50%;                 // позиционируем по горизонтали по центру
        transform: translate(-50%, -50%); // смещаем элемент на половину его размеров для точного центрирования
        background: white;         // устанавливаем белый фон
        padding: 20px;             // добавляем внутренние отступы
        border: 2px solid #007bff; // добавляем синюю рамку
        border-radius: 10px;       // скругляем углы
        z-index: 1000;             // устанавливаем высокий z-index чтобы элемент был поверх других
        max-width: 500px;          // ограничиваем максимальную ширину
        max-height: 400px;         // ограничиваем максимальную высоту
        overflow-y: auto;          // добавляем вертикальную прокрутку при необходимости
        box-shadow: 0 4px 6px rgba(0,0,0,0.1); // добавляем тень для объемного эффекта
    `;
    // добавляем созданный div в тело документа
    document.body.appendChild(outputDiv);
    // возвращаем созданный элемент для дальнейшего использования
    return outputDiv;
}







// ЗАДАНИЕ 2: Валидация пользовательских форм

// 1. Валидация через JS - базовая проверка
function validateAppointmentForm() {
    // получаем элементы формы записи на прием по их именам
    const direction = document.querySelector('select[name="direction"]');
    const name = document.querySelector('input[name="name"]');
    const doctor = document.querySelector('select[name="doctor"]');
    const phone = document.querySelector('input[name="phone"]');

    // создаем флаг валидности формы, изначально true
    let isValid = true;
    // создаем пустую строку для накопления сообщений об ошибках
    let errorMessage = '';

    // сбрасываем стили ошибок перед новой проверкой
    resetValidationStyles();

    // проверка направления - обязательно должно быть выбрано
    if (!direction.value) {
        isValid = false; // устанавливаем флаг в false при ошибке
        errorMessage += '• Пожалуйста, выберите направление\n'; // добавляем сообщение об ошибке
        direction.style.borderColor = 'red'; // подсвечиваем поле красной рамкой
    }

    // проверка имени
    if (!name.value.trim()) {
        isValid = false;
        errorMessage += '• Пожалуйста, введите ваше имя\n';
        name.style.borderColor = 'red';
    } else if (!/^[а-яА-ЯёЁ\s]+$/.test(name.value)) {
        // проверяем что имя содержит только русские буквы и пробелы
        // регулярное выражение: ^ - начало строки, [а-яА-ЯёЁ\s] - русские буквы и пробелы, + - один или более раз, $ - конец строки
        isValid = false;
        errorMessage += '• Имя должно содержать только русские буквы\n';
        name.style.borderColor = 'red';
    }

    // проверка выбора врача
    if (!doctor.value) {
        isValid = false;
        errorMessage += '• Пожалуйста, выберите врача\n';
        doctor.style.borderColor = 'red';
    }

    // проверка телефона
    if (!phone.value.trim()) {
        isValid = false;
        errorMessage += '• Пожалуйста, введите ваш телефон\n';
        phone.style.borderColor = 'red';
    } else if (!/^(\+7|8)[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/.test(phone.value)) {
        // проверяем формат телефона с помощью регулярного выражения:
        // ^ - начало строки, (\+7|8) - начинается с +7 или 8, [\s\-]? - необязательный пробел или дефис
        // \(?\d{3}\)? - необязательные скобки вокруг 3 цифр, [\s\-]? - необязательный пробел или дефис
        // \d{3} - 3 цифры, [\s\-]? - необязательный пробел или дефис, \d{2} - 2 цифры
        // [\s\-]? - необязательный пробел или дефис, \d{2} - 2 цифры, $ - конец строки
        isValid = false;
        errorMessage += '• Пожалуйста, введите корректный номер телефона\n';
        phone.style.borderColor = 'red';
    }

    // если форма невалидна, показываем ошибки
    if (!isValid) {
        alert('Ошибки в форме:\n' + errorMessage); // выводим все сообщения об ошибках
        return false; // возвращаем false - форма не прошла валидацию
    }

    // если все проверки пройдены, показываем успешное сообщение
    alert('Форма успешно отправлена!');
    return true; // возвращаем true - форма валидна
}


// 2. Валидация формы регистрации с использованием регулярных выражений
function validateRegistrationForm() {
    // получаем все элементы формы регистрации
    const firstName = document.querySelector('input[name="first_name"]');
    const lastName = document.querySelector('input[name="last_name"]');
    const email = document.querySelector('input[name="email"]');
    const phone = document.querySelector('input[name="phone"]');
    const password = document.querySelector('input[name="password"]');
    const confirmPassword = document.querySelector('input[name="confirm_password"]');

    let isValid = true;
    let errorMessage = '';

    // сбрасываем стили перед проверкой
    resetValidationStyles();

    // проверка имени
    if (!firstName.value.trim()) {
        isValid = false;
        errorMessage += '• Введите имя\n';
        firstName.style.borderColor = 'red';
    }

    // проверка фамилии
    if (!lastName.value.trim()) {
        isValid = false;
        errorMessage += '• Введите фамилию\n';
        lastName.style.borderColor = 'red';
    }

    // проверка email с регулярным выражением
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // регулярное выражение для email:
    // ^ - начало строки, [^\s@]+ - один или более символов кроме пробела и @
    // @ - символ собаки, [^\s@]+ - один или более символов кроме пробела и @
    // \. - точка, [^\s@]+ - один или более символов кроме пробела и @, $ - конец строки
    if (!email.value.trim()) {
        isValid = false;
        errorMessage += '• Введите email\n';
        email.style.borderColor = 'red';
    } else if (!emailRegex.test(email.value)) {
        // используем метод test() для проверки соответствия регулярному выражению
        isValid = false;
        errorMessage += '• Введите корректный email\n';
        email.style.borderColor = 'red';
    }

    // проверка пароля с сложным регулярным выражением
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    // сложное регулярное выражение для пароля:
    // ^ - начало строки, (?=.*[a-z]) - позитивный просмотр вперед: должна быть хотя бы одна строчная буква
    // (?=.*[A-Z]) - должна быть хотя бы одна заглавная буква
    // (?=.*\d) - должна быть хотя бы одна цифра
    // (?=.*[@$!%*?&]) - должен быть хотя бы один специальный символ из указанных
    // [A-Za-z\d@$!%*?&]{8,} - любые из разрешенных символов, минимум 8 раз, $ - конец строки
    if (!password.value) {
        isValid = false;
        errorMessage += '• Введите пароль\n';
        password.style.borderColor = 'red';
    } else if (!passwordRegex.test(password.value)) {
        isValid = false;
        errorMessage += '• Пароль должен содержать минимум 8 символов, одну заглавную букву, одну строчную букву, одну цифру и один специальный символ\n';
        password.style.borderColor = 'red';
    }

    // проверка подтверждения пароля
    if (password.value !== confirmPassword.value) {
        isValid = false;
        errorMessage += '• Пароли не совпадают\n';
        confirmPassword.style.borderColor = 'red';
    }

    // обработка результата валидации
    if (!isValid) {
        alert('Ошибки в форме регистрации:\n' + errorMessage);
        return false;
    }

    alert('Регистрация успешна!');
    return true;
}

// Сброс стилей валидации
function resetValidationStyles() {
    // получаем все элементы ввода, выбора и текстовые области на странице
    const inputs = document.querySelectorAll('input, select, textarea');
    // перебираем каждый элемент с помощью forEach
    inputs.forEach(input => {
        // сбрасываем цвет рамки к значению по умолчанию
        input.style.borderColor = '';
    });
}






// ЗАДАНИЕ 1: Получение данных из полей пользовательских форм

// Функция для получения данных из формы записи на приём
function getAppointmentData() {
    const direction = document.querySelector('select[name="direction"]').value;
    const name = document.querySelector('input[name="name"]').value;
    const doctor = document.querySelector('select[name="doctor"]').value;
    const phone = document.querySelector('input[name="phone"]').value;

    const data = {
        direction: direction,
        name: name,
        doctor: doctor,
        phone: phone
    };

    displayData('appointmentData', data);
}

// Функция для получения данных из формы регистрации
function getRegistrationData() {
    const firstName = document.querySelector('input[name="first_name"]').value;
    const lastName = document.querySelector('input[name="last_name"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const phone = document.querySelector('input[name="phone"]').value;
    const password = document.querySelector('input[name="password"]').value;
    const confirmPassword = document.querySelector('input[name="confirm_password"]').value;

    const data = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        password: password,
        confirmPassword: confirmPassword
    };

    displayData('registrationData', data);
}

// Функция для получения данных из формы обратной связи
function getFeedbackData() {
    const name = document.querySelector('input[name="name"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const topic = document.querySelector('select[name="topic"]').value;
    const message = document.querySelector('textarea[name="message"]').value;

    const data = {
        name: name,
        email: email,
        topic: topic,
        message: message
    };

    displayData('feedbackData', data);
}

// Функция для отображения данных
function displayData(formType, data) {
    let message = `Данные из формы ${formType}:\n\n`;

    for (const [key, value] of Object.entries(data)) {
        message += `${key}: ${value}\n`;
    }

    alert(message);

    const outputDiv = document.getElementById('formDataOutput') || createOutputDiv();
    outputDiv.innerHTML = `<h3>Данные из формы ${formType}:</h3><pre>${JSON.stringify(data, null, 2)}</pre>`;
}

// Создаем div для вывода данных на страницу
function createOutputDiv() {
    const outputDiv = document.createElement('div');
    outputDiv.id = 'formDataOutput';
    outputDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 20px;
        border: 2px solid #007bff;
        border-radius: 10px;
        z-index: 10000;
        max-width: 500px;
        max-height: 400px;
        overflow-y: auto;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    `;
    document.body.appendChild(outputDiv);
    return outputDiv;
}

// ЗАДАНИЕ 2: Валидация пользовательских форм

// 1. Валидация через JS - базовая проверка
function validateAppointmentForm() {
    const direction = document.querySelector('select[name="direction"]');
    const name = document.querySelector('input[name="name"]');
    const doctor = document.querySelector('select[name="doctor"]');
    const phone = document.querySelector('input[name="phone"]');

    let isValid = true;
    let errorMessage = '';

    resetValidationStyles();

    if (!direction.value) {
        isValid = false;
        errorMessage += '• Пожалуйста, выберите направление\n';
        direction.style.borderColor = 'red';
    }

    if (!name.value.trim()) {
        isValid = false;
        errorMessage += '• Пожалуйста, введите ваше имя\n';
        name.style.borderColor = 'red';
    } else if (!/^[а-яА-ЯёЁ\s]+$/.test(name.value)) {
        isValid = false;
        errorMessage += '• Имя должно содержать только русские буквы\n';
        name.style.borderColor = 'red';
    }

    if (!doctor.value) {
        isValid = false;
        errorMessage += '• Пожалуйста, выберите врача\n';
        doctor.style.borderColor = 'red';
    }

    if (!phone.value.trim()) {
        isValid = false;
        errorMessage += '• Пожалуйста, введите ваш телефон\n';
        phone.style.borderColor = 'red';
    } else if (!/^(\+7|8)[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/.test(phone.value)) {
        isValid = false;
        errorMessage += '• Пожалуйста, введите корректный номер телефона\n';
        phone.style.borderColor = 'red';
    }

    if (!isValid) {
        alert('Ошибки в форме:\n' + errorMessage);
        return false;
    }

    alert('Форма успешно отправлена!');
    return true;
}

// 2. Валидация формы регистрации с использованием регулярных выражений
function validateRegistrationForm() {
    const firstName = document.querySelector('input[name="first_name"]');
    const lastName = document.querySelector('input[name="last_name"]');
    const email = document.querySelector('input[name="email"]');
    const phone = document.querySelector('input[name="phone"]');
    const password = document.querySelector('input[name="password"]');
    const confirmPassword = document.querySelector('input[name="confirm_password"]');

    let isValid = true;
    let errorMessage = '';

    resetValidationStyles();

    if (!firstName.value.trim()) {
        isValid = false;
        errorMessage += '• Введите имя\n';
        firstName.style.borderColor = 'red';
    }

    if (!lastName.value.trim()) {
        isValid = false;
        errorMessage += '• Введите фамилию\n';
        lastName.style.borderColor = 'red';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        isValid = false;
        errorMessage += '• Введите email\n';
        email.style.borderColor = 'red';
    } else if (!emailRegex.test(email.value)) {
        isValid = false;
        errorMessage += '• Введите корректный email\n';
        email.style.borderColor = 'red';
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!password.value) {
        isValid = false;
        errorMessage += '• Введите пароль\n';
        password.style.borderColor = 'red';
    } else if (!passwordRegex.test(password.value)) {
        isValid = false;
        errorMessage += '• Пароль должен содержать минимум 8 символов, одну заглавную букву, одну строчную букву, одну цифру и один специальный символ\n';
        password.style.borderColor = 'red';
    }

    if (password.value !== confirmPassword.value) {
        isValid = false;
        errorMessage += '• Пароли не совпадают\n';
        confirmPassword.style.borderColor = 'red';
    }

    if (!isValid) {
        alert('Ошибки в форме регистрации:\n' + errorMessage);
        return false;
    }

    alert('Регистрация успешна!');
    return true;
}

// Сброс стилей валидации
function resetValidationStyles() {
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '';
    });
}

// ЗАДАНИЕ 3: Работа с объектом RegExp и регулярные выражения

// Демонстрация различных методов работы с регулярными выражениями
function demonstrateRegexp() {
    // Тестовый текст с упоминанием Мытищи
    const testText = `Наши телефоны: +7 (495) 926-06-03, 8-915-123-45-67, 84951234567
    Email: info@gormedcentre.ru, doctor@hospital.com
    Даты: 2025-11-29, 01.01.2025, 15/06/2025
    Адрес: г. Мытищи, ул. Рождественская, д.7`;

    // 1. test() - проверка наличия телефонов
    const phoneRegex = /(\+7|8)[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}/g;
    const hasPhone = phoneRegex.test(testText);

    // 2. exec() - поиск всех email
    const emailRegex = /[^\s@]+@[^\s@]+\.[^\s@]+/g;
    let emailMatch;
    const emails = [];
    emailRegex.lastIndex = 0; // Сбрасываем для повторного использования
    while ((emailMatch = emailRegex.exec(testText)) !== null) {
        emails.push(emailMatch[0]);
    }

    // 3. split() - разделение строки
    const sentence = "Терапия,Хирургия,Кардиология,Неврология";
    const specialties = sentence.split(/,\s*/);

    // 4. match() - поиск всех дат
    const dateRegex = /\d{4}-\d{2}-\d{2}|\d{2}\.\d{2}\.\d{4}|\d{2}\/\d{2}\/\d{4}/g;
    const dates = testText.match(dateRegex) || [];

    // 5. search() - поиск позиции
    const searchIndex = testText.search(/г\.\s*Мытищи/);

    // 6. replace() - замена телефонов
    const anonymizedText = testText.replace(/(\+7|8)[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}/g, '[ТЕЛЕФОН]');

    // Вывод результатов на страницу
    showRegexpResults({
        test: hasPhone,
        exec: emails,
        split: specialties,
        match: dates,
        search: searchIndex,
        replace: anonymizedText
    });
}

// Показать результаты работы с регулярными выражениями на странице
function showRegexpResults(results) {
    // Удаляем старый блок если есть
    const oldBlock = document.getElementById('regexpResults');
    if (oldBlock) {
        oldBlock.remove();
    }

    // Создаем новый блок
    const resultsDiv = document.createElement('div');
    resultsDiv.id = 'regexpResults';
    resultsDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border: 3px solid #28a745;
        border-radius: 15px;
        z-index: 10000;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        font-family: Arial, sans-serif;
        font-size: 14px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;

    // Форматируем текст для отображения
    const replaceText = results.replace.length > 150 
        ? results.replace.substring(0, 150) + '...' 
        : results.replace;

    resultsDiv.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #28a745; padding-bottom: 10px;">
            <h2 style="margin: 0; color: #28a745;"> Результаты RegExp</h2>
            <button onclick="document.getElementById('regexpResults').remove()" 
                    style="background: #dc3545; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; font-size: 16px;">
                ✕ Закрыть
            </button>
        </div>
        
        <div style="margin-bottom: 15px;">
            <strong style="color: #007bff;"> test() - Найдены телефоны:</strong> 
            <span style="color: ${results.test ? '#28a745' : '#dc3545'}; font-weight: bold;">
                ${results.test ? 'ДА ' : 'НЕТ '}
            </span>
        </div>
        
        <div style="margin-bottom: 15px;">
            <strong style="color: #007bff;"> exec() - Найденные email:</strong><br>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 5px; margin-top: 5px;">
                ${results.exec.map(email => `<div>• ${email}</div>`).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 15px;">
            <strong style="color: #007bff;"> split() - Специальности:</strong><br>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 5px; margin-top: 5px;">
                ${results.split.map(spec => `<div>• ${spec}</div>`).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 15px;">
            <strong style="color: #007bff;"> match() - Найденные даты:</strong><br>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 5px; margin-top: 5px;">
                ${results.match.length > 0 ? results.match.map(date => `<div>• ${date}</div>`).join('') : 'Даты не найдены'}
            </div>
        </div>
        
        <div style="margin-bottom: 15px;">
            <strong style="color: #007bff;"> search() - Позиция "Мытищи":</strong> 
            <span style="color: ${results.search !== -1 ? '#28a745' : '#dc3545'}; font-weight: bold;">
                ${results.search !== -1 ? `позиция ${results.search} ` : 'не найдено '}
            </span>
        </div>
        
        <div style="margin-bottom: 20px;">
            <strong style="color: #007bff;"> replace() - Текст после замены:</strong><br>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 5px; margin-top: 5px; border-left: 4px solid #28a745; white-space: pre-wrap;">
                ${replaceText}
            </div>
        </div>
    `;

    document.body.appendChild(resultsDiv);
}

// Инициализация событий после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    addDemoButtons();
    setupFormHandlers();
});

// Добавление кнопок для демонстрации
function addDemoButtons() {
    const demoButtons = `
        <div style="position: fixed; top: 10px; left: 10px; z-index: 9999; background: white; padding: 15px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); border: 2px solid #007bff;">
            <h4 style="margin: 0 0 10px 0; color: #007bff;"> Демонстрация заданий:</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 5px;">
                <button onclick="getAppointmentData()" style="padding: 8px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">1: Форма записи</button>
                <button onclick="getRegistrationData()" style="padding: 8px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">1: Форма регистрации</button>
                <button onclick="getFeedbackData()" style="padding: 8px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">1: Обратная связь</button>
                <button onclick="validateAppointmentForm()" style="padding: 8px; background: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer;">2: Валидация записи</button>
                <button onclick="validateRegistrationForm()" style="padding: 8px; background: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer;">2: Валидация регистрации</button>
                <button onclick="demonstrateRegexp()" style="padding: 8px; background: #dc3545; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">3: RegExp демо</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('afterbegin', demoButtons);
}

// Настройка обработчиков форм
function setupFormHandlers() {
    const appointmentForm = document.querySelector('.appointment-form--booking form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateAppointmentForm()) {
                console.log('Форма записи отправлена');
            }
        });
    }

    const registrationForm = document.querySelector('.appointment-form--registration form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateRegistrationForm()) {
                console.log('Форма регистрации отправлена');
            }
        });
    }

    addHTML5Validation();
}

// Добавление HTML5 валидации
function addHTML5Validation() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.pattern = "(\\+7|8)[\\s\\-]?\\(?\\d{3}\\)?[\\s\\-]?\\d{3}[\\s\\-]?\\d{2}[\\s\\-]?\\d{2}";
        input.title = "Введите номер телефона в формате: +7 (XXX) XXX-XX-XX или 8XXX-XXX-XX-XX";
    });

    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.pattern = "[^\\s@]+@[^\\s@]+\\.[^\\s@]+";
        input.title = "Введите корректный email адрес";
    });

    const nameInputs = document.querySelectorAll('input[name="name"], input[name="first_name"], input[name="last_name"]');
    nameInputs.forEach(input => {
        input.pattern = "^[а-яА-ЯёЁ\\s]+$";
        input.title = "Имя должно содержать только русские буквы";
    });
}