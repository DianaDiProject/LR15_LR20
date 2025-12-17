// Класс для игры
class BallCatcherGame {
    constructor(canvasId) {
        // получаем элемент canvas по ID
        this.canvas = document.getElementById(canvasId);
        // получаем контекст для рисования
        this.ctx = this.canvas.getContext('2d');
        // устанавливаю начальный счет
        this.score = 0;
        // устанавливаю начальное количество жизней
        this.lives = 3;
        // устанавливаю начальный уровень
        this.level = 1;
        // устанавливаю флаг работы игры в false
        this.isRunning = false;
        // создаю пустой массив для шаров
        this.balls = [];
        // устанавливаю игрока как null
        this.player = null;

        // вызываю метод инициализации
        this.init();
        // настраиваю обработчики событий
        this.setupEventListeners();
    }

    init() {
        // создаю игрока в центре внизу canvas
        this.player = new Player(this.canvas.width / 2, this.canvas.height - 30, 60, 20);

        // создаю начальные шары
        this.createBalls(10);
    }

    createBalls(count) {
        // создаю указанное количество шаров
        for (let i = 0; i < count; i++) {
            // определяю тип шара (80% хороших, 20% плохих)
            const type = Math.random() > 0.2 ? 'good' : 'bad';

            // определяю специальный тип шара на основе вероятности
            let ball;
            const randomValue = Math.random();

            if (randomValue < 0.7) {
                // 70% - обычные шары
                ball = new Ball(
                    Math.random() * (this.canvas.width - 40) + 20,
                    Math.random() * -100,
                    type
                );
            } else if (randomValue < 0.9) {
                // 20% - быстрые шары
                ball = new FastBall(
                    Math.random() * (this.canvas.width - 40) + 20,
                    Math.random() * -100,
                    type
                );
            } else {
                // 10% - редкие шары (только хорошие)
                ball = new RareBall(
                    Math.random() * (this.canvas.width - 40) + 20,
                    Math.random() * -100,
                    'good' // редкие шары всегда хорошие
                );
            }

            // добавляю шар в массив
            this.balls.push(ball);
        }
    }
    setupEventListeners() {
        // добавляю обработчик движения мыши
        this.canvas.addEventListener('mousemove', (e) => {
            // проверяю, существует ли игрок
            if (this.player) {
                // получаю позицию canvas относительно страницы
                const rect = this.canvas.getBoundingClientRect();
                // обновляю позицию игрока по X
                this.player.x = e.clientX - rect.left - this.player.width / 2;
            }
        });
    }

    start() {
        // проверяю, не запущена ли уже игра
        if (!this.isRunning) {
            // устанавливаю флаг работы игры в true
            this.isRunning = true;
            // запускаю игровой цикл
            this.gameLoop();
        }
    }

    pause() {
        // устанавливаю флаг работы игры в false
        this.isRunning = false;
    }

    reset() {
        // сбрасываю счет
        this.score = 0;
        // сбрасываю жизни
        this.lives = 3;
        // сбрасываю уровень
        this.level = 1;
        // очищаю массив шаров
        this.balls = [];
        // устанавливаю флаг работы игры в false
        this.isRunning = false;
        // обновляю интерфейс
        this.updateUI();
        // переинициализирую игру
        this.init();
    }

