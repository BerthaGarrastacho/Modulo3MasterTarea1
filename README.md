<p align="center"><img src="assets/banner.svg" alt="" width="100%"></p>

# Pronóstico semanal

Página web que muestra el pronóstico del tiempo de una semana, con las medias semanales y un consejo fotográfico para cada día.

**Autoría:** Bertha I. Garrastacho Reyes
**Asignatura:** Máster, módulo 3 PROGRAMACIÓN EN JAVASCRIPT Y TYPESCRIPT, **Tarea 1**

<img src="assets/separador.svg" alt="" width="100%">

## Enlaces

- **Despliegue:** https://berthagarrastacho.github.io/Modulo3MasterTarea1/
- **Repositorio:** https://github.com/BerthaGarrastacho/Modulo3MasterTarea1.git

<img src="assets/separador.svg" alt="" width="100%">

## Cómo verlo

Abre `index.html` en el navegador. Hace falta conexión a internet para cargar Bootstrap y sus iconos.

<img src="assets/separador.svg" alt="" width="100%">

## Tecnologías

- HTML, CSS y JavaScript
- Bootstrap 5.3 y Bootstrap Icons
- Fuente Bootzy TM

<img src="assets/separador.svg" alt="" width="100%">

## Estructura

```
index.html          Página principal
styles.css          Estilos
scripts/script.js   Datos y lógica
fonts/              Tipografía
assets/             Imágenes del README
```

<img src="assets/separador.svg" alt="" width="100%">

## Funcionamiento de `script.js`

### Datos

`clima` es un array con los ocho tipos de clima:

| Propiedad | Contenido |
| --- | --- |
| `sitClima` | Nombre del clima |
| `iconSvg` | HTML del icono de Bootstrap Icons |
| `message` | Consejo para fotógrafos |

| Posición | Clima | Icono |
| --- | --- | --- |
| 0 | Soleado | `bi-sun-fill` |
| 1 | Parcialmente nublado | `bi-cloud-sun-fill` |
| 2 | Nublado | `bi-cloudy-fill` |
| 3 | Lluvias | `bi-cloud-rain-fill` |
| 4 | Tormentas eléctricas | `bi-cloud-lightning-rain-fill` |
| 5 | Granizo | `bi-cloud-snow-fill` |
| 6 | Nieve | `bi-snow2` |
| 7 | Tormenta de nieve | `bi-cloud-sleet-fill` |

`objectwather` es un array con los siete días:

| Propiedad | Contenido |
| --- | --- |
| `diaSemana` | Nombre del día |
| `minT`, `maxT` | Temperatura mínima y máxima (°C) |
| `situacionClimatologica` | Elemento del array `clima` |
| `speedWind` | Velocidad del viento (km/h) |

| Día | Mín. | Máx. | Clima | Viento |
| --- | --- | --- | --- | --- |
| Domingo | 6 | 18 | Parcialmente nublado | 20 |
| Lunes | 8 | 20 | Soleado | 12 |
| Martes | 7 | 19 | Parcialmente nublado | 15 |
| Miércoles | 9 | 21 | Nublado | 10 |
| Jueves | 5 | 16 | Lluvias | 18 |
| Viernes | 4 | 14 | Tormentas eléctricas | 25 |
| Sábado | 2 | 11 | Nieve | 10 |

### Día actual

Se obtiene el nombre del día en español con `Date` e `Intl.DateTimeFormat`. La tarjeta que coincide recibe la clase `hoy` y el texto "(Hoy)".

### Tarjetas diarias

Un `forEach` recorre los días y crea para cada uno una tarjeta dentro de `#listado-pronostico`, con:

1. El nombre del día.
2. El icono del clima.
3. Temperatura mínima, máxima y media del día `(minT + maxT) / 2`, y velocidad del viento.
4. El consejo para fotógrafos.

### Medias semanales

Con `reduce` se suman los valores y se dividen entre el número de días. El resultado se muestra con un decimal.

| Cálculo | Elemento HTML |
| --- | --- |
| Media de mínimas | `#mediaMin` |
| Media de máximas | `#mediaMax` |
| Media de velocidad del viento | `#mediavelocidadTiempo` |

<img src="assets/separador.svg" alt="" width="100%">

## Conclusiones

- Con JavaScript se generan las tarjetas y se calculan las medias a partir de los datos, sin repetir HTML.
- Bootstrap simplifica la distribución y los espaciados; el diseño propio sigue en `styles.css`.
- El diseño se adapta a escritorio y móvil.

<img src="assets/separador.svg" alt="" width="100%">

## Recomendaciones

- Obtener los datos de una API meteorológica real.
- Mostrar también el estado del tiempo en texto, para mejorar la accesibilidad.
- Probar la página en distintos navegadores y en teléfonos reales.
- Confirmar que la licencia de la fuente permite usarla en la web.

<img src="assets/separador.svg" alt="" width="100%">

## Declaración de uso de la IA

**Herramienta:** Claude Code (Anthropic), con los modelos Claude Sonnet 5.5 y Claude Haiku 4.5.

**En qué se usó:**

- Diseño visual: efecto de cristal Glassmorph.
- Integración de la fuente e iconos en círculos.
- Adaptación a móvil.
- Redacción inicial de los consejos para fotógrafos.
- Mensajes de commit, `.gitignore` y esta plantilla de documentación.

**Mi aportación:**

- Diseño de la estructura de datos.
- Estructura inicial de la página, datos del pronóstico y cálculo de las medias.
- Decisiones de diseño: paleta burdeos, berenjena y rosa, imágenes de referencia y tipografía.
- Incorporación de Bootstrap, iconos y la media del viento.
- Ajustes propios al código.

