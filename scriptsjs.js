// ===== DỮ LIỆU MẪU =====
const weatherData = {
    "Hà Nội": {
        temperature: 25,
        humidity: 70,
        windSpeed: 5,
        description: "Có mây",
        icon: "☁️"
    },
    "Hồ Chí Minh": {
        temperature: 32,
        humidity: 75,
        windSpeed: 7,
        description: "Nắng",
        icon: "☀️"
    },
    "Đà Nẵng": {
        temperature: 28,
        humidity: 82,
        windSpeed: 12,
        description: "Mưa rào",
        icon: "🌧️"
    }
};

const cityInput = document.getElementById("cityInput");
const checkBtn = document.getElementById("checkBtn");
const weatherResult = document.getElementById("weatherResult");

checkBtn.addEventListener("click", function () {

    const cityName = cityInput.value.trim();

    if (!cityName) {
        weatherResult.innerHTML = `<div class="alert alert-warning">Vui lòng nhập tên thành phố.</div>`;
        return;
    }

    const data = weatherData[cityName];

    if (data) {
        weatherResult.innerHTML = `
            <div class="card p-3">
                <h4>${data.icon} ${cityName}</h4>
                <p><strong>Nhiệt độ:</strong> ${data.temperature}°C</p>
                <p><strong>Độ ẩm:</strong> ${data.humidity}%</p>
                <p><strong>Tốc độ gió:</strong> ${data.windSpeed} km/h</p>
                <p><strong>Mô tả:</strong> ${data.description}</p>
            </div>
        `;
    } else {
        weatherResult.innerHTML = `
            <div class="alert alert-danger">
                Không tìm thấy thông tin thời tiết cho "${cityName}"
            </div>
        `;
    }

});