    gameLoop() {
        // проверяю, запущена ли игра
        if (!this.isRunning) return;

        // обновляю состояние игры
        this.update();
        // отрисовываю игру
        this.render();

        // запрашиваю следующий кадр анимации
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // обновляю шары (в обратном порядке для безопасного удаления)
        for (let i = this.balls.length - 1; i >= 0; i--) {
            // получаю текущий шар
            const ball = this.balls[i];
            // обновляю позицию шара (полиморфизм - каждый тип шара обновляется по-своему)
            ball.update();

            // проверяю столкновение с игроком
            if (this.checkCollision(ball, this.player)) {
                // используем полиморфизм - получаем стоимость через метод getPointsValue()
                const points = ball.getPointsValue();

                // обрабатываю хороший шар
                if (ball.type === 'good') {
                    // увеличиваю счет на стоимость шара
                    this.score += points;
                } else {
                    // уменьшаю жизни (для плохих шаров points = -1)
                    this.lives += points; // points отрицательный для плохих шаров
                }
                // удаляю шар из массива
                this.balls.splice(i, 1);
                // перехожу к следующему шару
                continue;
            }

            // удаляю шары, улетевшие за экран
            if (ball.y > this.canvas.height) {
                // удаляю шар из массива
                this.balls.splice(i, 1);
            }
        }

        // остальной код метода update без изменений...
        // добавляю новые шары при необходимости
        if (this.balls.length < 5 + this.level * 2) {
            // создаю один новый шар
            this.createBalls(1);
        }

        // проверяю переход на следующий уровень
        if (this.score >= this.level * 100) {
            // увеличиваю уровень
            this.level++;
        }

        // проверяю окончание игры
        if (this.lives <= 0) {
            // вызываю метод окончания игры
            this.gameOver();
        }

        // обновляю интерфейс
        this.updateUI();
    }

    checkCollision(ball, player) {
        // проверяю пересечение шара и игрока
        return ball.y + ball.radius > player.y &&
            ball.x > player.x &&
            ball.x < player.x + player.width &&
            ball.y - ball.radius < player.y + player.height;
    }

    render() {
        // очищаю canvas с полупрозрачным черным цветом
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        // заливаю весь canvas
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // рисую все шары
        this.balls.forEach(ball => ball.draw(this.ctx));

        // рисую игрока
        this.player.draw(this.ctx);
    }

    updateUI() {
        // обновляю отображение счета
        document.getElementById('score').textContent = this.score;
        // обновляю отображение жизней
        document.getElementById('lives').textContent = this.lives;
        // обновляю отображение уровня
        document.getElementById('level').textContent = this.level;
    }

    gameOver() {
        // останавливаю игру
        this.isRunning = false;
        // показываю сообщение об окончании игры с задержкой
        setTimeout(() => {
            // спрашиваю пользователя о повторной игре
            if (confirm(`Игра окончена! Ваш счет: ${this.score}\nХотите сыграть еще?`)) {
                // сбрасываю игру
                this.reset();
                // запускаю игру заново
                this.start();
            }
        }, 100);
    }
}

// Класс для игрока
class Player {
    constructor(x, y, width, height) {
        // устанавливаю позицию X
        this.x = x;
        // устанавливаю позицию Y
        this.y = y;
        // устанавливаю ширину
        this.width = width;
        // устанавливаю высоту
        this.height = height;
        // устанавливаю цвет
        this.color = '#4ecdc4';
    }

    draw(ctx) {
        // устанавливаю цвет заливки
        ctx.fillStyle = this.color;
        // рисую прямоугольник игрока
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // добавляю светлую полосу для стиля
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        // рисую верхнюю полосу
        ctx.fillRect(this.x, this.y, this.width, 5);
    }
}

// Класс для шаров
class Ball {
    constructor(x, y, type) {
        // устанавливаю позицию X
        this.x = x;
        // устанавливаю позицию Y
        this.y = y;
        // устанавливаю радиус
        this.radius = 15;
        // устанавливаю тип шара
        this.type = type;
        // устанавливаю случайную скорость
        this.speed = Math.random() * 2 + 1;
        // устанавливаю цвет в зависимости от типа
        this.color = type === 'good' ? this.getRandomColor() : '#ff6b6b';
        // устанавливаю стоимость шара на основе цвета
        this.points = this.calculatePoints();
    }

