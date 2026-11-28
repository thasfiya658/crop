import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;

public class SmartCropServer {
    private static final Path PUBLIC_DIR = Path.of("public").toAbsolutePath().normalize();
    private static final List<Crop> CROPS = List.of(
            new Crop("Rice", "ಅಕ್ಕಿ", "A water-loving grain suited to warm, humid fields.",
                    "ಬೆಚ್ಚಗಿನ, ತೇವಾಂಶಯುಕ್ತ ಹೊಲಗಳಿಗೆ ಸೂಕ್ತವಾದ ನೀರುಪ್ರಿಯ ಧಾನ್ಯ.", "Warm season", "ಬೆಚ್ಚಗಿನ ಋತು",
                    60, 100, 35, 60, 35, 60, 20, 30, 75, 95, 5.5, 7.5, 150, 300),
            new Crop("Maize", "ಜೋಳ", "A versatile cereal that grows well in warm, moderately moist conditions.",
                    "ಬೆಚ್ಚಗಿನ ಮತ್ತು ಮಧ್ಯಮ ತೇವಾಂಶದ ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ ಬೆಳೆಯುವ ಧಾನ್ಯ.", "Warm season", "ಬೆಚ್ಚಗಿನ ಋತು",
                    60, 100, 35, 60, 15, 30, 18, 30, 50, 80, 5.5, 7.5, 50, 100),
            new Crop("Chickpea", "ಕಡಲೆ", "A hardy pulse that generally prefers drier weather and well-drained soil.",
                    "ಒಣ ಹವಾಮಾನ ಮತ್ತು ಉತ್ತಮ ನೀರು ಬಸಿಯುವ ಮಣ್ಣನ್ನು ಇಷ್ಟಪಡುವ ಕಾಳು ಬೆಳೆ.", "Cool season", "ತಂಪು ಋತು",
                    20, 50, 40, 80, 15, 35, 18, 30, 15, 50, 6, 8, 30, 80),
            new Crop("Kidney bean", "ರಾಜ್ಮಾ", "A nutritious legume for mild temperatures and evenly moist soil.",
                    "ಮಧ್ಯಮ ಉಷ್ಣತೆ ಮತ್ತು ಸಮತೋಲನ ತೇವಾಂಶದ ಮಣ್ಣಿಗೆ ಸೂಕ್ತವಾದ ಪೌಷ್ಟಿಕ ಕಾಳು.", "Warm season", "ಬೆಚ್ಚಗಿನ ಋತು",
                    20, 60, 40, 80, 15, 40, 18, 28, 50, 80, 6, 7.5, 60, 150),
            new Crop("Cotton", "ಹತ್ತಿ", "A fiber crop that favors warm weather and a long growing season.",
                    "ಬೆಚ್ಚಗಿನ ಹವಾಮಾನ ಮತ್ತು ದೀರ್ಘ ಬೆಳವಣಿಗೆ ಅವಧಿಯನ್ನು ಇಷ್ಟಪಡುವ ನಾರು ಬೆಳೆ.", "Warm season", "ಬೆಚ್ಚಗಿನ ಋತು",
                    80, 140, 35, 60, 15, 35, 22, 35, 40, 70, 5.5, 8, 50, 120),
            new Crop("Banana", "ಬಾಳೆಹಣ್ಣು", "A tropical fruit crop best suited to warm, humid growing conditions.",
                    "ಬೆಚ್ಚಗಿನ, ತೇವಾಂಶಯುಕ್ತ ಪರಿಸ್ಥಿತಿಗೆ ಸೂಕ್ತವಾದ ಉಷ್ಣವಲಯದ ಹಣ್ಣಿನ ಬೆಳೆ.", "Tropical", "ಉಷ್ಣವಲಯ",
                    80, 120, 60, 100, 40, 80, 25, 35, 70, 90, 5.5, 7.5, 100, 250),
            new Crop("Coffee", "ಕಾಫಿ", "A perennial crop suited to mild temperatures and acidic soil.",
                    "ಮಧ್ಯಮ ಉಷ್ಣತೆ ಮತ್ತು ಆಮ್ಲೀಯ ಮಣ್ಣಿಗೆ ಸೂಕ್ತವಾದ ಬಹುವಾರ್ಷಿಕ ಬೆಳೆ.", "Perennial", "ಬಹುವಾರ್ಷಿಕ",
                    80, 120, 15, 35, 25, 45, 18, 28, 50, 80, 5, 6.5, 150, 250),
            new Crop("Lentil", "ಮಸೂರ", "A cool-season pulse that can perform well with modest rainfall.",
                    "ಕಡಿಮೆ ಮಳೆಯಲ್ಲಿಯೂ ಬೆಳೆಯಬಲ್ಲ ತಂಪು ಋತುವಿನ ಕಾಳು ಬೆಳೆ.", "Cool season", "ತಂಪು ಋತು",
                    10, 40, 30, 60, 15, 35, 10, 25, 30, 60, 6, 8, 20, 60),
            new Crop("Wheat", "ಗೋಧಿ", "A widely grown cereal that prefers cooler temperatures while establishing.",
                    "ಬೆಳೆ ಸ್ಥಾಪನೆಯ ಹಂತದಲ್ಲಿ ತಂಪಾದ ಉಷ್ಣತೆಯನ್ನು ಇಷ್ಟಪಡುವ ಸಾಮಾನ್ಯ ಧಾನ್ಯ.", "Cool season", "ತಂಪು ಋತು",
                    60, 100, 30, 60, 20, 45, 12, 25, 30, 60, 6, 7.5, 30, 100)
    );
    private static final List<CalendarStep> CROP_CALENDAR = List.of(
            new CalendarStep("beforeSowing", "Field preparation", "ಹೊಲ ಸಿದ್ಧತೆ",
                    "Prepare the field and confirm the local sowing window for your variety.",
                    "ಹೊಲ ಸಿದ್ಧಪಡಿಸಿ; ನಿಮ್ಮ ತಳಿಗೆ ಸ್ಥಳೀಯ ಬಿತ್ತನೆ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."),
            new CalendarStep("establishment", "Early season", "ಆರಂಭಿಕ ಋತು",
                    "Use healthy seed and follow locally recommended spacing; keep the seedbed evenly moist.",
                    "ಆರೋಗ್ಯಕರ ಬೀಜ ಬಳಸಿ, ಸ್ಥಳೀಯ ಅಂತರದ ಸಲಹೆ ಪಾಲಿಸಿ; ಬೀಜದ ಮಣ್ಣಿನಲ್ಲಿ ಸಮತೋಲನ ತೇವಾಂಶ ಇರಲಿ."),
            new CalendarStep("growth", "Vegetative phase", "ಸಸ್ಯ ಬೆಳವಣಿಗೆ ಹಂತ",
                    "Check soil moisture, control weeds early, and inspect plants regularly for pests.",
                    "ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ, ಕಳೆಗಳನ್ನು ಆರಂಭದಲ್ಲೇ ನಿಯಂತ್ರಿಸಿ ಮತ್ತು ಕೀಟಗಳಿಗಾಗಿ ಗಿಡಗಳನ್ನು ಗಮನಿಸಿ."),
            new CalendarStep("maturity", "Near maturity", "ಪಕ್ವತೆಗೆ ಸಮೀಪ",
                    "Avoid water stress during flowering and harvest when the crop reaches local maturity signs.",
                    "ಹೂಬಿಡುವಾಗ ನೀರಿನ ಒತ್ತಡ ತಪ್ಪಿಸಿ; ಸ್ಥಳೀಯ ಪಕ್ವತೆಯ ಲಕ್ಷಣ ಬಂದಾಗ ಕೊಯ್ಲು ಮಾಡಿ.")
    );

