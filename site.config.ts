// Demo para Ensalum (Ensamblado del Aluminio, S.L.), Badalona. Datos y fotos de su ficha de Google (27/11/2026);
// razón social, CIF y año de fundación, del registro mercantil (empresia.es). PENDIENTE con el cliente: el
// email (provisional) y permiso para usar las fotos de su ficha antes de publicar con indexar: true.
import { defineSiteConfig } from "@andrei-leads/core";

const g = "ficha-google" as const;

export default defineSiteConfig({
  negocio: {
    nombre: "Ensalum",
    nombreLegal: "Ensamblado del Aluminio, S.L.",
    nif: "B61033833",
    sector: "Carpintería de aluminio",
    descripcionCorta: "Taller de carpintería de aluminio en Badalona desde 1996: ventanas, puertas, cerramientos de cristal, rejas y mosquiteras a medida.",
    anioFundacion: 1996,
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34933839653", // fijo de la ficha de Google
    whatsapp: "+34676468272", // móvil/WhatsApp que dio el negocio
    email: "info@ensalum.example", // PROVISIONAL: falta el email (la web no lo pinta mientras acabe en .example; las legales de core sí)
    direccion: { calle: "Carrer del General Weyler, 117", cp: "08912", ciudad: "Badalona", provincia: "Barcelona" },
    horario: [
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "08:00", cierra: "13:30" },
      { dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "15:30", cierra: "19:00" },
      { dias: ["sabado"], abre: "09:00", cierra: "13:30" },
    ],
    coordenadas: { lat: 41.442117, lng: 2.237955 },
    urgencias24h: false,
    fichaGoogle: "https://maps.google.com/?cid=2575924902274952769",
  },
  zonas: [],
  imagenesHero: [
    { src: "/fotos/taller-perfiles.jpg", alt: "Ventanales de aluminio recién fabricados en el taller de Ensalum", origen: g },
    { src: "/fotos/patio-cristal-1.jpg", alt: "Cerramiento de aluminio negro y cristal que separa un local de su patio interior", origen: g },
  ],
  servicios: [
    {
      titulo: "Ventanas de aluminio", slug: "ventanas-aluminio",
      descripcion: "Ventanas y balconeras a medida, correderas o practicables, con o sin persiana.",
      contenido: [
        "Medimos el hueco, te enseñamos las opciones de perfil, color y cristal y fabricamos la ventana en nuestro taller.",
        "Al montar las nuevas retiramos las viejas y dejamos la ventana sellada y ajustada. Si quieres, la hacemos con la persiana integrada.",
      ],
      incluye: ["Medición", "Presupuesto sin compromiso", "Fabricación a medida", "Montaje y sellado"],
      imagenes: [
        { src: "/fotos/ventana-persiana.jpg", alt: "Ventana corredera de aluminio blanco con persiana enrollable integrada", origen: g },
        { src: "/fotos/ventanas-dormitorio.jpg", alt: "Tres ventanas de aluminio blanco recién montadas sobre la cama de un dormitorio", origen: g },
        { src: "/fotos/ventanas-ciudad.jpg", alt: "Ventanas de aluminio con persiana en un piso alto con vistas a la ciudad", origen: g },
      ],
      preguntas: [],
    },
    {
      titulo: "Puertas exteriores", slug: "puertas-exteriores",
      descripcion: "Puertas de entrada y de calle en aluminio, lisas o con cristales, en el color que elijas.",
      contenido: [
        "Fabricamos puertas de entrada para pisos, casas y bajos: lisas, con cristales o con diseño, en blanco, antracita y otros colores.",
        "Te ayudamos a elegir el modelo y la montamos con su marco, ajustada y con su cerradura.",
      ],
      incluye: ["Medición", "Elección de modelo y color", "Fabricación", "Montaje"],
      imagenes: [
        { src: "/fotos/puerta-antracita-1.jpg", alt: "Puerta de entrada de aluminio gris antracita con tres cristales y tirador curvo", origen: g },
        { src: "/fotos/puerta-clasica.jpg", alt: "Puerta de calle de aluminio blanco con cuarterones y medio punto de cristal", origen: g },
        { src: "/fotos/puerta-blanca.jpg", alt: "Puerta de aluminio blanco con cinco cristales horizontales", origen: g },
      ],
      preguntas: [],
    },
    {
      titulo: "Cerramientos de cristal", slug: "cerramientos-cristal",
      descripcion: "Frentes y separaciones de aluminio y cristal para locales, patios interiores y terrazas.",
      contenido: [
        "Cerramos patios, separamos espacios dentro de un local y hacemos frentes acristalados con perfil de aluminio, en negro o en el color que quieras.",
        "También cerramos terrazas con puertas correderas para que las uses todo el año.",
      ],
      incluye: ["Visita y medición", "Fabricación a medida", "Montaje"],
      imagenes: [
        { src: "/fotos/patio-cristal-1.jpg", alt: "Cerramiento de aluminio negro y cristal que separa un local de su patio interior", origen: g },
        { src: "/fotos/correderas-terraza.jpg", alt: "Cerramiento de terraza con puertas correderas de aluminio blanco", origen: g },
      ],
      preguntas: [],
    },
    {
      titulo: "Rejas de seguridad", slug: "rejas-seguridad",
      descripcion: "Rejas fijas y plegables para ventanas, balcones y puertas.",
      contenido: [
        "Hacemos rejas a medida para proteger ventanas, balcones y bajos: fijas o plegables, para que puedas abrirlas cuando quieras.",
        "Podemos montarlas junto con la ventana nueva para dejarlo todo listo de una vez.",
      ],
      incluye: ["Medición", "Fabricación a medida", "Montaje"],
      imagenes: [
        { src: "/fotos/reja-plegable.jpg", alt: "Reja de seguridad plegable blanca en la puerta de un balcón", origen: g },
        { src: "/fotos/reja-balcon.jpg", alt: "Reja blanca abatible delante de la balconera de un piso", origen: g },
      ],
      preguntas: [],
    },
    {
      titulo: "Mosquiteras y persianas", slug: "mosquiteras-persianas",
      descripcion: "Mosquiteras plisadas, enrollables o fijas, y persianas enrollables a medida.",
      contenido: [
        "Tomamos medidas y te hacemos la mosquitera que mejor encaja con tu ventana o tu puerta: plisada, enrollable o fija.",
        "También montamos persianas enrollables nuevas en aluminio.",
      ],
      incluye: ["Medición", "Fabricación a medida", "Montaje"],
      imagenes: [
        { src: "/fotos/mosquitera-plisada.jpg", alt: "Mosquitera plisada para puerta expuesta en la tienda", origen: g },
        { src: "/fotos/persianas-balcon.jpg", alt: "Persianas enrollables de aluminio blanco bajadas en un balcón", origen: g },
      ],
      preguntas: [],
    },
    {
      titulo: "Armarios de aluminio", slug: "armarios-aluminio",
      descripcion: "Armarios de exterior para terrazas, azoteas y lavaderos, a la medida del hueco.",
      contenido: [
        "Fabricamos armarios de aluminio que aguantan la intemperie, con puertas correderas o batientes, para guardar cosas en la terraza o tapar la lavadora y el calentador.",
      ],
      incluye: ["Medición", "Fabricación a medida", "Montaje"],
      imagenes: [
        { src: "/fotos/armario-terraza-1.jpg", alt: "Armario de aluminio con puertas correderas en una terraza", origen: g },
        { src: "/fotos/armario-terraza-2.jpg", alt: "Armario de aluminio gris bajo el tejado de una azotea", origen: g },
      ],
      preguntas: [],
    },
    {
      titulo: "Mamparas y barandillas de cristal", slug: "mamparas-barandillas",
      descripcion: "Mamparas de ducha y barandillas de cristal para escaleras, a medida.",
      contenido: [
        "Hacemos mamparas de ducha y de bañera a la medida del hueco, y barandillas de cristal con pasamanos para escaleras.",
      ],
      incluye: ["Medición", "Fabricación a medida", "Colocación"],
      imagenes: [
        { src: "/fotos/barandilla-cristal-1.jpg", alt: "Barandilla de cristal con pasamanos de acero en una escalera", origen: g },
        { src: "/fotos/mampara-1.jpg", alt: "Mampara corredera de ducha con perfil de aluminio", origen: g },
      ],
      preguntas: [],
    },
    {
      titulo: "Reparaciones", slug: "reparaciones",
      descripcion: "Ventanas que no cierran, persianas atascadas, cristales rotos y cerraduras.",
      contenido: [
        "Reparamos carpintería de aluminio: ajustamos ventanas y puertas, cambiamos cristales, cierres y piezas de persiana.",
        "Llámanos o mándanos una foto y te decimos si se arregla y cuándo podemos pasar.",
      ],
      incluye: ["Visita", "Presupuesto antes de empezar", "Reparación"],
      imagenes: [{ src: "/ejemplo/taller-manos.jpg", alt: "Manos ajustando una pieza de persiana en el banco de trabajo", origen: "ia" }],
      preguntas: [],
    },
  ],
  trabajos: [
    {
      titulo: "Cerramiento de cristal en un patio interior", slug: "cerramiento-patio-interior", servicio: "cerramientos-cristal",
      descripcion: "Frente de aluminio negro y cristal de suelo a techo, con puerta doble, que separa un local de su patio de luces.",
      imagenes: [
        { src: "/fotos/patio-cristal-1.jpg", alt: "Cerramiento de aluminio negro y cristal con puerta doble hacia el patio interior", origen: g },
        { src: "/fotos/patio-cristal-2.jpg", alt: "El mismo cerramiento visto de frente, con el patio de ladrillo al fondo", origen: g },
        { src: "/fotos/patio-cristal-3.jpg", alt: "Cerramiento de cristal junto a la escalera de caracol del local", origen: g },
      ],
    },
    {
      titulo: "Frente acristalado en un local con altillo", slug: "frente-local-altillo", servicio: "cerramientos-cristal",
      descripcion: "Frente de aluminio negro y cristal a doble altura, montado durante la reforma del local.",
      imagenes: [
        { src: "/fotos/altillo-cristal-1.jpg", alt: "Montador ajustando el frente de aluminio negro y cristal a doble altura", origen: g },
        { src: "/fotos/altillo-cristal-2.jpg", alt: "Frente acristalado del altillo visto desde abajo durante la obra", origen: g },
      ],
    },
    {
      titulo: "Separación de cristal en un local", slug: "separacion-cristal-local", servicio: "cerramientos-cristal",
      descripcion: "Cerramiento de aluminio negro con puertas correderas de cristal al fondo de un local en reforma.",
      imagenes: [
        { src: "/fotos/local-cristal-1.jpg", alt: "Cerramiento de aluminio negro con puertas de cristal al fondo de un local", origen: g },
        { src: "/fotos/local-cristal-2.jpg", alt: "La separación de cristal del local con las luces del techo encendidas", origen: g },
      ],
    },
    {
      titulo: "Puerta de entrada en gris antracita", slug: "puerta-entrada-antracita", servicio: "puertas-exteriores",
      descripcion: "Puerta de entrada de aluminio en gris antracita, con tres cristales y tirador curvo de acero.",
      imagenes: [
        { src: "/fotos/puerta-antracita-1.jpg", alt: "Puerta de entrada de aluminio gris antracita con tres cristales y tirador curvo", origen: g },
        { src: "/fotos/puerta-antracita-2.jpg", alt: "Puerta antracita con cristales vista desde el rellano", origen: g },
      ],
    },
    {
      titulo: "Puerta de calle clásica", slug: "puerta-calle-clasica", servicio: "puertas-exteriores",
      descripcion: "Puerta de calle de aluminio blanco con cuarterones, medio punto de cristal y montante.",
      imagenes: [{ src: "/fotos/puerta-clasica.jpg", alt: "Puerta de calle de aluminio blanco con cuarterones y medio punto de cristal", origen: g }],
    },
    {
      titulo: "Ventanas con persiana en un piso", slug: "ventanas-persiana-piso", servicio: "ventanas-aluminio",
      descripcion: "Ventanas de aluminio blanco con persiana enrollable integrada.",
      imagenes: [
        { src: "/fotos/ventanas-ciudad.jpg", alt: "Ventanas de aluminio con persiana en un piso alto con vistas a la ciudad", origen: g },
        { src: "/fotos/ventana-persiana.jpg", alt: "Ventana corredera de aluminio blanco con persiana enrollable integrada", origen: g },
        { src: "/fotos/ventanas-dormitorio.jpg", alt: "Tres ventanas de aluminio blanco recién montadas en un dormitorio", origen: g },
      ],
    },
    {
      titulo: "Cerramiento de un lavadero", slug: "cerramiento-lavadero", servicio: "ventanas-aluminio",
      descripcion: "Galería de lavadero cerrada con ventanas correderas y zócalo de aluminio blanco.",
      imagenes: [
        { src: "/fotos/lavadero-1.jpg", alt: "Lavadero cerrado con ventana corredera y zócalo de aluminio blanco", origen: g },
        { src: "/fotos/lavadero-2.jpg", alt: "Cerramiento de aluminio blanco junto al calentador del lavadero", origen: g },
      ],
    },
    {
      titulo: "Rejas de seguridad en balcones", slug: "rejas-balcones", servicio: "rejas-seguridad",
      descripcion: "Rejas blancas, plegables y abatibles, delante de las balconeras de un piso.",
      imagenes: [
        { src: "/fotos/reja-plegable.jpg", alt: "Reja de seguridad plegable blanca en la puerta de un balcón", origen: g },
        { src: "/fotos/reja-balcon.jpg", alt: "Reja blanca abatible delante de la balconera de un piso", origen: g },
      ],
    },
    {
      titulo: "Armarios de aluminio en terrazas", slug: "armarios-terrazas", servicio: "armarios-aluminio",
      descripcion: "Armarios de exterior con puertas correderas y batientes, hechos a la medida de cada rincón.",
      imagenes: [
        { src: "/fotos/armario-terraza-1.jpg", alt: "Armario de aluminio con puertas correderas en una terraza", origen: g },
        { src: "/fotos/armario-terraza-2.jpg", alt: "Armario de aluminio gris bajo el tejado de una azotea", origen: g },
        { src: "/fotos/armario-terraza-3.jpg", alt: "Armario alto de aluminio con dos puertas correderas", origen: g },
        { src: "/fotos/armario-bajo.jpg", alt: "Armario bajo de aluminio blanco con las puertas abiertas", origen: g },
      ],
    },
    {
      titulo: "Barandilla de cristal en una escalera", slug: "barandilla-cristal-escalera", servicio: "mamparas-barandillas",
      descripcion: "Barandilla de cristal con pasamanos de acero a lo largo de una escalera.",
      imagenes: [
        { src: "/fotos/barandilla-cristal-1.jpg", alt: "Barandilla de cristal con pasamanos de acero en una escalera", origen: g },
        { src: "/fotos/barandilla-cristal-2.jpg", alt: "La barandilla de cristal vista desde el pie de la escalera", origen: g },
      ],
    },
    {
      titulo: "Mamparas de ducha", slug: "mamparas-ducha", servicio: "mamparas-barandillas",
      descripcion: "Mamparas correderas y plegables con perfil de aluminio, a la medida del plato.",
      imagenes: [
        { src: "/fotos/mampara-1.jpg", alt: "Mampara corredera de ducha con perfil de aluminio", origen: g },
        { src: "/fotos/mampara-2.jpg", alt: "Mampara plegable de ducha en un baño pequeño", origen: g },
      ],
    },
    {
      titulo: "Balconeras de aluminio", slug: "balconeras-aluminio", servicio: "ventanas-aluminio",
      descripcion: "Balconeras practicables de aluminio blanco en un piso en reforma.",
      imagenes: [{ src: "/fotos/balconeras.jpg", alt: "Balconeras de aluminio blanco recién montadas en un piso en obra", origen: g }],
    },
  ],
  resenas: [
    { autor: "Luis Giraldez Rojas", puntuacion: 5, fuente: "google", texto: "Me han instalado una puerta y una ventana en aluminio blanco con reja de seguridad y mosquiteras, trabajos muy finos y pulidos, nos hicieron presupuestos sin compromiso, lo recomiendo 100%, no se arrepentiran." },
    { autor: "Blai León", puntuacion: 5, fuente: "google", texto: "Fantasticos profesionales, un 10 para ellos. Serios, rapidos, efectivos, buena gente, buen precio, lo tienen todo bueno! Les deje un mensaje por watsup en pleno agosto de vacaciones y el mismo dia que abrieron tenia respuesta. Al ver la urgencia del tema en 2 dias tenia el problema solucionado." },
    { autor: "Matt Evans", puntuacion: 5, fuente: "google", texto: "Servicio muy rápido y profesional. Nos vinieron a hacer unas puertas exteriores, ha sido un proceso muy fácil y siempre con un trato muy correcto. Recomendable al 100%" },
    { autor: "maric gomez martin", puntuacion: 5, fuente: "google", texto: "Bastante rápidos y profesionales. No dan problemas. Lo pactado es lo realizado." },
    { autor: "Ruben Dario Jaramillo Gonzalez", puntuacion: 5, fuente: "google", texto: "El señor que atiende es muy formal, prestan un excelente servicio, seguiré comprando alli." },
  ],
  proceso: [],
  acreditaciones: [],
  garantias: [],
  marcas: [],
  empresa: {
    historia: [
      "Ensalum (Ensamblado del Aluminio) es un taller de carpintería de aluminio en la calle General Weyler de Badalona, abierto desde 1996.",
      "Fabricamos y montamos ventanas, puertas, cerramientos de cristal, rejas, mosquiteras y armarios de aluminio a medida, y hacemos presupuestos sin compromiso.",
    ],
    imagenes: [
      { src: "/fotos/taller-cerramiento.jpg", alt: "Cerramiento de aluminio y cristal a medio montar en el taller", origen: g },
      { src: "/fotos/taller-ventanas.jpg", alt: "Ventanas de aluminio terminadas y embaladas en el taller, listas para montar", origen: g },
      { src: "/fotos/taller-banco.jpg", alt: "Marco de aluminio blanco sobre el banco de montaje del taller", origen: g },
    ],
    equipo: [],
  },
  galeria: [],
  preguntas: [],
  redes: {},
  seo: {
    titulo: "Carpintería de aluminio en Badalona | Ensalum",
    descripcion: "Ventanas y puertas de aluminio, cerramientos de cristal, rejas, mosquiteras y armarios a medida en Badalona. Presupuesto sin compromiso.",
    url: "https://web-ensalum.vercel.app",
  },
  analitica: { vercel: true },
});
