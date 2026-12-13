const clima = [
    {
        sitClima: "soleado",
        iconSvg: '<i class="bi bi-sun-fill"></i>'
    },
    {
        sitClima: "pacialmente nublado",
        iconSvg: '<i class="bi bi-cloud-sun-fill"></i>'
    },
    {
        sitClima: "nublado",
        iconSvg: '<i class="bi bi-cloudy-fill"></i>'
    },
    {
        sitClima: "lluvias",
        iconSvg: '<i class="bi bi-cloud-rain-fill"></i>'
    },
    {
        sitClima: "tormentas electricas",
        iconSvg: '<i class="bi bi-cloud-lightning-rain-fill"></i>'
    },
    {
        sitClima: "granizo",
        iconSvg: '<i class="bi bi-cloud-snow-fill"></i>'
    },
    {
        sitClima: "nieve",
        iconSvg: '<i class="bi bi-snow2"></i>'
    },
    {
        sitClima: "tormenta de nieve",
        iconSvg: '<i class="bi bi-cloud-sleet-fill"></i>'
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
    tarjeta.className = "tarjeta-pronostico text-center px-3";
    const mediaDia = (dia.minT + dia.maxT) / 2;
    const esDiaActual = dia.diaSemana.toLocaleLowerCase("es-ES") === diaActual;
    if (esDiaActual) {
        tarjeta.classList.add("hoy");
    }

    const titulo = document.createElement("h2");
    titulo.className = "m-0 mb-3 fw-normal";
    titulo.textContent = esDiaActual ? `${dia.diaSemana} (Hoy)` : dia.diaSemana;
    tarjeta.appendChild(titulo);

    const iconoClima = document.createElement("span");
    iconoClima.className = "icono-clima d-flex align-items-center justify-content-center rounded-circle lh-1 mx-auto mt-2";
    iconoClima.innerHTML = dia.situacionClimatologica.iconSvg;
    tarjeta.appendChild(iconoClima);

    if (esDiaActual) {
        titulo.classList.add("text-white");
        iconoClima.classList.add("text-white");
    }

    const datos = [
        { texto: `MIN: ${dia.minT} °C`, icono: "bi bi-arrow-down-circle-fill" },
        { texto: `MAX: ${dia.maxT} °C`, icono: "bi bi-arrow-up-circle-fill" },
        { texto: `Temp. Media: ${mediaDia.toFixed(1)} °C`, icono: "bi bi-thermometer-half" },
        { texto: `Vel. viento: \n ${dia.speedWind} km/h`, icono: "bi bi-wind" }
    ];

    datos.forEach((dato) => {
        const parrafo = document.createElement("p");
        parrafo.className = "my-2";
        if (dato.icono) {
            const iconoMaximo = document.createElement("i");
            iconoMaximo.className = dato.icono;
            iconoMaximo.setAttribute("aria-hidden", "true");
            parrafo.append(iconoMaximo, " ");
        }
        parrafo.append(dato.texto);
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