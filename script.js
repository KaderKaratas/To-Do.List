// Tüm form elemanlarını seç
const forms = document.querySelectorAll('.input-area');

// Her bir form için olay dinleyicisi ekle
forms.forEach(form => {
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Formun varsayılan gönderimini engelle

        const input = form.querySelector('input[type="text"]');
        const taskText = input.value.trim(); // Girdi metnini al ve temizle

        // Girdi boş değilse
        if (taskText !== "") {
            // Yeni bir liste öğesi oluştur
            const li = document.createElement('li');

            // Onay kutusu oluştur
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'task-checkbox';

            // Görev metnini oluştur
            const span = document.createElement('span');
            span.textContent = taskText;

            // Silme butonu oluştur
            const deleteButton = document.createElement('button');
            deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>'; // Çöp kutusu simgesi
            deleteButton.className = 'delete-button';

            // Silme butonuna tıklama olayı ekle
            deleteButton.addEventListener('click', function() {
                li.remove(); // Liste öğesini sil
            });

            // Liste öğesine onay kutusunu, metni ve silme butonunu ekle
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteButton);

            // Görevi ilgili günün liste öğesine ekle
            const taskList = form.nextElementSibling; // Formun sonraki öğesi olan ul'yi al
            taskList.appendChild(li);

            // Girdi alanını temizle
            input.value = '';
        }
    });
});
const dayBoxes = document.querySelectorAll('.day-box');
const dayNames = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

const today = new Date();
const currentDay = today.getDay(); // 0 = Pazar, 1 = Pazartesi, ...
const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;

for (let i = 0; i < dayBoxes.length; i++) {
    const date = new Date();
    date.setDate(today.getDate() + mondayOffset + i); // Haftalık günleri hesapla

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    const dateStr = `${day}.${month}.${year}`; // ← YILI EKLEDİK

    const dateParagraph = document.createElement('p');
    dateParagraph.className = 'date-info';
    dateParagraph.textContent = dateStr;
    dayBoxes[i].querySelector('h2').after(dateParagraph);
}
