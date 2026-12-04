const form = document.querySelector("#crop-form");
const resultsCard = document.querySelector("#results-card");
const resultsContent = document.querySelector("#results-content");
const errorMessage = document.querySelector("#form-error");
const submitButton = form.querySelector("button[type='submit']");
const reportDate = document.querySelector("#report-date");
const languageSelect = document.querySelector("#language-select");

const translations = {
    en: {
        navGuide: "Crop guide",
        navHow: "How it works",
        languageLabel: "Language",
        topCta: "Get recommendations",
        heroEyebrow: "A smarter start to every season",
        heroLineOne: "Good soil.",
        heroLineTwo: "Great things grow.",
        heroDescription: "A little insight goes a long way. Match your field's conditions with crops that have the potential to thrive.",
        heroLink: "Find your crop",
        artCaption: "Rooted in your",
        artCaptionStrong: "field conditions",
        sectionEyebrow: "YOUR PERSONAL CROP GUIDE",
        sectionTitle: "Let's find your",
        sectionTitleAccent: "best fit.",
        sectionDescription: "Share what you know about your soil and climate. We'll take it from there.",
        stepBadge: "FIELD DETAILS",
        formTitle: "Your field snapshot",
        formDescription: "Enter your latest soil and weather readings.",
        soilNutrients: "Soil nutrients",
        nitrogen: "Nitrogen (N)",
        phosphorus: "Phosphorus (P)",
        potassium: "Potassium (K)",
        weatherSoil: "Weather & soil",
        currentAverages: "current averages",
        temperature: "Temperature",
        humidity: "Humidity",
        soilPh: "Soil pH",
        rainfall: "Seasonal rainfall estimate",
        formHint: "Not sure? Use values from a recent soil test.",
        submitButton: "Find my crops",
        findingMatches: "Finding matches...",
        reportKicker: "YOUR FIELD REPORT",
        emptyTitle: "Your next season starts with a good match.",
        emptyDescription: "Fill in your field snapshot and we'll suggest crops suited to your conditions.",
        emptySoil: "✳ Soil-aware",
        emptyClimate: "✳ Climate-matched",
        resultsFootnote: "A helpful guide, grown from your data.",
        howEyebrow: "SIMPLE BY NATURE",
        howTitle: "Three steps to a",
        howTitleAccent: "stronger start.",
        howOneTitle: "Know your field",
        howOneText: "Gather a few soil and weather readings from your farm.",
        howTwoTitle: "Find your match",
        howTwoText: "Our guide compares your conditions against crop ranges.",
        howThreeTitle: "Plan with confidence",
        howThreeText: "Explore your top matches and use local advice to plan next.",
        footerLine: "Thoughtful growing starts right here.",
        footerNote: "Made for the people who grow our food.",
        cropMatches: "Top crop matches",
        fieldSnapshot: "Based on your field snapshot",
        goodFits: "GOOD FITS",
        weatherTitle: "Weather-based fit",
        weatherStrong: "Strong weather fit",
        weatherModerate: "Moderate weather fit",
        weatherLimited: "Weather may limit this match",
        weatherHelp: "Fit uses the temperature, humidity and rainfall you entered; it is not a live forecast.",
        rainfallDry: "Rainfall estimate is low.",
        rainfallBalanced: "Rainfall estimate is in the guide's middle range.",
        rainfallWet: "Rainfall estimate is high.",
        soilTitle: "Soil health check",
        soilBalanced: "N, P, K and pH are within this guide's screening ranges.",
        soilAttention: "Some readings are outside this guide's screening ranges:",
        soilDisclaimer: "This is a simple screening guide, not a laboratory soil diagnosis.",
        lowNitrogen: "Nitrogen may be low",
        highNitrogen: "Nitrogen may be high",
        lowPhosphorus: "Phosphorus may be low",
        highPhosphorus: "Phosphorus may be high",
        lowPotassium: "Potassium may be low",
        highPotassium: "Potassium may be high",
        acidicSoil: "Soil may be too acidic",
        alkalineSoil: "Soil may be too alkaline",
        waterTitle: "Water management",
        waterDry: "Check soil moisture before irrigating; use mulch and efficient irrigation to conserve water.",
        waterWet: "Check field drainage and avoid irrigation until soil moisture indicates it is needed.",
        waterHumid: "Humidity is high. Avoid unnecessary overhead watering and watch for signs of fungal disease.",
        waterBalanced: "Use soil moisture—not a fixed schedule—to guide irrigation; water near roots where possible.",
        calendarTitle: "Example crop calendar",
        calendarCrop: "Suggested crop",
        calendarDisclaimer: "Stage timing varies by crop variety, location and season. Confirm dates with local agricultural advice.",
        stageBeforeSowing: "Before sowing",
        stageEstablishment: "Establishment",
        stageGrowth: "Active growth",
        stageMaturity: "Flowering and harvest",
        noteLabel: "A note from Fieldwise:",
        recommendationNote: "Recommendations are a starting point. Check local forecasts, soil tests, water availability, and advice from your agricultural extension office before planting.",
        downloadPdf: "Download PDF report",
        pdfReady: "PDF report downloaded.",
        reportTitle: "Fieldwise crop report",
        reportDate: "Report date",
        fieldReadings: "Field readings",
        temperatureUnit: "Temperature",
        humidityUnit: "Humidity",
        rainfallUnit: "Seasonal rainfall",
        recommendations: "Crop recommendations",
        suitability: "Suitability",
        weatherFit: "Weather fit",
        reportWeather: "Weather guidance",
        reportSoil: "Soil health screening",
        reportWater: "Water guidance",
        reportCalendar: "Crop calendar",
        reportDisclaimer: "Educational guidance only. Verify soil results and crop timing with local agricultural experts."
    },
    kn: {
        navGuide: "ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ",
        navHow: "ಕಾರ್ಯವಿಧಾನ",
        languageLabel: "ಭಾಷೆ",
        topCta: "ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ",
        heroEyebrow: "ಪ್ರತಿ ಋತುವಿಗೂ ಉತ್ತಮ ಆರಂಭ",
        heroLineOne: "ಉತ್ತಮ ಮಣ್ಣು.",
        heroLineTwo: "ಸಮೃದ್ಧ ಬೆಳೆ ಬೆಳೆಯಲಿ.",
        heroDescription: "ನಿಮ್ಮ ಹೊಲದ ಪರಿಸ್ಥಿತಿಗೆ ಹೊಂದುವ ಬೆಳೆಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಇಲ್ಲಿನ ಮಾಹಿತಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
        heroLink: "ನಿಮ್ಮ ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ",
        artCaption: "ನಿಮ್ಮ ಹೊಲದ",
        artCaptionStrong: "ಪರಿಸ್ಥಿತಿಯ ಆಧಾರದಲ್ಲಿ",
        sectionEyebrow: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿ",
        sectionTitle: "ನಿಮಗೆ ಸೂಕ್ತವಾದ",
        sectionTitleAccent: "ಬೆಳೆ ಕಂಡುಕೊಳ್ಳಿ.",
        sectionDescription: "ನಿಮ್ಮ ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನದ ಮಾಹಿತಿ ನೀಡಿ. ಮುಂದಿನ ಸಲಹೆಯನ್ನು ನಾವು ನೀಡುತ್ತೇವೆ.",
        stepBadge: "ಹೊಲದ ವಿವರಗಳು",
        formTitle: "ನಿಮ್ಮ ಹೊಲದ ಮಾಹಿತಿ",
        formDescription: "ಇತ್ತೀಚಿನ ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನದ ಅಳತೆಗಳನ್ನು ನಮೂದಿಸಿ.",
        soilNutrients: "ಮಣ್ಣಿನ ಪೋಷಕಾಂಶಗಳು",
        nitrogen: "ಸಾರಜನಕ (N)",
        phosphorus: "ರಂಜಕ (P)",
        potassium: "ಪೊಟ್ಯಾಸಿಯಂ (K)",
        weatherSoil: "ಹವಾಮಾನ ಮತ್ತು ಮಣ್ಣು",
        currentAverages: "ಪ್ರಸ್ತುತ ಸರಾಸರಿ",
        temperature: "ಉಷ್ಣತೆ",
        humidity: "ಆರ್ದ್ರತೆ",
        soilPh: "ಮಣ್ಣಿನ pH",
        rainfall: "ಋತುಮಾನದ ಅಂದಾಜು ಮಳೆ",
        formHint: "ಖಚಿತವಿಲ್ಲವೇ? ಇತ್ತೀಚಿನ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯ ಮೌಲ್ಯ ಬಳಸಿ.",
        submitButton: "ನನ್ನ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ",
        findingMatches: "ಹೊಂದಾಣಿಕೆ ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
        reportKicker: "ನಿಮ್ಮ ಹೊಲದ ವರದಿ",
        emptyTitle: "ಮುಂದಿನ ಋತುವಿಗೆ ಸೂಕ್ತ ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ.",
        emptyDescription: "ನಿಮ್ಮ ಹೊಲದ ವಿವರಗಳನ್ನು ನೀಡಿ; ಸೂಕ್ತ ಬೆಳೆಗಳನ್ನು ಸೂಚಿಸುತ್ತೇವೆ.",
        emptySoil: "✳ ಮಣ್ಣಿನ ಆಧಾರಿತ",
        emptyClimate: "✳ ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ",
        resultsFootnote: "ನಿಮ್ಮ ಮಾಹಿತಿಯ ಆಧಾರದ ಉಪಯುಕ್ತ ಮಾರ್ಗದರ್ಶಿ.",
        howEyebrow: "ಸರಳ ವಿಧಾನ",
        howTitle: "ಉತ್ತಮ ಆರಂಭಕ್ಕೆ",
        howTitleAccent: "ಮೂರು ಹಂತಗಳು.",
        howOneTitle: "ನಿಮ್ಮ ಹೊಲ ತಿಳಿಯಿರಿ",
        howOneText: "ನಿಮ್ಮ ಹೊಲದ ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನದ ಅಳತೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ.",
        howTwoTitle: "ಸೂಕ್ತ ಬೆಳೆ ಹುಡುಕಿ",
        howTwoText: "ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ಬೆಳೆಗಳ ಅಗತ್ಯಗಳೊಂದಿಗೆ ಹೋಲಿಸುತ್ತೇವೆ.",
        howThreeTitle: "ಯೋಜನೆಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ",
        howThreeText: "ಹೊಂದಾಣಿಕೆಯ ಬೆಳೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಸ್ಥಳೀಯ ಸಲಹೆಯೊಂದಿಗೆ ಯೋಜಿಸಿ.",
        footerLine: "ಚಿಂತನಶೀಲ ಕೃಷಿಗೆ ಉತ್ತಮ ಆರಂಭ ಇಲ್ಲಿಂದ.",
        footerNote: "ನಮ್ಮ ಆಹಾರ ಬೆಳೆಸುವ ರೈತರಿಗಾಗಿ.",
        cropMatches: "ಸೂಕ್ತ ಬೆಳೆಗಳು",
        fieldSnapshot: "ನಿಮ್ಮ ಹೊಲದ ಮಾಹಿತಿಯ ಆಧಾರದಲ್ಲಿ",
        goodFits: "ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ",
        weatherTitle: "ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ",
        weatherStrong: "ಹವಾಮಾನಕ್ಕೆ ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ",
        weatherModerate: "ಹವಾಮಾನಕ್ಕೆ ಮಧ್ಯಮ ಹೊಂದಾಣಿಕೆ",
        weatherLimited: "ಹವಾಮಾನವು ಈ ಹೊಂದಾಣಿಕೆಗೆ ಮಿತಿ ತರಬಹುದು",
        weatherHelp: "ನೀವು ನಮೂದಿಸಿದ ಉಷ್ಣತೆ, ಆರ್ದ್ರತೆ ಮತ್ತು ಮಳೆಯ ಆಧಾರದ ಅಂದಾಜು; ಇದು ನೈಜ-ಸಮಯದ ಮುನ್ಸೂಚನೆ ಅಲ್ಲ.",
        rainfallDry: "ಮಳೆಯ ಅಂದಾಜು ಕಡಿಮೆ ಇದೆ.",
        rainfallBalanced: "ಮಳೆಯ ಅಂದಾಜು ಮಾರ್ಗದರ್ಶಿಯ ಮಧ್ಯಮ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.",
        rainfallWet: "ಮಳೆಯ ಅಂದಾಜು ಹೆಚ್ಚಾಗಿದೆ.",
        soilTitle: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಪರಿಶೀಲನೆ",
        soilBalanced: "N, P, K ಮತ್ತು pH ಈ ಮಾರ್ಗದರ್ಶಿಯ ಪರಿಶೀಲನಾ ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ.",
        soilAttention: "ಕೆಲವು ಮೌಲ್ಯಗಳು ಪರಿಶೀಲನಾ ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿವೆ:",
        soilDisclaimer: "ಇದು ಸರಳ ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆ ಮಾತ್ರ; ಪ್ರಯೋಗಾಲಯದ ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ ಅಲ್ಲ.",
        lowNitrogen: "ಸಾರಜನಕ ಕಡಿಮೆ ಇರಬಹುದು",
        highNitrogen: "ಸಾರಜನಕ ಹೆಚ್ಚು ಇರಬಹುದು",
        lowPhosphorus: "ರಂಜಕ ಕಡಿಮೆ ಇರಬಹುದು",
        highPhosphorus: "ರಂಜಕ ಹೆಚ್ಚು ಇರಬಹುದು",
        lowPotassium: "ಪೊಟ್ಯಾಸಿಯಂ ಕಡಿಮೆ ಇರಬಹುದು",
        highPotassium: "ಪೊಟ್ಯಾಸಿಯಂ ಹೆಚ್ಚು ಇರಬಹುದು",
        acidicSoil: "ಮಣ್ಣು ಹೆಚ್ಚು ಆಮ್ಲೀಯವಾಗಿರಬಹುದು",
        alkalineSoil: "ಮಣ್ಣು ಹೆಚ್ಚು ಕ್ಷಾರೀಯವಾಗಿರಬಹುದು",
        waterTitle: "ನೀರಿನ ನಿರ್ವಹಣೆ",
        waterDry: "ನೀರುಣಿಸುವ ಮೊದಲು ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ; ನೀರು ಉಳಿಸಲು ಮಲ್ಚ್ ಮತ್ತು ಸಮರ್ಥ ನೀರಾವರಿ ಬಳಸಿ.",
        waterWet: "ಹೊಲದ ನೀರು ಬಸಿಯುವಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ; ಮಣ್ಣಿಗೆ ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ನೀರುಣಿಸಿ.",
        waterHumid: "ಆರ್ದ್ರತೆ ಹೆಚ್ಚಿದೆ. ಅನಗತ್ಯ ಮೇಲಿನಿಂದ ನೀರುಣಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ; ಶಿಲೀಂಧ್ರ ಲಕ್ಷಣ ಗಮನಿಸಿ.",
        waterBalanced: "ನಿಗದಿತ ವೇಳಾಪಟ್ಟಿಗಿಂತ ಮಣ್ಣಿನ ತೇವಾಂಶ ನೋಡಿ ನೀರುಣಿಸಿ; ಸಾಧ್ಯವಾದರೆ ಬೇರುಗಳ ಬಳಿ ನೀರು ನೀಡಿ.",
        calendarTitle: "ಉದಾಹರಣೆಯ ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್",
        calendarCrop: "ಸೂಚಿತ ಬೆಳೆ",
        calendarDisclaimer: "ಹಂತಗಳ ಸಮಯವು ತಳಿ, ಸ್ಥಳ ಮತ್ತು ಋತುವಿನಂತೆ ಬದಲಾಗುತ್ತದೆ. ಸ್ಥಳೀಯ ಕೃಷಿ ಸಲಹೆಯೊಂದಿಗೆ ದಿನಾಂಕ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
        stageBeforeSowing: "ಬಿತ್ತನೆಗೂ ಮುನ್ನ",
        stageEstablishment: "ಸ್ಥಾಪನೆಯ ಹಂತ",
        stageGrowth: "ಸಕ್ರಿಯ ಬೆಳವಣಿಗೆ",
        stageMaturity: "ಹೂಬಿಡುವಿಕೆ ಮತ್ತು ಕೊಯ್ಲು",
        noteLabel: "ಫೀಲ್ಡ್‌ವೈಸ್ ಸಲಹೆ:",
        recommendationNote: "ಈ ಶಿಫಾರಸುಗಳು ಆರಂಭಿಕ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಬಿತ್ತುವ ಮೊದಲು ಸ್ಥಳೀಯ ಮುನ್ಸೂಚನೆ, ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ, ನೀರಿನ ಲಭ್ಯತೆ ಮತ್ತು ಕೃಷಿ ಇಲಾಖೆಯ ಸಲಹೆ ಪರಿಶೀಲಿಸಿ.",
        downloadPdf: "PDF ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        pdfReady: "PDF ವರದಿ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ.",
        reportTitle: "ಫೀಲ್ಡ್‌ವೈಸ್ ಬೆಳೆ ವರದಿ",
        reportDate: "ವರದಿ ದಿನಾಂಕ",
        fieldReadings: "ಹೊಲದ ಅಳತೆಗಳು",
        temperatureUnit: "ಉಷ್ಣತೆ",
        humidityUnit: "ಆರ್ದ್ರತೆ",
        rainfallUnit: "ಋತುಮಾನದ ಮಳೆ",
        recommendations: "ಬೆಳೆ ಶಿಫಾರಸುಗಳು",
        suitability: "ಹೊಂದಾಣಿಕೆ",
        weatherFit: "ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ",
        reportWeather: "ಹವಾಮಾನ ಮಾರ್ಗದರ್ಶನ",
        reportSoil: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಪರಿಶೀಲನೆ",
        reportWater: "ನೀರಿನ ಸಲಹೆ",
        reportCalendar: "ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್",
        reportDisclaimer: "ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಮಣ್ಣಿನ ಫಲಿತಾಂಶ ಮತ್ತು ಬಿತ್ತನೆ ಸಮಯವನ್ನು ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."
    }
};

