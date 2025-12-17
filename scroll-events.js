//5События полосы прокрутки. !!!
// изменение фона шапки при прокрутке страницы для лучшей читаемости
// добавляем обработчик события прокрутки окна браузера
window.addEventListener('scroll', () => {
    // window.scrollY содержит количество пикселей, на которое прокручен документ по вертикали
    // если прокрутили больше 100 пикселей вниз
    if (window.scrollY > 100) {
        // устанавливаем белый фон для шапки
        document.querySelector('header').style.background = 'white';
    } else {
        // иначе делаем фон прозрачным
        document.querySelector('header').style.background = 'transparent';
    }
});