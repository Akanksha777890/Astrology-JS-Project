// Select the form and result container
const form = document.querySelector('form');
const resultDiv = document.querySelector('.result');

// Function to determine the Zodiac sign based on day and month
function getZodiacSign(day, month) {
    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries ♈";
    if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus ♉";
    if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini ♊";
    if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer ♋";
    if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo ♌";
    if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo ♍";
    if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra ♎";
    if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio ♏";
    if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius ♐";
    if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "Capricorn ♑";
    if ((month == 1 | day >= 20) || (month == 2 && day <= 18)) return "Aquarius ♒";
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces ♓";
    return "Unknown";
}

// Array of fun insight messages
const insights = [
    "A wonderful surprise is heading your way today! Keep an open mind.",
    "Your creativity is at an all-time high. Great time to start a new project!",
    "Patience will be your greatest superpower today. Trust the journey.",
    "A meaningful connection with an old friend is just around the corner.",
    "Focus on your goals—your hard work is about to pay off in a big way!"
];

// Listen for form submission
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the page from reloading

    // Get input values
    const firstName = document.getElementById('FirstName').value.trim();
    const surname = document.getElementById('SurName').value.trim();
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);

    // Simple validation
    if (!firstName || !day || !month) {
        resultDiv.style.color = "#ff6b6b";
        resultDiv.textContent = "Please fill in your name, day, and month!";
        return;
    }

    // Get zodiac sign
    const zodiac = getZodiacSign(day, month);

    // Pick a random insight message
    const randomInsight = insights[Math.floor(Math.random() * insights.length)];

    // Display the result
    resultDiv.style.color = "#ffffff";
    resultDiv.style.padding = "8px";
    resultDiv.style.fontSize = "14px";
    resultDiv.innerHTML = `<strong>Hello ${firstName} ${surname}!</strong> Your sign is <strong>${zodiac}</strong>. <br><em>"${randomInsight}"</em>`;
});