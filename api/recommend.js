const crops = [
    { name: "Rice", nameKn: "ಅಕ್ಕಿ", description: "A water-loving grain suited to warm, humid fields.", descriptionKn: "ಬೆಚ್ಚಗಿನ, ತೇವಾಂಶಯುಕ್ತ ಹೊಲಗಳಿಗೆ ಸೂಕ್ತವಾದ ನೀರುಪ್ರಿಯ ಧಾನ್ಯ.", season: "Warm season", seasonKn: "ಬೆಚ್ಚಗಿನ ಋತು", ranges: [[60, 100], [35, 60], [35, 60], [20, 30], [75, 95], [5.5, 7.5], [150, 300]] },
    { name: "Maize", nameKn: "ಜೋಳ", description: "A versatile cereal that grows well in warm, moderately moist conditions.", descriptionKn: "ಬೆಚ್ಚಗಿನ ಮತ್ತು ಮಧ್ಯಮ ತೇವಾಂಶದ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಬೆಳೆಯುವ ಧಾನ್ಯ.", season: "Warm season", seasonKn: "ಬೆಚ್ಚಗಿನ ಋತು", ranges: [[60, 100], [35, 60], [15, 30], [18, 30], [50, 80], [5.5, 7.5], [50, 100]] },
    { name: "Chickpea", nameKn: "ಕಡಲೆ", description: "A hardy pulse that generally prefers drier weather and well-drained soil.", descriptionKn: "ಒಣ ಹವಾಮಾನ ಮತ್ತು ಉತ್ತಮ ನೀರು ಬಸಿಯುವ ಮಣ್ಣನ್ನು ಇಷ್ಟಪಡುವ ಕಾಳು ಬೆಳೆ.", season: "Cool season", seasonKn: "ತಂಪು ಋತು", ranges: [[20, 50], [40, 80], [15, 35], [18, 30], [15, 50], [6, 8], [30, 80]] },
    { name: "Kidney bean", nameKn: "ರಾಜ್ಮಾ", description: "A nutritious legume for mild temperatures and evenly moist soil.", descriptionKn: "ಮಧ್ಯಮ ಉಷ್ಣತೆ ಮತ್ತು ಸಮತೋಲನ ತೇವಾಂಶದ ಮಣ್ಣಿಗೆ ಸೂಕ್ತವಾದ ಪೌಷ್ಟಿಕ ಕಾಳು.", season: "Warm season", seasonKn: "ಬೆಚ್ಚಗಿನ ಋತು", ranges: [[20, 60], [40, 80], [15, 40], [18, 28], [50, 80], [6, 7.5], [60, 150]] },
    { name: "Cotton", nameKn: "ಹತ್ತಿ", description: "A fiber crop that favors warm weather and a long growing season.", descriptionKn: "ಬೆಚ್ಚಗಿನ ಹವಾಮಾನ ಮತ್ತು ದೀರ್ಘ ಬೆಳವಣಿಗೆ ಅವಧಿಯನ್ನು ಇಷ್ಟಪಡುವ ನಾರು ಬೆಳೆ.", season: "Warm season", seasonKn: "ಬೆಚ್ಚಗಿನ ಋತು", ranges: [[80, 140], [35, 60], [15, 35], [22, 35], [40, 70], [5.5, 8], [50, 120]] },
    { name: "Banana", nameKn: "ಬಾಳೆಹಣ್ಣು", description: "A tropical fruit crop best suited to warm, humid growing conditions.", descriptionKn: "ಬೆಚ್ಚಗಿನ, ತೇವಾಂಶಯುಕ್ತ ಪರಿಸ್ಥಿತಿಗೆ ಸೂಕ್ತವಾದ ಉಷ್ಣವಲಯದ ಹಣ್ಣಿನ ಬೆಳೆ.", season: "Tropical", seasonKn: "ಉಷ್ಣವಲಯ", ranges: [[80, 120], [60, 100], [40, 80], [25, 35], [70, 90], [5.5, 7.5], [100, 250]] },
    { name: "Coffee", nameKn: "ಕಾಫಿ", description: "A perennial crop suited to mild temperatures and acidic soil.", descriptionKn: "ಮಧ್ಯಮ ಉಷ್ಣತೆ ಮತ್ತು ಆಮ್ಲೀಯ ಮಣ್ಣಿಗೆ ಸೂಕ್ತವಾದ ಬಹುವಾರ್ಷಿಕ ಬೆಳೆ.", season: "Perennial", seasonKn: "ಬಹುವಾರ್ಷಿಕ", ranges: [[80, 120], [15, 35], [25, 45], [18, 28], [50, 80], [5, 6.5], [150, 250]] },
    { name: "Lentil", nameKn: "ಮಸೂರ", description: "A cool-season pulse that can perform well with modest rainfall.", descriptionKn: "ಕಡಿಮೆ ಮಳೆಯಲ್ಲಿಯೂ ಬೆಳೆಯಬಲ್ಲ ತಂಪು ಋತುವಿನ ಕಾಳು ಬೆಳೆ.", season: "Cool season", seasonKn: "ತಂಪು ಋತು", ranges: [[10, 40], [30, 60], [15, 35], [10, 25], [30, 60], [6, 8], [20, 60]] },
    { name: "Wheat", nameKn: "ಗೋಧಿ", description: "A widely grown cereal that prefers cooler temperatures while establishing.", descriptionKn: "ಬೆಳೆ ಸ್ಥಾಪನೆಯ ಹಂತದಲ್ಲಿ ತಂಪಾದ ಉಷ್ಣತೆಯನ್ನು ಇಷ್ಟಪಡುವ ಸಾಮಾನ್ಯ ಧಾನ್ಯ.", season: "Cool season", seasonKn: "ತಂಪು ಋತು", ranges: [[60, 100], [30, 60], [20, 45], [12, 25], [30, 60], [6, 7.5], [30, 100]] }
];

