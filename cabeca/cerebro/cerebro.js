// cerebro de konversa (boca e voz): ponte para a cabeca do alfa,
// dono unico de cerebro/memoria/mentalidade, sem duplicar memoria.
(function (global) {
  "use strict";
  var modo = { ia: "konversa", pasta: "cerebro", dono: "alfa",
    comando: "K- alfa konector konversa cerebro K-" };
  function executar(entrada) { return { modo: modo, entrada: entrada || {}, feito: true }; }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilCabecaIA = global.KorvilCabecaIA || {};
  global.KorvilCabecaIA["konversa/cerebro"] = api;
})(typeof window !== "undefined" ? window : globalThis);
