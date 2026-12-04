// MÉTRICAS DE VISITAS (opcional) - GoatCounter: gratuito, sin cookies y sin datos personales.
// 1. Crea una cuenta gratuita en https://www.goatcounter.com (elige un código, por ejemplo «historia4eso»).
// 2. Escribe abajo, entre las comillas, la dirección que te da GoatCounter, con este formato:
//    https://TU-CODIGO.goatcounter.com/count
// 3. Guarda este archivo y súbelo al servidor (reemplazando el anterior). No hay que tocar nada más.
// Mientras la dirección esté vacía, no se envía ningún dato.
var GOATCOUNTER = "https://historia-ww2.goatcounter.com/count";

if (GOATCOUNTER) {
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", GOATCOUNTER);
  document.head.appendChild(s);
}
