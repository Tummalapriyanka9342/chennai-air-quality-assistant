// Chennai Air Quality Data - 10 Areas
const data = {
  "T Nagar": {aqi:148, pm25:92, pm10:130, ozone:45},
  "Adyar": {aqi:78, pm25:42, pm10:65, ozone:30},
  "Anna Nagar": {aqi:112, pm25:68, pm10:95, ozone:38},
  "Velachery": {aqi:132, pm25:80, pm10:110, ozone:42},
  "Mylapore": {aqi:95, pm25:55, pm10:78, ozone:32},
  "Porur": {aqi:165, pm25:105, pm10:145, ozone:50},
  "Tambaram": {aqi:105, pm25:60, pm10:88, ozone:35},
  "OMR": {aqi:122, pm25:72, pm10:98, ozone:40},
  "Kilpauk": {aqi:88, pm25:48, pm10:70, ozone:28},
  "Chrompet": {aqi:140, pm25:85, pm10:120, ozone:44}
};

function getCategory(aqi){
  if(aqi<=50) return "Good";
  if(aqi<=100) return "Moderate";
  if(aqi<=200) return "Poor";
  return "Very Poor";
}
function getHealthAdvice(type, aqi){
  if(type==="Asthma" && aqi>100) return "Asthma Alert: Stay indoors, keep inhaler ready, wear N95 mask if you must go out.";
  if(type==="Kid" && aqi>100) return "Kids: Avoid outdoor play. Keep windows closed.";
  if(type==="Elderly" && aqi>100) return "Elderly: Avoid morning walk. Stay indoors.";
  if(type==="Pregnant" && aqi>100) return "Pregnant: Avoid outdoor exposure, drink water, stay indoors.";
  if(aqi>150) return "Everyone: Avoid outdoor exercise. Wear mask.";
  if(aqi>100) return "Sensitive people should reduce outdoor activity.";
  return "Air is okay. You can go out, but stay hydrated.";
}
function getBestTime(aqi){ return aqi>130 ? "Best Time: 6 AM to 8 AM, when traffic is low." : "Best Time: 6 AM - 10 AM and 5 PM - 7 PM."; }

function init(){
  const areas = Object.keys(data);
  ["areaSelect","area1","area2"].forEach(id=>{
    const el=document.getElementById(id);
    areas.forEach(a=>{ const o=document.createElement("option"); o.value=a; o.textContent=a; el.appendChild(o); });
  });
  document.getElementById("checkBtn").addEventListener("click", ()=>{
    const area=document.getElementById("areaSelect").value;
    const type=document.getElementById("userType").value;
    const d=data[area];
    document.getElementById("aqiValue").textContent = area+" - AQI "+d.aqi+" ("+getCategory(d.aqi)+")";
    document.getElementById("pmValues").textContent = "PM2.5: "+d.pm25+" | PM10: "+d.pm10+" | Ozone: "+d.ozone;
    document.getElementById("healthAdvice").textContent = getHealthAdvice(type, d.aqi);
    document.getElementById("bestTime").textContent = getBestTime(d.aqi);
  });
  document.getElementById("compareBtn").addEventListener("click", ()=>{
    const a1=document.getElementById("area1").value;
    const a2=document.getElementById("area2").value;
    const winner = data[a1].aqi < data[a2].aqi ? a1 : a2;
    document.getElementById("compareResult").textContent = winner+" is cleaner. "+a1+" AQI "+data[a1].aqi+", "+a2+" AQI "+data[a2].aqi;
  });
  document.getElementById("askBtn").addEventListener("click", ()=>{
    const q=document.getElementById("chatInput").value.toLowerCase();
    let ans="Check AQI for your area and follow health advice above.";
    if(q.includes("baby")||q.includes("kid")) ans="No, if AQI is above 100, keep baby indoors.";
    else if(q.includes("jog")||q.includes("run")) ans="Jog early morning 6 AM if AQI is below 120, otherwise do indoor exercise.";
    else if(q.includes("mask")) ans="Yes, wear N95 mask if AQI is above 150.";
    else if(q.includes("pregnant")) ans="Pregnant users should avoid outdoor exposure when AQI is above 100.";
    document.getElementById("chatAnswer").textContent = ans;
  });
}
document.addEventListener("DOMContentLoaded", init);
