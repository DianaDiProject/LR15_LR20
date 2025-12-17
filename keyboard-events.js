//2События клавиатуры.  !!!
// прокрутка страницы вверх или вниз с помощью клавиш PageUp/PageDown
// слушаем нажатия клавиш на всей странице
document.addEventListener('keydown', (e) => {
    // если нажата PageDown - прокручиваем на высоту экрана вниз
    if (e.key === 'PageDown') window.scrollBy(0, window.innerHeight);
    // если нажата PageUp - прокручиваем на высоту экрана вверх  
    if (e.key === 'PageUp') window.scrollBy(0, -window.innerHeight);
});