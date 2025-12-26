const grandmasters = [
    { name: "Магнус Карлсен", rating: 2850, country: "Норвегия" },
    { name: "Хикару Накамура", rating: 2790, country: "США" },
    { name: "Фабиано Каруана", rating: 2780, country: "Италия" },
    { name: "Дин Лижэнь", rating: 2760, country: "Китай" },
    { name: "Ян Непомнящий", rating: 2742, country: "Россия" },
    { name: "Алиреза Фирузджа", rating: 2720, country: "Франция" },
    { name: "Аниш Гири", rating: 2700, country: "Нидерланды" }
];

function changeTitleColor(color) {
    document.getElementById('main-title').style.color = color;
}

function resetTitleColor() {
    document.getElementById('main-title').style.color = '#2c3e50';
}

function compareRatings() {
    const userRating = parseInt(document.getElementById('userRating').value);
    const resultsContainer = document.getElementById('comparisonResults');
    
    if (!userRating || userRating < 0 || userRating > 3000) {
        alert('Пожалуйста, введите корректный рейтинг (0-3000)');
        return;
    }
    
    let resultsHTML = '';
    
    grandmasters.forEach(master => {
        const difference = userRating - master.rating;
        let differenceClass = 'neutral';
        let differenceText = '';
        
        if (difference > 0) {
            differenceClass = 'positive';
            differenceText = `+${difference}`;
        } else if (difference < 0) {
            differenceClass = 'negative';
            differenceText = `${difference}`;
        } else {
            differenceText = '0';
        }
        
        resultsHTML += `
                    <div class="player-rating">
                        <div class="player-name">${master.name}</div>
                        <div class="rating-value">${master.rating}</div>
                        <div class="difference ${differenceClass}">${differenceText}</div>
                    </div>
                `;
    });
    
    resultsContainer.innerHTML = resultsHTML;
    
    // Вывод в консоль
    console.log('=== СРАВНЕНИЕ РЕЙТИНГОВ ===');
    console.log(`Ваш рейтинг: ${userRating}`);
    grandmasters.forEach(master => {
        const difference = userRating - master.rating;
        console.log(`${master.name}: ${difference > 0 ? '+' : ''}${difference}`);
    });
}

// Обработчик формы обратной связи
document.getElementById('feedbackForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value
    };
    
    // Вывод данных в консоль через fetch
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Данные формы отправлены:', formData);
        console.log('Ответ сервера:', data);
        showFormMessage('Сообщение отправлено успешно!', 'success');
        document.getElementById('feedbackForm').reset();
    })
    .catch(error => {
        console.error('Ошибка при отправке:', error);
        showFormMessage('Ошибка при отправке сообщения', 'error');
    });
});

function showFormMessage(text, type) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.textContent = text;
    messageDiv.className = 'message ' + type;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}