const calendar = [
    { stage: "beforeSowing", period: "Field preparation", periodKn: "ಹೊಲ ಸಿದ್ಧತೆ", task: "Prepare the field and confirm the local sowing window for your variety.", taskKn: "ಹೊಲ ಸಿದ್ಧಪಡಿಸಿ; ನಿಮ್ಮ ತಳಿಗೆ ಸ್ಥಳೀಯ ಬಿತ್ತನೆ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ." },
    { stage: "establishment", period: "Early season", periodKn: "ಆರಂಭಿಕ ಋತು", task: "Use healthy seed and follow locally recommended spacing; keep the seedbed evenly moist.", taskKn: "ಆರೋಗ್ಯಕರ ಬೀಜ ಬಳಸಿ, ಸ್ಥಳೀಯ ಅಂತರದ ಸಲಹೆ ಪಾಲಿಸಿ; ಬೀಜದ ಮಣ್ಣಿನಲ್ಲಿ ಸಮತೋಲನ ತೇವಾಂಶ ಇರಲಿ." },
    { stage: "growth", period: "Vegetative phase", periodKn: "ಸಸ್ಯ ಬೆಳವಣಿಗೆ ಹಂತ", task: "Check soil moisture, control weeds early, and inspect plants regularly for pests.", taskKn: "ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ, ಕಳೆಗಳನ್ನು ಆರಂಭದಲ್ಲೇ ನಿಯಂತ್ರಿಸಿ ಮತ್ತು ಕೀಟಗಳಿಗಾಗಿ ಗಿಡಗಳನ್ನು ಗಮನಿಸಿ." },
    { stage: "maturity", period: "Near maturity", periodKn: "ಪಕ್ವತೆಗೆ ಸಮೀಪ", task: "Avoid water stress during flowering and harvest when the crop reaches local maturity signs.", taskKn: "ಹೂಬಿಡುವಾಗ ನೀರಿನ ಒತ್ತಡ ತಪ್ಪಿಸಿ; ಸ್ಥಳೀಯ ಪಕ್ವತೆಯ ಲಕ್ಷಣ ಬಂದಾಗ ಕೊಯ್ಲು ಮಾಡಿ." }
];

