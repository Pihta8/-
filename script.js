// ===== Таймер до Нового года =====
function updateTimer() {
    var now = new Date();
    var year = now.getFullYear();
    // Если Новый год уже наступил в текущем году, считаем до следующего
    var target = new Date(year + 1, 0, 1, 0, 0, 0);
    if (now.getMonth() === 0 && now.getDate() === 1) {
        target = new Date(year + 1, 0, 1, 0, 0, 0);
    }
    var diff = target - now;

    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var minutes = Math.floor((diff % 3600000) / 60000);
    var seconds = Math.floor((diff % 60000) / 1000);

    var el = document.getElementById('timer');
    if (el) {
        el.textContent = days + ' д ' + hours + ' ч ' + minutes + ' м ' + seconds + ' с';
    }
}

updateTimer();
setInterval(updateTimer, 1000);

// ===== Фильтр рецептов =====
var filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
        // Подсветка активной кнопки
        filterButtons.forEach(function (b) {
            b.classList.remove('active');
        });
        btn.classList.add('active');

        var filter = btn.getAttribute('data-filter');

        document.querySelectorAll('.recipe').forEach(function (card) {
            var time = parseInt(card.getAttribute('data-time'), 10);
            var oven = card.getAttribute('data-oven');

            var show = true;
            if (filter === 'fast' && time > 40) show = false;
            if (filter === 'nooven' && oven !== 'no') show = false;

            card.classList.toggle('hidden', !show);
        });
    });
});
