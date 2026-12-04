# Fieldwise Smart Crop Recommendation System

A beginner-friendly crop recommendation website built with plain Java and browser HTML, CSS, and JavaScript. No frameworks, package installs, or database are needed.

## Requirements

- Java 17 or newer

## Run on Windows

Open PowerShell in this project folder and run:

```powershell
javac -d out src\main\java\SmartCropServer.java
java -cp out SmartCropServer
```

Open [http://localhost:8080](http://localhost:8080) in your browser. To use a different port, pass it after the class name, for example `java -cp out SmartCropServer 8081`.

Stop the server with **Ctrl+C**.

## Deploy to Vercel

Deploy the repository with the project root set to this folder. Vercel serves the static site from `public` and runs `api\recommend.js` as the `/api/recommend` endpoint.

## How it works

1. Enter soil nitrogen, phosphorus, and potassium (mg/kg), temperature (°C), humidity (%), soil pH, and rainfall (mm).
2. The browser sends the readings to the Java server.
3. Java checks each crop's example growing-condition ranges, calculates a suitability score, and returns the three closest matches with a separate weather-fit score.
4. The page shows weather-based suggestions, a basic NPK/pH soil screening, water-management guidance, and a crop-stage calendar. Use the language selector to switch between English and Kannada.
5. Select **Download PDF report** to save the current readings and guidance as a PDF.

The weather guidance uses the values you enter; it does not fetch a live forecast. The soil screening uses broad example ranges and is not a laboratory diagnosis. The crop calendar is a stage-based example rather than a location-specific planting schedule. These recommendations are educational guidance, not a guarantee of yield. Soil tests, varieties, season, irrigation, location, and local agricultural advice all matter.

## Project files

- `src\main\java\SmartCropServer.java` — Java web server, input validation, crop data, and recommendation scoring.
- `public\index.html` — accessible form and page content.
- `public\styles.css` — responsive visual design.
- `public\app.js` — form submission and recommendation display.
