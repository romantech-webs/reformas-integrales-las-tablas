export const clinic = {
  name: "Reformas Integrales Las Tablas",
  logo: "/images/logo.png",
  tagline: "Reformas Integrales en Ciudad Real con Garantía",
  description: "Reformas Integrales Las Tablas es tu empresa de confianza en Ciudad Real para reformas completas de baños, cocinas y viviendas. Con 4.7 estrellas en Google y 28 reseñas, Antonio y Elena lideran un equipo profesional que escucha tus necesidades, ofrece presupuestos detallados y económicos, y ejecuta cada proyecto con acabados perfectos. Comunicación constante, flexibilidad ante cambios y limpieza garantizada.",
  colors: {
    primary: "#c8877b",
    secondary: "#3c2925",
    accent: "#aa897c",
    neutral: "#fbf5f4"
  },
  phone: "659 25 41 06",
  whatsapp: "+34659254106",
  whatsappMessage: "Hola, me gustaría solicitar presupuesto para un trabajo en mi domicilio.",
  email: "",
  address: {
    street: "C. de Alonso Quijano, 3, 13004 Ciudad Real, España",
    city: "Ciudad Real",
    province: "Toledo",
    postalCode: "13004",
    country: "España"
  },
  googleMapsUrl: "https://maps.google.com/?cid=11092130130883974305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  googleMapsEmbed: "https://maps.google.com/maps?q=Reformas%20Integrales%20Las%20Tablas%20%4038.9866%2C-3.92096&z=16&output=embed",
  coordinates: {
    lat: 38.9866,
    lng: -3.92096
  },
  schedule: [
    {
      days: "lunes",
      hours: "7:30–18:30"
    },
    {
      days: "martes - viernes",
      hours: "8:00–18:00"
    },
    {
      days: "sábado",
      hours: "9:00–17:00"
    },
    {
      days: "domingo",
      hours: "Cerrado"
    }
  ],
  social: {
    instagram: null,
    facebook: null,
    linkedin: null,
    tiktok: null
  },
  reviews: {
    rating: 4.7,
    count: 28,
    url: "https://maps.google.com/?cid=11092130130883974305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
    featured: [
      {
        author: "Vicky Aerts",
        rating: 5,
        text: "Desde el primer contacto con Antonio me sentí cómoda y tranquila, sabiendo que iban a hacer un buen trabajo. Hablan claramente, dan un presupuesto detallado y económico. Al empezar la obra, comunicaron de nuevo todo lo que iban a hacer y nos informaron todo el rato. No había ningún problema cuando cambiamos unas cosas. Se adaptaron al instante. Son muy profesionales y entienden lo que quiere el cliente. Estoy súper contenta con Antonio y Elena! Les recomiendo mil veces! Ya pueden volver a reformar la siguiente habitación!",
        date: "Hace un año"
      },
      {
        author: "Fátima Martinez León",
        rating: 5,
        text: "Me han reformado el baño y ha quedado precioso. El trato con ellos es estupendo desde el primer momento, escuchan lo que quieres hacer y te ayudan a poder llevarlo a cabo.\nSon muy educados y lo dejan todo perfecto, lo recomiendo 100%.",
        date: "Hace 11 meses"
      },
      {
        author: "Belinda García",
        rating: 5,
        text: "He quedado muy contenta  con esta empresa, tanto Antonio como Elena son muy amables y buenas personas.  La reforma del baño a cumplido mis expectativas perfectamente.  Los recomiendo  son muy profesionales y económicos.",
        date: "Hace 7 meses"
      },
      {
        author: "Candy",
        rating: 5,
        text: "He quedado muy contento y agradecido por vuestra profesionalidad y humildad. Son de ésas personas que a un problema buscan varias soluciones. Un abrazo grande. Armando",
        date: "Hace 3 meses"
      }
    ]
  },
  services: [
    {
      id: "reformas-banos",
      name: "Reforma Integral de Baños",
      description: "Transformamos tu baño completamente con diseño personalizado y acabados de calidad. Desde la demolición hasta el último detalle: alicatado, fontanería, electricidad, muebles y sanitarios. Escuchamos lo que quieres y te ayudamos a llevarlo a cabo con presupuestos económicos y realistas.",
      benefits: [
        "Diseño adaptado a tus necesidades y espacio",
        "Materiales de calidad con garantía",
        "Acabados perfectos y limpieza final incluida"
      ],
      icon: "Droplet"
    },
    {
      id: "reformas-cocinas",
      name: "Reforma Integral de Cocinas",
      description: "Renovamos tu cocina de principio a fin: distribución optimizada, instalaciones nuevas, alicatados, muebles y encimeras. Trabajamos con proveedores de confianza para ofrecerte la mejor relación calidad-precio. Nos adaptamos a cambios durante la obra sin problema.",
      benefits: [
        "Presupuesto cerrado y detallado desde el inicio",
        "Flexibilidad ante modificaciones del proyecto",
        "Coordinación completa de todos los gremios"
      ],
      icon: "Hammer"
    },
    {
      id: "reformas-viviendas",
      name: "Reformas Integrales de Viviendas",
      description: "Reforma completa de tu vivienda llave en mano. Gestionamos todo el proyecto: albañilería, fontanería, electricidad, carpintería, pintura y acabados. Comunicación constante durante toda la obra para que estés informado en cada fase del proceso.",
      benefits: [
        "Proyecto completo gestionado por un solo equipo",
        "Información continua del estado de la obra",
        "Soluciones rápidas ante cualquier imprevisto"
      ],
      icon: "Hammer"
    },
    {
      id: "fontaneria",
      name: "Fontanería y Instalaciones",
      description: "Instalación y reparación de todo tipo de sistemas de fontanería: grifería, sanitarios, calentadores, calderas y tuberías. Solucionamos fugas, desatascos y averías con rapidez. Trabajos incluidos en reformas integrales o como servicio independiente.",
      benefits: [
        "Respuesta rápida ante emergencias",
        "Materiales homologados y duraderos",
        "Garantía en todas las instalaciones"
      ],
      icon: "Droplet"
    },
    {
      id: "electricidad",
      name: "Instalaciones Eléctricas",
      description: "Instalaciones eléctricas completas y reparación de averías en viviendas. Cuadros eléctricos, puntos de luz, enchufes, iluminación LED y boletines eléctricos. Cumplimos toda la normativa vigente con certificados oficiales.",
      benefits: [
        "Instalaciones seguras y certificadas",
        "Optimización del consumo energético",
        "Boletines eléctricos incluidos"
      ],
      icon: "Zap"
    },
    {
      id: "pintura-decoracion",
      name: "Pintura y Acabados Decorativos",
      description: "Pintura interior y exterior de viviendas con acabados profesionales. Preparación de superficies, tratamiento de humedades, empapelados y efectos decorativos. Asesoramiento en colores y texturas para conseguir el ambiente que deseas.",
      benefits: [
        "Preparación perfecta de paredes y techos",
        "Pinturas de calidad con acabado duradero",
        "Protección total de muebles y suelos"
      ],
      icon: "Paintbrush"
    },
    {
      id: "albanileria",
      name: "Albañilería y Obra Civil",
      description: "Trabajos de albañilería para reformas: tabiquería, solados, alicatados, enfoscados y reparaciones estructurales. Ejecutamos la obra con precisión y dejamos todo perfectamente limpio al finalizar cada jornada.",
      benefits: [
        "Ejecución precisa y profesional",
        "Limpieza diaria del espacio de trabajo",
        "Coordinación con otros oficios"
      ],
      icon: "Hammer"
    },
    {
      id: "climatizacion",
      name: "Climatización y Calefacción",
      description: "Instalación de sistemas de aire acondicionado, calefacción y aerotermia. Equipos eficientes que reducen tu consumo energético. Mantenimiento y reparación de instalaciones existentes con servicio técnico cualificado.",
      benefits: [
        "Equipos de alta eficiencia energética",
        "Instalación limpia y cuidadosa",
        "Asesoramiento personalizado según tus necesidades"
      ],
      icon: "Wind"
    }
  ],
  process: [
    {
      step: 1,
      title: "Primer Contacto Personalizado",
      description: "Llámanos o escríbenos por WhatsApp al 659 25 41 06. Antonio o Elena te atenderán personalmente para entender qué necesitas reformar y qué ideas tienes en mente. Desde el primer momento te sentirás cómodo y tranquilo sabiendo que haremos un buen trabajo."
    },
    {
      step: 2,
      title: "Presupuesto Detallado y Económico",
      description: "Nos desplazamos a tu vivienda en Ciudad Real para ver el espacio y tomar medidas. Te entregamos un presupuesto detallado con cada partida explicada, sin sorpresas. Precios competitivos y realistas que se ajustan a tu proyecto."
    },
    {
      step: 3,
      title: "Ejecución con Comunicación Constante",
      description: "Antes de empezar comunicamos todo lo que vamos a hacer. Durante la obra te informamos constantemente del progreso. Si necesitas cambiar algo, nos adaptamos al instante. Trabajo profesional, limpio y con respeto absoluto a tu hogar."
    },
    {
      step: 4,
      title: "Entrega Perfecta con Garantía",
      description: "Terminamos la reforma dejándolo todo perfecto y completamente limpio. Revisamos contigo cada detalle hasta que quedes 100% satisfecho. Entregamos factura detallada y garantía en todos los trabajos realizados."
    }
  ],
  whyUs: [
    {
      title: "4.7 Estrellas en Google con 28 Reseñas",
      description: "Nuestros clientes avalan nuestro trabajo con valoraciones excelentes. Destacan nuestra profesionalidad, trato cercano, presupuestos económicos y acabados perfectos. La satisfacción de quienes ya confiaron en nosotros es nuestra mejor carta de presentación.",
      icon: "Star"
    },
    {
      title: "Comunicación Constante y Transparente",
      description: "Desde el primer contacto con Antonio o Elena te sentirás cómodo y bien informado. Antes de empezar explicamos todo el proceso, durante la obra te mantenemos al día constantemente y nos adaptamos a cualquier cambio que necesites hacer sobre la marcha.",
      icon: "MessageCircle"
    },
    {
      title: "Presupuestos Detallados y Económicos",
      description: "Te entregamos presupuestos claros con cada partida explicada, sin letra pequeña ni sorpresas. Precios competitivos y realistas que se ajustan a tu proyecto. Nuestros clientes destacan lo económico de nuestros servicios sin renunciar a la calidad.",
      icon: "FileText"
    },
    {
      title: "Acabados Perfectos y Limpieza Total",
      description: "Entendemos lo que quiere el cliente y lo ejecutamos con máxima profesionalidad. Trabajamos con materiales de calidad, cuidamos cada detalle y dejamos todo perfectamente limpio. No terminamos hasta que estés 100% satisfecho con el resultado.",
      icon: "CheckCircle"
    }
  ],
  team: [
    {
      name: "Antonio",
      role: "Responsable de Proyectos",
      image: "/images/team/placeholder.jpg",
      bio: "Profesionales del hogar comprometidos con la calidad. En Reformas Integrales Las Tablas resolvemos cualquier problema de tu casa con rapidez, garantía y precios justos."
    },
    {
      name: "Elena",
      role: "Coordinadora de Reformas",
      image: "/images/team/placeholder.jpg",
      bio: "Profesionales del hogar comprometidos con la calidad. En Reformas Integrales Las Tablas resolvemos cualquier problema de tu casa con rapidez, garantía y precios justos."
    }
  ],
  gallery: [
    {
      src: "/images/hero.webp",
      alt: "Reformas Integrales Las Tablas - Imagen 1"
    },
    {
      src: "/images/gallery/2.webp",
      alt: "Reformas Integrales Las Tablas - Imagen 2"
    },
    {
      src: "/images/gallery/3.webp",
      alt: "Reformas Integrales Las Tablas - Imagen 3"
    },
    {
      src: "/images/gallery/4.webp",
      alt: "Reformas Integrales Las Tablas - Imagen 4"
    },
    {
      src: "/images/gallery/5.webp",
      alt: "Reformas Integrales Las Tablas - Imagen 5"
    },
    {
      src: "/images/gallery/6.webp",
      alt: "Reformas Integrales Las Tablas - Imagen 6"
    },
    {
      src: "/images/gallery/7.webp",
      alt: "Reformas Integrales Las Tablas - Imagen 7"
    }
  ],
  faq: [
    {
      question: "¿Qué incluye una reforma integral de baño?",
      answer: "En Reformas Integrales Las Tablas, una reforma completa de baño incluye demolición, fontanería, electricidad, alicatado de suelo y paredes, instalación de sanitarios, muebles, mamparas, grifería y acabados finales. Te entregamos un presupuesto detallado con todas las partidas y te ayudamos a elegir materiales según tu presupuesto. Todo queda llave en mano con limpieza final incluida."
    },
    {
      question: "¿Cuánto tarda una reforma de baño completa?",
      answer: "Una reforma integral de baño suele tardar entre 2 y 3 semanas dependiendo del tamaño y complejidad. Antes de comenzar te informamos del calendario exacto de trabajos. Durante la obra mantenemos comunicación constante para que sepas en qué fase estamos y cuándo finalizaremos."
    },
    {
      question: "¿Puedo hacer cambios durante la reforma?",
      answer: "Sí, en Reformas Integrales Las Tablas nos adaptamos a los cambios que necesites hacer durante la obra. Nuestros clientes destacan nuestra flexibilidad: si cambias de opinión sobre algún material o distribución, buscamos soluciones al instante. Te explicamos las implicaciones de cada cambio para que decidas con toda la información."
    },
    {
      question: "¿Trabajáis solo en Ciudad Real?",
      answer: "Sí, Reformas Integrales Las Tablas opera principalmente en Ciudad Real y alrededores. Nos desplazamos sin problema a tu domicilio para valorar el trabajo y darte presupuesto sin compromiso. Al ser una empresa local, garantizamos rapidez de respuesta y seguimiento cercano de cada proyecto."
    },
    {
      question: "¿Los presupuestos son gratuitos?",
      answer: "Sí, ofrecemos presupuestos completamente gratuitos y sin compromiso. Antonio o Elena se desplazan a tu vivienda, valoran el trabajo necesario y te entregan un presupuesto detallado con cada partida explicada. Precios económicos y transparentes desde el primer momento, tal como destacan nuestros clientes en sus reseñas."
    },
    {
      question: "¿Qué garantía ofrecéis en las reformas?",
      answer: "Todas las reformas realizadas por Reformas Integrales Las Tablas incluyen garantía en materiales y mano de obra. Trabajamos con proveedores de confianza y materiales de calidad. Al finalizar entregamos factura detallada y documentación de garantía. Si surge cualquier problema posterior, lo solucionamos rápidamente."
    },
    {
      question: "¿Dejáis la vivienda limpia después de la obra?",
      answer: "Absolutamente. Nuestros clientes destacan que lo dejamos todo perfecto y limpio. Durante la obra protegemos muebles y suelos, y al finalizar realizamos limpieza completa de toda la zona reformada. Puedes estrenar tu nuevo espacio inmediatamente sin preocuparte de limpiar escombros o polvo."
    },
    {
      question: "¿Por qué os recomiendan tanto vuestros clientes?",
      answer: "Reformas Integrales Las Tablas tiene 4.7 estrellas sobre 5 en Google con 28 reseñas. Nuestros clientes destacan el trato cercano desde el primer contacto, presupuestos económicos y detallados, comunicación constante durante la obra, profesionalidad, flexibilidad ante cambios y acabados perfectos. Antonio y Elena se implican personalmente en cada proyecto para garantizar tu satisfacción total."
    }
  ],
  seo: {
    titleTemplate: "%s | Reformas Integrales Las Tablas",
    defaultTitle: "Reformas Integrales Las Tablas | Ciudad Real",
    defaultDescription: "Reformas de baños, cocinas y viviendas en Ciudad Real. 4.7★ en Google. Presupuestos detallados, ejecución profesional y acabados perfectos. Llama al 659 25 41 06",
    keywords: [
      "reformas integrales Ciudad Real",
      "reforma baño Ciudad Real",
      "reforma cocina Ciudad Real",
      "Reformas Integrales Las Tablas",
      "reformas viviendas Ciudad Real",
      "fontanería Ciudad Real",
      "electricidad Ciudad Real",
      "pintura Ciudad Real",
      "albañilería Ciudad Real",
      "empresa reformas Ciudad Real",
      "reformas económicas Ciudad Real",
      "reformas profesionales Ciudad Real"
    ],
    ogImage: "/og-image.jpg"
  },
  legal: {
    companyName: "Reformas Integrales Las Tablas",
    cif: "",
    registeredAddress: "C. de Alonso Quijano, 3, 13004 Ciudad Real, España, Ciudad Real, Toledo"
  },
  heroHeadline: [
    "Tu Profesional del",
    "Hogar",
    "en Ciudad Real"
  ],
  heroDescription: "Especialistas en reformas integrales de baños, cocinas y viviendas completas en Ciudad Real. Presupuestos detallados sin compromiso, ejecución profesional y acabados que superan expectativas. Atención personalizada desde el primer contacto hasta la entrega final.",
  specialty: "Reformas de Baños",
  ctaLabel: "Tu Hogar",
  ctaHeadline: "¿Listo para transformar tu hogar?",
  ctaDescription: "Contacta ahora con Reformas Integrales Las Tablas. Te ofrecemos presupuesto detallado sin compromiso y comenzamos tu proyecto cuando tú decidas. Llamada o WhatsApp al 659 25 41 06.",
  statsLabel: "Trabajos",
  schemaType: "HomeAndConstructionBusiness",
  sectionCopy: {
    servicesLabel: "Nuestros Servicios",
    servicesTitle: "Lo que hacemos por ti",
    servicesDescription: "Soluciones profesionales para tu vehículo y hogar con garantía y precios transparentes.",
    processLabel: "Cómo Trabajamos",
    processTitle: "Tu presupuesto en 4 pasos",
    processDescription: "Un proceso claro y transparente para tu tranquilidad.",
    whyUsLabel: "Por Qué Elegirnos",
    whyUsTitle: "Confianza y profesionalidad",
    whyUsDescription: "Profesionales certificados, precios sin sorpresas y garantía en todos nuestros trabajos.",
    reviewsLabel: "Opiniones",
    reviewsTitle: "Lo que dicen nuestros clientes",
    galleryLabel: "Trabajos",
    galleryTitle: "Nuestros trabajos realizados",
    galleryDescription: "Ejemplos de trabajos que hemos realizado para nuestros clientes",
    faqLabel: "FAQ",
    faqTitle: "Preguntas frecuentes",
    faqDescription: "Resolvemos las dudas más comunes de nuestros clientes.",
    locationLabel: "Ubicación",
    locationTitle: "Cómo llegar",
    teamLabel: "Nuestro Equipo",
    teamTitle: "Profesionales cualificados",
    teamDescription: "Experiencia y compromiso al servicio de nuestros clientes"
  }
}

export type Clinic = typeof clinic
