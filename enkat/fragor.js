// Här ändrar du enkäten. Max 10 frågor.
// typ: "en" = välj ett svar, "flera" = välj upp till "max" svar, "text" = skriv fritt, "skala" = fem ansikten (bäst först).
// Byter du ut frågorna: ge enkäten ett nytt id, så blandas inte gamla och nya svar.
window.ENKAT = {
  id: "vinter-2026-c",
  lag: "Team 15",
  rubrik: "Halva säsongen! Hur är läget?",
  // Klistra in webbadressen från Google (se README.md). Tom = testläge.
  svarsAdress: "",
  fragor: [
    { typ: "skala", text: "Hur kul är hockeyn just nu?", val: ["Superkul", "Kul", "Helt okej", "Lite tråkig", "Jättetråkig"] },
    { typ: "skala", text: "Hur är stämningen i laget?", val: ["Superbra", "Bra", "Helt okej", "Inte så bra", "Dålig"] },
    { typ: "flera", max: 2, text: "Vad är roligast på träningen?", val: ["Åka skridskor", "Driva puck", "Passa", "Skjuta", "Närkamper", "Spela smålagsspel"] },
    { typ: "flera", max: 2, text: "Vad vill du träna mer på?", val: ["Skridskoåkning", "Puckföring", "Passningar", "Skott", "Närkamper", "Målvaktsspel"] },
    { typ: "en", text: "Hur svåra är övningarna?", val: ["För lätta", "Lagom", "För svåra"] },
    { typ: "en", text: "Hur känns det inför en träning?", val: ["Jag är taggad", "Jag är lugn", "Jag är lite nervös", "Jag är väldigt nervös"] },
    { typ: "en", text: "Hur känns det inför en match?", val: ["Jag är taggad", "Jag är lugn", "Jag är lite nervös", "Jag är väldigt nervös"] },
    { typ: "en", text: "Hur många idrotter håller du på med?", val: ["Bara hockey", "Hockey och en till", "Hockey och två till", "Hockey och tre eller fler"] },
    { typ: "en", text: "Får du hjälp av tränarna att bli bättre?", val: ["Ja, alltid", "Ja, oftast", "Ibland", "Sällan"] },
    { typ: "text", text: "Vad skulle göra träningarna ännu bättre?", tips: "Skriv inga namn. Vill du prata om något jobbigt, säg till en vuxen du litar på." }
  ]
};
