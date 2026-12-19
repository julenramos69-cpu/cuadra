# Instalar Cuadra en tu Samsung A17 (APK)

No se puede compilar el APK dentro de Claude, así que lo compila GitHub gratis con el archivo `.github/workflows/android.yml` que ya viene en el proyecto. Se puede hacer todo desde el móvil o desde un ordenador.

## 1. Subir el proyecto a GitHub (una vez)
1. Crea una cuenta gratis en github.com e inicia sesión.
2. Arriba a la derecha: **+ → New repository**. Nombre: `cuadra`. Elige **Public** (así el enlace de descarga funciona en cualquier móvil) y pulsa **Create repository**.
3. Descomprime `cuadra-apk-proyecto.zip` y en el repositorio pulsa **Add file → Upload files**. Arrastra TODO el contenido de la carpeta `cuadra` (www, assets, docs, capacitor.config.json, package.json, .gitignore) y pulsa **Commit changes**.
4. El archivo de compilación va en una carpeta oculta que a veces no se sube. Pulsa **Add file → Create new file**, escribe como nombre `.github/workflows/android.yml` (las barras crean las carpetas), pega dentro el contenido de `android.yml` y pulsa **Commit changes**.

## 2. Compilar
1. Pestaña **Actions** → si pide activarlas, acepta → elige **Build APK** → **Run workflow**. (También se lanza solo cada vez que subes cambios.)
2. Espera 5-10 minutos hasta ver el tic verde. Si sale una X roja, abre la ejecución, copia el error y pásaselo a Claude o a Gemini.
3. Cuando termine, ve a la pestaña **Code → Releases → latest** y descarga **cuadra.apk**.

## 3. Instalar en el A17
1. Abre el enlace del release en el móvil y descarga `cuadra.apk`. Pulsa **Abrir**.
2. Android pedirá permiso para **instalar apps desconocidas** a Chrome: actívalo solo para esa instalación.
3. Si tienes el **Bloqueador automático** de Samsung (Ajustes → Seguridad y privacidad), desactívalo mientras instalas.
4. Si Play Protect avisa, pulsa **Más detalles → Instalar de todos modos**. Es normal: es una app de prueba sin firmar por Google Play.
5. Al usar GPS, micrófono y notificaciones, concede los permisos que pida.

## 4. Actualizar
Sube los archivos cambiados al repositorio y espera a que acabe **Build APK**. Descarga el nuevo `cuadra.apk` e instálalo encima: se conservan los datos. La firma se guarda en la caché de GitHub; si pasan más de 7 días sin compilar puede perderse y Android pedirá desinstalar antes, así que **exporta una copia en Ajustes antes de probar**.

## Qué esperar en la app Android
Funciona: avisos, agenda, archivos, audio, timer, copia de seguridad (se guarda con la hoja de compartir), mapa y zonas con la app abierta.
No funciona todavía: alarmas con la app cerrada, geovallas reales con la app cerrada y widgets reales (necesitan plugins nativos). El icono sale de assets/icon-only.png; si ese paso falla se queda el icono por defecto de Capacitor.

## Plan B sin APK
Sube la carpeta `www` a Netlify Drop (HTTPS) y en Chrome pulsa ⋮ → **Instalar aplicación**. Chrome crea una app instalada sin necesidad de APK (ver GUIA.md).
