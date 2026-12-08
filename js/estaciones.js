/* =====================================================================
   CONFIGURACIÓN DE LA GYMKHANA — "La tarjeta dorada"
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para cambiar textos,
   respuestas, imágenes u orden de las paradas.

   ¡OJO! El nombre del tren NO aparece en ningún sitio hasta la pantalla
   final. Si cambias textos, mantén el secreto.

   · Para cambiar el ORDEN del recorrido, mueve los bloques { ... } dentro
     de PARADAS (cada parada lleva su letra; las 7 forman EXPRESS).
   · "respuestas": lista de respuestas válidas. No importan mayúsculas,
     tildes ni espacios de más.
   · "contiene: true": basta con que lo que escriba CONTENGA una respuesta.
   · "ubicacion": [latitud, longitud] del mural. El botón "Cómo llegar" abre
     Google Maps con la ruta a pie hasta ese punto.
   ===================================================================== */

const CONFIG = {
  pasajera: "Natalia Beltrán",
  nombreCorto: "Natalia",
  fechaViaje: "Noche del domingo 13 de diciembre de 2026",
  destino: "Vagón Orient Express · Calle Molino · Casas Altas",
  firma: "El Viajero",
  // Botón "Ir al andén" bajo el billete: enlace a la ubicación del vagón.
  enlaceAnden: "https://www.google.com/maps/place/Orient+Express,+Vag%C3%B3n+de+tren/@40.0397219,-1.260693,17z/data=!4m6!3m5!1s0xd5dff0c6693214f:0x97b64c61dabdb6d2!8m2!3d40.0397219!4d-1.260693",
  palabraFinal: "EXPRESS",
  // Otras formas aceptadas en el enigma final
  palabraFinalAlternativas: ["ORIENT EXPRESS", "EL ORIENT EXPRESS", "EXPRESO", "ORIENTE EXPRESS", "ORIENT EXPRESO"],
};

const INTRO = {
  imagen: "img/portada.jpg",
  texto: [
    "Querida Natalia:",
    "En Casas Altas aún se cuenta lo que pasó una noche de niebla, hace casi cien años. Se oyó un silbido largo en el valle, entre los chopos del río brillaron unas luces doradas puestas en fila y subió una columna de vapor blanco hacia la luna.",
    "A la mañana siguiente apareció en el pueblo un forastero: abrigo largo, maletas de cuero llenas de etiquetas y un reloj de bolsillo que miraba sin parar, como quien tiene una cita a una hora exacta. Le llamaron el Viajero.",
    "Solo se quedó una noche. Antes de irse rompió una tarjeta dorada en siete pedazos y se los confió a los niños del pueblo y a sus animales: «Guardadlos hasta que llegue la persona adecuada. Ella sabrá unirlos».",
    "Para que nunca dejaran de esperar, alguien los pintó en las paredes del pueblo. Siguen ahí, vigilando.",
    "Hoy por fin ha llegado esa persona. Eres tú.",
    "Busca a los guardianes, obsérvalos con atención y responde a lo que te pregunten. Cada acierto te devolverá un pedazo de la tarjeta… y un trocito de la historia.",
  ],
};

