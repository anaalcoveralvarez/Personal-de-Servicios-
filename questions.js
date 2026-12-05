const QUESTIONS = [
  {
    "category": "comunes",
    "topic": "Tema 1 · Constitución Española",
    "question": "¿Qué forma política adopta el Estado español según el artículo 1.3 de la Constitución?",
    "options": [
      "República parlamentaria",
      "Monarquía parlamentaria",
      "Monarquía constitucional",
      "Estado federal"
    ],
    "answer": 1,
    "explanation": "El artículo 1.3 de la Constitución Española establece que la forma política del Estado español es la Monarquía parlamentaria."
  },
  {
    "category": "comunes",
    "topic": "Tema 1 · Constitución Española",
    "question": "¿Cuáles son los valores superiores del ordenamiento jurídico propugnados por el artículo 1.1 de la Constitución?",
    "options": [
      "Libertad, justicia, igualdad y pluralismo político",
      "Soberanía, unidad, paz y solidaridad",
      "Igualdad, legalidad, seguridad y progreso",
      "Libertad, democracia, autonomía y justicia"
    ],
    "answer": 0,
    "explanation": "El artículo 1.1 proclama como valores superiores la libertad, la justicia, la igualdad y el pluralismo político."
  },
  {
    "category": "comunes",
    "topic": "Tema 1 · Estatuto de Autonomía JCYL",
    "question": "¿Cuál es la norma institucional básica de la Comunidad de Castilla y León actualmente vigente?",
    "options": [
      "Ley Orgánica 4/1983",
      "Ley Orgánica 14/2007",
      "Ley 7/2005 de Función Pública",
      "Real Decreto 364/1995"
    ],
    "answer": 1,
    "explanation": "La Ley Orgánica 14/2007, de 30 de noviembre, aprobó la reforma del Estatuto de Autonomía de Castilla y León."
  },
  {
    "category": "comunes",
    "topic": "Tema 2 · Convenio Colectivo JCYL",
    "question": "¿En qué grupo profesional se encuadra habitualmente la categoría de Personal de Servicios en el Convenio Colectivo de la JCYL?",
    "options": [
      "Grupo I",
      "Grupo III",
      "Grupo IV",
      "Grupo V"
    ],
    "answer": 3,
    "explanation": "El Personal de Servicios pertenece al Grupo V (o agrupación profesional equivalente)."
  },
  {
    "category": "limpieza",
    "topic": "Tema 3 · Productos de Limpieza",
    "question": "¿Qué gas tóxico se libera al mezclar lejía con amoniaco?",
    "options": [
      "Dióxido de carbono",
      "Cloramina",
      "Ozono",
      "Metano"
    ],
    "answer": 1,
    "explanation": "La mezcla de hipoclorito sódico (lejía) y amoniaco produce cloramina, un gas altamente tóxico para las vías respiratorias."
  },
  {
    "category": "limpieza",
    "topic": "Tema 3 · Productos de Limpieza",
    "question": "¿Qué gas peligroso se desprende si se mezcla lejía con salfumán o productos ácidos?",
    "options": [
      "Gas cloro",
      "Nitrógeno puro",
      "Vapor de agua inocuo",
      "Hidrógeno"
    ],
    "answer": 0,
    "explanation": "Mezclar lejía con ácidos o salfumán libera gas cloro, muy irritante y peligroso."
  },
  {
    "category": "limpieza",
    "topic": "Tema 3 · Limpieza y Desinfección",
    "question": "Antes de aplicar un desinfectante sobre una superficie sucia, ¿qué paso previo debe realizarse?",
    "options": [
      "Aplicar cera abrillantadora",
      "Limpiar previamente para eliminar la suciedad y materia orgánica",
      "Pulverizar ambientador",
      "No hace falta ningún paso previo"
    ],
    "answer": 1,
    "explanation": "La limpieza previa es indispensable porque la materia orgánica puede inactivar o reducir la eficacia de los desinfectantes."
  },
  {
    "category": "limpieza",
    "topic": "Tema 4 · Tratamiento de Superficies",
    "question": "¿Qué tipo de producto es el adecuado para la limpieza habitual de un suelo de mármol?",
    "options": [
      "Desincrustante ácido",
      "Detergente neutro (pH 7)",
      "Salfumán diluido",
      "Sosa cáustica"
    ],
    "answer": 1,
    "explanation": "El mármol es una piedra calcárea sensible a los ácidos; requiere productos neutros."
  },
  {
    "category": "limpieza",
    "topic": "Tema 4 · Código de Colores",
    "question": "Según el código estándar de colores en limpieza, ¿de qué color debe ser la bayeta destinada exclusivamente a inodoros y urinarios?",
    "options": [
      "Azul",
      "Verde",
      "Amarilla",
      "Roja"
    ],
    "answer": 3,
    "explanation": "El color rojo se reserva para sanitarios (inodoros/urinarios) con el fin de evitar contaminación cruzada."
  },
  {
    "category": "limpieza",
    "topic": "Tema 4 · Maquinaria de Limpieza",
    "question": "¿Qué máquina combina el lavado, fregado y secado del suelo en una sola pasada sobre superficies amplias?",
    "options": [
      "Mopa de flecos",
      "Fregadora automática",
      "Cepillo de raíz",
      "Lanza de vapor manual"
    ],
    "answer": 1,
    "explanation": "La fregadora automática aplica solución limpiadora, cepilla/friega y aspira el agua sucia en una única pasada."
  },
  {
    "category": "conserjeria",
    "topic": "Tema 5 · Conserjería y Custodia",
    "question": "¿Cuál es una función habitual al realizar la apertura o cierre de un edificio público?",
    "options": [
      "Resolver recursos administrativos",
      "Revisar accesos, luces, ventanas y sistemas de alarma o cierre",
      "Emitir facturas fiscales",
      "Tramitar expedientes de contratación"
    ],
    "answer": 1,
    "explanation": "La apertura, cierre, custodia de llaves y revisión preventiva de instalaciones y accesos son tareas propias de conserjería."
  },
  {
    "category": "conserjeria",
    "topic": "Tema 6 · Reprografía",
    "question": "¿Qué precaución básica debe tomarse antes de introducir un paquete de papel en la bandeja de la fotocopiadora?",
    "options": [
      "Humedecer los bordes",
      "Airear las hojas para evitar que entren pegadas y produzcan atascos",
      "Doblar las esquinas",
      "Aplicar lubricante"
    ],
    "answer": 1,
    "explanation": "Airear la resma separa las hojas adheridas y reduce los atascos y la doble alimentación."
  },
  {
    "category": "conserjeria",
    "topic": "Tema 6 · Correspondencia",
    "question": "Al recibir un paquete o envío postal para una dependencia del centro, ¿qué conviene comprobar antes de firmar el recibí?",
    "options": [
      "El contenido interior abriendo el precinto sin permiso",
      "El destinatario y el buen estado exterior del envío",
      "El salario del remitente",
      "El código postal de destino final"
    ],
    "answer": 1,
    "explanation": "Debe verificarse el destinatario y si el embalaje presenta golpes, roturas o humedad antes de firmar la recepción."
  },
  {
    "category": "conserjeria",
    "topic": "Tema 7 · Mantenimiento Básico",
    "question": "¿Qué elemento del cuadro eléctrico protege a las personas contra contactos indirectos y derivaciones?",
    "options": [
      "El interruptor diferencial",
      "El magnetotérmico (PIA)",
      "El cebador",
      "El fusible"
    ],
    "answer": 0,
    "explanation": "El interruptor diferencial detecta fugas de corriente a tierra y corta el suministro para proteger a las personas."
  },
  {
    "category": "conserjeria",
    "topic": "Tema 7 · Mantenimiento Básico",
    "question": "¿Qué protección ofrece el Pequeño Interruptor Automático (PIA o magnetotérmico)?",
    "options": [
      "Protege la instalación frente a sobrecargas y cortocircuitos",
      "Evita fugas de agua en tuberías",
      "Regula la presión del gas",
      "Aísla acústicamente las puertas"
    ],
    "answer": 0,
    "explanation": "El magnetotérmico corta la corriente ante sobrecargas (exceso prolongado de intensidad) y cortocircuitos."
  },
  {
    "category": "conserjeria",
    "topic": "Tema 8 · Manipulación de Cargas",
    "question": "Al levantar manualmente una carga del suelo, ¿cómo debe mantenerse la espalda?",
    "options": [
      "Curvada hacia adelante",
      "Recta, flexionando las rodillas",
      "Girada hacia el lado de destino",
      "Totalmente rígida sin doblar piernas"
    ],
    "answer": 1,
    "explanation": "Debe mantenerse la espalda recta y realizar el esfuerzo con las piernas flexionando las rodillas."
  },
  {
    "category": "conserjeria",
    "topic": "Tema 8 · Gestión de Almacén",
    "question": "¿Qué significa aplicar el criterio FIFO en la gestión de un almacén?",
    "options": [
      "Lo último en entrar es lo primero en salir",
      "Lo primero en entrar es lo primero en salir",
      "Agrupar solo por color",
      "Guardar los productos pesados arriba"
    ],
    "answer": 1,
    "explanation": "FIFO (First In, First Out) prioriza la salida de los productos más antiguos para evitar caducidades o deterioros."
  },
  {
    "category": "prl",
    "topic": "Tema 9 · Prevención de Riesgos",
    "question": "¿De qué color son las señales de salvamento, socorro y vías de evacuación?",
    "options": [
      "Rojo",
      "Amarillo",
      "Azul",
      "Verde"
    ],
    "answer": 3,
    "explanation": "Según el RD 485/1997, el color verde indica salvamento, auxilio o salida de emergencia."
  },
  {
    "category": "prl",
    "topic": "Tema 10 · Gestión de Residuos",
    "question": "¿En qué contenedor debe depositarse una caja de cartón limpia?",
    "options": [
      "Amarillo",
      "Verde",
      "Azul",
      "Marrón"
    ],
    "answer": 2,
    "explanation": "El contenedor azul está destinado a papel y cartón."
  },
  {
    "category": "prl",
    "topic": "Tema 11 · Accesibilidad en CyL",
    "question": "¿Pueden acceder los perros de asistencia acompañando a su usuario a los edificios públicos de Castilla y León?",
    "options": [
      "Solo con autorización previa por escrito",
      "Sí, tienen derecho de acceso en todos los centros y dependencias públicas",
      "Únicamente en horario de tarde",
      "No, salvo en centros sanitarios"
    ],
    "answer": 1,
    "explanation": "La normativa autonómica garantiza el libre acceso de las personas usuarias de perros de asistencia a todos los espacios y edificios públicos."
  }
];
