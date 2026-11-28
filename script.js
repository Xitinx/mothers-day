

document.addEventListener("DOMContentLoaded", function () {

    // Переход на вторую страницу
    window.openGift = function () {
        document.querySelector(".welcome").style.display = "none";
        document.querySelector(".next-page").style.display = "block";
    };

    const envelope = document.getElementById("envelope");
    const letterOverlay = document.getElementById("letterOverlay");
    const backButton = document.getElementById("backButton");

    // Проверяем элементы
    if (!envelope || !letterOverlay || !backButton) {
        console.error("Не найдены элементы!");
        return;
    }

    // Один клик — сразу показываем письмо
    envelope.addEventListener("click", function () {
        letterOverlay.classList.add("active");
    });

    // Возвращаемся к закрытому конверту
    backButton.addEventListener("click", function () {
        letterOverlay.classList.remove("active");
    });

});