let currentLanguage = "en";
let latestResult = null;
let latestValues = null;

function translate(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

function updateReportDate() {
    const locale = currentLanguage === "kn" ? "kn-IN" : undefined;
    reportDate.textContent = new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric"
    }).format(new Date());
}

function setLanguage(language) {
    currentLanguage = language === "kn" ? "kn" : "en";
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    languageSelect.setAttribute("aria-label", translate("languageLabel"));
    updateReportDate();
    if (latestResult) {
        resultsContent.innerHTML = renderRecommendations(latestResult);
    }
}

languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
setLanguage(languageSelect.value);

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorMessage.hidden = true;
    resultsCard.setAttribute("aria-busy", "true");
    submitButton.disabled = true;
    submitButton.querySelector(".submit-label").textContent = translate("findingMatches");

    try {
        const response = await fetch("/api/recommend", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(new FormData(form))
        });
        const contentType = response.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
            throw new Error("Crop recommendations are unavailable. Please try again later.");
        }
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || "We couldn't check these values. Please try again.");
        }
        latestResult = data;
        latestValues = Object.fromEntries(new FormData(form).entries());
        resultsContent.innerHTML = renderRecommendations(data);
    } catch (error) {
        errorMessage.textContent = error.message || "Unable to reach the crop guide. Check that the Java server is running and try again.";
        errorMessage.hidden = false;
    } finally {
        resultsCard.setAttribute("aria-busy", "false");
        submitButton.disabled = false;
        submitButton.querySelector(".submit-label").textContent = translate("submitButton");
    }
});

