import { img, OFFICE_CITY, OFFICE_STATE, OFFICE_STREET, OFFICE_POSTAL_CODE, PHONE_NUMBER } from "@/lib/site";

export type SpecialtySlug = "calculos-renales" | "prostata" | "endourologia" | "vasectomia" | "circuncision" | "cirugia-urologica";

type SpecialtyInfo = {
  slug: SpecialtySlug;
  label: string;
  title: string;
  description: string;
  headline: string;
  subhead: string;
  intro: string;
  photo: keyof typeof img;
  photoAlt: string;
  width: number;
  height: number;
  overviewTitle: string;
  overview: string;
  topics: [string, string][];
  consultTitle: string;
  consult: string;
  alert: string;
  faqs: [string, string][];
  sources: [string, string][];
  related: SpecialtySlug[];
};

export const specialties: Record<SpecialtySlug, SpecialtyInfo> = {
  "calculos-renales": {
    "slug": "calculos-renales",
    "label": "Cálculos renales",
    "title": "Piedras en los riñones en Culiacán | Dr. Mario de la Peña",
    "description": "Valoración urológica de piedras en los riñones y cálculos urinarios en Culiacán, Sinaloa. Consulta con el Dr. Mario de la Peña, endourólogo.",
    "headline": "Piedras en los riñones",
    "subhead": "Evaluación de cálculos renales y urinarios en Culiacán",
    "intro": "El dolor causado por un cálculo urinario puede afectar de manera importante tu vida cotidiana. El Dr. Mario de la Peña, cirujano urólogo con alta especialidad en Endourología, ofrece valoración para identificar el problema y conversar sobre las alternativas indicadas para cada caso.",
    "photo": "consultorioModelo",
    "photoAlt": "Dr. Mario de la Peña explicando con un modelo anatómico",
    "width": 1464,
    "height": 1075,
    "overviewTitle": "¿Qué son los cálculos renales?",
    "overview": "Los cálculos son depósitos sólidos que se forman a partir de minerales presentes en la orina. Pueden permanecer en el riñón o desplazarse hacia los uréteres, causando obstrucción, dolor u otras complicaciones. No todos los cálculos presentan síntomas ni requieren la misma intervención.",
    "topics": [
      [
        "Molestias que requieren valoración",
        "Dolor en la espalda o el costado, sangre en la orina y molestias al orinar pueden estar relacionados con piedras, aunque también con otras causas."
      ],
      [
        "Diagnóstico individual",
        "La evaluación considera antecedentes, análisis de orina y estudios de imagen cuando estén indicados. El tamaño, la ubicación y el estado de las vías urinarias orientan las decisiones."
      ],
      [
        "Alternativas de tratamiento",
        "Algunos cálculos pueden manejarse con vigilancia médica; otros requieren un procedimiento para fragmentarlos o extraerlos. La Endourología permite valorar abordajes de mínima invasión cuando son apropiados."
      ]
    ],
    "consultTitle": "¿Qué llevar a una consulta por piedras?",
    "consult": "Si cuentas con un ultrasonido, tomografía, estudios de orina o informes de cálculos anteriores, llévalos a la valoración. El especialista evaluará qué información adicional hace falta y explicará el objetivo de cada alternativa, sus riesgos y el seguimiento.",
    "alert": "Si presentas síntomas compatibles con piedras, especialmente dolor intenso, fiebre, escalofríos o imposibilidad de orinar, busca atención médica inmediata. No esperes una cita por WhatsApp.",
    "faqs": [
      [
        "¿Todas las piedras necesitan cirugía?",
        "No. La conducta depende del tamaño, ubicación, síntomas y posibles complicaciones; se define tras una evaluación médica."
      ],
      [
        "¿Qué diferencia hay entre una piedra renal y un cálculo en el uréter?",
        "La primera se encuentra en el riñón; un cálculo ureteral está en el conducto que conecta el riñón con la vejiga."
      ],
      [
        "¿Puedo consultar si ya tengo una tomografía?",
        "Sí. Puedes llevar el estudio y su reporte para discutir su significado y las opciones de atención."
      ],
      [
        "¿Cuál es el costo de la atención?",
        "Depende de la valoración y, en su caso, los estudios o procedimientos necesarios. Contacta al consultorio para conocer la información de la consulta."
      ]
    ],
    "sources": [
      [
        "NIDDK — Piedras en los riñones: síntomas y causas",
        "https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-urologicas/piedras-rinones/sintomas-causas"
      ],
      [
        "NIDDK — Tratamiento de las piedras en los riñones",
        "https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-urologicas/piedras-rinones/tratamiento"
      ]
    ],
    "related": [
      "endourologia",
      "cirugia-urologica",
      "prostata"
    ]
  },
  "prostata": {
    "slug": "prostata",
    "label": "Próstata",
    "title": "Especialista en próstata en Culiacán | Dr. Mario de la Peña",
    "description": "Consulta urológica en Culiacán para crecimiento prostático, síntomas urinarios y valoración de próstata. Atención individualizada con el Dr. Mario de la Peña.",
    "headline": "Salud de la próstata",
    "subhead": "Valoración prostática y atención de síntomas urinarios en Culiacán",
    "intro": "Los cambios en la forma de orinar pueden ser motivo de preocupación. Una consulta urológica permite evaluar el origen de las molestias, entender los estudios previos y decidir si es necesario dar seguimiento o establecer un tratamiento.",
    "photo": "consultorio",
    "photoAlt": "Dr. Mario de la Peña en su consultorio de urología",
    "width": 1482,
    "height": 1061,
    "overviewTitle": "¿Qué significa tener la próstata agrandada?",
    "overview": "La hiperplasia prostática benigna es un crecimiento no canceroso de la glándula prostática. Puede afectar el paso de la orina, pero la intensidad de los síntomas no siempre corresponde al tamaño de la próstata. Otras afecciones pueden presentar molestias similares; por ello no basta con reconocer los síntomas.",
    "topics": [
      [
        "Síntomas urinarios",
        "Chorro débil, dificultad para iniciar la micción, necesidad de orinar con frecuencia o sensación de vaciado incompleto son situaciones que conviene comentar con un especialista."
      ],
      [
        "Evaluación de la próstata",
        "La historia clínica y la exploración orientan la valoración. Según el caso, pueden considerarse análisis, pruebas de flujo urinario u otros estudios. El antígeno prostático específico se interpreta junto con otros datos."
      ],
      [
        "Opciones según el diagnóstico",
        "La atención puede abarcar seguimiento, medicamentos o cirugía en casos seleccionados. El Dr. Mario de la Peña realiza valoración prostática y de alternativas quirúrgicas según las necesidades del paciente."
      ]
    ],
    "consultTitle": "Una consulta basada en tus necesidades",
    "consult": "Comenta desde cuándo comenzaron las molestias, cuántas veces te despiertas para orinar y los medicamentos que utilizas. Si tienes resultados de antígeno prostático, ultrasonidos o evaluaciones anteriores, puedes llevarlos para revisar el contexto completo.",
    "alert": "Si no puedes orinar, presentas fiebre con síntomas urinarios o tienes dolor intenso, busca atención médica inmediata.",
    "faqs": [
      [
        "¿El crecimiento prostático es cáncer?",
        "La hiperplasia benigna no es cáncer. Sin embargo, el especialista debe evaluar los síntomas y los hallazgos porque pueden tener distintas causas."
      ],
      [
        "¿Un PSA elevado significa cáncer de próstata?",
        "No necesariamente. Un resultado elevado también puede estar relacionado con procesos benignos. La interpretación depende de la edad, antecedentes y otros hallazgos."
      ],
      [
        "¿Todos los pacientes necesitan una operación?",
        "No. La conducta depende de la causa, la intensidad de las molestias, las complicaciones y la respuesta a otras alternativas."
      ],
      [
        "¿Puedo solicitar una valoración preventiva?",
        "Sí. Durante la consulta se pueden discutir antecedentes, factores de riesgo y si corresponde considerar pruebas de detección."
      ]
    ],
    "sources": [
      [
        "NIDDK — Agrandamiento de la próstata",
        "https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-urologicas/problemas-prostata/agrandamiento-prostata-hiperplasia-benigna-prostata"
      ],
      [
        "NIDDK — Pruebas de próstata",
        "https://www.niddk.nih.gov/health-information/informacion-de-la-salud/pruebas-diagnosticas/pruebas-prostata"
      ]
    ],
    "related": [
      "cirugia-urologica",
      "endourologia",
      "calculos-renales"
    ]
  },
  "endourologia": {
    "slug": "endourologia",
    "label": "Endourología",
    "title": "Endourólogo en Culiacán | Dr. Mario de la Peña",
    "description": "Consulta de Endourología en Culiacán con el Dr. Mario de la Peña. Valoración especializada de cálculos urinarios y técnicas endoscópicas de mínima invasión.",
    "headline": "Endourología",
    "subhead": "Alta especialidad urológica en Culiacán, Sinaloa",
    "intro": "La Endourología combina el conocimiento de las vías urinarias con instrumentos especializados para determinados procedimientos diagnósticos y terapéuticos. El Dr. Mario de la Peña cuenta con alta especialidad en Endourología avalada por la UNAM, y ofrece opciones de atención individualizadas.",
    "photo": "quirofanoVertical",
    "photoAlt": "Dr. Mario de la Peña durante un procedimiento quirúrgico",
    "width": 1086,
    "height": 1448,
    "overviewTitle": "¿Qué es la Endourología?",
    "overview": "Es un área de la urología que emplea instrumental endoscópico y abordajes de mínima invasión para estudiar y tratar problemas del aparato urinario. En determinados casos se puede acceder a las vías urinarias a través de conductos naturales, sin necesidad de una incisión amplia. La técnica adecuada depende del diagnóstico.",
    "topics": [
      [
        "Cálculos urinarios",
        "La evaluación del tamaño y la localización de los cálculos permite considerar si procede un abordaje endoscópico para fragmentarlos o extraerlos."
      ],
      [
        "Exploración de las vías urinarias",
        "La cistoscopia permite examinar el interior de la uretra y la vejiga, mientras que la ureteroscopia se emplea para observar los uréteres y los riñones."
      ],
      [
        "Planeación de mínima invasión",
        "La elección del procedimiento tiene en cuenta los estudios, el estado de salud, la finalidad del tratamiento y los riesgos. No todas las técnicas son apropiadas para todos los pacientes."
      ]
    ],
    "consultTitle": "¿Cómo se prepara una valoración endourológica?",
    "consult": "Es útil conocer el motivo de consulta, los procedimientos previos y los estudios disponibles. En la valoración se explica si un procedimiento está indicado, qué se busca resolver, qué aspectos de seguridad deben considerarse y cómo se planeará el seguimiento.",
    "alert": "Los procedimientos endoscópicos requieren valoración médica y no están exentos de riesgos. Si tienes dolor intenso, fiebre o imposibilidad de orinar, busca atención inmediata.",
    "faqs": [
      [
        "¿Endourología es lo mismo que urología?",
        "La Endourología es un área especializada dentro de la urología enfocada en determinados procedimientos endoscópicos y de mínima invasión."
      ],
      [
        "¿Todas las técnicas endourológicas utilizan láser?",
        "No. Existen distintas técnicas e instrumentos; la selección depende del objetivo clínico y la valoración del especialista."
      ],
      [
        "¿La cirugía de mínima invasión garantiza una recuperación rápida?",
        "No existe una garantía. La recuperación varía según el procedimiento, la condición del paciente y su evolución."
      ],
      [
        "¿Puedo acudir por una segunda opinión?",
        "Sí. Puedes llevar informes y estudios previos para conversar sobre el diagnóstico y las alternativas disponibles."
      ]
    ],
    "sources": [
      [
        "NIDDK — Cistoscopia y ureteroscopia",
        "https://www.niddk.nih.gov/health-information/informacion-de-la-salud/pruebas-diagnosticas/cistoscopia-ureteroscopia"
      ],
      [
        "NIDDK — Tratamiento para las piedras en los riñones",
        "https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-urologicas/piedras-rinones/tratamiento"
      ]
    ],
    "related": [
      "calculos-renales",
      "cirugia-urologica",
      "prostata"
    ]
  },
  "vasectomia": {
    "slug": "vasectomia",
    "label": "Vasectomía",
    "title": "Vasectomía en Culiacán | Dr. Mario de la Peña",
    "description": "Información y valoración para vasectomía en Culiacán, Sinaloa. Resuelve tus dudas sobre anticoncepción permanente, seguimiento y consulta urológica.",
    "headline": "Vasectomía",
    "subhead": "Valoración para anticoncepción permanente en Culiacán",
    "intro": "Decidir sobre la planificación familiar requiere información clara y una decisión personal. En la consulta urológica puedes resolver tus dudas sobre la vasectomía, sus alcances, los posibles riesgos y los cuidados posteriores, antes de tomar una decisión.",
    "photo": "retratoScrubs",
    "photoAlt": "Retrato profesional del Dr. Mario de la Peña, urólogo",
    "width": 1024,
    "height": 1536,
    "overviewTitle": "¿En qué consiste una vasectomía?",
    "overview": "Es una intervención que bloquea el paso de los espermatozoides por los conductos deferentes. Se considera un método anticonceptivo permanente. No ofrece protección frente a infecciones de transmisión sexual y no es efectiva de manera inmediata: se requiere seguimiento y confirmación mediante un análisis de semen.",
    "topics": [
      [
        "Decisión informada",
        "La consulta permite hablar sobre las alternativas anticonceptivas, el deseo de tener hijos en el futuro y las implicaciones de una decisión permanente. Una reversión no garantiza recuperar la fertilidad."
      ],
      [
        "Valoración y procedimiento",
        "Habitualmente se trata de una intervención ambulatoria, aunque la técnica, la anestesia y las condiciones clínicas se determinan en cada caso. Como cualquier cirugía, puede tener complicaciones como dolor, sangrado o infección."
      ],
      [
        "Seguimiento posterior",
        "Es necesario mantener otro método anticonceptivo hasta que el profesional confirme que la vasectomía ha alcanzado su objetivo. Las instrucciones de recuperación y el control se individualizan."
      ]
    ],
    "consultTitle": "¿Qué preguntas puedes hacer en la consulta?",
    "consult": "Puedes preguntar sobre las alternativas disponibles, el tiempo de recuperación, las actividades que deberán limitarse y cuándo se programará el análisis de semen. El especialista puede ayudarte a comprender estos aspectos sin presionarte a decidir.",
    "alert": "",
    "faqs": [
      [
        "¿La vasectomía es reversible?",
        "Debe considerarse permanente. Existen intervenciones de reversión, pero su éxito no está garantizado."
      ],
      [
        "¿La vasectomía funciona inmediatamente?",
        "No. Debe mantenerse otro método anticonceptivo hasta recibir la confirmación del profesional tras el análisis de semen de control."
      ],
      [
        "¿Afecta las erecciones o el deseo sexual?",
        "En general, no se espera que afecte la capacidad eréctil ni el deseo sexual. Las dudas particulares deben comentarse durante la valoración."
      ],
      [
        "¿Cuál es el precio de una vasectomía?",
        "Solicita información al consultorio. El costo y lo que incluye deben confirmarse directamente antes de programar el procedimiento."
      ]
    ],
    "sources": [
      [
        "MedlinePlus — Vasectomía",
        "https://medlineplus.gov/spanish/vasectomy.html"
      ],
      [
        "MedlinePlus — Vasectomía: enciclopedia médica",
        "https://medlineplus.gov/spanish/ency/article/002995.htm"
      ]
    ],
    "related": [
      "circuncision",
      "cirugia-urologica",
      "prostata"
    ]
  },
  "circuncision": {
    "slug": "circuncision",
    "label": "Circuncisión",
    "title": "Circuncisión en Culiacán | Dr. Mario de la Peña",
    "description": "Consulta urológica para circuncisión y valoración de fimosis en Culiacán. Conoce las indicaciones, alternativas y seguimiento con un especialista.",
    "headline": "Circuncisión",
    "subhead": "Valoración de fimosis y salud del prepucio en Culiacán",
    "intro": "Las molestias del prepucio pueden tener diversas causas y requieren una valoración respetuosa y discreta. La consulta con el Dr. Mario de la Peña permite explorar si existe una indicación médica para la circuncisión y conocer otras alternativas cuando estén disponibles.",
    "photo": "consultorioModelo",
    "photoAlt": "Dr. Mario de la Peña durante una consulta urológica",
    "width": 1464,
    "height": 1075,
    "overviewTitle": "¿Qué es una circuncisión?",
    "overview": "Es un procedimiento quirúrgico que retira el prepucio, la piel que cubre el glande. Puede considerarse por motivos médicos, por preferencias personales o culturales. Antes de decidir, es importante comprender los beneficios, riesgos y opciones pertinentes al caso.",
    "topics": [
      [
        "Fimosis y molestias",
        "La fimosis es una dificultad para retraer el prepucio. Cuando ocasiona dolor, problemas al orinar o inflamaciones repetidas, una evaluación ayuda a elegir el tratamiento."
      ],
      [
        "Alternativas y criterio médico",
        "No toda molestia del prepucio requiere cirugía. El diagnóstico y la severidad del problema ayudan a determinar si corresponde valorar una opción no quirúrgica o un procedimiento."
      ],
      [
        "Procedimiento y recuperación",
        "Cuando se indica la cirugía, el especialista explica la técnica, la anestesia, los riesgos posibles —como sangrado o infección— y las recomendaciones de recuperación y control."
      ]
    ],
    "consultTitle": "Consulta con privacidad y respeto",
    "consult": "Puedes hablar sobre el motivo de la valoración, molestias previas, episodios de inflamación y cualquier duda relacionada con la recuperación. La decisión se toma después de conocer el diagnóstico y conversar sobre los objetivos del procedimiento.",
    "alert": "Si no puedes orinar, aparece dolor intenso o una retracción queda atrapada detrás del glande, busca atención médica inmediata.",
    "faqs": [
      [
        "¿La fimosis siempre necesita circuncisión?",
        "No. Algunas situaciones pueden tratarse de otra manera. La indicación depende de la edad, los síntomas y el diagnóstico."
      ],
      [
        "¿La circuncisión protege contra todas las infecciones sexuales?",
        "No. No sustituye las medidas de prevención de infecciones de transmisión sexual."
      ],
      [
        "¿Cuánto tarda la recuperación?",
        "Varía según la técnica, la edad y la evolución personal. Las instrucciones se proporcionan tras la valoración y el procedimiento."
      ],
      [
        "¿Cuánto cuesta la circuncisión?",
        "El consultorio puede informarte del costo y de lo que incluye. La evaluación permite determinar si el procedimiento está indicado."
      ]
    ],
    "sources": [
      [
        "MedlinePlus — Circuncisión",
        "https://medlineplus.gov/spanish/circumcision.html"
      ],
      [
        "NHS — Circuncisión: indicaciones, riesgos y recuperación (inglés)",
        "https://www.nhs.uk/tests-and-treatments/circumcision/"
      ],
      ["NHS — Fimosis y parafimosis (inglés)", "https://www.nhs.uk/conditions/phimosis/"]
    ],
    "related": [
      "vasectomia",
      "cirugia-urologica",
      "prostata"
    ]
  },
  "cirugia-urologica": {
    "slug": "cirugia-urologica",
    "label": "Cirugía urológica",
    "title": "Cirugía urológica en Culiacán | Dr. Mario de la Peña",
    "description": "Valoración de cirugía urológica en Culiacán con el Dr. Mario de la Peña. Evaluación de próstata, cálculos renales y abordajes de mínima invasión.",
    "headline": "Cirugía urológica",
    "subhead": "Planeación individualizada y atención especializada en Culiacán",
    "intro": "Cuando se plantea una cirugía urológica, es importante comprender el diagnóstico, el objetivo de la intervención y las alternativas posibles. El Dr. Mario de la Peña es cirujano urólogo con alta especialidad en Endourología y ofrece evaluación para procedimientos urológicos.",
    "photo": "quirofanoRetrato",
    "photoAlt": "Dr. Mario de la Peña en quirófano",
    "width": 1498,
    "height": 1050,
    "overviewTitle": "¿Qué abarca la cirugía urológica?",
    "overview": "La cirugía urológica comprende intervenciones sobre el aparato urinario y diferentes órganos del aparato reproductor masculino. Según el diagnóstico, pueden considerarse técnicas endoscópicas, mínimamente invasivas u otros abordajes. La necesidad de operar y la elección de técnica se determinan de forma individual.",
    "topics": [
      [
        "Cirugía de cálculos urinarios",
        "Puede considerarse un procedimiento cuando el tamaño, ubicación, obstrucción u otras complicaciones de las piedras requieren una intervención."
      ],
      [
        "Cirugía prostática",
        "Algunas alteraciones de la próstata pueden requerir cirugía. El tipo de procedimiento depende de la causa del problema y de los estudios, síntomas y antecedentes."
      ],
      [
        "Preparación y seguimiento",
        "La evaluación preoperatoria considera la salud general, los medicamentos y los estudios pertinentes. Se explican riesgos, posibles beneficios, recuperación y citas de control antes de decidir."
      ]
    ],
    "consultTitle": "Valoración antes de decidir una cirugía",
    "consult": "Si tienes un diagnóstico previo o una propuesta quirúrgica, puedes llevar el informe, resultados de laboratorio y estudios de imagen. El objetivo es entender qué se intenta resolver, las alternativas disponibles, las limitaciones de cada técnica y el plan de seguimiento.",
    "alert": "",
    "faqs": [
      [
        "¿Todas las enfermedades urológicas requieren cirugía?",
        "No. Algunas pueden tratarse de manera conservadora o con medicamentos. La indicación quirúrgica depende de la valoración clínica."
      ],
      [
        "¿Qué significa cirugía de mínima invasión?",
        "Se refiere a abordajes que buscan reducir el tamaño de las incisiones o utilizan instrumentos endoscópicos, cuando corresponda. No implica ausencia de riesgos."
      ],
      [
        "¿Se puede solicitar una segunda opinión?",
        "Sí. Puedes compartir tus estudios y la propuesta de tratamiento anterior durante una consulta."
      ],
      [
        "¿Se puede cotizar una cirugía sin valoración?",
        "El costo depende del procedimiento indicado, los recursos necesarios y el caso clínico. El consultorio puede orientar sobre el proceso de valoración."
      ]
    ],
    "sources": [
      [
        "NIDDK — Tratamiento de cálculos renales",
        "https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-urologicas/piedras-rinones/tratamiento"
      ],
      [
        "MedlinePlus — Cirugía de próstata mínimamente invasiva",
        "https://medlineplus.gov/spanish/ency/article/007415.htm"
      ]
    ],
    "related": [
      "endourologia",
      "prostata",
      "calculos-renales"
    ]
  }
};

