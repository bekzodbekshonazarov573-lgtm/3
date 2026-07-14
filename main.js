function convertTemperature() {
    const celsiusInput = document.getElementById('celsius').value;
    const resultElement = document.getElementById('fahrenheitResult');

    if (celsiusInput.trim() === '') {
        resultElement.innerText = '?';
        return;
    }

    // "30C" ichidan faqat "30" raqamini ajratib olish (harflarni o'chirib tashlaydi)
    const celsius = parseFloat(celsiusInput);

    // Agar kiritilgan qiymat raqam bo'lmasa (masalan, shunchaki harf yozilgan bo'lsa)
    if (isNaN(celsius)) {
        resultElement.innerText = '?';
        return;
    }

    // Formula: (M°C * 9/5) + 32
    const fahrenheit = (celsius * 9 / 5) + 32;

    // Natijani chiqarish
    resultElement.innerText = fahrenheit;
}


function checkRunningDecision() {
    const tempInput = document.getElementById('weatherTemp').value;
    const isRaining = document.getElementById('isRaining').checked;
    const isGymOpen = document.getElementById('isGymOpen').checked;
    const decisionDisplay = document.getElementById('decisionResult');

    // Agar harorat kiritilmagan bo'lsa boshlang'ich holatda tursin
    if (tempInput === '') {
        decisionDisplay.innerText = "HA / YO'Q";
        decisionDisplay.className = "decision-display";
        return;
    }

    const temp = parseFloat(tempInput);
    let goRunning = false;

    // Shartlar zanjiri (Mantiqiy qoidalar):
    if (temp < 5) {
        // Havo 5 dan past bo'lsa, zal ochiq bo'lsa ham chiqmaymiz
        goRunning = false;
    } else if (isRaining) {
        // Yomg'ir yog'ayotgan bo'lsa, faqat zal ochiq bo'lsagina chiqamiz
        if (isGymOpen) {
            goRunning = true;
        } else {
            goRunning = false;
        }
    } else if (temp >= 5 && temp <= 30) {
        // Havo ochiq va harorat 5 va 30 orasida bo'lsa chiqamiz
        goRunning = true;
    } else {
        // Boshqa har qanday holatda (masalan harorat 30 dan yuqori bo'lsa)
        goRunning = false;
    }

    // Natijani ekranga chiqarish va ranglarni o'zgartirish
    if (goRunning) {
        decisionDisplay.innerText = "HA";
        decisionDisplay.className = "decision-display text-success";
    } else {
        decisionDisplay.innerText = "YO'Q";
        decisionDisplay.className = "decision-display text-danger";
    }
}