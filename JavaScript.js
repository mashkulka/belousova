// Валидация формы заказа строительных материалов
const productOrderForm = document.getElementById('productOrderForm');

// Элементы формы
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const phone = document.getElementById('phone');
const address = document.getElementById('address');
const deliveryDate = document.getElementById('deliveryDate');
const deliveryTime = document.getElementById('deliveryTime');
const material = document.getElementById('material');
const quantity = document.getElementById('quantity');
const payment = document.getElementById('payment');

// Элементы для отображения ошибок
const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const phoneError = document.getElementById('phoneError');
const addressError = document.getElementById('addressError');
const dateError = document.getElementById('dateError');
const materialError = document.getElementById('materialError');
const quantityError = document.getElementById('quantityError');
const paymentError = document.getElementById('paymentError');

// Элементы для изменения цвета кнопок
const changeButtonColor = document.getElementById('changeButtonColor');
const submitOrder = document.getElementById('submitOrder');
const submitCallback = document.getElementById('submitCallback');

// Элемент для изменения фона
const changeBackgroundColor = document.getElementById('changeBackgroundColor');
const body = document.body;

// Функции валидации
function validateFirstName() {
    if (firstName.validity.valueMissing) {
        firstNameError.textContent = 'Имя обязательно для заполнения';
        return false;
    } else if (firstName.value.length < 2) {
        firstNameError.textContent = 'Имя должно содержать минимум 2 символа';
        return false;
    } else {
        firstNameError.textContent = '';
        return true;
    }
}

function validateLastName() {
    if (lastName.validity.valueMissing) {
        lastNameError.textContent = 'Фамилия обязательна для заполнения';
        return false;
    } else if (lastName.value.length < 2) {
        lastNameError.textContent = 'Фамилия должна содержать минимум 2 символа';
        return false;
    } else {
        lastNameError.textContent = '';
        return true;
    }
}

function validatePhone() {
    const phoneRegex = /^\d{3}-\d{3}-\d{3}$/;
    if (phone.validity.valueMissing) {
        phoneError.textContent = 'Телефон обязателен для заполнения';
        return false;
    } else if (!phoneRegex.test(phone.value)) {
        phoneError.textContent = 'Используйте формат: XXX-XXX-XXX';
        return false;
    } else {
        phoneError.textContent = '';
        return true;
    }
}

function validateAddress() {
    if (address.validity.valueMissing) {
        addressError.textContent = 'Адрес доставки обязателен';
        return false;
    } else if (address.value.length < 5) {
        addressError.textContent = 'Адрес должен содержать минимум 5 символов';
        return false;
    } else {
        addressError.textContent = '';
        return true;
    }
}

function validateDate() {
    if (deliveryDate.validity.valueMissing) {
        dateError.textContent = 'Дата доставки обязательна';
        return false;
    } else {
        const selectedDate = new Date(deliveryDate.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            dateError.textContent = 'Дата доставки не может быть в прошлом';
            return false;
        } else {
            dateError.textContent = '';
            return true;
        }
    }
}

function validateMaterial() {
    if (material.validity.valueMissing) {
        materialError.textContent = 'Выберите строительный материал';
        return false;
    } else {
        materialError.textContent = '';
        return true;
    }
}

function validateQuantity() {
    if (quantity.validity.valueMissing) {
        quantityError.textContent = 'Укажите количество';
        return false;
    } else if (quantity.validity.rangeUnderflow) {
        quantityError.textContent = 'Количество должно быть не менее 1';
        return false;
    } else if (quantity.validity.rangeOverflow) {
        quantityError.textContent = 'Количество не может превышать 1000';
        return false;
    } else {
        quantityError.textContent = '';
        return true;
    }
}

function validatePayment() {
    if (payment.validity.valueMissing) {
        paymentError.textContent = 'Выберите способ оплаты';
        return false;
    } else {
        paymentError.textContent = '';
        return true;
    }
}

// ИНТЕРАКТИВНЫЙ ЭЛЕМЕНТ 1: Изменение цвета кнопок
changeButtonColor.addEventListener('click', function() {
    const colors = [
        '#ff9800', // оранжевый (строительный)
        '#4caf50', // зеленый
        '#2196f3', // синий
        '#9c27b0', // фиолетовый
        '#f44336', // красный
        '#ff5722', // темно-оранжевый
        '#795548', // коричневый
        '#607d8b'  // серо-голубой
    ];
    
    let currentColorIndex = parseInt(this.getAttribute('data-color-index') || '0');
    const nextColorIndex = (currentColorIndex + 1) % colors.length;
    const newColor = colors[nextColorIndex];
    
    // Меняем цвет обеих кнопок
    submitOrder.style.backgroundColor = newColor;
    submitCallback.style.backgroundColor = newColor;
    
    // Меняем цвет при наведении
    const hoverColor = darkenColor(newColor, 15);
    submitOrder.style.setProperty('--hover-color', hoverColor);
    submitCallback.style.setProperty('--hover-color', hoverColor);
    
    this.setAttribute('data-color-index', nextColorIndex);
    this.textContent = `Цвет кнопок: ${getColorName(newColor)}`;
    
});

