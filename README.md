/* Общие стили */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    margin: 0;
    padding: 0;
    background-color: #eef2f7; /* Светло-голубой фон */
    color: #333;
    line-height: 1.6;
}

header {
    background-color: #4a90e2; /* Синий заголовок */
    color: white;
    padding: 20px 0;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

header h1 {
    margin: 0;
    font-size: 2.5em;
}

main {
    max-width: 900px; /* Ограничиваем ширину контента */
    margin: 20px auto; /* Центрируем блок */
    padding: 0 20px; /* Отступы по бокам */
}

section {
    background-color: #fff;
    padding: 25px;
    margin-bottom: 25px;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

h2 {
    color: #4a90e2; /* Синие подзаголовки */
    margin-top: 0;
    border-bottom: 2px solid #eef2f7;
    padding-bottom: 10px;
}

/* Стили для формы предпочтений */
.preferences-form .form-group {
    margin-bottom: 15px;
}

label {
    display: block; /* Метки над полями */
    margin-bottom: 8px;
    font-weight: bold;
    color: #555;
}

select, input[type="number"] {
    width: calc(100% - 20px); /* Почти полная ширина, с учетом padding */
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 1em;
    box-sizing: border-box; /* Важно для правильного расчета ширины */
}

button {
    display: inline-block; /* Чтобы кнопка могла иметь отступы */
    background-color: #4CAF50; /* Зеленая кнопка */
    color: white;
    padding: 12px 25px;
    border: none;
    border-radius: 5px;
    font-size: 1.1em;
    cursor: pointer;
    transition: background-color 0.3s ease; /* Плавный переход цвета */
}

button:hover {
    background-color: #45a049; /* Темнее при наведении */
}

/* Стили для результатов */
.results ul {
    list-style: none; /* Убираем маркеры списка */
    padding: 0;
}

.results li {
    background-color: #f9f9f9; /* Легкий фон для каждого элемента */
    border: 1px solid #eee;
    margin-bottom: 12px;
    padding: 15px;
    border-radius: 8px;
    transition: box-shadow 0.3s ease;
}

.results li:hover {
    box-shadow: 0 2px 5px rgba(0,0,0,0.15); /* Легкая тень при наведении */
}

.results li strong {
    color: #4a90e2; /* Синий цвет для названия фильма */
    font-size: 1.2em;
}

.results li em {
    color: #777;
    font-style: normal; /* Убираем курсив, если он не нужен */
    display: block; /* Описание с новой строки */
    margin-top: 5px;
}

footer {
    text-align: center;
    padding: 20px;
    margin-top: 30px;
    color: #777;
    font-size: 0.9em;
}
