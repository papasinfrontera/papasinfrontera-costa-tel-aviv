// Spanish content; kept separate from UI for future ES / EN / HE localization.
export type LabTopic = {title:string;icon:string;question:string;answer:string;followups:[string,string][]};
export const labTopics:LabTopic[] = [
  {
    "title": "Family First",
    "icon": "family",
    "question": "¿Cómo transformaría Family First la vida de las familias?",
    "answer": "La familia es el propósito fundamental de nuestro modelo humanitario.\n\nFamily First propone acompañar a cada familia desde la identificación de sus necesidades hasta el acceso responsable a una vivienda digna. Un expediente digital protegido permitiría coordinar la elegibilidad, los subsidios, el crédito habitacional y la formalización de la propiedad.\n\nMás allá de entregar viviendas, buscamos facilitar la construcción de patrimonio familiar, estabilidad y oportunidades para las próximas generaciones.",
    "followups": [
      [
        "¿Cómo se seleccionarían las familias?",
        "Mediante criterios transparentes de necesidad habitacional, vulnerabilidad y condiciones socioeconómicas, con revisión humana y protección de los datos personales."
      ],
      [
        "¿Cómo funcionarían los subsidios?",
        "Los subsidios podrían reducir el costo de adquisición de las viviendas, complementándose con créditos habitacionales otorgados por entidades autorizadas, según las condiciones y capacidad de pago aprobadas."
      ],
      [
        "¿Cómo se protegerían los datos familiares?",
        "Mediante expedientes protegidos, permisos diferenciados y controles de acceso. La información personal no se publicaría en blockchain."
      ],
      [
        "¿Cómo se formalizaría la propiedad?",
        "Mediante un proceso documentado de asignación, entrega y formalización jurídica, sujeto a las condiciones legales y financieras aprobadas."
      ]
    ]
  },
  {
    "title": "Trust & Blockchain",
    "icon": "blocks",
    "question": "¿Cómo garantizaríamos la confianza y la transparencia?",
    "answer": "Cada aporte solidario debería tener una historia verificable.\n\nTrust & Blockchain propone vincular los recursos humanitarios con su destino, las partidas presupuestarias y las evidencias de ejecución. La tecnología blockchain podría verificar la integridad de determinados registros, manteniendo la documentación confidencial en sistemas protegidos.\n\nDonantes e instituciones autorizadas podrían conocer cómo sus aportes contribuyen a la construcción de comunidades, fortaleciendo la confianza mediante evidencias verificables.",
    "followups": [
      [
        "¿Cómo podría seguir un donante su aporte?",
        "Mediante un identificador digital asociado al destino de sus recursos, las partidas correspondientes y los avances documentados. Los participantes consultarían la información según sus permisos."
      ],
      [
        "¿Qué información se registraría en blockchain?",
        "Huellas criptográficas, identificadores y referencias verificables, sin publicar documentos confidenciales ni datos personales."
      ],
      [
        "¿Cómo se verificaría la ejecución?",
        "Mediante inspecciones, certificaciones técnicas y evidencias documentales. Blockchain ayudaría a comprobar la integridad de esos registros, no su veracidad por sí sola."
      ],
      [
        "¿Quién tendría acceso?",
        "Los participantes autorizados, conforme a sus responsabilidades y permisos institucionales."
      ]
    ]
  },
  {
    "title": "Smart Finance",
    "icon": "wallet",
    "question": "¿Cómo transformaríamos los recursos en oportunidades?",
    "answer": "Smart Finance propone conectar los recursos solidarios con la financiación y ejecución eficiente del proyecto humanitario.\n\nIntegraría la coordinación de donaciones, subsidios, créditos habitacionales y pagos vinculados a avances certificados de construcción.\n\nLa plataforma permitiría evaluar herramientas de seguimiento presupuestario, control de desviaciones y trazabilidad financiera. La Coalición Humanitaria articularía voluntades, mientras las entidades autorizadas asumirían las responsabilidades financieras correspondientes.\n\nEl objetivo es maximizar el impacto de cada recurso y facilitar el acceso responsable a la vivienda.",
    "followups": [
      [
        "¿Cómo se controlarían los pagos de obra?",
        "Los desembolsos podrían vincularse a valuaciones, hitos constructivos y certificaciones técnicas.\n\nCada operación estaría asociada a una partida presupuestaria y su evidencia documental, facilitando el control financiero."
      ],
      [
        "¿Podrían utilizarse monedas digitales?",
        "Podrían evaluarse stablecoins y sistemas de pago digital, sujetos a viabilidad legal, controles de cumplimiento y participación de entidades autorizadas. No sería necesario que la Coalición asumiera directamente la custodia de esos fondos."
      ],
      [
        "¿Cómo se identificarían los sobrecostos?",
        "Comparando el presupuesto aprobado con las cantidades ejecutadas, precios unitarios, compras y valuaciones. Las desviaciones generarían alertas para revisión técnica y financiera."
      ],
      [
        "¿Cómo accederían las familias al crédito?",
        "Mediante programas de financiación habitacional adaptados a su capacidad de pago, complementados con subsidios cuando corresponda, bajo condiciones institucionales aprobadas."
      ]
    ]
  },
  {
    "title": "Digital Construction",
    "icon": "building",
    "question": "¿Cómo construiríamos con mayor precisión?",
    "answer": "Digital Construction propone conectar el diseño arquitectónico, la ingeniería, el presupuesto y la ejecución física en un mismo ecosistema de información.\n\nMediante herramientas como Revit, AutoCAD y Navisworks, el equipo técnico podría desarrollar modelos BIM vinculados a cantidades de obra, cronogramas y sistemas de control presupuestario.\n\nBIM 3D facilitaría la coordinación del diseño; BIM 4D incorporaría la planificación temporal y BIM 5D permitiría integrar los costos.\n\nEl propósito es reducir errores, optimizar materiales y mejorar la precisión técnica y financiera de la construcción.",
    "followups": [
      [
        "¿Cómo se controlaría el presupuesto de obra?",
        "Mediante BIM 5D, vinculando cantidades de obra con precios unitarios, partidas presupuestarias y avances certificados. Así podrían compararse los costos previstos y ejecutados."
      ],
      [
        "¿Qué es un gemelo digital?",
        "Una representación digital de un activo físico, actualizada con información de su construcción y operación, que permitiría consultar su estado y evolución."
      ],
      [
        "¿Qué herramientas utilizaríamos?",
        "Revit, AutoCAD, Navisworks, Autodesk Docs y sistemas complementarios de gestión presupuestaria, sujetos a la definición técnica y licencias correspondientes."
      ],
      [
        "¿Cómo se verificarían los avances?",
        "Relacionando el modelo BIM y el cronograma con inspecciones, fotografías, mediciones y certificaciones técnicas."
      ]
    ]
  },
  {
    "title": "Humanitarian AI",
    "icon": "ai",
    "question": "¿Qué papel tendría la inteligencia artificial?",
    "answer": "La inteligencia artificial podría convertirse en un aliado estratégico de la Coalición Humanitaria.\n\nUn asistente institucional permitiría consultar documentación autorizada, interpretar indicadores, detectar inconsistencias y anticipar riesgos técnicos y financieros.\n\nBajo una arquitectura Data First, la información se organizaría mediante fuentes verificables, permisos diferenciados y protocolos de seguridad.\n\nLa IA amplificaría la capacidad de coordinación de los equipos, manteniendo siempre la supervisión humana y la responsabilidad profesional.",
    "followups": [
      [
        "¿Podría anticipar riesgos financieros?",
        "Podría analizar desviaciones presupuestarias e inconsistencias documentales, generando alertas que requerirían evaluación humana."
      ],
      [
        "¿Cómo se garantizaría la seguridad?",
        "Mediante permisos por función, control de accesos, fuentes autorizadas y protocolos de protección de datos. Los controles deberán evaluarse antes de una implementación real."
      ],
      [
        "¿Cómo se evitarían respuestas incorrectas?",
        "Utilizando documentación autorizada, referencias verificables y evaluaciones periódicas. La supervisión humana seguiría siendo necesaria."
      ],
      [
        "¿Podría utilizarse en otros proyectos?",
        "La arquitectura modular propuesta permitiría incorporar documentación y protocolos específicos de otras iniciativas humanitarias."
      ]
    ]
  },
  {
    "title": "Proof of Impact",
    "icon": "impact",
    "question": "¿Cómo mediríamos la transformación humana?",
    "answer": "El éxito de un proyecto humanitario no se mide únicamente en edificios construidos.\n\nProof of Impact propone documentar la transformación generada en las familias y comunidades mediante indicadores de vivienda, patrimonio familiar, empleo, capacitación, bienestar y sostenibilidad.\n\nLas metas proyectadas se diferenciarían de los resultados efectivamente alcanzados y verificados.\n\nEsta información permitiría evaluar el impacto de las iniciativas, fortalecer la confianza institucional y desarrollar mejores metodologías para futuros proyectos.",
    "followups": [
      [
        "¿Qué indicadores se medirían?",
        "Viviendas entregadas, familias beneficiadas, empleo, capacitación, acceso a servicios y bienestar comunitario. Se definirían metodologías y fuentes para cada indicador."
      ],
      [
        "¿Cómo se verificarían los resultados?",
        "Mediante registros de entrega, certificaciones, evaluaciones sociales y evidencias documentales conforme a metodologías aprobadas."
      ],
      [
        "¿Cómo se mediría la capacitación?",
        "Registrando participación, competencias adquiridas, finalización de programas y aplicación práctica cuando sea posible."
      ],
      [
        "¿Cómo ayudaría a futuros proyectos?",
        "Los resultados y las lecciones aprendidas permitirían identificar metodologías eficaces y necesidades de adaptación."
      ]
    ]
  },
  {
    "title": "Coalición Humanitaria",
    "icon": "globe",
    "question": "¿Cuál es la visión global de este ecosistema?",
    "answer": "Una plataforma institucional. Infinitas posibilidades.\n\nLa Coalición Humanitaria sería el núcleo articulador de voluntades, recursos y capacidades alrededor de una misión compartida.\n\nCosta Tel Aviv sería el proyecto piloto propuesto para desarrollar y validar un ecosistema tecnológico concebido como patrimonio institucional de la Coalición Humanitaria.\n\nSu arquitectura modular permitiría adaptar las capacidades tecnológicas a nuevas comunidades, proyectos y países.\n\nLa visión trasciende la construcción de viviendas: busca desarrollar una metodología humanitaria replicable internacionalmente.",
    "followups": [
      [
        "¿La plataforma sería propiedad de la Coalición?",
        "Esa es la titularidad institucional propuesta. Su propiedad intelectual, administración y evolución deberán formalizarse mediante los acuerdos correspondientes."
      ],
      [
        "¿Cómo se replicaría en otros países?",
        "Mediante módulos reutilizables, protocolos documentados y metodologías adaptables a las condiciones legales, culturales y socioeconómicas de cada comunidad."
      ],
      [
        "¿Qué papel tendría Costa Tel Aviv?",
        "Sería el proyecto piloto propuesto para desarrollar, evaluar y validar el ecosistema antes de considerar futuras implementaciones."
      ],
      [
        "¿Qué significa Data First?",
        "Construir sobre información organizada, protegida y verificable, para que las tecnologías puedan operar con fuentes confiables."
      ]
    ]
  }
];
export const labCopy = { eyebrow:"COSTA TEL AVIV / HUMANITARIAN TECHNOLOGY LAB", title:"TECNOLOGÍA AL SERVICIO", titleAccent:"DE LA HUMANIDAD.", subtitle:"Un ecosistema de innovación diseñado para conectar voluntades, transformar recursos en oportunidades y desarrollar soluciones humanitarias replicables en el mundo.", guide:"Humanitarian AI Guide", navigation:"EXPLORA EL LAB", welcome:"¿Qué futuro podemos construir juntos?", welcomeBody:"Selecciona una capacidad y conversemos sobre el futuro de la innovación humanitaria.", explore:"Ver Explorer ↗", exploreFull:"Explorar lámina completa ↗", suggestions:"¿Te gustaría profundizar?", finished:"Has explorado las preguntas de esta capacidad. Puedes seleccionar otro tema o consultar su Explorer.", guided:"Asistente guiado · Respuestas preparadas, sin IA generativa activa.", global:"UN MODELO. INFINITAS POSIBILIDADES.", globalBody:"Costa Tel Aviv como proyecto piloto de una plataforma tecnológica concebida para la Coalición Humanitaria y su futura expansión internacional.", principles:"HUMANITY FIRST · FAMILY FIRST · DATA FIRST", note:"Propuesta conceptual de Humanitarian Lab, de carácter ilustrativo, sin resultados ni operaciones reales. Su desarrollo requiere evaluación, aprobación y coordinación con la Coalición Humanitaria." };