    getRandomColor() {
        // создаю массив возможных цветов с их стоимостью
        const colors = [
            { color: '#4ecdc4', points: 10 },    // бирюзовый - 10 очков
            { color: '#45b7d1', points: 15 },    // голубой - 15 очков
            { color: '#96ceb4', points: 20 },    // зеленый - 20 очков
            { color: '#feca57', points: 25 },    // желтый - 25 очков
            { color: '#ff9ff3', points: 30 }     // розовый - 30 очков
        ];
        // выбираю случайный цвет из массива
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        // сохраняю стоимость для этого цвета
        this.colorPoints = randomColor.points;
        // возвращаю цвет
        return randomColor.color;
    }

    calculatePoints() {
        // для хороших шаров возвращаю стоимость на основе цвета
        if (this.type === 'good') {
            return this.colorPoints;
        }
        // для плохих шаров возвращаю отрицательную стоимость (-1 жизнь)
        return -1;
    }

    // Предопределение метода - базовая реализация обновления
    update() {
        // перемещаю шар вниз
        this.y += this.speed;
    }

    // Предопределение метода - базовая реализация отрисовки
    draw(ctx) {
        // начинаю путь для рисования
        ctx.beginPath();
        // рисую круг
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        // устанавливаю цвет заливки
        ctx.fillStyle = this.color;
        // заливаю круг
        ctx.fill();
        // закрываю путь
        ctx.closePath();

        // добавляю блик для объема
        ctx.beginPath();
        // рисую маленький круг для блика
        ctx.arc(this.x - this.radius / 3, this.y - this.radius / 3, this.radius / 3, 0, Math.PI * 2);
        // устанавливаю полупрозрачный белый цвет
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        // заливаю блик
        ctx.fill();
        // закрываю путь
        ctx.closePath();
    }

    // Предопределение метода - получение стоимости шара
    getPointsValue() {
        return this.points;
    }
}

// Классы-наследники для разных типов шаров с полиморфизмом
class FastBall extends Ball {
    constructor(x, y, type) {
        // вызываю конструктор родителя
        super(x, y, type);
        // увеличиваю скорость для быстрых шаров
        this.speed = Math.random() * 3 + 2;
        // увеличиваю стоимость на 50% за сложность
        this.points = Math.floor(this.points * 1.5);
    }

    // Переопределение метода отрисовки для быстрых шаров
    draw(ctx) {
        // вызываю базовую отрисовку
        super.draw(ctx);

        // добавляю эффект скорости (внешнее кольцо)
        ctx.beginPath();
        // рисую внешнее кольцо
        ctx.arc(this.x, this.y, this.radius + 2, 0, Math.PI * 2);
        // устанавливаю стиль для кольца скорости
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        // устанавливаю толщину линии
        ctx.lineWidth = 1;
        // рисую контур
        ctx.stroke();
        // закрываю путь
        ctx.closePath();
    }
}

class RareBall extends Ball {
    constructor(x, y, type) {
        // вызываю конструктор родителя
        super(x, y, type);
        // устанавливаю высокую стоимость для редких шаров
        this.points = 50;
        // устанавливаю специальный цвет
        this.color = '#ffd700';
    }

    // Переопределение метода отрисовки для редких шаров
    draw(ctx) {
        // начинаю путь для рисования
        ctx.beginPath();
        // рисую круг
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        // устанавливаю золотой цвет заливки
        ctx.fillStyle = this.color;
        // заливаю круг
        ctx.fill();
        // закрываю путь
        ctx.closePath();

        // добавляю анимацию пульсации для редких шаров
        ctx.beginPath();
        // рисую внутреннее свечение
        ctx.arc(this.x, this.y, this.radius - 2, 0, Math.PI * 2);
        // устанавливаю цвет для свечения
        ctx.fillStyle = 'rgba(255, 215, 0, 0.5)';
        // заливаю свечение
        ctx.fill();
        // закрываю путь
        ctx.closePath();
    }
}

// Создаю и запускаю игру
const game = new BallCatcherGame('gameCanvas');