const SITE_URL = "https://urologodrmariodelapena.com/";
const PHYSICIAN_ID = SITE_URL + "#physician";
const WEBSITE_ID = SITE_URL + "#website";

export function specialtyHead(slug: SpecialtySlug) {
  const d = specialties[slug];
  const url = new URL(slug, SITE_URL).href;
  const image = new URL(img[d.photo], SITE_URL).href;
  return {
    meta: [
      { title: d.title },
      { name: "description", content: d.description },
      { name: "author", content: "Mi Vitrina Digital" },
      { name: "referrer", content: "no-referrer" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: d.title },
      { property: "og:description", content: d.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: d.photoAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: d.title },
      { name: "twitter:description", content: d.description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: d.photoAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Physician",
              "@id": PHYSICIAN_ID,
              name: "Dr. Mario de la Peña",
              url: SITE_URL,
              image: new URL(img.retratoScrubs, SITE_URL).href,
              medicalSpecialty: "https://schema.org/Urologic",
              telephone: "+52" + PHONE_NUMBER,
              address: {
                "@type": "PostalAddress",
                streetAddress: OFFICE_STREET,
                postalCode: OFFICE_POSTAL_CODE,
                addressLocality: OFFICE_CITY,
                addressRegion: OFFICE_STATE,
                addressCountry: "MX",
              },
            },
            {
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              name: "Dr. Mario de la Peña",
              url: SITE_URL,
              inLanguage: "es-MX",
              publisher: { "@id": PHYSICIAN_ID },
            },
            {
              "@type": "WebPage",
              "@id": url + "#webpage",
              url,
              name: d.title,
              description: d.description,
              inLanguage: "es-MX",
              isPartOf: { "@id": WEBSITE_ID },
              about: { "@id": url + "#service" },
              breadcrumb: { "@id": url + "#breadcrumb" },
              citation: d.sources.map((source) => source[1]),
            },
            {
              "@type": "Service",
              "@id": url + "#service",
              name: d.label + " — valoración urológica",
              serviceType: d.label,
              url,
              description: d.description,
              provider: { "@id": PHYSICIAN_ID },
              areaServed: { "@type": "City", name: OFFICE_CITY, containedInPlace: { "@type": "State", name: OFFICE_STATE } },
            },
            {
              "@type": "BreadcrumbList",
              "@id": url + "#breadcrumb",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: d.label, item: url },
              ],
            },
          ],
        }),
      },
    ],
  };
}
