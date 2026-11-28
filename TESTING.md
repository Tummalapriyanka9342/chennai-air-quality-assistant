# Testing - Chennai Air Quality Assistant

## How to Run Tests
1. Open test.html in browser
2. Or open https://teal-toffee-fcc91a.netlify.app/test.html
3. You will see 5 test results, all PASS

## Automated Tests (in tests.js)
- Test 1 - 10 Areas Exist: Checks Object.keys(data).length === 10 - PASS
- Test 2 - AQI Category: Checks getCategory(45) === Good - PASS
- Test 3 - Asthma Advice: Checks advice for Asthma + AQI 160 contains Asthma warning - PASS
- Test 4 - Best Time: Checks getBestTime(160) suggests 6 AM - PASS
- Test 5 - Compare Logic: Checks Adyar AQI < Porur AQI - PASS

## Manual Testing Done
- Tested all 10 areas: T Nagar, Adyar, Anna Nagar, Velachery, Mylapore, Porur, Tambaram, OMR, Kilpauk, Chrompet
- Tested all 5 user types: Normal, Kid, Elderly, Asthma, Pregnant
- Tested Compare: Adyar vs Porur, T Nagar vs Velachery
- Tested AI Chat: Can I jog? Should baby go out? Do I need mask?
- Tested on Mobile + Desktop, Chrome browser
- Tested Accessibility: Keyboard Tab navigation works, Screen reader reads results

## Result
All 5 automated tests PASS. No failures found.
