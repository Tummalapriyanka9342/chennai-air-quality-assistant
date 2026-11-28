# Chennai Air Quality Assistant - Challenge 6
Challenge 6: How Meta AI Helped Me Build a Smarter, Safer, More Efficient Assistant
Live Demo: https://teal-toffee-fcc91a.netlify.app
Test Page: https://teal-toffee-fcc91a.netlify.app/test.html

## Chosen Vertical
Health & Environment - Chennai Air Quality Assistant for daily outdoor decisions.

## Approach and Logic
Logical decision making based on user context:
- Input 1: Area (10 Chennai areas) -> Gets AQI, PM2.5, PM10, Ozone
- Input 2: User Type (Normal, Kid, Elderly, Asthma, Pregnant) -> Changes advice
- Logic: If AQI > 150 + Asthma = Stay indoors. If AQI < 50 + Normal = Safe to go out.
- Compare Logic: Compares AQI of 2 areas, suggests cleaner area.
- Best Time Logic: Suggests 6 AM - 8 AM when pollution is lowest.

## How Solution Works
1. User selects area + user type
2. App shows AQI, category, health advice, best time
3. User can ask AI Chat: Can I jog? - App answers based on AQI + user type
4. User can compare 2 areas

## Assumptions Made
- AQI data is demo / static data for prototype, not live API, because no free live Chennai API.
- Health advice is general wellness info, not medical diagnosis. For serious symptoms, consult a doctor.
- Best time is general pattern, not real-time forecast.

## How Meta AI Helped Me
1. Prompt 1 - Code Generation: Create Chennai AQI app with 10 areas
2. Prompt 2 - Accessibility: Make it accessible with labels, aria-live, keyboard focus
3. Prompt 3 - Efficiency: Separate into index.html, style.css, script.js
4. Prompt 4 - Safety: Add Content-Security-Policy, no tracking, no personal data
5. Prompt 5 - Testing: Create tests.js and test.html

## Safety & Privacy
- No login, no personal data collected, no location tracking
- No external APIs, no external scripts

## Accessibility
- Labels for all inputs, aria-live for results, keyboard focus visible, high contrast

## Efficiency
- 3 separate files, no heavy libraries, no images, loads in <1s, works on mobile

## Testing
Open test.html - 5 automated tests PASS. See TESTING.md for details.

## Tech Stack
HTML, CSS, JavaScript, Meta AI, Netlify
