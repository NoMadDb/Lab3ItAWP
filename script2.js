let studentCount = prompt('Введите количество учащихся в группе:');

if (studentCount === null) {
    alert('Вы отменили ввод');
} else {
    studentCount = Number(studentCount);
    
    if (isNaN(studentCount) || studentCount <= 0) {
        alert('Пожалуйста, введите корректное положительное число');
    } else {
       let students = [];
        
        for (let i = 0; i < studentCount; i++) {
            let fullName = prompt(`Введите фамилию и имя студента ${i + 1}:`);
            
            if (fullName === null) {
                alert('Ввод прерван пользователем');
                break;
            } else if (fullName.trim() === '') {
                alert('Вы не ввели имя студента. Попробуйте снова.');
                i--;
            } else {
                students.push(fullName.trim());
            }
        }
        
        if (students.length > 0) {
            document.write('<h2>Список учащихся группы:</h2>');
            document.write('<ol>');
            
            for (let i = 0; i < students.length; i++) {
                document.write(`<li>${students[i]}</li>`);
            }
            
            document.write('</ol>');
            
            document.write(`<p><strong>Всего учащихся: ${students.length}</strong></p>`);
        } else {
            document.write('<p>Список студентов пуст</p>');
        }
    }
}