// ИНТЕРАКТИВНЫЙ ЭЛЕМЕНТ 2: Изменение фона страницы
changeBackgroundColor.addEventListener('click', function() {
    const backgrounds = [
        'white', // белый
        '#f5f5f5', // светло-серый
        '#fff8e1', // светло-желтый
        '#e8f5e8', // светло-зеленый
        '#e3f2fd', // светло-голубой
        '#fce4ec', // светло-розовый
        '#fff3e0', // светло-оранжевый
        '#f3e5f5'  // светло-фиолетовый
    ];
    
    const backgroundNames = [
        'Белый',
        'Светло-серый', 
        'Светло-желтый',
        'Светло-зеленый',
        'Светло-голубой',
        'Светло-розовый',
        'Светло-оранжевый',
        'Светло-фиолетовый'
    ];
    
    let currentBgIndex = parseInt(this.getAttribute('data-bg-index') || '0');
    const nextBgIndex = (currentBgIndex + 1) % backgrounds.length;
    const newBackground = backgrounds[nextBgIndex];
    
    // Меняем фон страницы
    body.style.backgroundColor = newBackground;
    
    this.setAttribute('data-bg-index', nextBgIndex);
    this.textContent = `Фон: ${backgroundNames[nextBgIndex]}`;
    
});

// Функция для затемнения цвета
function darkenColor(color, percent) {
    const num = parseInt(color.slice(1), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
                  (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
                  (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// Функция для получения названия цвета
function getColorName(color) {
    const colorNames = {
        '#ff9800': 'Оранжевый',
        '#4caf50': 'Зеленый', 
        '#2196f3': 'Синий',
        '#9c27b0': 'Фиолетовый',
        '#f44336': 'Красный',
        '#ff5722': 'Темно-оранжевый',
        '#795548': 'Коричневый',
        '#607d8b': 'Серо-голубой'
    };
    return colorNames[color] || 'Пользовательский';
}

// Обработчики событий для валидации при вводе
firstName.addEventListener('input', validateFirstName);
lastName.addEventListener('input', validateLastName);
phone.addEventListener('input', validatePhone);
address.addEventListener('input', validateAddress);
deliveryDate.addEventListener('input', validateDate);
deliveryTime.addEventListener('input', validateDate);
material.addEventListener('change', validateMaterial);
quantity.addEventListener('input', validateQuantity);
payment.addEventListener('change', validatePayment);

// Обработчик отправки формы заказа
productOrderForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Проверяем все поля
    const isFirstNameValid = validateFirstName();
    const isLastNameValid = validateLastName();
    const isPhoneValid = validatePhone();
    const isAddressValid = validateAddress();
    const isDateValid = validateDate();
    const isMaterialValid = validateMaterial();
    const isQuantityValid = validateQuantity();
    const isPaymentValid = validatePayment();
    
    // Если все поля валидны
    if (isFirstNameValid && isLastNameValid && isPhoneValid && 
        isAddressValid && isDateValid && isMaterialValid && isQuantityValid && isPaymentValid) {
        
        // Собираем данные формы
        const formData = {
            firstName: firstName.value,
            lastName: lastName.value,
            phone: phone.value,
            address: address.value,
            date: formatDate(deliveryDate.value),
            time: deliveryTime.value,
            material: material.options[material.selectedIndex].text,
            quantity: quantity.value,
            payment: payment.options[payment.selectedIndex].text
        };
        
        // Обновляем Сводку заказа
        const summaryContent = document.getElementById('summaryContent');
        summaryContent.innerHTML = `
            <strong>Детали заказа:</strong><br><br>
            <strong>Клиент:</strong> ${formData.firstName} ${formData.lastName}<br>
            <strong>Телефон:</strong> ${formData.phone}<br>
            <strong>Адрес доставки:</strong> ${formData.address}<br>
            <strong>Дата доставки:</strong> ${formData.date} в ${formData.time}<br>
            <strong>Материал:</strong> ${formData.material}<br>
            <strong>Количество:</strong> ${formData.quantity} кг/шт<br>
            <strong>Оплата:</strong> ${formData.payment}<br><br>
            <strong style="color: #ff9800;">Спасибо за заказ!</strong>
        `;
        
        alert(`Заказ принят!\n\nКлиент: ${formData.firstName} ${formData.lastName}\nТелефон: ${formData.phone}\nАдрес: ${formData.address}\nДата доставки: ${formData.date} в ${formData.time}\nМатериал: ${formData.material}\nКоличество: ${formData.quantity} кг/шт\nОплата: ${formData.payment}`);

        productOrderForm.reset();
    }
});

// Функция для форматирования даты
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
}

// Обработчик для формы обратного звонка
const callbackForm = document.getElementById('callbackForm');
callbackForm.addEventListener('submit', function(event) {
    if (this.checkValidity()) {
        event.preventDefault();
        
        const name = document.getElementById('callbackName').value;
        const phone = document.getElementById('callbackPhone').value;
        const callbackTime = document.getElementById('callbackTime').value;
        
        alert(`Спасибо, ${name}! Мы позвоним вам на номер ${phone} около ${callbackTime}.`);
        this.reset();
    }
});