document.addEventListener('DOMContentLoaded', function () {
    const playerContainer = document.getElementById('player-container');
    const cards = document.querySelectorAll('.movie-card');

    // Функция для создания iframe ВКонтакте на основе ID видео
    function createVkIframe(videoId) {
        // Ожидаемый формат videoId: "oid_id", например "-16793897_456239964"
        // Разделяем на две части: owner_id и video_id
        const parts = videoId.split('_');
        if (parts.length !== 2) {
            console.error('Неверный формат ID видео. Используйте формат oid_id');
            return null;
        }
        const oid = parts[0];
        const id = parts[1];

        // Создаём элемент iframe
        const iframe = document.createElement('iframe');

        // Формируем src по официальной документации VK
        // Добавляем параметры: autoplay=1 для автоматического запуска, js_api=1 для возможного будущего управления [citation:10]
        iframe.src = `https://vk.com/video_ext.php?oid=${oid}&id=${id}&hd=1&autoplay=1&js_api=1`;
        
        // Разрешаем полноэкранный режим и автовоспроизведение
        iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;
        
        // Не устанавливаем frameborder=0, так как в CSS мы уже убрали рамку у iframe (border: none)
        
        return iframe;
    }

    cards.forEach(card => {
        const playBtn = card.querySelector('.play-btn');

        playBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const videoId = card.dataset.url; // Читаем ID видео (например, "-16793897_456239964")

            if (!videoId) {
                alert('ID видео не указан');
                return;
            }

            // Создаём новый iframe для ВК
            const newIframe = createVkIframe(videoId);
            
            if (newIframe) {
                // Очищаем контейнер плеера
                playerContainer.innerHTML = '';
                // Вставляем новый iframe
                playerContainer.appendChild(newIframe);
            } else {
                alert('Ошибка при создании плеера. Проверьте ID видео.');
            }
        });
    });
});
var Megumin = { hat: true, cape: true, boots: true,
    pantsu: false }
    function reverseSteal() {
    if (Megumin.pantsu == false) { Megumin.pantsu = true;
    console.log("Kazuma gave them back!"); } }