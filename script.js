const works = document.querySelector('.works');
const slider = document.querySelector('.works__slider');
const before = document.querySelector('.works__before');

let isDragging = false;

// Начало перетаскивания
works.addEventListener('mousedown', (event) => {
    isDragging = true;
    updateSlider(event);
});

// Движение мыши
works.addEventListener('mousemove', (event) => {
    if (!isDragging) return;

    updateSlider(event);
});

// Завершение перетаскивания
document.addEventListener('mouseup', () => {
    isDragging = false;
});

// Функция изменения положения слайдера
function updateSlider(event) {

    const rect = works.getBoundingClientRect();

    // Координата мыши относительно блока
    const x = event.clientX - rect.left;

    // Переводим координату в проценты
    const percent = Math.max(
        0,
        Math.min(100, (x / rect.width) * 100)
    );

    // Перемещаем вертикальную линию
    slider.style.left = `${percent}%`;

    // Изменяем видимую область фотографии
    before.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
}