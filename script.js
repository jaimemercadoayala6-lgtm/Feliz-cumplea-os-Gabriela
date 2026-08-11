
/* =========================================================
   TARJETA DE CUMPLEAÑOS PARA GABI
   27 AÑOS 💗
========================================================= */


/* =========================================================
   ELEMENTOS
========================================================= */

const welcome =
    document.getElementById("welcome");

const openBtn =
    document.getElementById("openBtn");

const cardSection =
    document.getElementById("cardSection");

const card =
    document.getElementById("birthdayCard");

const typewriterEl =
    document.getElementById("typewriter");

const signatureEl =
    document.querySelector(".signature");

const continueBtn =
    document.getElementById("continueBtn");

const cakeSection =
    document.getElementById("cakeSection");

const blowBtn =
    document.getElementById("blowBtn");

const flame =
    document.getElementById("flame");

const wishMessage =
    document.getElementById("wishMessage");

const endingSection =
    document.getElementById("ending");


/* =========================================================
   MENSAJE
========================================================= */

const message = `Feliz cumpleaños, Gabi. 💗

Hoy quiero desearte un día lleno de tranquilidad, sonrisas, momentos bonitos y muchísimo cariño junto a las personas que más quieres.

Espero que este nuevo año de vida te acerque cada vez más a tus sueños, que tus estudios sigan dándote satisfacciones, que nunca te falten fuerzas para seguir adelante y que cada nuevo día te dé una razón para sonreír.

Quiero que sepas que admiro profundamente la mujer que eres: tu fortaleza, tu dedicación, tu manera de luchar por lo que amas y ese corazón tan bonito que tienes.

Gracias por estar presente, especialmente en esos momentos que no siempre son fáciles. Gracias por escuchar, acompañar y simplemente estar ahí.

Hay personas que llegan a nuestra vida y se vuelven importantes sin siquiera darse cuenta.

Tú eres una de esas personas.

Deseo de todo corazón que la vida te regale mucha paz, salud, felicidad, amor y momentos que hagan que cada esfuerzo haya valido la pena.

Que estos 27 años sean el comienzo de una etapa todavía más bonita.

Disfruta muchísimo tu día, Gabi.

Que Dios bendiga cada paso que des y que nunca te falten motivos para sonreír.

Feliz cumpleaños. 🌸💗`;


/* =========================================================
   UTILIDADES
========================================================= */

const sleep = (ms) =>
    new Promise(resolve =>
        setTimeout(resolve, ms)
    );


function random(min, max) {

    return Math.random() *
        (max - min) +
        min;

}


/* =========================================================
   PÉTALOS
========================================================= */

function createPetal() {

    const petal =
        document.createElement("div");

    petal.className =
        "petal";

    const flowers = [
        "🌸",
        "🌷",
        "💗",
        "✨"
    ];

    petal.textContent =
        flowers[
            Math.floor(
                Math.random() *
                flowers.length
            )
        ];

    petal.style.left =
        random(0, 100) + "%";

    petal.style.fontSize =
        random(12, 24) + "px";

    petal.style.animationDuration =
        random(7, 14) + "s";

    document.body.appendChild(petal);


    setTimeout(() => {

        petal.remove();

    }, 15000);

}


/* Crear pétalos periódicamente */

setInterval(
    createPetal,
    1000
);


/* =========================================================
   ABRIR REGALO
========================================================= */

async function openGift() {

    /* Evitar doble clic */

    if (openBtn.disabled) {

        return;

    }

    openBtn.disabled = true;


    /* ==================================================
       MÚSICA
    ================================================== */

    const backgroundMusic =
        document.getElementById("backgroundMusic");

    if (backgroundMusic) {

        backgroundMusic.volume = 0.35;

        backgroundMusic.play().catch(error => {

            console.log(
                "🎵 No se pudo iniciar la música:",
                error
            );

        });

    }


    /* Animación de salida */

    welcome.classList.add(
        "fade-out"
    );


    await sleep(800);

    /* Ocultar bienvenida */

    welcome.classList.add(
        "hidden"
    );


    welcome.classList.remove(
        "fade-out"
    );


    /* Mostrar tarjeta */

    cardSection.classList.remove(
        "hidden"
    );


    cardSection.classList.add(
        "fade-in"
    );


    /* Pequeña pausa */

    await sleep(5000);


    /* Abrir tarjeta */

    card.classList.add(
        "open"
    );


    /* Esperar giro */

    await sleep(1400);


    /* Comenzar carta */

    typeWriter();

}


openBtn.addEventListener(
    "click",
    openGift
);


/* =========================================================
   EFECTO MÁQUINA DE ESCRIBIR
========================================================= */

let writing = false;


