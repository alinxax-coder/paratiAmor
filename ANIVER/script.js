/* ----------------------------- */
/* EVITAR QUE EL LOGIN APAREZCA DOS VECES */
/* ----------------------------- */

// Si ya se validó antes, no mostrar login nuevamente
if (sessionStorage.getItem("acceso") === "ok") {
    window.addEventListener("DOMContentLoaded", () => {
        const login = document.getElementById("login");
        const contenido = document.getElementById("contenido");

        if (login) login.style.display = "none";
        if (contenido) contenido.style.display = "block";
    });
}



/* ----------------------------- */
/* VALIDAR LOGIN 🔐 */
/* ----------------------------- */
function validar() {
    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");
    const login = document.getElementById("login");
    const contenido = document.getElementById("contenido");
    const musica = document.getElementById("musica");

    // 💙 Cambia la contraseña aquí
    const correcta = "14-11-24";

    if (pass === correcta) {
        // Guardar que ya entró
        sessionStorage.setItem("acceso", "ok");

        if (login) login.style.display = "none";
        if (contenido) contenido.style.display = "block";
        document.body.style.overflow = "auto";

        // Reproducir la música si no se estaba reproduciendo
        if (musica && musica.paused) {
            musica.play();
        }
    } else {
        if (error) error.innerText = "Fecha incorrecta mi amor 💔🥺";
    }
    
}



/* ----------------------------- */
/* BOTÓN "TE AMO" — lluvia de TE AMO */
/* ----------------------------- */
document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("botonTeAmo");
    if (boton) {
        boton.addEventListener("click", () => {
            const numTextos = 50; // Aumenta la cantidad de "TE AMO"
            for (let i = 0; i < numTextos; i++) {
                const texto = document.createElement("div");
                texto.className = "teamo";
                texto.innerText = "TE AMO 💙";

                // Posiciona los "TE AMO" aleatoriamente en la pantalla
                texto.style.left = Math.random() * 100 + "vw";
                texto.style.top = Math.random() * 100 + "vh"; // Usar vh para la altura

                // Ajusta el tamaño y la opacidad para que se vean mejor
                texto.style.fontSize = (20 + Math.random() * 30) + "px";
                texto.style.opacity = 0.7 + Math.random() * 0.3;

                document.body.appendChild(texto);

                setTimeout(() => {
                    texto.remove();
                }, 3000);
            }
        });
    }

    // Obtener el botón de la carta
    const botonCarta = document.getElementById("btn-carta");
    if (botonCarta) {
        botonCarta.addEventListener("click", (event) => {
            event.preventDefault(); // Evitar que el enlace recargue la página
            cargarCarta();
        });
    }
});

/* ----------------------------- */
/* CORAZONES FLOTANDO INFINITOS */
/* ----------------------------- */
function crearCorazones() {
    setInterval(() => {
        const corazon = document.createElement("div");
        corazon.classList.add("corazon-flotante");
        corazon.innerHTML = "💙";

        corazon.style.left = Math.random() * 100 + "vw";
        corazon.style.fontSize = (20 + Math.random() * 25) + "px";

        document.body.appendChild(corazon);

        setTimeout(() => {
            corazon.remove();
        }, 6000);
    }, 700);
}

/* ----------------------------- */
/* PARTÍCULAS BRILLANTES */
/* ----------------------------- */
function crearParticulas() {
    setInterval(() => {
        const p = document.createElement("div");
        p.classList.add("particula");

        p.style.left = Math.random() * 100 + "vw";

        document.body.appendChild(p);

        setTimeout(() => {
            p.remove();
        }, 4000);
    }, 500);
}

/* ----------------------------- */
/* MÚSICA — evitar bloqueo */
/* ----------------------------- */
document.addEventListener("DOMContentLoaded", () => {
    const musica = document.getElementById("musica");
    if (musica) {
        musica.play().catch(error => {
            // Autoplay fue bloqueado, mostrar un botón para reproducir
            console.log("Autoplay bloqueado:", error);
            const botonMusica = document.createElement("button");
            botonMusica.innerText = "Reproducir Música";
            botonMusica.addEventListener("click", () => {
                musica.play();
                botonMusica.style.display = "none";
            });
            document.body.appendChild(botonMusica);
        });
    }
});

crearCorazones();
crearParticulas();

