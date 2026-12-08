// Här ändrar du enkäten. Max 10 frågor.
// typ: "en" = välj ett svar, "flera" = välj upp till "max" svar, "text" = skriv fritt, "skala" = fem ansikten (bäst först).
// Byter du ut frågorna: ge enkäten ett nytt id, så blandas inte gamla och nya svar.
window.ENKAT = {
  id: "halvtid-2026",
  lag: "Team 15",
  rubrik: "Halva säsongen! Hur är läget?",
  // Klistra in webbadressen från Google (se README.md). Tom = testläge.
  svarsAdress: "https://script.google.com/macros/s/AKfycbyxHnv6kaeL5YSt3HZYFna2QQaTHCZCfx95ETeLqQlNZOWT22HAejTerwBFeKQFb-QR/exec",
  fragor: [
    { typ: "skala", text: "Hur kul är hockeyn just nu?", val: ["Superkul", "Kul", "Helt okej", "Lite tråkig", "Jättetråkig"] },
    { typ: "flera", max: 2, text: "Vad tycker du att du behöver bli bättre på för att hockey ska bli ännu roligare?", val: ["Åka skridskor", "Driva puck", "Passa", "Skjuta", "Närkamper"] },
    { typ: "en", text: "Känner du att träningarna vi har ger dig möjlighet att träna på att bli bättre?", val: ["Ja, alltid", "Ja, oftast", "Ibland", "Sällan"] },
    { typ: "en", text: "Känner du att du alltid försöker göra varje övning korrekt för att utvecklas?", val: ["Ja, alltid", "Ja, oftast", "Bara på roliga saker", "Jag tar genvägar och fuskar så mycket jag kan"] },
    { typ: "en", text: "Om du vill träna mer på vissa saker, skulle du vilja få de yngre lagens kallelser till träningar?", val: ["Ja, alltid", "Ja, oftast", "Ibland", "Sällan"] },
    { typ: "en", text: "Om du känner att du vill ha mer utmaning, skulle du vilja få de äldre lagens kallelser till träningar?", val: ["Ja, alltid", "Ja, oftast", "Ibland", "Sällan"] },
    { typ: "en", text: "Känner du att du kommer till träningen påkopplad och förberedd med sömn och mat?", val: ["Ja, alltid", "Ja, oftast", "Ibland", "Sällan"] }
  ]
};
