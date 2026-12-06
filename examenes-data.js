const EXAMENES_ANTERIORES = [
  {
    "id": "convocatoria-2025",
    "title": "Examen / Simulacro Convocatoria 2025 (20 Preguntas)",
    "year": "2025",
    "duration_minutes": 25,
    "notes": "Preguntas representativas de los 4 temas comunes y 7 temas específicos con cronómetro y respuestas explicadas.",
    "questions": [
      {
        "topic": "Común 1 · Constitución",
        "q": "¿En qué fecha entró en vigor la Constitución Española de 1978?",
        "options": [
          "6 de diciembre de 1978",
          "27 de diciembre de 1978",
          "29 de diciembre de 1978",
          "31 de octubre de 1978"
        ],
        "ans": 2,
        "exp": "La Constitución Española entró en vigor el 29 de diciembre de 1978, día de su publicación en el BOE."
      },
      {
        "topic": "Común 1 · Estatuto CyL",
        "q": "¿Qué Ley Orgánica aprobó la reforma vigente del Estatuto de Autonomía de Castilla y León?",
        "options": [
          "Ley Orgánica 4/1983",
          "Ley Orgánica 14/2007",
          "Ley 7/2005",
          "RDL 5/2015"
        ],
        "ans": 1,
        "exp": "La Ley Orgánica 14/2007, de 30 de noviembre, reformó el Estatuto de Autonomía de Castilla y León."
      },
      {
        "topic": "Común 2 · Administración CyL",
        "q": "¿Cómo se denominan los órganos periféricos de la Junta de Castilla y León en cada provincia?",
        "options": [
          "Subdelegaciones del Gobierno",
          "Delegaciones Territoriales",
          "Mancomunidades",
          "Consejos Comarcales"
        ],
        "ans": 1,
        "exp": "En cada una de las nueve provincias existe una Delegación Territorial de la Junta."
      },
      {
        "topic": "Común 3 · Convenio JCYL",
        "q": "¿Qué norma pactada regula jornada, permisos, clasificación y régimen disciplinario del personal laboral de la JCYL?",
        "options": [
          "El Convenio Colectivo del personal laboral de la JCYL",
          "El Código de Comercio",
          "La Ley Hipotecaria",
          "El Reglamento del Senado"
        ],
        "ans": 0,
        "exp": "El Convenio Colectivo del personal laboral de la Administración de Castilla y León regula sus condiciones de trabajo."
      },
      {
        "topic": "Común 4 · Accesibilidad",
        "q": "¿Qué derecho tienen las personas usuarias de perros de asistencia respecto a los edificios públicos de Castilla y León?",
        "options": [
          "Libre acceso a todos los centros y dependencias públicas",
          "Solo acceso en horario nocturno",
          "Prohibición en oficinas",
          "Necesitan autorización judicial previa"
        ],
        "ans": 0,
        "exp": "La normativa autonómica reconoce el libre acceso con perro de asistencia a espacios y dependencias públicas."
      },
      {
        "topic": "Específico 1 · Lavandería",
        "q": "¿Cómo debe clasificarse la ropa antes de lavarla?",
        "options": [
          "Por color, tipo de tejido y grado de suciedad",
          "Mezclando prendas blancas y oscuras",
          "Siempre toda junta a 90 °C",
          "Sin revisar bolsillos ni etiquetas"
        ],
        "ans": 0,
        "exp": "Clasificar por color, tejido y suciedad evita desteñidos, encogimientos y daños."
      },
      {
        "topic": "Específico 2 · Limpieza",
        "q": "¿Cuál es el orden correcto cuando hay que limpiar y desinfectar una superficie?",
        "options": [
          "Desinfectar sin limpiar antes",
          "Limpiar primero para retirar suciedad/materia orgánica y desinfectar después",
          "Aplicar cera antes de limpiar",
          "Usar ácidos en mármol"
        ],
        "ans": 1,
        "exp": "La materia orgánica inactiva muchos desinfectantes, por lo que siempre debe limpiarse primero."
      },
      {
        "topic": "Específico 3 · Comedores",
        "q": "¿Qué tarea corresponde a la puesta a punto del comedor antes del servicio?",
        "options": [
          "Preparar mesas, sillas, menaje y comprobar limpieza y orden",
          "Cerrar las salidas",
          "Archivar contratos",
          "Repartir correo externo"
        ],
        "ans": 0,
        "exp": "La puesta a punto prepara el espacio y el menaje en condiciones higiénicas y ordenadas."
      },
      {
        "topic": "Específico 4 · PRL Cargas",
        "q": "Al levantar manualmente una carga del suelo, ¿qué postura protege la espalda?",
        "options": [
          "Espalda recta, carga pegada al cuerpo y fuerza con las piernas",
          "Espalda curvada y tirón brusco",
          "Girar el tronco cargando peso",
          "Piernas rígidas sin doblar rodillas"
        ],
        "ans": 0,
        "exp": "Mantener la espalda recta y flexionar las rodillas reduce la sobrecarga lumbar."
      },
      {
        "topic": "Específico 5 · Símbolos Textiles",
        "q": "¿Qué significa una tina de lavado tachada con una cruz en la etiqueta de una prenda?",
        "options": [
          "No lavar con agua",
          "Lavar a temperatura máxima",
          "Usar lejía obligatoriamente",
          "Secar en secadora"
        ],
        "ans": 0,
        "exp": "La tina tachada indica que la prenda no debe lavarse con agua."
      },
      {
        "topic": "Específico 6 · Seguridad Química",
        "q": "¿Qué gas tóxico se libera al mezclar lejía con amoniaco?",
        "options": [
          "Cloramina",
          "Nitrógeno",
          "Oxígeno",
          "Vapor de agua"
        ],
        "ans": 0,
        "exp": "La mezcla de lejía y amoniaco produce cloramina, un gas altamente irritante y tóxico."
      },
      {
        "topic": "Específico 7 · Higiene Alimentaria",
        "q": "¿Cuándo es imprescindible lavarse las manos al trabajar en contacto con alimentos o comedor?",
        "options": [
          "Antes de manipular alimentos, tras ir al aseo o tocar residuos/superficies sucias",
          "Solo al empezar la semana",
          "Únicamente si hay manchas visibles",
          "Solo al salir del turno"
        ],
        "ans": 0,
        "exp": "El lavado frecuente de manos en momentos críticos evita la contaminación alimentaria."
      },
      {
        "topic": "Específico 2 · Superficies",
        "q": "¿Qué tipo de producto conviene usar habitualmente en suelos de mármol o terrazo?",
        "options": [
          "Detergente neutro",
          "Salfumán o ácido fuerte",
          "Desincrustante ácido concentrado",
          "Lejía pura sin aclarar"
        ],
        "ans": 0,
        "exp": "El mármol y el terrazo son sensibles a los ácidos; requieren productos neutros."
      },
      {
        "topic": "Específico 4 · Emergencias",
        "q": "Durante una evacuación por emergencia en un centro público, ¿qué está prohibido utilizar?",
        "options": [
          "Los ascensores",
          "Las escaleras señalizadas",
          "Las salidas de emergencia",
          "El punto de reunión exterior"
        ],
        "ans": 0,
        "exp": "Nunca deben usarse los ascensores en caso de evacuación o incendio."
      },
      {
        "topic": "Específico 6 · Residuos",
        "q": "¿En qué contenedor se depositan envases de plástico, latas y briks?",
        "options": [
          "Contenedor amarillo",
          "Contenedor azul",
          "Contenedor verde de vidrio",
          "Contenedor marrón"
        ],
        "ans": 0,
        "exp": "El contenedor amarillo está destinado a envases ligeros."
      },
      {
        "topic": "Común 1 · Constitución",
        "q": "¿Cuáles son los valores superiores del ordenamiento jurídico según el art. 1.1 de la Constitución?",
        "options": [
          "Libertad, justicia, igualdad y pluralismo político",
          "Orden, obediencia, unidad y riqueza",
          "Igualdad, tradición y autoridad",
          "Justicia, paz y progreso"
        ],
        "ans": 0,
        "exp": "El artículo 1.1 proclama libertad, justicia, igualdad y pluralismo político."
      },
      {
        "topic": "Común 4 · Prevención",
        "q": "¿Qué principio preventivo establece la Ley 31/1995 respecto a la protección?",
        "options": [
          "Anteponer la protección colectiva a la individual",
          "Sustituir la prevención por actuar tras el accidente",
          "No informar de los riesgos",
          "Usar EPIs sin evaluar riesgos"
        ],
        "ans": 0,
        "exp": "La LPRL obliga a adoptar medidas que antepongan la protección colectiva a la individual."
      },
      {
        "topic": "Específico 1 · Almacenamiento",
        "q": "¿Cómo debe guardarse la ropa limpia una vez planchada?",
        "options": [
          "En lugar limpio, seco y ventilado, separada de la ropa sucia",
          "Mezclada con ropa húmeda",
          "En bolsas cerradas sin secar",
          "Sobre el suelo"
        ],
        "ans": 0,
        "exp": "La ropa limpia debe almacenarse seca, ventilada y separada de la sucia."
      },
      {
        "topic": "Específico 3 · Comedores",
        "q": "¿Qué actitud exige la atención a personas usuarias en comedores?",
        "options": [
          "Trato cordial, respetuoso y atento",
          "Trato brusco o distante",
          "Ignorar sus necesidades",
          "Descuidar la higiene"
        ],
        "ans": 0,
        "exp": "El trato amable y respetuoso es esencial junto con las normas higiénicas."
      },
      {
        "topic": "Específico 7 · Vestimenta",
        "q": "¿Cómo debe ser la vestimenta de trabajo en contacto con alimentos?",
        "options": [
          "Limpia, exclusiva para el trabajo y con cabello recogido o cubierto",
          "La ropa de calle usada en el transporte",
          "Con anillos y pulseras sueltos",
          "Con uñas largas esmaltadas"
        ],
        "ans": 0,
        "exp": "La indumentaria limpia y exclusiva y la ausencia de adornos previenen contaminaciones."
      }
    ]
  },
  {
    "id": "convocatoria-2024",
    "title": "Examen / Simulacro Convocatoria 2024 (15 Preguntas)",
    "year": "2024",
    "duration_minutes": 20,
    "notes": "Simulacro cronometrado de repaso rápido con respuestas explicadas.",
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
        "exp": "El Presidente de la Junta ostenta la suprema representación de la Comunidad Autónoma."
      },
      {
        "topic": "Común 4 · Igualdad",
        "q": "¿Qué objetivo persiguen las políticas de igualdad entre mujeres y hombres en la Administración?",
        "options": [
          "La igualdad real y efectiva y la eliminación de discriminaciones",
          "Mantener diferencias salariales",
          "Limitar el acceso a puestos",
          "Omitir el lenguaje inclusivo"
        ],
        "ans": 0,
        "exp": "Buscan garantizar la igualdad efectiva de trato y oportunidades."
      },
      {
        "topic": "Específico 2 · Útiles",
        "q": "¿Para qué se limpian y secan los útiles de limpieza al terminar la jornada?",
        "options": [
          "Para evitar proliferación de gérmenes y prolongar su vida útil",
          "Solo por estética",
          "No es necesario",
          "Para que pesen más"
        ],
        "ans": 0,
        "exp": "Mantener los útiles limpios y secos evita focos de contaminación."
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
        "exp": "Proteger el entorno, Avisar a emergencias y Socorrer a la víctima."
      },
      {
        "topic": "Específico 5 · Símbolos Textiles",
        "q": "¿Qué indica un círculo dentro de un cuadrado en las etiquetas textiles?",
        "options": [
          "Secado en secadora",
          "Planchado a vapor",
          "Lavado a mano",
          "Prohibición de tender"
        ],
        "ans": 0,
        "exp": "El círculo inscrito en un cuadrado representa el secado en secadora."
      },
      {
        "topic": "Específico 6 · Ecología",
        "q": "¿Qué ventaja aporta respetar la dosificación de productos de limpieza?",
        "options": [
          "Evita derroches, reduce el impacto ambiental y mantiene eficacia",
          "Aumenta la toxicidad",
          "Impide ventilar",
          "Daña las superficies"
        ],
        "ans": 0,
        "exp": "Dosificar bien ahorra costes y reduce residuos químicos."
      },
      {
        "topic": "Específico 7 · Higiene Alimentaria",
        "q": "¿Por qué no deben llevarse pulseras, relojes o anillos sueltos al manipular alimentos?",
        "options": [
          "Porque dificultan el lavado de manos y pueden caer en los alimentos",
          "Porque rayan los platos",
          "Porque pesan mucho",
          "No existe inconveniente"
        ],
        "ans": 0,
        "exp": "Los objetos personales acumulan gérmenes y suponen riesgo de contaminación física."
      },
      {
        "topic": "Específico 3 · Comedores",
        "q": "¿Qué debe hacerse tras finalizar un turno de comedor?",
        "options": [
          "Recoger ordenadamente, limpiar y desinfectar mesas y gestionar residuos",
          "Dejar todo hasta el día siguiente",
          "Apagar luces sin limpiar",
          "Mezclar restos con menaje limpio"
        ],
        "ans": 0,
        "exp": "La recogida y limpieza/desinfección posterior garantizan la higiene."
      },
      {
        "topic": "Específico 4 · Emergencias",
        "q": "Ante un conato de incendio, ¿qué actuación es correcta?",
        "options": [
          "Dar la voz de alarma y actuar siguiendo el protocolo sin asumir riesgos temerarios",
          "Abrir ventanas para que entre aire",
          "Esconderse",
          "Ignorarlo"
        ],
        "ans": 0,
        "exp": "Avisar de inmediato y seguir el plan de emergencia del centro."
      },
      {
        "topic": "Común 1 · Constitución",
        "q": "¿Cuál es la forma política del Estado español según el art. 1.3 de la Constitución?",
        "options": [
          "La Monarquía parlamentaria",
          "La República federal",
          "La Monarquía absoluta",
          "El Estado confederal"
        ],
        "ans": 0,
        "exp": "El artículo 1.3 establece la Monarquía parlamentaria."
      },
      {
        "topic": "Común 3 · Empleo Público",
        "q": "¿Qué principio rige el acceso al empleo público según el TREBEP?",
        "options": [
          "Igualdad, mérito y capacidad",
          "Designación discrecional libre",
          "Antigüedad familiar",
          "Sorteo puro"
        ],
        "ans": 0,
        "exp": "El acceso se rige por igualdad, mérito y capacidad."
      },
      {
        "topic": "Específico 1 · Planchado",
        "q": "¿Qué conviene revisar antes de planchar una prenda?",
        "options": [
          "La etiqueta de composición y temperatura admitida",
          "Solo el color del hilo",
          "Planchar siempre al máximo",
          "Humedecer con lejía"
        ],
        "ans": 0,
        "exp": "Revisar la etiqueta evita quemar fibras delicadas."
      },
      {
        "topic": "Específico 6 · Residuos",
        "q": "¿Qué se deposita en el contenedor verde de vidrio?",
        "options": [
          "Botellas, tarros y frascos de vidrio",
          "Plásticos y latas",
          "Pilas",
          "Papel y cartón"
        ],
        "ans": 0,
        "exp": "El contenedor verde está destinado a envases de vidrio."
      },
      {
        "topic": "Específico 2 · Ventilación",
        "q": "¿Por qué debe ventilarse al emplear productos de limpieza?",
        "options": [
          "Para renovar el aire y reducir vapores irritantes",
          "Para enfriar el agua",
          "No aporta nada",
          "Para apagar extractores"
        ],
        "ans": 0,
        "exp": "La ventilación reduce la concentración de vapores químicos."
      },
      {
        "topic": "Común 4 · Accesibilidad",
        "q": "¿Qué persigue la accesibilidad universal?",
        "options": [
          "Que entornos y servicios sean utilizables por todas las personas en igualdad",
          "Restringir el paso",
          "Mantener barreras",
          "Limitar la información"
        ],
        "ans": 0,
        "exp": "Garantiza el uso autónomo y seguro por toda la ciudadanía."
      }
    ]
  }
];
