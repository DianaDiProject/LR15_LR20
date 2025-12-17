//4События указателя.!!!
// подсветка карточек услуг при наведении для визуального выделения
// находим все карточки с услугами
document.querySelectorAll('.part_parts').forEach(card => {
    // при наведении добавляем тень и поднимаем карточку
    card.addEventListener('pointerenter', () => {
        card.style.transform = 'translateY(-5px)';
        card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        card.style.transition = 'all 0.3s ease';
    });
    // при уходе курсора возвращаем исходное состояние
    card.addEventListener('pointerleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'none';
    });
});