    public static void main(String[] args) throws IOException {
        int port = args.length > 0 ? Integer.parseInt(args[0]) : 8080;
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.createContext("/", SmartCropServer::handleRequest);
        server.setExecutor(Executors.newFixedThreadPool(4));
        server.start();
        System.out.println("Smart Crop Recommendation System is running at http://localhost:" + port);
    }

    private static void handleRequest(HttpExchange exchange) throws IOException {
        String path = exchange.getRequestURI().getPath();
        if ("/api/recommend".equals(path)) {
            if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, 405, "{\"error\":\"Use POST to request crop recommendations.\"}");
                return;
            }
            recommend(exchange);
            return;
        }

        if (!"GET".equalsIgnoreCase(exchange.getRequestMethod())) {
            sendText(exchange, 405, "Method not allowed", "text/plain; charset=utf-8");
            return;
        }
        String relativePath = "/".equals(path) ? "index.html" : path.substring(1);
        Path file = PUBLIC_DIR.resolve(relativePath).normalize();
        if (!file.startsWith(PUBLIC_DIR) || !Files.isRegularFile(file)) {
            sendText(exchange, 404, "Page not found", "text/plain; charset=utf-8");
            return;
        }

        String contentType = Files.probeContentType(file);
        if (contentType == null) {
            contentType = "application/octet-stream";
        }
        if (file.toString().endsWith(".css")) {
            contentType = "text/css; charset=utf-8";
        } else if (file.toString().endsWith(".js")) {
            contentType = "text/javascript; charset=utf-8";
        } else if (file.toString().endsWith(".html")) {
            contentType = "text/html; charset=utf-8";
        }
        byte[] body = Files.readAllBytes(file);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(200, body.length);
        exchange.getResponseBody().write(body);
        exchange.close();
    }

    private static void recommend(HttpExchange exchange) throws IOException {
        try {
            String body = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
            Map<String, String> form = parseForm(body);
            double[] values = {
                    readValue(form, "nitrogen", 0, 200),
                    readValue(form, "phosphorus", 0, 200),
                    readValue(form, "potassium", 0, 200),
                    readValue(form, "temperature", -10, 60),
                    readValue(form, "humidity", 0, 100),
                    readValue(form, "ph", 0, 14),
                    readValue(form, "rainfall", 0, 500)
            };

            List<ScoredCrop> results = new ArrayList<>();
            for (Crop crop : CROPS) {
                results.add(new ScoredCrop(crop, crop.score(values), crop.weatherScore(values)));
            }
            results.sort(Comparator.comparingDouble(ScoredCrop::score).reversed());
            StringBuilder json = new StringBuilder("{\"recommendations\":[");
            for (int i = 0; i < Math.min(3, results.size()); i++) {
                if (i > 0) {
                    json.append(',');
                }
                ScoredCrop result = results.get(i);
                json.append("{\"name\":").append(jsonString(result.crop().name))
                        .append(",\"nameKn\":").append(jsonString(result.crop().nameKn))
                        .append(",\"season\":").append(jsonString(result.crop().season))
                        .append(",\"seasonKn\":").append(jsonString(result.crop().seasonKn))
                        .append(",\"description\":").append(jsonString(result.crop().description))
                        .append(",\"descriptionKn\":").append(jsonString(result.crop().descriptionKn))
                        .append(",\"score\":").append(Math.round(result.score()))
                        .append(",\"weatherScore\":").append(Math.round(result.weatherScore())).append('}');
            }
            ScoredCrop bestMatch = results.get(0);
            List<String> soilIssues = soilIssues(values);
            String rainfallBand = values[6] < 50 ? "dry" : values[6] > 250 ? "wet" : "balanced";
            String waterAdvice = values[6] < 50 ? "dry"
                    : values[6] > 250 ? "wet" : values[4] > 85 ? "humid" : "balanced";
            json.append("],\"weather\":{\"fit\":\"")
                    .append(bestMatch.weatherScore() >= 70 ? "strong" : bestMatch.weatherScore() >= 45 ? "moderate" : "limited")
                    .append("\",\"rainfall\":\"").append(rainfallBand).append("\"}")
                    .append(",\"soil\":{\"status\":\"").append(soilIssues.isEmpty() ? "balanced" : "attention")
                    .append("\",\"issues\":[");
            for (int i = 0; i < soilIssues.size(); i++) {
                if (i > 0) {
                    json.append(',');
                }
                json.append(jsonString(soilIssues.get(i)));
            }
            json.append("]},\"water\":{\"advice\":\"").append(waterAdvice).append("\"},\"calendar\":[");
            for (int i = 0; i < CROP_CALENDAR.size(); i++) {
                if (i > 0) {
                    json.append(',');
                }
                CalendarStep step = CROP_CALENDAR.get(i);
                json.append("{\"stage\":").append(jsonString(step.stage()))
                        .append(",\"period\":").append(jsonString(step.period()))
                        .append(",\"periodKn\":").append(jsonString(step.periodKn()))
                        .append(",\"task\":").append(jsonString(step.task()))
                        .append(",\"taskKn\":").append(jsonString(step.taskKn())).append('}');
            }
            json.append("],\"note\":\"Recommendations are a starting point. Check local forecasts, soil tests, water availability, and advice from your agricultural extension office before planting.\"}");
            sendJson(exchange, 200, json.toString());
        } catch (IllegalArgumentException exception) {
            sendJson(exchange, 400, "{\"error\":\"" + escapeJson(exception.getMessage()) + "\"}");
        }
    }

    private static List<String> soilIssues(double[] values) {
        List<String> issues = new ArrayList<>();
        addRangeIssue(issues, values[0], 40, 100, "lowNitrogen", "highNitrogen");
        addRangeIssue(issues, values[1], 20, 60, "lowPhosphorus", "highPhosphorus");
        addRangeIssue(issues, values[2], 20, 60, "lowPotassium", "highPotassium");
        if (values[5] < 5.5) {
            issues.add("acidicSoil");
        } else if (values[5] > 7.5) {
            issues.add("alkalineSoil");
        }
        return issues;
    }

    private static void addRangeIssue(List<String> issues, double value, double minimum, double maximum,
                                      String belowCode, String aboveCode) {
        if (value < minimum) {
            issues.add(belowCode);
        } else if (value > maximum) {
            issues.add(aboveCode);
        }
    }

    private static Map<String, String> parseForm(String body) {
        Map<String, String> values = new HashMap<>();
        for (String pair : body.split("&")) {
            String[] parts = pair.split("=", 2);
            String key = URLDecoder.decode(parts[0], StandardCharsets.UTF_8);
            String value = parts.length > 1 ? URLDecoder.decode(parts[1], StandardCharsets.UTF_8) : "";
            values.put(key, value);
        }
        return values;
    }

    private static double readValue(Map<String, String> form, String name, double minimum, double maximum) {
        String rawValue = form.get(name);
        if (rawValue == null || rawValue.isBlank()) {
            throw new IllegalArgumentException("Please enter a value for " + name + ".");
        }
        try {
            double value = Double.parseDouble(rawValue);
            if (!Double.isFinite(value) || value < minimum || value > maximum) {
                throw new IllegalArgumentException(name + " must be between " + minimum + " and " + maximum + ".");
            }
            return value;
        } catch (NumberFormatException exception) {
            throw new IllegalArgumentException("Please enter a valid number for " + name + ".");
        }
    }

    private static String escapeJson(String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }

    private static String jsonString(String value) {
        return "\"" + escapeJson(value) + "\"";
    }

    private static void sendJson(HttpExchange exchange, int status, String json) throws IOException {
        sendText(exchange, status, json, "application/json; charset=utf-8");
    }

    private static void sendText(HttpExchange exchange, int status, String text, String contentType) throws IOException {
        byte[] body = text.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(status, body.length);
        exchange.getResponseBody().write(body);
        exchange.close();
    }

    private record ScoredCrop(Crop crop, double score, double weatherScore) {
    }

    private record CalendarStep(String stage, String period, String periodKn, String task, String taskKn) {
    }

    private static class Crop {
        private final String name;
        private final String nameKn;
        private final String description;
        private final String descriptionKn;
        private final String season;
        private final String seasonKn;
        private final double[][] ranges;

        private Crop(String name, String nameKn, String description, String descriptionKn, String season, String seasonKn,
                     double nitrogenMin, double nitrogenMax,
                     double phosphorusMin, double phosphorusMax,
                     double potassiumMin, double potassiumMax,
                     double temperatureMin, double temperatureMax,
                     double humidityMin, double humidityMax,
                     double phMin, double phMax,
                     double rainfallMin, double rainfallMax) {
            this.name = name;
            this.nameKn = nameKn;
            this.description = description;
            this.descriptionKn = descriptionKn;
            this.season = season;
            this.seasonKn = seasonKn;
            this.ranges = new double[][]{
                    {nitrogenMin, nitrogenMax}, {phosphorusMin, phosphorusMax},
                    {potassiumMin, potassiumMax}, {temperatureMin, temperatureMax},
                    {humidityMin, humidityMax}, {phMin, phMax}, {rainfallMin, rainfallMax}
            };
        }

        private double score(double[] values) {
            double total = 0;
            for (int i = 0; i < ranges.length; i++) {
                double minimum = ranges[i][0];
                double maximum = ranges[i][1];
                double distance = values[i] < minimum ? minimum - values[i]
                        : values[i] > maximum ? values[i] - maximum : 0;
                double tolerance = Math.max((maximum - minimum) * 0.75, 1);
                total += Math.max(0, 100 - (distance / tolerance * 100));
            }
            return total / ranges.length;
        }

        private double weatherScore(double[] values) {
            double total = 0;
            for (int index : new int[]{3, 4, 6}) {
                double minimum = ranges[index][0];
                double maximum = ranges[index][1];
                double distance = values[index] < minimum ? minimum - values[index]
                        : values[index] > maximum ? values[index] - maximum : 0;
                double tolerance = Math.max((maximum - minimum) * 0.75, 1);
                total += Math.max(0, 100 - (distance / tolerance * 100));
            }
            return total / 3;
        }
    }
}
