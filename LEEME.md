# Edén · Two Design

Carpeta completa e independiente: invitación, admin y panel de los novios. Mismo motor que Pasaporte; cambia el diseño (`index.html`, `img/`, `fonts/` y `modelo.js`).

Muestra: Adriana Benítez & Cristóbal Domínguez · sábado 10 de abril de 2027 · Casa Nicolasa, San Jorge Muxbal.
Evento en Firebase: `adrianaycristobal2027`. Clave de los novios con Generar: `ac-1004`. Clave de respaldo del panel: `olivo-767571`.

**Datos inventados, por confirmar:** fecha, horarios, papás de los novios, fecha límite y cuenta bancaria (está en ceros).

## Apertura
El sobre (`sobre-exterior.webp`), el lacre (`lacre.webp`) y el video de la solapa (`apertura.mp4`, 2.3 s, sin sonido). El nombre del invitado y las iniciales del lacre salen del admin, así que el video sirve para cualquier boda. Si el teléfono no deja correr el video, el sobre se funde directo con la portada.

## Para cada boda nueva
1. Copia la carpeta y cambia en `firebase-config.js`: `defaultEventId` (único, sin espacios ni acentos) y `pareja`.
2. Cambia las fotos `img/galeria-1.webp` a `galeria-5.webp` (verticales 3:4) con el mismo nombre. Las de la muestra son ilustrativas, creadas con Higgsfield.
3. Publica la carpeta y entra al admin para cambiar nombres, apellidos, fecha, lugares, textos, enlaces (Maps, Waze y playlist), invitados y clave de los novios.
4. En `index.html` cambia `og:image` por la dirección completa de `img/og.jpg`, y haz una `og.jpg` con los nombres nuevos.

## Cómo funciona el diseño
- `papel.webp` es el fondo continuo. Cada pieza de jardín son tres capas: `nombre.webp` (el relieve), `nombre-hoja.webp` (lo que se tiñe de verde botella) y `nombre-filo.webp` (el contorno dorado).
- Cuatro secciones van en un verde un poco más claro (clase `bg`, papel `papel-claro.webp`): padres, recepción, vestimenta y regalo. Para cambiar otra, agrega o quita `bg` en su `<section>`.
- La luz sigue al dedo y tiñe las hojas de verde botella con el filo dorado (clase `.re`). En el itinerario, cada momento se enciende igual al llegar.
- Todo el movimiento se apaga con la opción "reducir movimiento" del teléfono.

## Direcciones
- Invitado: `https://TU-SITIO/?id=1` · Novios: `/panel?k=CLAVE` · Admin: `/admin?k=CLAVE-DE-TWO-DESIGN`
- Para grabar TikTok: `?video=1` (se abre y baja sola). Pruebas: `#hoy` y `#despues`.

## Si cambias el diseño, conserva
`#gateName`, `#gName`, `#gPass`, `#gWord`, `.yn`, `#stTxt`, `#wall`, `#dots`, `#openWish`, `#tl`, `#openBank`, `a.cal` y las secciones de `modelo.js`.
