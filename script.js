document.addEventListener('DOMContentLoaded', () => {
    // Знаходимо всі кнопки вкладок і всі карточки страв
    const tabButtons = document.querySelectorAll('.tab-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    // Функція, яка фільтрує меню
    function filterMenu(category) {
        menuCards.forEach(card => {
            const cardCategory = card.getAttribute('data-item-category');
            
            // Якщо категорія збігається, показуємо, якщо ні - ховаємо
            if (category === cardCategory) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Вішаємо подію кліку на кожну кнопку
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Забираємо клас 'active' у всіх кнопок
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Додаємо клас 'active' тій кнопці, на яку клікнули
            button.classList.add('active');
            
            // Отримуємо категорію (наприклад, 'breakfast', 'main' і тд)
            const selectedCategory = button.getAttribute('data-category');
            
            // Викликаємо функцію фільтрації
            filterMenu(selectedCategory);
        });
    });

    // При завантаженні сторінки клікаємо по активній вкладці, щоб сховати зайве відразу
    const activeTab = document.querySelector('.tab-btn.active');
    if (activeTab) {
        activeTab.click();
    }
});