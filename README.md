# Chennai Air Quality Assistant
**PromptWars Challenge 6 - How Meta AI Helped Me Build a Smarter, Safer, More Efficient Assistant**

Live Demo: https://teal-toffee-fcc91a.netlify.app
Test Page: https://teal-toffee-fcc91a.netlify.app/test.html

## What it does
- Check AQI for 10 Chennai areas: T Nagar, Adyar, Anna Nagar, Velachery, Mylapore, Porur, Tambaram, OMR, Kilpauk, Chrompet
- Personal health advice for Normal, Kid, Elderly, Asthma, Pregnant users
- Compare 2 areas to find cleaner area
- AI Chat: Ask "Can I jog?", "Should baby go out?", "Do I need mask?"
- Best time to go out based on AQI

## How Meta AI Helped Me (Prompting Journey)
I used Meta AI to:
1. **Prompt 1 - Code Generation:** "Create Chennai AQI app with 10 areas, AQI, PM2.5, PM10, Ozone"
2. **Prompt 2 - Accessibility:** "Make it accessible with labels, aria-live, keyboard focus, high contrast"
3. **Prompt 3 - Efficiency:** "Separate into index.html, style.css, script.js to reduce load time and improve maintainability"
4. **Prompt 4 - Safety:** "Add Content-Security-Policy, no external scripts, no tracking, no personal data collection"
5. **Prompt 5 - Testing:** "Create tests.js and test.html to test 10 areas, categories, health advice"

**Human Review:** I tested every area, fixed dropdown bugs, verified health advice is safe and general (not medical diagnosis).

## Safety & Privacy
- No login, no personal data collected, no location tracking
- No external APIs - all data is local demo data
- Health advice is general wellness info, not medical diagnosis. For serious symptoms, consult a doctor.
- Content-Security-Policy header added, no inline scripts

## Accessibility
- Labels for all inputs, aria-live for results, keyboard focus visible, high contrast colors

## Efficiency
- 3 separate files, no heavy libraries, loads in <1s, works on mobile

## Testing
Open `test.html` - 5 automated tests: 10 areas, category logic, asthma advice, best time, compare logic. All PASS.

## Tech Stack
HTML, CSS, JavaScript, Meta AI, Netlify

## How to Run
Open `index.html` or visit Live Demo link above.