const PARADAS = [
  {
    id: "bicis",
    ubicacion: [40.0424255, -1.2651199],
    letra: "P",
    imagen: "img/bicis.jpg",
    titulo: "Hollín y las bicis",
    relato:
      "Todo empezó la mañana después de aquella noche. Los niños cogieron las bicis para buscar el origen de las luces del valle, y Hollín, un gato que llegó al pueblo oliendo a carbón, se subió de un salto al sillín. Pedalearon junto al río por un camino tan recto que parecía trazado con regla.",
    pista:
      "Tu búsqueda empieza en lo alto, donde las cruces miran al valle del Turia. Junto a un muro de piedra con vistas a los chopos hay bicicletas aparcadas. Alguien muy pequeño se ha apuntado a la excursión.",
    ayuda:
      "Está junto a la zona de las cruces (camino del cementerio), en una pared encalada al lado de una columna de sillares.",
    pregunta: "Tiene siete vidas y ninguna prisa, bigotes de explorador y no sabe pedalear. Viaja sentado justo donde debería ir el ciclista. ¿Quién es?",
    respuestas: ["gato", "un gato", "gata", "lince"],
    contiene: true,
    revelacion:
      "Al final del camino solo encontraron niebla y olor a carbón. Pero entre la hierba brillaba un botón dorado de uniforme con una letra grabada: una W. Hollín no vino solo aquella noche: su hermano Carbonilla vigila muy cerca de aquí.",
  },
  {
    id: "gato-mirador",
    ubicacion: [40.0421184, -1.2654981],
    letra: "X",
    imagen: "img/gato.jpg",
    titulo: "Carbonilla, el gato del mirador",
    relato:
      "Carbonilla, el hermano de Hollín, llegó aquella noche con el Viajero, oliendo a humo y a carbón, y decidió quedarse. Desde entonces vive aquí arriba, vigilando el valle, por si algún día vuelve a oír aquel silbido.",
    pista:
      "No te alejes de las bicis: a unos pasos hay un rincón desde el que todo el pueblo queda a tus pies, con las montañas detrás. Un gato gris vigila el paisaje desde una pared, junto a una columna de piedra.",
    ayuda:
      "Está en la misma zona de las cruces, a unos 50 metros de las bicis: busca un banco de piedra blanca con vistas a todos los tejados del pueblo.",
    pregunta: "Tengo patas y no ando, respaldo y no duermo, y si fuera de dinero guardaría tus ahorros. Carbonilla espera a mi lado. ¿Qué soy?",
    respuestas: ["banco", "un banco", "el banco", "banco de piedra"],
    contiene: true,
    revelacion:
      "Carbonilla esconde su pedazo bajo el banco. Dice (a su manera gatuna) que el Viajero se sentó aquí al atardecer, pero solo en una mitad. La otra la dejó libre, como quien guarda un asiento. Luego bajó al pueblo, donde un niño se columpiaba.",
  },
  {
    id: "columpio",
    ubicacion: [40.0396849, -1.2634713],
    letra: "E",
    imagen: "img/columpio.jpg",
    titulo: "Mateo y los columpios",
    relato:
      "Mateo colgó dos columpios del alero de su casa. El Viajero se sentó en uno y se meció un buen rato con los ojos cerrados. Dijo que aquel vaivén le recordaba a dormirse de noche, de camino a algún sitio, con un traqueteo suave meciéndote hasta el amanecer.",
    pista:
      "Baja al pueblo y busca una calle cuyo nombre sabe a tristeza (aunque hoy no lo será). En una fachada gris, dos columpios cuelgan del alero con largas cadenas.",
    ayuda:
      "Es la calle de la Amargura: estrecha, empedrada y llena de macetas. El mural está en la casa gris, junto a la puerta verde.",
    pregunta: "Cuelgo de cadenas y voy y vengo sin moverme del sitio. Mi hermano lleva a Mateo; yo no llevo a nadie. ¿Cómo estoy?",
    respuestas: ["vacio", "libre", "sin nadie", "solo", "desocupado", "roto", "rota", "torcido", "colgando", "caido", "inclinado", "suelto"],
    contiene: true,
    revelacion:
      "Desde que el Viajero se marchó, nadie ha vuelto a sentarse en el otro columpio. «Es para ella», le dijo a Mateo. Y antes de irse le preguntó por el niño que regaba flores a la vuelta de la esquina.",
  },
  {
    id: "regadera",
    ubicacion: [40.039254, -1.2634368],
    letra: "R",
    imagen: "img/regadera.jpg",
    titulo: "Tomás y la regadera",
    relato:
      "Tomás regaba sus flores rojas cada tarde. El Viajero dejó la maleta en el suelo para descansar (estaba cubierta de etiquetas de ciudades con nombres rarísimos) y le dijo: «Un sitio con flores siempre es un buen sitio para parar».",
    pista:
      "Muy cerca de los columpios, junto a donde el agua del Tornajo lleva siglos dando de beber al pueblo, un niño de gris sigue regando flores que crecen… en una pared.",
    ayuda:
      "Busca una casita de bloques anaranjados con el número 4 en la puerta. El nombre de la calle está en un azulejo, justo encima del niño.",
    pregunta: "Soy la casa humilde de la huerta valenciana, con tejado a dos aguas, y también el nombre que lleva el azulejo sobre la cabeza de Tomás. ¿Cómo me llamo?",
    respuestas: ["barraca", "calle barraca"],
    contiene: true,
    revelacion:
      "Tomás le preguntó adónde iba. El Viajero señaló el horizonte: «Vengo de donde se pone el sol y voy hacia donde sale». A Tomás le pareció la respuesta más rara del mundo. Hoy cree que era una pista. Y te manda calle abajo, a buscar a Lucía.",
  },
  {
    id: "carretilla",
    ubicacion: [40.0380062, -1.2634106],
    letra: "S",
    imagen: "img/carretilla.jpg",
    titulo: "Lucía y la carretilla",
    relato:
      "Lucía era la más pequeña de todos, pero también la más fuerte. Con su carretilla subió desde el río el equipaje del Viajero: un baúl, dos sombrereras y una maleta que olía a perfume de lejos. Esa noche estalló una tormenta y Lucía lo guardó todo en el sitio más seguro del pueblo.",
    pista:
      "Baja hacia el refugio de la Guerra Civil, el rincón más escondido de Casas Altas, excavado bajo tierra. Al fondo, en la penumbra, una niña viaja dentro de una carretilla de verdad y abraza algo rojo.",
    ayuda:
      "Es el refugio de la Guerra Civil, en la calle Hondiguero (parte baja del pueblo). Entra hasta el fondo: la carretilla está en un hueco de la pared.",
    pregunta: "No tengo motor ni gasolina, pero voy matriculada como el mejor de los coches: dos letras, un guion y un número escrito en mi panza de hierro. Dime mi matrícula y Lucía te dará su pedazo.",
    respuestas: ["ca-30", "ca30", "ca 30", "30"],
    contiene: true,
    revelacion:
      "Antes de irse, el Viajero le regaló a Lucía un corazón rojo. «Guárdalo en el sitio más escondido del pueblo», le dijo. «Es el que voy a necesitar cuando vuelva». Lo último que Lucía recuerda es que el Viajero pasó por el horno antes de desaparecer.",
  },
  {
    id: "palomas",
    ubicacion: [40.0395313, -1.2617436],
    letra: "S",
    imagen: "img/palomas.jpg",
    titulo: "Las palomas del horno",
    relato:
      "Las palomas lo saben todo, porque aquella madrugada llevaron el aviso de tejado en tejado: «Ha llegado alguien de muy lejos. Viene con prisa y con reloj». El Viajero pasó por el horno y se llevó pan para el camino: dos hogazas. Una para él… y otra para alguien a quien todavía no conocía.",
    pista:
      "Busca el lugar donde Casas Altas horneaba su pan. Hoy su horno ya no humea, pero sigue contando su historia. Encima de su ventana, las mensajeras se han puesto en fila, como esperando la hora de salida.",
    ayuda:
      "Es el Centro de Interpretación del Pan, el antiguo horno municipal (puerta con el número 6). Mira hacia arriba, sobre la ventana.",
    pregunta: "Mensajeras grises, sin sello y sin sobre, esperamos en fila sobre un hilo negro, como quien aguarda la hora de salida. Cuéntanos bien, que ninguna se quede sin plaza: ¿cuántas somos?",
    respuestas: ["5", "cinco", "somos cinco", "son cinco"],
    contiene: true,
    revelacion:
      "Las palomas recuerdan que el Viajero no soltaba su reloj de bolsillo dorado. «Llego tarde a algo importante», les dijo. Pero quien mejor lo vio todo fue Pablo, el chico que pescaba desde su ventana, cerca del río.",
  },
  {
    id: "pescador",
    ubicacion: [40.0403977, -1.2607791],
    letra: "E",
    imagen: "img/pescador.jpg",
    titulo: "Pablo, el pescador de la ventana",
    relato:
      "Pablo era el mayor de la pandilla y pasaba las noches pescando desde lo alto, sobre la fuente. Fue el primero en verlas: una hilera larga de luces doradas, quietas entre la niebla del río. Y luego aquel silbido, tan largo que despertó a medio pueblo.",
    pista:
      "Última parada. Junto al lavadero de La Poza hay un muro de piedra por donde cae un hilo de agua. A su lado, una figura de hierro y cobre se ha sentado en el alféizar de una ventana con las contraventanas abiertas. Ahora levanta la vista: en la esquina de la casa blanca, alguien ha lanzado el sedal.",
    ayuda:
      "Está en la calle Lavadero, junto al lavadero de La Poza. La escultura se llama «Ventana» y el mural está justo encima, en la esquina de la casa blanca.",
    pregunta: "Tengo hilo y no coso, pesco sin mojarme, y si me pides en un bar te llego bien fría. ¿Qué sostiene Pablo entre las manos?",
    respuestas: ["caña", "cana", "caña de pescar", "una caña"],
    contiene: true,
    revelacion:
      "Pablo jura que aquellas luces eran ventanas: decenas de ventanitas iluminadas, una detrás de otra, con cortinas de terciopelo. «Como un hotel entero», dice, «pero un hotel que se podía mover». Y señala calle abajo, hacia el río: estaban muy cerca de aquí. Ya tienes las siete piezas.",
  },
];

