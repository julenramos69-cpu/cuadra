# Cuadra 2.0 · Guía de prueba y de paso a nativo

## Estructura
```
www/                     ← la app (lo único que se sube al servidor o a Capacitor)
  index.html  manifest.webmanifest  sw.js  css/styles.css  icons/
  js/  config · util · state · storage · files · native · auth · zones · views · app · main
capacitor.config.json  package.json   ← envoltorio Android/iOS
```
Los .js son scripts clásicos que se cargan en ese orden (el orden está en index.html y en sw.js). `config.js` guarda `googleClientId` y `apiBase` para cuando haya backend.

## Probarla 1 semana sin tiendas (PWA)
La app necesita **HTTPS** (instalación, GPS, micrófono y contraseñas locales no funcionan desde un archivo suelto).
1. Sube la carpeta `www` a un hosting estático gratuito (Netlify Drop, Cloudflare Pages o GitHub Pages). Obtendrás una URL https.
2. **Samsung A17 (Android):** abre la URL en Chrome → menú ⋮ → *Instalar aplicación*. Concede notificaciones, ubicación y micrófono cuando los pida. En Ajustes del móvil → Batería, no pongas Cuadra en "ahorro" si quieres probar los avisos.
3. **iPhone XR e iPhone 16:** abre la URL en **Safari** → Compartir → *Añadir a pantalla de inicio*. Ábrela desde el icono (no desde Safari). Ambos modelos pueden usar iOS 16.4 o superior; compruébalo en Ajustes → General → Información.
4. Familiares: mándales la misma URL con esas instrucciones. Cada móvil guarda sus propios datos.
5. Actualizar: cambia `V` en `sw.js` (por ejemplo `cuadra-v3`) y vuelve a subir. Se aplica al abrir la app dos veces.

**Plan de 7 días:** 1 instalar y dar permisos · 2 crear avisos con hora y comprobar que suenan con la app abierta · 3 adjuntar fotos, PDF y grabar un audio · 4 crear una zona con el mapa y buscar una dirección · 5 exportar la copia, importarla y comprobar que todo vuelve · 6 modo avión: todo salvo el mapa debe funcionar · 7 anotar qué falló y revisar *Ajustes → Qué funciona aquí*.

**Reglas para no perder datos:** exporta una copia cada día de prueba. En iPhone, Safari puede borrar los datos de webs que no se usan en ~7 días si la app no está añadida a la pantalla de inicio.

## Qué hace la web y qué exige nativo
| Función | Navegador / PWA | Para tenerla de verdad |
|---|---|---|
| Alarma o aviso a su hora | Solo con la app abierta | Notificaciones locales programadas (`@capacitor/local-notifications`; en Android 12+ requiere permiso de alarma exacta; iOS limita ~64 pendientes) |
| Aviso al llegar/salir de una zona | Solo con la app abierta y GPS | Plugin de geolocalización en segundo plano o geovallas (iOS ~20 regiones, Android ~100) |
| Widgets 2×2 y 2×4 | Solo vista previa | Código nativo: App Widget en Android y WidgetKit en iOS |
| Guardar/compartir archivos | Descarga del navegador (en iPhone, hoja de compartir) | `@capacitor/filesystem` + `@capacitor/share` |
| Google | Entra como invitado local | Servidor que verifique el token + Client ID en `config.js` |
| Correo | Cuenta local en el dispositivo | Servidor de cuentas (la contraseña local no sirve entre móviles) |

## Pasar a Capacitor (cuando quieras)
```
npm i @capacitor/core @capacitor/android @capacitor/ios && npm i -D @capacitor/cli
npx cap add android      # Android Studio
npx cap add ios          # requiere un Mac con Xcode
npx cap sync && npx cap open android
```
Cambia `appId` en `capacitor.config.json`. La UI no se reescribe: `js/native.js` detecta Capacitor (`NAT.native`) y es el sitio donde conectar los plugins. En iPhone, distribuir fuera de la App Store exige cuenta de desarrollador de Apple (TestFlight); en Android basta instalar el APK de depuración.

## Límites conocidos
- Probado solo de sintaxis; falta pasarla por tus móviles.
- Las fuentes se cargan de Google Fonts: sin conexión usa tipos del sistema.
- El mapa usa teselas y búsqueda de OpenStreetMap (uso ligero y personal).
- Adjuntos: máximo 25 MB cada uno; límite total del navegador visible en Ajustes.
