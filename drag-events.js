//3Drag&DROP события. !!!
// перетаскивание изображений врачей для увеличения
// находим все изображения врачей в слайдере
document.querySelectorAll('.slide img').forEach(img => {
    // разрешаем перетаскивание изображений
    img.draggable = true;
    // при начале перетаскивания увеличиваем изображение
    img.addEventListener('dragstart', (e) => {
        e.target.style.transform = 'scale(1.2)';
        e.target.style.transition = 'transform 0.3s';
    });
    // при окончании перетаскивания возвращаем исходный размер
    img.addEventListener('dragend', (e) => {
        e.target.style.transform = 'scale(1)';
    });
});