async function typeWriter() {

    if (writing) {

        return;

    }

    writing = true;

    typewriterEl.textContent = "";

    signatureEl.classList.remove(
        "show"
    );

    continueBtn.style.opacity = "0";


    for (
        let i = 0;
        i < message.length;
        i++
    ) {

        const char =
            message.charAt(i);


        typewriterEl.textContent +=
            char;


        /* ==============================================
           SCROLL AUTOMÁTICO
        ============================================== */

        const letter =
            document.querySelector(
                ".letter"
            );


        letter.scrollTop =
            letter.scrollHeight;


        /* ==============================================
           VELOCIDAD
        ============================================== */

        let speed = 28;


        if (
            char === "." ||
            char === ","
        ) {

            speed = 180;

        }


        if (
            char === "!"
            ||
            char === "?"
        ) {

            speed = 250;

        }


        if (
            char === "\n"
        ) {

            speed = 300;

        }


        await sleep(
            speed +
            random(0, 12)
        );

    }


    /* ==============================================
       MOSTRAR FIRMA
    ============================================== */

    signatureEl.classList.add(
        "show"
    );


    await sleep(700);


    /* ==============================================
       MOSTRAR CONTINUAR
    ============================================== */

    continueBtn.style.opacity =
        "1";


    writing = false;

}


/* =========================================================
   IR AL PASTEL
========================================================= */

async function goToCake() {

    console.log(
        "🎂 Botón Continuar presionado"
    );


    /* ==============================================
       EVITAR DOBLE CLIC
    ============================================== */

    if (continueBtn.disabled) {

        return;

    }

    continueBtn.disabled = true;


    /* ==============================================
       OCULTAR TARJETA
    ============================================== */

    cardSection.style.transition =
        "opacity .8s ease, transform .8s ease";

    cardSection.style.opacity =
        "0";

    cardSection.style.transform =
        "scale(.95)";


    await sleep(800);


    /* ==============================================
       OCULTAR COMPLETAMENTE LA TARJETA
    ============================================== */

    cardSection.classList.add(
        "hidden"
    );

    cardSection.classList.remove(
        "fade-out"
    );

    cardSection.style.opacity =
        "";

    cardSection.style.transform =
        "";


    /* ==============================================
       PREPARAR PANTALLA DEL PASTEL
    ============================================== */

    cakeSection.classList.remove(
        "hidden"
    );

    cakeSection.classList.remove(
        "fade-in"
    );


    /*
     * MUY IMPORTANTE
     * Forzamos que la sección sea visible
     */

    cakeSection.style.display =
        "flex";

    cakeSection.style.opacity =
        "0";

    cakeSection.style.transform =
        "scale(.96)";


    /* ==============================================
       FORZAR ACTUALIZACIÓN DEL NAVEGADOR
    ============================================== */

    void cakeSection.offsetWidth;


    /* ==============================================
       ANIMACIÓN DE ENTRADA
    ============================================== */

    cakeSection.style.transition =
        "opacity .9s ease, transform .9s ease";

    cakeSection.style.opacity =
        "1";

    cakeSection.style.transform =
        "scale(1)";


    console.log(
        "✅ Pantalla del pastel visible"
    );

}

continueBtn.addEventListener(
    "click",
    goToCake
);


/* =========================================================
   SOPLAR LA VELA
========================================================= */

let candleBlown =
    false;


async function blowCandle() {

    if (candleBlown) {

        return;

    }


    candleBlown = true;


    blowBtn.disabled =
        true;


    blowBtn.innerHTML =
        '<i class="fa-solid fa-wind"></i> Soplando...';


    /* Viento */

    flame.style.animationDuration =
        "0.06s";


    await sleep(1200);


    /* Apagar */

    flame.classList.add(
        "out"
    );


    blowBtn.innerHTML =
        '<i class="fa-solid fa-heart"></i> ¡Deseo pedido!';


    await sleep(700);


    /* Mostrar mensaje */

    wishMessage.style.opacity =
        "1";


    await sleep(3000);


    /* Ir al final */

    goToEnding();

}


blowBtn.addEventListener(
    "click",
    blowCandle
);


/* =========================================================
   FINAL
========================================================= */

async function goToEnding() {

    cakeSection.classList.add(
        "fade-out"
    );


    await sleep(800);


    cakeSection.classList.add(
        "hidden"
    );


    cakeSection.classList.remove(
        "fade-out"
    );


    endingSection.classList.remove(
        "hidden"
    );


    endingSection.classList.add(
        "fade-in"
    );

}


/* =========================================================
   PREVENIR ERRORES DE IMÁGENES
========================================================= */

document.querySelectorAll(
    "img"
).forEach(img => {

    img.addEventListener(
        "error",
        function() {

            console.log(
                "Imagen no encontrada:",
                this.src
            );

        }
    );

});


/* =========================================================
   MENSAJE DE INICIO EN CONSOLA
========================================================= */

console.log(
    "💗 Tarjeta de cumpleaños de Gabi cargada correctamente."
);

console.log(
    "🎂 27 años"
);

