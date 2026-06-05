let login = prompt('Введите логин:');

if (login === null) {
    alert('Вход отменён');
} else if (login === 'Админ') {
    let password = prompt('Введите пароль:');
    
    if (password === null) {
        alert('Вход отменён');
    } else if (password === 'Чёрный Властелин') {
        alert('Добро пожаловать!');
    } else {
        alert('Пароль неверен');
    }
} else {
    alert('Я вас не знаю');
}