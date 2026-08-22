/* =========================================================
   NEXUS PROVEEDORES
   SISTEMA DE CALIFICACIÓN
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".card");


    /* =====================================================
       RECORRER CADA PROVEEDOR
    ===================================================== */

    cards.forEach((card, index) => {

        const stars = card.querySelectorAll(".star");
        const ratingText = card.querySelector(".rating-text");

        if (!stars.length || !ratingText) {
            return;
        }


        /* =================================================
           ID ÚNICO PARA CADA PROVEEDOR
        ================================================= */

        const providerId = `nexus-proveedor-${index + 1}`;


        /* =================================================
           TEXTOS DE CALIFICACIÓN
        ================================================= */

        const ratingMessages = {

            0: "Sin calificación",

            1: "⭐ Muy malo",

            2: "⭐⭐ Malo",

            3: "⭐⭐⭐ Regular",

            4: "⭐⭐⭐⭐ Muy bueno",

            5: "⭐⭐⭐⭐⭐ Excelente"

        };


        /* =================================================
           MOSTRAR ESTRELLAS
        ================================================= */

        function updateStars(rating) {

            stars.forEach((star, starIndex) => {

                if (starIndex < rating) {

                    star.classList.add("selected");

                } else {

                    star.classList.remove("selected");

                }

            });


            ratingText.textContent =
                ratingMessages[rating] ||
                "Sin calificación";
        }


        /* =================================================
           RECUPERAR CALIFICACIÓN
        ================================================= */

        const savedRating =
            localStorage.getItem(providerId);


        if (savedRating !== null) {

            const rating =
                Number(savedRating);

            updateStars(rating);

        } else {

            updateStars(0);

        }


        /* =================================================
           CLICK EN ESTRELLA
        ================================================= */

        stars.forEach((star, starIndex) => {

            star.addEventListener("click", () => {

                const rating =
                    starIndex + 1;


                /* Guardar */

                localStorage.setItem(
                    providerId,
                    rating
                );


                /* Actualizar */

                updateStars(rating);


                /* Animación */

                star.classList.add("star-animation");


                setTimeout(() => {

                    star.classList.remove(
                        "star-animation"
                    );

                }, 400);

            });


            /* =================================================
               HOVER
            ================================================= */

            star.addEventListener("mouseenter", () => {

                stars.forEach((hoverStar, hoverIndex) => {

                    if (hoverIndex <= starIndex) {

                        hoverStar.classList.add(
                            "hovered"
                        );

                    } else {

                        hoverStar.classList.remove(
                            "hovered"
                        );

                    }

                });

            });

        });


        /* =================================================
           QUITAR HOVER
        ================================================= */

        const starsContainer =
            card.querySelector(".stars");


        starsContainer.addEventListener(
            "mouseleave",
            () => {

                stars.forEach(star => {

                    star.classList.remove(
                        "hovered"
                    );

                });

            }
        );

    });


    /* =====================================================
       ANIMACIÓN DE ENTRADA
    ===================================================== */

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    cards.forEach(card => {

        observer.observe(card);

    });

});