const fields = [
    ["nitrogen", 0, 200],
    ["phosphorus", 0, 200],
    ["potassium", 0, 200],
    ["temperature", -10, 60],
    ["humidity", 0, 100],
    ["ph", 0, 14],
    ["rainfall", 0, 500]
];

function score(value, [minimum, maximum]) {
    const distance = value < minimum ? minimum - value : value > maximum ? value - maximum : 0;
    const tolerance = Math.max((maximum - minimum) * 0.75, 1);
    return Math.max(0, 100 - distance / tolerance * 100);
}

function readForm(body) {
    if (typeof body === "string" || Buffer.isBuffer(body)) {
        return Object.fromEntries(new URLSearchParams(body.toString()));
    }
    return body && typeof body === "object" ? body : {};
}

class InputError extends Error {}

module.exports = (req, res) => {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Use POST to request crop recommendations." });
    }

    try {
        const form = readForm(req.body);
        const values = fields.map(([name, minimum, maximum]) => {
            const rawValue = form[name];
            if (rawValue === undefined || rawValue === null || String(rawValue).trim() === "") {
                throw new InputError(`Please enter a value for ${name}.`);
            }
            const value = Number(rawValue);
            if (!Number.isFinite(value)) {
                throw new InputError(`Please enter a valid number for ${name}.`);
            }
            if (value < minimum || value > maximum) {
                throw new InputError(`${name} must be between ${minimum} and ${maximum}.`);
            }
            return value;
        });

        const results = crops.map((crop) => {
            const cropScore = crop.ranges.reduce((total, range, index) => total + score(values[index], range), 0) / crop.ranges.length;
            const weatherScore = [3, 4, 6].reduce((total, index) => total + score(values[index], crop.ranges[index]), 0) / 3;
            return {
                crop,
                score: Math.round(cropScore),
                weatherScore: Math.round(weatherScore)
            };
        }).sort((a, b) => b.score - a.score);

        const bestMatch = results[0];
        const rainfall = values[6] < 50 ? "dry" : values[6] > 250 ? "wet" : "balanced";
        const waterAdvice = values[6] < 50 ? "dry"
            : values[6] > 250 ? "wet" : values[4] > 85 ? "humid" : "balanced";
        const soilIssues = [];
        const addRangeIssue = (value, minimum, maximum, belowCode, aboveCode) => {
            if (value < minimum) soilIssues.push(belowCode);
            else if (value > maximum) soilIssues.push(aboveCode);
        };
        addRangeIssue(values[0], 40, 100, "lowNitrogen", "highNitrogen");
        addRangeIssue(values[1], 20, 60, "lowPhosphorus", "highPhosphorus");
        addRangeIssue(values[2], 20, 60, "lowPotassium", "highPotassium");
        if (values[5] < 5.5) soilIssues.push("acidicSoil");
        else if (values[5] > 7.5) soilIssues.push("alkalineSoil");

        return res.status(200).json({
            recommendations: results.slice(0, 3).map(({ crop, score: cropScore, weatherScore }) => ({
                name: crop.name,
                nameKn: crop.nameKn,
                season: crop.season,
                seasonKn: crop.seasonKn,
                description: crop.description,
                descriptionKn: crop.descriptionKn,
                score: cropScore,
                weatherScore
            })),
            weather: {
                fit: bestMatch.weatherScore >= 70 ? "strong" : bestMatch.weatherScore >= 45 ? "moderate" : "limited",
                rainfall
            },
            soil: { status: soilIssues.length ? "attention" : "balanced", issues: soilIssues },
            water: { advice: waterAdvice },
            calendar,
            note: "Recommendations are a starting point. Check local forecasts, soil tests, water availability, and advice from your agricultural extension office before planting."
        });
    } catch (error) {
        if (!(error instanceof InputError)) throw error;
        return res.status(400).json({ error: error.message });
    }
};