// Mensajes cuando la respuesta no es correcta (se van alternando)
const FALLOS = [
  "Mmm… los guardianes niegan con la cabeza. Mira otra vez.",
  "Casi. Acércate al mural: los detalles importan.",
  "Esa no es. ¡Una buena detective no se rinde!",
  "El reloj sigue corriendo… prueba de nuevo.",
];

const ENIGMA = {
  titulo: "La tarjeta dorada",
  texto: [
    "Las siete piezas encajan y forman una tarjeta dorada, gastada por los años. Y de repente todo cobra sentido.",
    "El silbido que despertó al pueblo. La hilera de ventanitas iluminadas que vio Pablo, como un hotel que se movía. El vapor subiendo hacia la luna. Carbonilla y Hollín oliendo a carbón. El camino recto que siguieron las bicis. El traqueteo que mecía al Viajero hasta el amanecer.",
    "Aquella noche no llegó solo un forastero: llegó un tren. El más elegante y legendario de todos, con coches cama de madera y terciopelo, que cruzaba Europa de punta a punta, «de donde se pone el sol hasta donde sale», como le dijo el Viajero a Tomás.",
    "Su nombre tiene dos palabras. La primera significa «por donde sale el sol». La segunda está escrita en tus siete pedazos, aunque el viento los ha desordenado.",
  ],
  pregunta: "¿Qué palabra forman tus siete pedazos?",
};

const FINAL = {
  imagen: "img/final.jpg",
  imagenVagon: "img/vagon.jpg",
  titulo: "El Orient Express",
  mensaje: [
    "Aquella noche de niebla, el tren más legendario del mundo, el que unía París con Estambul, se desvió de su camino y se detuvo en el valle del Turia. Al amanecer siguió su viaje… pero uno de sus coches cama se quedó en Casas Altas, esperando.",
    "Aquel coche cama nunca volvió a moverse. Sigue en la calle Molino, y en la puerta del compartimento 7 cuelga desde entonces una tarjeta que dice «Reservado». Nadie en el pueblo supo nunca para quién…",
    "Hasta hoy. Estaba reservado para nosotros.",
  ],
  firmaFinal: "¡Aventureros al tren!",
};