resultsContent.addEventListener("click", (event) => {
    if (event.target.closest("#download-report") && latestResult && latestValues) {
        downloadReport(latestResult, latestValues);
    }
});

function renderRecommendations(data) {
    const cropCards = data.recommendations.map((crop, index) => {
        const name = currentLanguage === "kn" ? crop.nameKn : crop.name;
        const description = currentLanguage === "kn" ? crop.descriptionKn : crop.description;
        const season = currentLanguage === "kn" ? crop.seasonKn : crop.season;
        return `
        <article class="crop-result">
            <div class="crop-row">
                <span class="crop-rank">${String(index + 1).padStart(2, "0")}</span>
                <div class="crop-main">
                    <h4>${escapeHtml(name)}</h4>
                    <p>${escapeHtml(description)}</p>
                </div>
                <div class="crop-score">${crop.score}%<small>${escapeHtml(season)}</small></div>
            </div>
            <div class="score-track" aria-label="${crop.score}% suitability match"><span class="score-fill" style="width:${crop.score}%"></span></div>
        </article>`;
    }).join("");

    const soilAdvice = data.soil.issues.length
        ? `<p>${escapeHtml(translate("soilAttention"))}</p><ul>${data.soil.issues.map((issue) => `<li>${escapeHtml(translate(issue))}</li>`).join("")}</ul>`
        : `<p>${escapeHtml(translate("soilBalanced"))}</p>`;
    const calendarItems = data.calendar.map((step) => `
        <li class="calendar-step">
            <span class="calendar-marker" aria-hidden="true"></span>
            <div><strong>${escapeHtml(translate(`stage${capitalize(step.stage)}`))}</strong>
                <span class="calendar-period">${escapeHtml(currentLanguage === "kn" ? step.periodKn : step.period)}</span>
                <p>${escapeHtml(currentLanguage === "kn" ? step.taskKn : step.task)}</p>
            </div>
        </li>`).join("");
    const weatherLabel = data.weather.fit === "strong" ? translate("weatherStrong")
        : data.weather.fit === "moderate" ? translate("weatherModerate") : translate("weatherLimited");
    const rainfallLabel = translate(data.weather.rainfall === "dry" ? "rainfallDry"
        : data.weather.rainfall === "wet" ? "rainfallWet" : "rainfallBalanced");
    const waterMessage = translate(`water${capitalize(data.water.advice)}`);

    return `<div class="recommendations">
        <div class="recommendations-heading">
            <div><h3>${escapeHtml(translate("cropMatches"))}</h3><p>${escapeHtml(translate("fieldSnapshot"))}</p></div>
            <span class="match-label">${data.recommendations.length} ${escapeHtml(translate("goodFits"))}</span>
        </div>
        ${cropCards}
        <div class="insight-grid">
            <section class="insight-card weather-insight">
                <h3><span aria-hidden="true">☼</span> ${escapeHtml(translate("weatherTitle"))}</h3>
                <strong class="insight-status">${escapeHtml(weatherLabel)} · ${data.recommendations[0].weatherScore}%</strong>
                <p>${escapeHtml(rainfallLabel)} ${escapeHtml(translate("weatherHelp"))}</p>
            </section>
            <section class="insight-card soil-insight">
                <h3><span aria-hidden="true">⌁</span> ${escapeHtml(translate("soilTitle"))}</h3>
                ${soilAdvice}
                <small>${escapeHtml(translate("soilDisclaimer"))}</small>
            </section>
            <section class="insight-card water-insight">
                <h3><span aria-hidden="true">◌</span> ${escapeHtml(translate("waterTitle"))}</h3>
                <p>${escapeHtml(waterMessage)}</p>
            </section>
        </div>
        <section class="calendar-card">
            <div class="calendar-heading"><div><h3>${escapeHtml(translate("calendarTitle"))}</h3><p>${escapeHtml(translate("calendarCrop"))}: ${escapeHtml(currentLanguage === "kn" ? data.recommendations[0].nameKn : data.recommendations[0].name)}</p></div></div>
            <ol class="calendar-list">${calendarItems}</ol>
            <p class="calendar-disclaimer">${escapeHtml(translate("calendarDisclaimer"))}</p>
        </section>
        <p class="recommendation-note"><strong>${escapeHtml(translate("noteLabel"))}</strong> ${escapeHtml(translate("recommendationNote"))}</p>
        <div class="report-actions"><button class="pdf-button" type="button" id="download-report">${escapeHtml(translate("downloadPdf"))} <span aria-hidden="true">↓</span></button></div>
    </div>`;
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function downloadReport(data, values) {
    const canvas = document.createElement("canvas");
    canvas.width = 1000;
    canvas.height = 1414;
    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.textBaseline = "top";
    const fontFamily = '"Nirmala UI", "Noto Sans Kannada", Arial, sans-serif';
    let y = 55;

    context.fillStyle = "#234b36";
    context.font = `700 34px ${fontFamily}`;
    context.fillText(translate("reportTitle"), 58, y);
    y += 52;
    context.fillStyle = "#788078";
    context.font = `18px ${fontFamily}`;
    context.fillText(`${translate("reportDate")}: ${new Intl.DateTimeFormat(currentLanguage === "kn" ? "kn-IN" : undefined).format(new Date())}`, 58, y);
    y += 42;

    y = drawPdfSection(context, translate("fieldReadings"), y, fontFamily);
    const readings = [
        `${translate("nitrogen")}: ${values.nitrogen} mg/kg`,
        `${translate("phosphorus")}: ${values.phosphorus} mg/kg`,
        `${translate("potassium")}: ${values.potassium} mg/kg`,
        `${translate("temperatureUnit")}: ${values.temperature} °C`,
        `${translate("humidityUnit")}: ${values.humidity}%`,
        `${translate("soilPh")}: ${values.ph}`,
        `${translate("rainfallUnit")}: ${values.rainfall} mm`
    ];
    y = drawPdfParagraph(context, readings.join("   •   "), 58, y, 884, 19, fontFamily, "#465248", 16);
    y += 20;

    y = drawPdfSection(context, translate("recommendations"), y, fontFamily);
    data.recommendations.forEach((crop, index) => {
        const name = currentLanguage === "kn" ? crop.nameKn : crop.name;
        const description = currentLanguage === "kn" ? crop.descriptionKn : crop.description;
        const season = currentLanguage === "kn" ? crop.seasonKn : crop.season;
        y = drawPdfParagraph(context, `${index + 1}. ${name} — ${crop.score}% ${translate("suitability")} · ${season}`, 58, y, 884, 22, fontFamily, "#234b36", 18, true);
        y = drawPdfParagraph(context, description, 80, y, 860, 21, fontFamily, "#59645a", 16);
        y += 8;
    });

    y = drawPdfSection(context, translate("reportWeather"), y + 8, fontFamily);
    const weatherStatus = data.weather.fit === "strong" ? translate("weatherStrong")
        : data.weather.fit === "moderate" ? translate("weatherModerate") : translate("weatherLimited");
    const rainfallStatus = translate(data.weather.rainfall === "dry" ? "rainfallDry"
        : data.weather.rainfall === "wet" ? "rainfallWet" : "rainfallBalanced");
    y = drawPdfParagraph(context, `${weatherStatus} (${data.recommendations[0].weatherScore}%). ${rainfallStatus} ${translate("weatherHelp")}`, 58, y, 884, 21, fontFamily, "#465248", 16);

    y = drawPdfSection(context, translate("reportSoil"), y + 10, fontFamily);
    const soilSummary = data.soil.issues.length
        ? `${translate("soilAttention")} ${data.soil.issues.map(translate).join(", ")}`
        : translate("soilBalanced");
    y = drawPdfParagraph(context, `${soilSummary} ${translate("soilDisclaimer")}`, 58, y, 884, 21, fontFamily, "#465248", 16);

    y = drawPdfSection(context, translate("reportWater"), y + 10, fontFamily);
    y = drawPdfParagraph(context, translate(`water${capitalize(data.water.advice)}`), 58, y, 884, 21, fontFamily, "#465248", 16);

    y = drawPdfSection(context, translate("reportCalendar"), y + 10, fontFamily);
    data.calendar.forEach((step) => {
        const period = currentLanguage === "kn" ? step.periodKn : step.period;
        const task = currentLanguage === "kn" ? step.taskKn : step.task;
        y = drawPdfParagraph(context, `${translate(`stage${capitalize(step.stage)}`)} · ${period}: ${task}`, 58, y, 884, 21, fontFamily, "#465248", 16);
    });

    const footerY = Math.min(y + 24, canvas.height - 70);
    context.fillStyle = "#788078";
    context.font = `14px ${fontFamily}`;
    context.fillText(translate("reportDisclaimer"), 58, footerY);

    const pdf = createImagePdf(canvas);
    const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `fieldwise-crop-report-${new Date().toISOString().slice(0, 10)}.pdf`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function drawPdfSection(context, title, y, fontFamily) {
    context.fillStyle = "#234b36";
    context.font = `700 21px ${fontFamily}`;
    context.fillText(title, 58, y);
    return y + 31;
}

function drawPdfParagraph(context, text, x, y, maxWidth, lineHeight, fontFamily, color, fontSize, bold) {
    context.fillStyle = color;
    context.font = `${bold ? "700 " : ""}${fontSize}px ${fontFamily}`;
    const words = String(text).split(/\s+/);
    let line = "";
    words.forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        if (line && context.measureText(candidate).width > maxWidth) {
            context.fillText(line, x, y);
            y += lineHeight;
            line = word;
        } else {
            line = candidate;
        }
    });
    if (line) {
        context.fillText(line, x, y);
        y += lineHeight;
    }
    return y;
}