/* ----------------------------- */
/* CARGAR CARTA DINÁMICAMENTE */
/* ----------------------------- */
function cargarCarta() {
    const paginaContenido = document.getElementById("pagina-contenido");
    if (paginaContenido) {
        paginaContenido.innerHTML = `
            <!-- ======================= -->
            <!--        LA CARTA         -->
            <!-- ======================= -->
            <h2 class="titulo-carta">Feliz Aniversario Amor💌</h2>

           <div class="carta">
    <p class="texto-carta">
        Hoy se cumple un año desde que nuestra historia de amor comenzó, y quiero agradecerte por todo lo que has hecho por mí 🥺. Gracias por ser mi roca, mi compañero de aventuras y mi mejor amigo, a pesar de la distancia que nos separa 🥹. Me siento tan afortunada de tenerte a mi lado 🥰🥹.

Gracias por aguantarme, por escucharme, por calmarme en mis momentos de enojo y por hacerme reír en mis momentos de tristeza 🥰. Me encanta cómo siempre sabes qué hacer para hacerme feliz ♥️. Gracias por cumplir todos mis caprichos, por ser tan detallista y por hacerme sentir tan especial 💗.

Eres un hombre increíble, amoroso y generoso, y no sé qué haría sin ti ❤️‍🩹. Gracias por darme todo de ti, por ser mi todo 🫂. Me gusta cuando me haces enojar, porque me hace sentir viva y me hace darme cuenta de cuánto te amo 🤪.

Amo todo de ti, desde la forma en que sonríes hasta la forma en que me miras 😍. Gracias por aceptarme tal y como soy, con mis defectos y todo 🙏. Me siento tan afortunada de tener a alguien como tú en mi vida 💕.

Quiero que cumplamos muchos años más juntos, que sigamos creciendo y aprendiendo juntos, y que siempre estemos ahí el uno para el otro 🤝. Eres mi mejor amigo, mi confidente, mi todo 💯. Siempre estaré para ti, en los buenos y en los malos momentos, en la salud y en la enfermedad, en la riqueza y en la pobreza 🙏.

Te amo más de lo que las palabras pueden expresar, más de lo que puedo imaginar, más de lo que puedo soñar 💭. Eres el amor de mi vida, mi razón de ser, mi todo 🌟.

Y quiero hacer tantas cosas maravillosas contigo... Viajar por el mundo, conocer nuevos lugares, probar nuevos sabores, vivir nuevas aventuras 🌎. Quiero hacer mucho dinero, para que podamos tener todo lo que deseamos, para que podamos vivir la vida que queremos 💸. Quiero comprar una casa gigante, con un jardín enorme, con una piscina, con un lugar para nuestros hijos para que jueguen 🏠. Quiero casarme contigo, en una boda hermosa, con nuestros amigos y familiares, con un vestido blanco, con un anillo de diamantes 💎. Quiero tener una familia hermosa, con hijos que se parezcan a ti, con una vida llena de amor, de risas, de aventuras 👪.

Quiero tener carros, motos, todo lo que queramos, porque contigo, todo es posible 🚗. Quiero vivir la vida al máximo, con pasión, con amor, con ilusión 🥺Eres la mejor casualidad que me pudo pasar, lo mejor que me ha pasado en la vida. Me has hecho tan feliz, me has hecho sentir tan amada, tan especial. Gracias por ser tú, gracias por ser mío 💕. Te amo infinitamente 🌌.                                                                                                                                                              

¡Feliz aniversario, mi amor! 🥳 Estoy emocionada de ver qué nos depara el futuro, y sé que juntos podemos superar cualquier obstáculo 💪. Te amo, te amo, te amo... 🌹💋   
    </p>

    <div class="contenedor-imagenes">
        <img src="assets/dibujo1.png" class="dibujo">
        <img src="assets/dibujo2.png" class="dibujo">
        <img src="assets/dibujo7.jpeg" class="dibujo">
    </div>

    <img src="assets/dibujo3.png" class="dibujo dibujo-inferior">

    <p class="mensaje-final">C.M & Y juntos por siempre 💙</p>
</div>
            <div id="corazonesAnimados"></div>

            <a href="#" id="btn-inicio" class="btn-carta" style="display:block;text-align:center;margin-top:30px;">
                Volver al inicio 💙
            </a>
        `;

        //Añadir event listener al botón de inicio
        const botonInicio = document.getElementById("btn-inicio");
        if (botonInicio) {
            botonInicio.addEventListener("click", (event) => {
                event.preventDefault();
                cargarInicio();
            });
        }

        crearCorazones();
    }
}

/* ----------------------------- */
/* CARGAR INICIO DINÁMICAMENTE */
/* ----------------------------- */
/* ----------------------------- */
/* CARGAR INICIO DINÁMICAMENTE */
/* ----------------------------- */
function cargarInicio() {
    const paginaContenido = document.getElementById("pagina-contenido");
    if (paginaContenido) {
        paginaContenido.innerHTML = `
            <!-- ======================= -->
            <!--      MENÚ PRINCIPAL     -->
            <!-- ======================= -->
            <div class="contenedor-menu">
                <h1 class="titulo-menu">Para el mejor novio 💙</h1>
<img src="assets/dibujo4.png" class="dibujo">
                <button id="botonTeAmo" class="btn-amo">Presióname</button>

                <a href="#" id="btn-carta" class="btn-carta">Ver Carta 💌</a>

               
            </div>
        `;

        //Volver a añadir event listener al botón de carta
        const botonCarta = document.getElementById("btn-carta");
        if (botonCarta) {
            botonCarta.addEventListener("click", (event) => {
                event.preventDefault(); // Evitar que el enlace recargue la página
                cargarCarta();
            });
        }
    }
}