// Catálogo central de establecimientos productivos visitados.
//
// Cada establecimiento existe una sola vez acá, indexado por un id
// estable. Las visitas/actividades de visitasProvincias.jsx NO repiten
// esta metadata: solo guardan una referencia (el id) en su propio campo
// `establecimientosVisitados`. Si un mismo establecimiento se menciona en
// más de una publicación (ej. una gira que atraviesa dos provincias),
// todas las referencias deben usar el mismo id acá definido.
//
// Este catálogo es además la fuente para futuras estadísticas agrupadas
// por rubro, tipo, localidad o provincia, sin tener que volver a leer
// visitasProvincias.jsx.
//
// `sector` (obligatorio) y `tipo` solo admiten las claves definidas en
// sectoresProductivos.js (SECTORES y TIPOS_ESTABLECIMIENTO). El sector
// "multisectorial" está reservado para actividades sectoriales.
export const establecimientosProductivos = {
  "ostagro-moquehua": {
    nombre: "Ostagro",
    rubro: "Comercialización de maquinaria agrícola",
    tipo: "empresa",
    sector: "servicios-agropecuarios",
    localidad: "Moquehuá",
    provincia: "Buenos Aires",
    imagenPortada:
      "tpa-web/provincias/bsas/chivilcoy-suipacha/ba-chivilcoy1-3.jpg",
  },
  "el-gauchito-chivilcoy": {
    nombre: "El Gauchito",
    rubro: "Empresa quesera",
    tipo: "empresa",
    sector: "agroindustria",
    localidad: "Chivilcoy",
    provincia: "Buenos Aires",
    imagenPortada:
      "tpa-web/provincias/bsas/chivilcoy-suipacha/ba-chivilcoy1-5.jpg",
  },
  "lacteos-silvia-suipacha": {
    nombre: "Lácteos Silvia",
    rubro: "Leche larga vida y quesos (empresa familiar)",
    tipo: "empresa",
    sector: "agroindustria",
    localidad: "Suipacha",
    provincia: "Buenos Aires",
    imagenPortada:
      "tpa-web/provincias/bsas/chivilcoy-suipacha/ba-chivilcoy1-8.jpg",
  },
  "frigorifico-el-regional-saladillo": {
    nombre: 'Frigorífico "El Regional"',
    rubro: "Faena y elaboración de productos cárnicos",
    tipo: "planta",
    sector: "agroindustria",
    localidad: "Saladillo",
    provincia: "Buenos Aires",
    imagenPortada: "tpa-web/provincias/bsas/saladillo/ba-saladillo-6.webp",
  },
  "cintolo-hermanos-ituzaingo": {
    nombre: "Cíntolo Hermanos",
    rubro: "Metalúrgica",
    tipo: "empresa",
    sector: "industria",
    localidad: "Ituzaingó",
    provincia: "Buenos Aires",
  },
  "fate-victoria-buenos-aires": {
    nombre: "FATE",
    rubro: "Fabricación de neumáticos",
    tipo: "planta",
    sector: "industria",
    localidad: "Victoria",
    provincia: "Buenos Aires",
  },
  "indelama-monte-grande": {
    nombre: "Indelama SRL",
    rubro: "Industria maderera",
    tipo: "empresa",
    sector: "industria",
    localidad: "Monte Grande",
    provincia: "Buenos Aires",
  },
  "reciclar-sarandi": {
    nombre: "Reciclar S.A.",
    rubro: "Reciclado industrial de plásticos",
    tipo: "empresa",
    sector: "industria",
    localidad: "Sarandí, Avellaneda",
    provincia: "Buenos Aires",
    descripcion:
      "Empresa dedicada a la recuperación y transformación industrial de residuos plásticos, con 400 empleados y una capacidad de procesamiento de aproximadamente 30.000 toneladas anuales.",
    imagenPortada:
      "tpa-web/provincias/bsas/avellaneda/reciclar/bsas-reciclar-3.jpg",
  },
  "havanna-mar-del-plata": {
    nombre: "Havanna",
    rubro: "Industria alimenticia: alfajores, chocolates y confitería",
    tipo: "planta",
    sector: "agroindustria",
    localidad: "Mar del Plata",
    provincia: "Buenos Aires",
  },
  "luccianos-mar-del-plata": {
    nombre: "Lucciano's",
    rubro: "Industria alimenticia: helados",
    tipo: "planta",
    sector: "agroindustria",
    localidad: "Mar del Plata",
    provincia: "Buenos Aires",
  },
  "ingenio-la-florida-tucuman": {
    nombre: "Ingenio La Florida (Cía. Azucarera Los Balcanes)",
    rubro: "Agroindustria azucarera y bioetanol",
    tipo: "planta",
    sector: "agroindustria",
    localidad: "La Florida",
    provincia: "Tucumán",
    imagenPortada:
      "tpa-web/provincias/tucuman/2026/ingenio/tucuman-ingenio-5.jpg",
  },
  "finca-campo-alegre-san-pedro-jujuy": {
    nombre: "Finca Campo Alegre",
    rubro: "Producción de caña de azúcar",
    tipo: "productor",
    sector: "produccion-primaria",
    localidad: "San Pedro",
    provincia: "Jujuy",
    imagenPortada: "tpa-web/provincias/salta/rural/salta-rural-3.jpg",
  },
  "arcadium-lithium-olaroz": {
    nombre: "Arcadium Lithium",
    rubro: "Extracción de litio",
    tipo: "empresa",
    sector: "mineria",
    localidad: "Olaroz",
    provincia: "Jujuy",
    imagenPortada: "tpa-web/provincias/jujuy/jujuy-exodo-3.jpg",
  },
  "bodega-catena-zapata-mendoza": {
    nombre: "Bodega Catena Zapata",
    rubro: "Vitivinícola",
    tipo: "empresa",
    sector: "vitivinicola-olivicola",
    localidad: "Agrelo, Luján de Cuyo",
    provincia: "Mendoza",
    imagenPortada:
      "tpa-web/provincias/mendoza/vendimia-24/mendoza-vendimia-10.jpg",
  },
  // Localidad pendiente de confirmar con una fuente verificable.
  "fincas-moronta-testa-castillo-mendoza": {
    nombre: "Fincas de las familias Moronta, Testa y Castillo",
    rubro: "Horticultura y producción familiar",
    tipo: "productor",
    sector: "produccion-primaria",
    localidad: "No especificada",
    provincia: "Mendoza",
  },
  "bodega-vista-larga-la-rioja": {
    nombre: "Bodega Vista Larga",
    rubro: "Vinos, aceite de oliva, aceitunas y nueces (empresa familiar)",
    tipo: "empresa",
    sector: "vitivinicola-olivicola",
    localidad: "Huaco, Sanagasta",
    provincia: "La Rioja",
  },
  "parque-eolico-arauco-la-rioja": {
    nombre: "Parque Eólico Arauco",
    rubro: "Generación de energía eólica",
    tipo: "planta",
    sector: "energia",
    localidad: "Departamento Arauco",
    provincia: "La Rioja",
    // Portada elegida a mano: no es la primera foto de su actividad en la
    // visita (la galería del parque eólico empieza en larioja-parques-7).
    imagenPortada:
      "tpa-web/provincias/la-rioja/eolico-dino/larioja-parques-10.jpg",
  },
  "bodega-malma-neuquen": {
    nombre: "Bodega Malma",
    rubro: "Vitivinícola",
    tipo: "empresa",
    sector: "vitivinicola-olivicola",
    localidad: "San Patricio del Chañar",
    provincia: "Neuquén",
    imagenPortada: "tpa-web/provincias/neuquen/neuquen-ciudad-5.jpg",
  },
  "minas-de-wanda-misiones": {
    nombre: "Minas de Wanda",
    rubro: "Extracción de piedras semipreciosas (amatista)",
    tipo: "empresa",
    sector: "mineria",
    localidad: "Colonia Wanda",
    provincia: "Misiones",
    imagenPortada: "tpa-web/provincias/misiones/misiones-ciudad-6.jpg",
  },
  "yacimiento-ypf-las-heras-santa-cruz": {
    nombre: "Yacimiento YPF (Las Heras)",
    rubro: "Producción petrolera",
    tipo: "planta",
    sector: "energia",
    localidad: "Las Heras",
    provincia: "Santa Cruz",
    imagenPortada: "tpa-web/provincias/santa-cruz/yacYPF/sc-yacimiento-15.jpg",
  },
  "girgolar-los-antiguos-santa-cruz": {
    nombre: "GirgolAR",
    rubro: "Cultivo de gírgolas y hongos sobre álamos",
    tipo: "emprendimiento",
    sector: "produccion-primaria",
    localidad: "Los Antiguos",
    provincia: "Santa Cruz",
    imagenPortada:
      "tpa-web/provincias/santa-cruz/losantiguos/chacraLosAntiguos/sc-chacra-1.jpg",
  },
  "chacra-la-querencia-los-antiguos-santa-cruz": {
    nombre: "Chacra La Querencia",
    rubro: "Frambuesas, cerezas, manzanas y mermeladas artesanales",
    tipo: "productor",
    sector: "produccion-primaria",
    localidad: "Los Antiguos",
    provincia: "Santa Cruz",
    imagenPortada:
      "tpa-web/provincias/santa-cruz/losantiguos/chacraLosAntiguos/sc-chacra-10.jpg",
  },
  "empresa-mtz-san-juan": {
    nombre: "Empresa MTZ",
    rubro: "Logística y transporte para el sector minero",
    tipo: "empresa",
    sector: "mineria",
    localidad: "San Juan",
    provincia: "San Juan",
  },
  "arcor-villa-krause-san-juan": {
    nombre: "Planta industrial de ARCOR",
    rubro: "Conservas de tomate y salsas",
    tipo: "planta",
    sector: "agroindustria",
    localidad: "Villa Krause",
    provincia: "San Juan",
  },
  "trilogia-san-juan": {
    nombre: "Trilogía",
    rubro: "Aceite de oliva extra virgen de alta gama (PyME familiar)",
    tipo: "pyme",
    sector: "vitivinicola-olivicola",
    localidad: "Dos Acequias, San Martín",
    provincia: "San Juan",
  },
  "taller-antonio-gutierrez-belen-catamarca": {
    nombre: "Taller del artesano Antonio Gutiérrez",
    rubro: "Ponchos artesanales tejidos a mano",
    tipo: "emprendimiento",
    sector: "artesanal",
    localidad: "Belén",
    provincia: "Catamarca",
    imagenPortada: "tpa-web/provincias/catamarca/belen/catamarca-belen-5.jpg",
  },
  "cooperativa-aranitas-hilanderas-belen-catamarca": {
    nombre: "Cooperativa de las Arañitas Hilanderas",
    rubro: "Hilado y tejido textil artesanal",
    tipo: "cooperativa",
    sector: "artesanal",
    localidad: "Belén",
    provincia: "Catamarca",
    imagenPortada: "tpa-web/provincias/catamarca/belen/catamarca-belen-26.jpg",
  },
  "cooperativa-arrocera-san-salvador-entre-rios": {
    nombre: "Cooperativa Arrocera de San Salvador Ltda.",
    rubro: "Acopio y procesamiento de arroz",
    tipo: "cooperativa",
    sector: "agroindustria",
    localidad: "San Salvador",
    provincia: "Entre Ríos",
    imagenPortada: "tpa-web/provincias/entre-rios/entrerios-fiestaarroz-5.jpg",
  },
  "invap-bariloche-rio-negro": {
    nombre: "INVAP",
    rubro: "Desarrollo tecnológico (empresa estatal)",
    tipo: "empresa",
    sector: "tecnologia",
    localidad: "San Carlos de Bariloche",
    provincia: "Río Negro",
    imagenPortada: "tpa-web/provincias/rio-negro/rionegro-bariloche-3.jpg",
  },
  agroplant: {
    nombre: "Agroplant",
    rubro: "Producción de semillas y biotecnología vegetal",
    tipo: "empresa",
    sector: "produccion-primaria",
    localidad: "Monte Cristo",
    provincia: "Córdoba",
    imagenPortada: "tpa-web/provincias/cordoba/agroplant/cba-agroplant-8.jpg",
  },
};