function createImagePdf(canvas) {
    const imageData = atob(canvas.toDataURL("image/jpeg", 0.9).split(",")[1]);
    const imageBytes = new Uint8Array(imageData.length);
    for (let i = 0; i < imageData.length; i++) {
        imageBytes[i] = imageData.charCodeAt(i);
    }

    const chunks = [];
    let length = 0;
    const offsets = [0];
    const append = (bytes) => {
        chunks.push(bytes);
        length += bytes.length;
    };
    const appendText = (text) => append(new TextEncoder().encode(text));
    const addObject = (number, content) => {
        offsets[number] = length;
        appendText(`${number} 0 obj\n${content}\nendobj\n`);
    };

    appendText("%PDF-1.4\n");
    addObject(1, "<< /Type /Catalog /Pages 2 0 R >>");
    addObject(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    addObject(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
    offsets[4] = length;
    appendText(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`);
    append(imageBytes);
    appendText("\nendstream\nendobj\n");
    const content = "q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ";
    addObject(5, `<< /Length ${new TextEncoder().encode(content).length} >>\nstream\n${content}\nendstream`);

    const xrefOffset = length;
    appendText("xref\n0 6\n0000000000 65535 f \n");
    for (let i = 1; i <= 5; i++) {
        appendText(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }
    appendText(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
    const pdf = new Uint8Array(length);
    let offset = 0;
    chunks.forEach((chunk) => {
        pdf.set(chunk, offset);
        offset += chunk.length;
    });
    return pdf;
}
