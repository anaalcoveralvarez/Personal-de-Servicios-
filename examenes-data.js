const EXAMENES_ANTERIORES = [
  {
    "id": "convocatoria-2025",
    "title": "Examen / Simulacro Convocatoria 2025 (20 Preguntas)",
    "year": "2025",
    "duration_minutes": 25,
    "notes": "Cubre los 4 temas comunes y los 7 temas específicos con cronómetro y explicación detallada.",
    "questions": [
      {
        "topic": "Común 1 · Constitución y Estatuto",
        "q": "¿En qué fecha entró en vigor la Constitución Española de 1978?",
        "options": [
          "6 de diciembre de 1978",
          "27 de diciembre de 1978",
          "29 de diciembre de 1978",
          "31 de octubre de 1978"
        ],
        "ans": 2,
        "exp": "La Constitución Española de 1978 entró en vigor el 29 de diciembre de 1978, día de su publicación en el BOE."
      },
      {
        "topic": "Común 1 · Estatuto CyL",
        "q": "¿Qué norma institucional básica regula actualmente la Comunidad de Castilla y León?",
        "options": [
          "Ley Orgánica 4/1983",
          "Ley Orgánica 14/2007",
          "Ley 7/2005",
          "Real Decreto Legislativo 5/2015"
        ],
        "ans": 1,
        "exp": "El Estatuto de Autonomía de Castilla y León vigente corresponde a la reforma aprobada por la Ley Orgánica 14/2007, de 30 de noviembre."
      },
      {
        "topic": "Común 2 · Administración CyL",
        "q": "¿Cómo se denominan los órganos territoriales de la Junta de Castilla y León en cada provincia?",
        "options": [
          "Subdelegaciones del Gobierno",
          "Delegaciones Territoriales",
          "Mancomunidades Provinciales",
          "Consejos Comarcales"
        ],
        "ans": 1,
        "exp": "En cada una de las nueve provincias de Castilla y León existe una Delegación Territorial de la Junta."
      },
      {
        "topic": "Común 3 · TREBEP y Convenio",
        "q": "¿Qué norma pactada regula las condiciones laborales del personal laboral de la Administración de Castilla y León?",
        "options": [
          "El Convenio Colectivo del personal laboral de la JCYL",
          "El Código Civil",
          "La Ley de Bases del Régimen Local",
          "El Estatuto Marco"
        ],
        "ans": 0,
        "exp": "El Convenio Colectivo del personal laboral de la JCYL regula clasificación, jornada, permisos, retribuciones y régimen disciplinario del personal laboral."
      },
      {
        "topic": "Común 4 · Discapacidad y Accesibilidad",
        "q": "¿Qué ocurre respecto al acceso de una persona con discapacidad acompañada de perro de asistencia a los edificios públicos de Castilla y León?",
        "options": [
          "Tiene derecho de libre acceso en los edificios y dependencias públicas",
          "Solo puede entrar si no hay usuarios",
          "Necesita permiso previo por escrito del alcalde",
          "Está prohibido en centros administrativos"
        ],
        "ans": 0,
        "exp": "La normativa sobre accesibilidad y perros de asistencia garantiza el libre acceso a los espacios y dependencias públicas."
      },
      {
        "topic": "Específico 1 · Lavado y Planchado",
        "q": "¿Qué debe hacerse con la ropa antes de iniciar el lavado para evitar desteñidos y daños en las fibras?",
        "options": [
          "Clasificarla por color, tejido y grado de suciedad",
          "Mezclar siempre prendas blancas y oscuras",
          "Lavar cualquier tejido a máxima temperatura",
          "Dejarla mojada días sin airear"
        ],
        "ans": 0,
        "exp": "La clasificación previa por color, tipo de tejido y suciedad es esencial para proteger las prendas y lograr un buen lavado."
      },
      {
        "topic": "Específico 2 · Limpieza e Instalaciones",
        "q": "¿Cuál es el orden correcto al realizar limpieza y desinfección sobre una superficie?",
        "options": [
          "Desinfectar primero y no limpiar nunca",
          "Limpiar previamente para retirar suciedad y materia orgánica, y después desinfectar",
          "Aplicar cera antes de limpiar",
          "Frotar con estropajo abrasivo en cualquier superficie"
        ],
        "ans": 1,
        "exp": "Debe limpiarse antes de desinfectar porque la materia orgánica puede inactivar o dificultar la acción del desinfectante."
      },
      {
        "topic": "Específico 3 · Comedores",
        "q": "¿Qué incluye la puesta a punto de un comedor antes de comenzar el servicio?",
        "options": [
          "Preparar mesas, sillas, menaje y condiciones de orden y limpieza",
          "Cerrar las puertas con llave",
          "Tramitar expedientes administrativos",
          "Repartir correo postal"
        ],
        "ans": 0,
        "exp": "La puesta a punto consiste en dejar el comedor, mobiliario y menaje preparados, limpios y ordenados para el servicio."
      },
      {
        "topic": "Específico 4 · PRL y Emergencias",
        "q": "Al levantar manualmente una carga del suelo, ¿cómo conviene actuar?",
        "options": [
          "Encorvar la espalda y tirar con fuerza brusca",
          "Mantener la espalda recta, acercar la carga y hacer fuerza con las piernas",
          "Girar la cintura mientras se eleva el peso",
          "Mantener las piernas rígidas sin doblar rodillas"
        ],
        "ans": 1,
        "exp": "La técnica segura consiste en mantener la espalda recta, acercar la carga al cuerpo y realizar el esfuerzo con las piernas."
      },
      {
        "topic": "Específico 5 · Símbolos de Lavandería",
        "q": "Si en la etiqueta de una prenda aparece una tina de lavado tachada con una cruz, ¿qué significa?",
        "options": [
          "Que se puede lavar a 90 °C",
          "Que no debe lavarse con agua",
          "Que admite lejía sin restricción",
          "Que debe plancharse al vapor"
        ],
        "ans": 1,
        "exp": "El símbolo de lavado tachado indica que la prenda no debe lavarse con agua."
      },
      {
        "topic": "Específico 6 · Etiquetado y Residuos",
        "q": "¿Qué gas tóxico se produce al mezclar lejía con amoniaco?",
        "options": [
          "Cloramina",
          "Nitrógeno",
          "Oxígeno puro",
          "Vapor inocuo"
        ],
        "ans": 0,
        "exp": "Mezclar lejía con amoniaco desprende cloramina, un gas tóxico para las vías respiratorias."
      },
      {
        "topic": "Específico 7 · Higiene Alimentaria",
        "q": "¿En qué momento es imprescindible lavarse las manos cuando se trabaja en áreas vinculadas a alimentos o comedores?",
        "options": [
          "Solo al terminar la semana",
          "Antes de manipular alimentos, tras ir al aseo o tocar residuos/superficies sucias",
          "Únicamente si se ven manchas visibles",
          "Solo al comenzar la jornada"
        ],
        "ans": 1,
        "exp": "El lavado frecuente de manos en momentos críticos evita la transmisión de microorganismos a los alimentos."
      },
      {
        "topic": "Específico 2 · Superficies",
        "q": "¿Qué tipo de producto se recomienda habitualmente para limpiar suelos de mármol o terrazo?",
        "options": [
          "Ácidos fuertes o salfumán",
          "Detergentes neutros",
          "Disolventes agresivos sin ventilación",
          "Lejía concentrada sin aclarar"
        ],
        "ans": 1,
        "exp": "El mármol y el terrazo son sensibles a los ácidos; los detergentes neutros resultan adecuados para su limpieza habitual."
      },
      {
        "topic": "Específico 4 · Emergencias",
        "q": "Durante una evacuación por emergencia en un edificio público, ¿qué debe evitarse siempre?",
        "options": [
          "Seguir las rutas señalizadas",
          "Utilizar los ascensores",
          "Mantener el orden",
          "Dirigirse al punto de reunión"
        ],
        "ans": 1,
        "exp": "Nunca deben utilizarse los ascensores durante una evacuación de emergencia."
      },
      {
        "topic": "Específico 6 · Residuos",
        "q": "¿En qué contenedor se depositan habitualmente envases de plástico, latas y briks?",
        "options": [
          "Contenedor amarillo",
          "Contenedor azul",
          "Contenedor verde de vidrio",
          "Fracción orgánica"
        ],
        "ans": 0,
        "exp": "El contenedor amarillo está destinado a envases ligeros (plásticos, latas y briks)."
      },
      {
        "topic": "Común 1 · Constitución",
        "q": "¿Cuáles son los valores superiores del ordenamiento jurídico según el artículo 1.1 de la Constitución Española?",
        "options": [
          "La libertad, la justicia, la igualdad y el pluralismo político",
          "El orden, la disciplina, la unidad y la riqueza",
          "La igualdad, la obediencia y el ahorro",
          "La justicia, la paz y la tradición"
        ],
        "ans": 0,
        "exp": "El artículo 1.1 proclama como valores superiores la libertad, la justicia, la igualdad y el pluralismo político."
      },
      {
        "topic": "Común 4 · Prevención",
        "q": "¿Qué criterio preventivo es prioritario según la normativa de prevención de riesgos laborales?",
        "options": [
          "Anteponer la protección colectiva a la individual",
          "Sustituir la prevención por actuar tras el accidente",
          "Usar EPIs sin evaluar riesgos",
          "Dejar la seguridad sin instrucciones"
        ],
        "ans": 0,
        "exp": "Adoptar medidas que antepongan la protección colectiva a la individual es uno de los principios de la acción preventiva."
      },
      {
        "topic": "Específico 1 · Almacenamiento de Ropa",
        "q": "¿Cómo debe almacenarse la ropa limpia una vez lavada y planchada?",
        "options": [
          "En lugar limpio, seco y ventilado, separada de la ropa sucia",
          "Junto a la ropa sucia o húmeda",
          "En bolsas cerradas húmedas",
          "Sobre el suelo del almacén"
        ],
        "ans": 0,
        "exp": "La ropa limpia debe mantenerse separada de la ropa sucia, en condiciones higiénicas, secas y ventiladas."
      },
      {
        "topic": "Específico 3 · Atención en Comedor",
        "q": "¿Qué actitud debe mantenerse en la atención a las personas usuarias del comedor?",
        "options": [
          "Trato cordial, respetuoso y atento",
          "Trato distante o brusco",
          "Ignorar las consultas del usuario",
          "Descuidar la higiene por ir rápido"
        ],
        "ans": 0,
        "exp": "La atención al público exige amabilidad, respeto y eficacia sin perder de vista la seguridad e higiene."
      },
      {
        "topic": "Específico 7 · Vestimenta e Higiene",
        "q": "¿Cómo debe ser la ropa de trabajo del personal que manipula o está en contacto con alimentos?",
        "options": [
          "Limpia, adecuada y exclusiva para el trabajo, con cabello recogido/cubierto según proceda",
          "La misma ropa de calle usada fuera del centro",
          "Con pulseras o anillos sueltos",
          "Sucia si lleva delantal encima"
        ],
        "ans": 0,
        "exp": "La vestimenta laboral debe mantenerse limpia y adecuada para evitar contaminar alimentos o superficies."
      }
    ]
  },
  {
    "id": "convocatoria-2024",
    "title": "Examen / Simulacro Convocatoria 2024 (15 Preguntas)",
    "year": "2024",
    "duration_minutes": 20,
    "notes": "Repaso cronometrado de normas básicas, limpieza, lavandería, comedores, higiene y emergencias.",
    "questions": [
      {
        "topic": "Común 1 · Estatuto CyL",
        "q": "¿Quién ostenta la suprema representación de la Comunidad de Castilla y León?",
        "options": [
          "El Presidente de la Junta de Castilla y León",
          "El Alcalde de Valladolid",
          "El Defensor del Pueblo",
          "El Delegado del Gobierno"
        ],
        "ans": 0,
        "exp": "El Presidente de la Junta ostenta la suprema representación de la Comunidad de Castilla y León."
      },
      {
        "topic": "Común 4 · Igualdad",
        "q": "¿Qué persigue la política de igualdad entre mujeres y hombres en las Administraciones Públicas?",
        "options": [
          "Garantizar la igualdad real y efectiva y eliminar discriminaciones por razón de sexo",
          "Mantener desigualdades por sexo",
          "Limitar el acceso a puestos operativos",
          "Ignorar el lenguaje no sexista"
        ],
        "ans": 0,
        "exp": "Busca asegurar la igualdad efectiva de trato y oportunidades y prevenir cualquier discriminación por razón de sexo."
      },
      {
        "topic": "Específico 2 · Útiles de Limpieza",
        "q": "¿Por qué es importante limpiar y cuidar los útiles de limpieza al terminar su uso?",
        "options": [
          "Para evitar que acumulen suciedad o gérmenes y prolongar su vida útil",
          "Solo por estética",
          "No es necesario limpiarlos",
          "Para que se sequen pegados"
        ],
        "ans": 0,
        "exp": "Limpiar y mantener los útiles previene focos de suciedad/contaminación y alarga su durabilidad."
      },
      {
        "topic": "Específico 4 · Primeros Auxilios",
        "q": "¿Qué significan las siglas PAS en primeros auxilios?",
        "options": [
          "Proteger, Avisar, Socorrer",
          "Parar, Avisar, Salir",
          "Prevenir, Actuar, Sanar",
          "Proteger, Ayudar, Seguir"
        ],
        "ans": 0,
        "exp": "La conducta PAS consiste en Proteger el entorno, Avisar a emergencias y Socorrer a la persona afectada."
      },
      {
        "topic": "Específico 5 · Símbolos de Lavandería",
        "q": "¿Qué representa un círculo dentro de un cuadrado en las etiquetas textiles?",
        "options": [
          "El secado en secadora",
          "El planchado a vapor",
          "El lavado a mano",
          "La prohibición de tender"
        ],
        "ans": 0,
        "exp": "El círculo dentro de un cuadrado indica secado en secadora."
      },
      {
        "topic": "Específico 6 · Dosificación y Ecología",
        "q": "¿Qué beneficio tiene dosificar correctamente los productos de limpieza?",
        "options": [
          "Evita excesos, reduce el impacto ambiental y mantiene la eficacia sin malgastar",
          "Aumenta la toxicidad",
          "Hace innecesario leer la etiqueta",
          "Impide ventilar"
        ],
        "ans": 0,
        "exp": "Respetar la dosificación ahorra producto, reduce residuos químicos y cuida el medio ambiente."
      },
      {
        "topic": "Específico 7 · Higiene Alimentaria",
        "q": "¿Por qué conviene evitar llevar anillos, pulseras o relojes sueltos al manipular alimentos?",
        "options": [
          "Porque pueden caer o acumular suciedad y dificultan el lavado correcto de manos",
          "Porque dañan las servilletas",
          "Porque impiden ver la hora",
          "No supone ningún riesgo"
        ],
        "ans": 0,
        "exp": "Los objetos personales dificultan la higiene de manos y pueden provocar contaminación física."
      },
      {
        "topic": "Específico 3 · Comedores",
        "q": "¿Qué debe hacerse tras finalizar un turno de comedor?",
        "options": [
          "Recoger ordenadamente, limpiar y desinfectar mesas y zonas de servicio y gestionar residuos",
          "Dejar los restos hasta el día siguiente",
          "Mezclar cristalería rota con lencería limpia",
          "Apagar las luces sin revisar"
        ],
        "ans": 0,
        "exp": "La recogida ordenada y la limpieza/desinfección posterior aseguran la salubridad del espacio."
      },
      {
        "topic": "Específico 4 · Emergencias",
        "q": "Si se produce un conato de incendio, ¿cuál es la pauta correcta?",
        "options": [
          "Dar la voz de alarma / activar el aviso según protocolo y actuar con seguridad sin asumir riesgos temerarios",
          "Abrir ventanas para avivar el fuego",
          "Ocultarse",
          "Ignorarlo"
        ],
        "ans": 0,
        "exp": "Avisar de inmediato y seguir el plan de emergencia del centro es prioritario."
      },
      {
        "topic": "Común 1 · Constitución",
        "q": "¿Cuál es la forma política del Estado español según la Constitución?",
        "options": [
          "La Monarquía parlamentaria",
          "La República presidencialista",
          "La Monarquía absoluta",
          "El Estado confederal"
        ],
        "ans": 0,
        "exp": "El artículo 1.3 establece que la forma política del Estado español es la Monarquía parlamentaria."
      },
      {
        "topic": "Común 3 · Empleo Público",
        "q": "¿Qué deber corresponde a los empleados públicos en el ejercicio de sus funciones?",
        "options": [
          "Desempeñar con diligencia las tareas asignadas y velar por los intereses generales",
          "Actuar por simpatías personales",
          "Divulgar datos reservados",
          "Ignorar las normas de seguridad"
        ],
        "ans": 0,
        "exp": "El servicio a los ciudadanos y a los intereses generales es eje de la función pública."
      },
      {
        "topic": "Específico 1 · Planchado",
        "q": "¿Qué debe comprobarse antes de planchar una prenda?",
        "options": [
          "Su etiqueta de composición y temperatura permitida",
          "Solo el color de los botones",
          "Usar siempre la máxima temperatura",
          "Planchar sobre el suelo"
        ],
        "ans": 0,
        "exp": "Comprobar la etiqueta evita quemar o deteriorar fibras delicadas."
      },
      {
        "topic": "Específico 6 · Residuos",
        "q": "¿Qué se deposita en el contenedor específico verde de vidrio?",
        "options": [
          "Botellas, tarros y frascos de vidrio",
          "Plásticos y latas",
          "Pilas",
          "Papel y cartón"
        ],
        "ans": 0,
        "exp": "El contenedor verde de vidrio está destinado a envases de vidrio."
      },
      {
        "topic": "Específico 2 · Ventilación",
        "q": "¿Por qué es importante ventilar los espacios al aplicar productos de limpieza?",
        "options": [
          "Para renovar el aire y reducir la concentración de vapores o gases",
          "Para secar los muebles al instante",
          "Para apagar las luces",
          "No aporta nada"
        ],
        "ans": 0,
        "exp": "La ventilación renueva el aire interior y reduce la inhalación de vapores de productos."
      },
      {
        "topic": "Común 4 · Accesibilidad",
        "q": "¿Qué significa accesibilidad universal en los servicios públicos?",
        "options": [
          "Que entornos, bienes, procesos y servicios sean utilizables por todas las personas en igualdad de condiciones",
          "Que solo accedan personas sin discapacidad",
          "Que existan barreras",
          "Que se limite la información"
        ],
        "ans": 0,
        "exp": "La accesibilidad universal garantiza el acceso y uso autónomo y seguro por todas las personas."
      }
    ]
  }
];
