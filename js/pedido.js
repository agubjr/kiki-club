const SUPABASE_URL =
    "https://vngivzlvtatbdmjvxrno.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_vZoTJbyPx7Gl4Mf9b9-FiQ_GeyOA2hS";


const supabaseClient =
    supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );



const formulario =
    document.querySelector(
        "#pedido-form"
    );


const boton =
    document.querySelector(
        "#submit-btn"
    );


const estado =
    document.querySelector(
        "#form-status"
    );



function obtenerValor(id) {

    return document
        .getElementById(id)
        .value
        .trim();

}



function valorOpcional(id) {

    const valor =
        obtenerValor(id);

    if (valor === "") {

        return null;

    }

    return valor;

}



formulario.addEventListener(
    "submit",
    async (event) => {


        event.preventDefault();


        if (
            !formulario.reportValidity()
        ) {

            return;

        }



        boton.disabled =
            true;


        boton.textContent =
            "enviando tu cartita...";


        estado.textContent =
            "";


        estado.className =
            "form-status";



        const pedido = {


            nombre_completo:
                obtenerValor(
                    "nombre_completo"
                ),


            rut:
                valorOpcional(
                    "rut"
                ),


            correo:
                obtenerValor(
                    "correo"
                ),


            telefono:
                obtenerValor(
                    "telefono"
                ),


            instagram:
                valorOpcional(
                    "instagram"
                ),


            region:
                obtenerValor(
                    "region"
                ),


            comuna:
                obtenerValor(
                    "comuna"
                ),


            calle:
                obtenerValor(
                    "calle"
                ),


            numero:
                obtenerValor(
                    "numero"
                ),


            departamento:
                valorOpcional(
                    "departamento"
                ),


            referencia_direccion:
                valorOpcional(
                    "referencia_direccion"
                ),


            tipo_carta:
                obtenerValor(
                    "tipo_carta"
                ),


            nombre_destinatario:
                valorOpcional(
                    "nombre_destinatario"
                ),


            mensaje:
                obtenerValor(
                    "mensaje"
                ),


            fecha_deseada:
                valorOpcional(
                    "fecha_deseada"
                ),


            observaciones:
                valorOpcional(
                    "observaciones"
                ),


            metodo_contacto:
                obtenerValor(
                    "metodo_contacto"
                )

        };



        const { error } =
            await supabaseClient

                .from(
                    "pedidos"
                )

                .insert(
                    pedido
                );



        if (error) {


            console.error(
                "Error:",
                error
            );


            estado.textContent =
                "No pudimos enviar tu pedido. Intenta nuevamente ♡";


            estado.className =
                "form-status error";


            boton.disabled =
                false;


            boton.textContent =
                "enviar mi pedido ♡";


            return;

        }



        estado.textContent =
            "¡Tu pedido fue enviado! Nos pondremos en contacto contigo ♡";


        estado.className =
            "form-status success";


        formulario.reset();


        boton.disabled =
            false;


        boton.textContent =
            "enviar mi pedido ♡";


    }
);