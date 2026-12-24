# Gastos e ingresos

App web instalable (PWA) para llevar la economía de la casa entre dos personas:
gastos e ingresos en pesos y dólares, deudas y cuotas, presupuesto mensual,
metas de ahorro y la cuenta de quién le debe a quién.

## Cómo funciona

- `index.html`: toda la app (pantallas, cálculos y conexión a la base).
- `config.js`: datos del proyecto de Firebase (no son secretos).
- `firestore.rules`: reglas de acceso de la base. Se pegan en Firebase → Firestore → Reglas,
  con los dos mails reales en lugar de los textos de ejemplo.
- `manifest.webmanifest`, `sw.js` e íconos: lo que hace que se instale como app,
  abra sin internet y se actualice sola.

## Datos

Los datos viven en Firebase (Firestore) y se sincronizan entre los dos celulares.
Para entrar, cada persona usa el mail y la contraseña creados en Firebase → Authentication.
Desde Ajustes se puede bajar y cargar un respaldo en JSON.
