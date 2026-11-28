// Simple Automated Tests
function runTests(){
  const results=[];
  results.push("Test 1 - 10 Areas: "+(Object.keys(data).length===10 ? "PASS" : "FAIL"));
  results.push("Test 2 - AQI Category: "+(getCategory(45)==="Good" ? "PASS" : "FAIL"));
  results.push("Test 3 - Asthma Advice: "+(getHealthAdvice("Asthma",160).includes("Asthma") ? "PASS" : "FAIL"));
  results.push("Test 4 - Best Time: "+(getBestTime(160).includes("6 AM") ? "PASS" : "FAIL"));
  results.push("Test 5 - Compare Logic: "+(data["Adyar"].aqi < data["Porur"].aqi ? "PASS" : "FAIL"));
  return results;
}
