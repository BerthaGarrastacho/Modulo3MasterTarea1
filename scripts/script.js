const clima = [
    {
        sitClima: "soleado",
        iconSvg: "url"
    },
    {
        sitClima: "pacialmente nublado",
        iconSvg: "url"
    },
    {
        sitClima: "nublado",
        iconSvg: "url"
    },
    {
        sitClima: "lluvias",
        iconSvg: "url"
    },
    {
        sitClima: "tormentas electricas",
        iconSvg: "url"
    },
    {
        sitClima: "granizo",
        iconSvg: "url"
    },
    {
        sitClima: "nieve",
        iconSvg: "url"
    },
    {
        sitClima: "tormenta de nieve",
        iconSvg: "url"
    },
    {
        sitClima: "lluvias",
        iconSvg: "url"
    },
]
const objectwather = [
    {
        diaSemana: "Domingo",
        minT: 6,
        maxT: 18,
        situacionClimatologica: clima[1],
        speedWind: 20
    },
    {
        diaSemana: "Lunes",
        minT: 8,
        maxT: 20,
        situacionClimatologica: clima[0],
        speedWind: 12
    },
    {
        diaSemana: "Martes",
        minT: 7,
        maxT: 19,
        situacionClimatologica: clima[1],
        speedWind: 15
    },
    {
        diaSemana: "Miércoles",
        minT: 9,
        maxT: 21,
        situacionClimatologica: clima[2],
        speedWind: 10
    },
    {
        diaSemana: "Jueves",
        minT: 5,
        maxT: 16,
        situacionClimatologica: clima[3],
        speedWind: 18
    },
    {
        diaSemana: "Viernes",
        minT: 4,
        maxT: 14,
        situacionClimatologica: clima[4],
        speedWind: 25
    },
    {
        diaSemana: "Sábado",
        minT: 2,
        maxT: 11,
        situacionClimatologica: clima[6],
        speedWind: 10
    }
]

const fechaActual = new Date();
const diaActual = new Intl.DateTimeFormat("es-ES", { weekday: "long" }).format(fechaActual);

const listadoPronostico = document.getElementById("listado-pronostico");

objectwather.forEach((dia) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-pronostico";
    const mediaDia = (dia.minT + dia.maxT) / 2;
    const esDiaActual = dia.diaSemana.toLocaleLowerCase("es-ES") === diaActual;
    if (esDiaActual) {
        tarjeta.classList.add("hoy");
    }

    const titulo = document.createElement("h2");
    titulo.textContent = esDiaActual ? `${dia.diaSemana} (Hoy)` : dia.diaSemana;
    tarjeta.appendChild(titulo);

    const datos = [
        `${dia.situacionClimatologica.sitClima}`,
        `MIN: ${dia.minT}`,
        `MAX: ${dia.maxT}`,
        `Media del día: ${mediaDia.toFixed(1)} °C`,
        `Vel. viento: ${dia.speedWind}`
    ];

    datos.forEach((dato) => {
        const parrafo = document.createElement("p");
        parrafo.textContent = dato;
        tarjeta.appendChild(parrafo);
    });

    listadoPronostico.appendChild(tarjeta);
});

const mediaMinima = objectwather.reduce((suma, dia) => suma + dia.minT, 0) / objectwather.length;
const mediaMaxima = objectwather.reduce((suma, dia) => suma + dia.maxT, 0) / objectwather.length;

document.getElementById("mediaMin").textContent =
    `Media de temperaturas mínimas: ${mediaMinima.toFixed(1)} °C`;
document.getElementById("mediaMax").textContent =
    `Media de temperaturas máximas: ${mediaMaxima.toFixed(1)} °C`;