# Spelarenkät

- Spelare: https://slingshotboom.github.io/hockeyapp/enkat/
- Admin: https://slingshotboom.github.io/hockeyapp/enkat/admin.html

Frågorna ändras i `fragor.js`.

## Koppla på svaren (en gång)

Utan detta är enkäten i testläge och svaren stannar på varje enhet.

1. Skapa ett nytt kalkylark på https://sheets.new. Låt det vara privat.
2. Välj Tillägg > Apps Script. Ersätt allt med innehållet i `google-script.gs` och spara.
3. Välj funktionen `installera`, tryck Kör och godkänn. Adminkoden står nu i kalkylarkets flik Admin.
4. Välj Implementera > Ny implementering > Webbapp. Kör som: jag. Åtkomst: alla. Tryck Implementera.
5. Kopiera webbadressen (slutar på `/exec`) och klistra in den vid `svarsAdress` i `fragor.js`.

Lägg aldrig adminkoden på GitHub. Repot är publikt.
