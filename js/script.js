/**
 * Скрипт смены темы (светлая/темная)
 * Сохраняет выбор пользователя в localStorage
 */

// 1. Функция мгновенного применения темы
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    // Если в памяти сохранено 'dark', добавляем класс сразу
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
}

// Запускаем инициализацию сразу (не дожидаясь загрузки DOM)
initTheme();

// 2. Ждем полной загрузки документа, чтобы найти кнопку
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('themeToggle');

    // Проверяем, существует ли кнопка на текущей странице
    if (btn) {
        btn.addEventListener('click', () => {
            // Переключаем класс на body
            const isDark = document.body.classList.toggle('dark');

            // Сохраняем результат в localStorage
            if (isDark) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
            
            // Логируем для отладки (можно удалить потом)
            console.log("Тема изменена на:", isDark ? "Темную" : "Светлую");
        });
    }
});