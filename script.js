// --- 1. Данные о фильмах ---
// Это массив объектов. Каждый объект - это один фильм со своими свойствами.
const movies = [
    { id: 1, title: "Интерстеллар", genres: ["фантастика", "драма", "приключения"], year: 2014, director: "Кристофер Нолан", rating: 8.6, description: "Путешествие команды исследователей через червоточину в космосе для поиска нового дома человечеству." },
    { id: 2, title: "Начало", genres: ["фантастика", "боевик", "триллер"], year: 2010, director: "Кристофер Нолан", rating: 8.8, description: "Профессиональный вор, крадущий секреты из подсознания во время сна, получает обратную задачу: внедрить идею, а не украсть её." },
    { id: 3, title: "Назад в будущее", genres: ["фантастика", "приключения", "комедия"], year: 1985, rating: 8.5, description: "Подросток Марти МакФлай случайно отправляется в прошлое на машине времени своего эксцентричного друга-изобретателя." },
    { id: 4, title: "Зеленая миля", genres: ["драма", "детектив"], year: 1999, rating: 8.6, description: "История человека с необычайными способностями, который оказывается в камере смертников." },
    { id: 5, title: "Форрест Гамп", genres: ["драма", "комедия"], year: 1994, rating: 8.8, description: "Жизнь простого, но необычного человека, который становится свидетелем и участником ключевых исторических событий Америки." },
    { id: 6, title: "Дюна", genres: ["фантастика", "драма", "приключения"], year: 2021, director: "Дени Вильнёв", rating: 8.0, description: "История молодого человека, которому суждено сыграть важную роль в судьбе своего народа и всей галактики." },
    { id: 7, title: "Темный рыцарь", genres: ["боевик", "драма", "триллер"], year: 2008, director: "Кристофер Нолан", rating: 9.0, description: "Бэтмен противостоит главарю преступного мира Готэма, известному как Джокер." },
    { id: 8, title: "Один дома", genres: ["комедия", "семейный"], year: 1990, rating: 7.7, description: "Мальчик случайно остается один дома на Рождество и вынужден защищать свой дом от грабителей." },
    { id: 9, title: "Властелин колец: Возвращение короля", genres: ["фантастика", "приключения", "драма"], year: 2003, rating: 8.9, description: "Завершение эпической саги о борьбе с Тёмным Властелином Сауроном." }
    // --- ДОБАВЬТЕ СВОИ ФИЛЬМЫ СЮДА! ---
    // Пример:
    // { id: 10, title: "Мой любимый фильм", genres: ["комедия", "боевик"], year: 2022, rating: 7.5, description: "Описание..." }
];

// --- 2. Получаем ссылки на элементы на странице ---
const recommendBtn = document.getElementById('recommend-btn');
const genreSelect = document.getElementById('genre');
const yearInput = document.getElementById('year');
const movieList = document.getElementById('recommendation-list');

// --- 3. Обработка нажатия кнопки ---
recommendBtn.addEventListener('click', () => {
    // Получаем выбранные пользователем значения
    const selectedGenre = genreSelect.value; // Например, "фантастика" или "все"
    const minYear = parseInt(yearInput.value); // Преобразуем введенный текст года в число (например, 1990)

    // Находим подходящие фильмы
    const recommendations = findRecommendations(selectedGenre, minYear);

    // Отображаем найденные фильмы на странице
    displayRecommendations(recommendations);
});

// --- 4. Функция поиска рекомендаций ---
function findRecommendations(genre, minYear) {
    let suitableMovies = [];

    for (const movie of movies) {
        // Проверяем, подходит ли фильм по жанру
        // Если выбрано "все" жанры, то это условие всегда истинно (true)
        const genreMatch = (genre === 'все') || movie.genres.includes(genre);

        // Проверяем, подходит ли фильм по году выпуска
        const yearMatch = movie.year >= minYear;

        // Если фильм подходит И по жанру, И по году, добавляем его в список
        if (genreMatch && yearMatch) {
            suitableMovies.push(movie);
        }
    }

    // Сортируем найденные фильмы по рейтингу (от высокого к низкому)
    suitableMovies.sort((a, b) => b.rating - a.rating);

    // Возвращаем только первые 5 фильмов (или сколько захотите)
    return suitableMovies.slice(0, 5); // .slice(0, 5) берет элементы с индекса 0 до 4
}

// --- 5. Функция отображения результатов на странице ---
function displayRecommendations(recommendations) {
    // Очищаем предыдущий список рекомендаций перед выводом нового
    movieList.innerHTML = '';

    // Если ничего не найдено, выводим сообщение
    if (recommendations.length === 0) {
        movieList.innerHTML = '<li>К сожалению, ничего не найдено по вашим критериям. Попробуйте изменить запрос.</li>';
        return;
    }

    // Проходимся по каждому найденному фильму и создаем для него элемент списка (<li>)
    for (const movie of recommendations) {
        const listItem = document.createElement('li'); // Создаем новый тег <li>

        // Формируем HTML-содержимое для этого элемента списка
        listItem.innerHTML = `
            <strong>${movie.title}</strong> (${movie.year})
            <br>
            Жанры: ${movie.genres.join(', ')} 
            <br>
            Рейтинг: ${movie.rating}
            <br>
            <em>${movie.description}</em>
        `;

        // Добавляем созданный элемент <li> в наш список <ul> на странице
        movieList.appendChild(listItem);
    }
}
