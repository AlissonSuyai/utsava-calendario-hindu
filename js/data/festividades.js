/* ==========================================================================
   Utsava · Datos del calendario hindú 2026–2027
   --------------------------------------------------------------------------
   Toda la información del año vive aquí, separada de la interfaz.
   En la Fase 2 cada festividad podrá crecer con más campos (galería,
   historia, rituales, animación…) sin tocar el código del calendario.

   Periodo: noviembre 2026 – diciembre 2027 (14 meses).
   Fechas: Drik Panchang / HinduPad. El calendario hindú es
   lunisolar, así que algunas fechas pueden variar ±1 día según la región.
   ========================================================================== */
(function (U) {
  'use strict';

  U.AÑO = 2027;
  U.RANGO = 'Noviembre 2026 – Diciembre 2027';

  /* Categorías: cada una tiene un color de la paleta "Indian Summer". */
  U.CATEGORIAS = {
    mayor:    { nombre: 'Grandes festivales',  corto: 'Gran festival', color: 'var(--cat-mayor)' },
    deidad:   { nombre: 'Deidades y jayantis', corto: 'Deidad',        color: 'var(--cat-deidad)' },
    regional: { nombre: 'Año nuevo y cosecha', corto: 'Regional',      color: 'var(--cat-regional)' },
    vrata:    { nombre: 'Ritos y ayunos',      corto: 'Vrata',         color: 'var(--cat-vrata)' }
  };

  /* Prioridad para decidir el color de un día con varias festividades. */
  U.ORDEN_CATEGORIAS = ['mayor', 'deidad', 'regional', 'vrata'];

  U.DIAS_SEMANA = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  U.DIAS_SEMANA_LARGO = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  U.MESES = [
    { nombre: 'Enero', corto: 'Ene' }, { nombre: 'Febrero', corto: 'Feb' }, { nombre: 'Marzo', corto: 'Mar' },
    { nombre: 'Abril', corto: 'Abr' }, { nombre: 'Mayo', corto: 'May' }, { nombre: 'Junio', corto: 'Jun' },
    { nombre: 'Julio', corto: 'Jul' }, { nombre: 'Agosto', corto: 'Ago' }, { nombre: 'Septiembre', corto: 'Sep' },
    { nombre: 'Octubre', corto: 'Oct' }, { nombre: 'Noviembre', corto: 'Nov' }, { nombre: 'Diciembre', corto: 'Dic' }
  ];

  /* Meses que muestra el calendario, con los meses lunares (sistema amānta) que abarcan. */
  U.PERIODO = [
    { año: 2026, mes: 10, lunar: 'Ashvin · Kartika',       devanagari: 'आश्विन · कार्तिक' },
    { año: 2026, mes: 11, lunar: 'Kartika · Margashirsha', devanagari: 'कार्तिक · मार्गशीर्ष' },
    { año: 2027, mes: 0,  lunar: 'Margashirsha · Pausha',  devanagari: 'मार्गशीर्ष · पौष' },
    { año: 2027, mes: 1,  lunar: 'Pausha · Magha',         devanagari: 'पौष · माघ' },
    { año: 2027, mes: 2,  lunar: 'Magha · Phalguna',       devanagari: 'माघ · फाल्गुन' },
    { año: 2027, mes: 3,  lunar: 'Phalguna · Chaitra',     devanagari: 'फाल्गुन · चैत्र' },
    { año: 2027, mes: 4,  lunar: 'Chaitra · Vaishakha',    devanagari: 'चैत्र · वैशाख' },
    { año: 2027, mes: 5,  lunar: 'Vaishakha · Jyeshtha',   devanagari: 'वैशाख · ज्येष्ठ' },
    { año: 2027, mes: 6,  lunar: 'Jyeshtha · Ashadha',     devanagari: 'ज्येष्ठ · आषाढ़' },
    { año: 2027, mes: 7,  lunar: 'Ashadha · Shravana',     devanagari: 'आषाढ़ · श्रावण' },
    { año: 2027, mes: 8,  lunar: 'Bhadrapada · Ashvin',    devanagari: 'भाद्रपद · आश्विन' },
    { año: 2027, mes: 9,  lunar: 'Ashvin · Kartika',       devanagari: 'आश्विन · कार्तिक' },
    { año: 2027, mes: 10, lunar: 'Kartika · Margashirsha', devanagari: 'कार्तिक · मार्गशीर्ष' },
    { año: 2027, mes: 11, lunar: 'Margashirsha · Pausha',  devanagari: 'मार्गशीर्ष · पौष' }
  ];

  /* Los 12 meses lunares y las 6 estaciones (ritu) — para la rueda del Panchang. */
  U.MESES_LUNARES = [
    { nombre: 'Chaitra',      devanagari: 'चैत्र',       aprox: 'mar–abr' },
    { nombre: 'Vaishakha',    devanagari: 'वैशाख',       aprox: 'abr–may' },
    { nombre: 'Jyeshtha',     devanagari: 'ज्येष्ठ',      aprox: 'may–jun' },
    { nombre: 'Ashadha',      devanagari: 'आषाढ़',       aprox: 'jun–jul' },
    { nombre: 'Shravana',     devanagari: 'श्रावण',      aprox: 'jul–ago' },
    { nombre: 'Bhadrapada',   devanagari: 'भाद्रपद',     aprox: 'ago–sep' },
    { nombre: 'Ashvin',       devanagari: 'आश्विन',      aprox: 'sep–oct' },
    { nombre: 'Kartika',      devanagari: 'कार्तिक',     aprox: 'oct–nov' },
    { nombre: 'Margashirsha', devanagari: 'मार्गशीर्ष',   aprox: 'nov–dic' },
    { nombre: 'Pausha',       devanagari: 'पौष',         aprox: 'dic–ene' },
    { nombre: 'Magha',        devanagari: 'माघ',         aprox: 'ene–feb' },
    { nombre: 'Phalguna',     devanagari: 'फाल्गुन',     aprox: 'feb–mar' }
  ];

  U.RITUS = [
    { nombre: 'Vasanta',  significado: 'Primavera' },
    { nombre: 'Grishma',  significado: 'Verano' },
    { nombre: 'Varsha',   significado: 'Lluvias' },
    { nombre: 'Sharad',   significado: 'Otoño' },
    { nombre: 'Hemanta',  significado: 'Pre-invierno' },
    { nombre: 'Shishira', significado: 'Invierno' }
  ];

  /* --------------------------------------------------------------------------
     Festividades (noviembre 2026 – diciembre 2027)
     id          identificador único
     base        (opcional) id de la ficha de detalle cuando la fiesta se repite otro año
     fecha       AAAA-MM-DD
     categoria   mayor | deidad | regional | vrata
     icono       nombre de un icono de js/icons.js
     deidad      a quién se honra (opcional)
     resumen     una línea descriptiva
     -------------------------------------------------------------------------- */
  U.FESTIVIDADES = [
    // Noviembre 2026
    { id: 'dhanteras-2026', base: 'dhanteras', fecha: '2026-11-06', nombre: 'Dhanteras', devanagari: 'धनतेरस', categoria: 'deidad', icono: 'monedas', deidad: 'Dhanvantari · Lakshmi',
      resumen: 'Primer día de Diwali: se honra a Dhanvantari y se estrena metal nuevo.' },
    { id: 'naraka-chaturdashi-2026', base: 'naraka-chaturdashi', fecha: '2026-11-08', nombre: 'Naraka Chaturdashi', devanagari: 'नरक चतुर्दशी', categoria: 'deidad', icono: 'diya', deidad: 'Krishna',
      resumen: 'Chhoti Diwali: Krishna vence al demonio Narakasura.' },
    { id: 'diwali-2026', base: 'diwali', fecha: '2026-11-08', nombre: 'Diwali', devanagari: 'दीपावली', categoria: 'mayor', icono: 'diya', deidad: 'Lakshmi · Rama',
      resumen: 'Festival de las luces: lámparas, Lakshmi Puja y el regreso de Rama a Ayodhya.' },
    { id: 'govardhan-puja-2026', base: 'govardhan-puja', fecha: '2026-11-09', nombre: 'Govardhan Puja', devanagari: 'गोवर्धन पूजा', categoria: 'deidad', icono: 'monte', deidad: 'Krishna',
      resumen: 'Krishna levanta el monte Govardhan para proteger a su pueblo.' },
    { id: 'bhai-dooj-2026', base: 'bhai-dooj', fecha: '2026-11-11', nombre: 'Bhai Dooj', devanagari: 'भाई दूज', categoria: 'regional', icono: 'rakhi',
      resumen: 'Cierre de Diwali: celebración del lazo entre hermanos y hermanas.' },
    { id: 'chhath-puja-2026', base: 'chhath-puja', fecha: '2026-11-15', nombre: 'Chhath Puja', devanagari: 'छठ पूजा', categoria: 'mayor', icono: 'sol', deidad: 'Surya · Chhathi Maiya',
      resumen: 'Ofrendas al Sol poniente y naciente desde ríos y estanques.' },
    { id: 'prabodhini-ekadashi-2026', base: 'prabodhini-ekadashi', fecha: '2026-11-20', nombre: 'Prabodhini Ekadashi', devanagari: 'प्रबोधिनी एकादशी', categoria: 'vrata', icono: 'loto', deidad: 'Vishnu',
      resumen: 'Vishnu despierta de su sueño cósmico y termina Chaturmas.' },
    { id: 'tulsi-vivah-2026', base: 'tulsi-vivah', fecha: '2026-11-21', nombre: 'Tulsi Vivah', devanagari: 'तुलसी विवाह', categoria: 'deidad', icono: 'planta', deidad: 'Tulsi · Vishnu',
      resumen: 'Boda ritual de la planta sagrada tulsi con Vishnu.' },
    { id: 'kartik-purnima-2026', base: 'kartik-purnima', fecha: '2026-11-24', nombre: 'Kartik Purnima', devanagari: 'कार्तिक पूर्णिमा', categoria: 'mayor', icono: 'diya', deidad: 'Shiva · Vishnu',
      resumen: 'Dev Deepawali: miles de lámparas iluminan los ghats de Varanasi.' },

    // Diciembre 2026
    { id: 'kalabhairav-jayanti-2026', base: 'kalabhairav-jayanti', fecha: '2026-12-01', nombre: 'Kalabhairav Jayanti', devanagari: 'कालभैरव जयंती', categoria: 'deidad', icono: 'trishula', deidad: 'Bhairava',
      resumen: 'Aparición de Kala Bhairava, guardián del tiempo.' },
    { id: 'vivah-panchami-2026', base: 'vivah-panchami', fecha: '2026-12-14', nombre: 'Vivah Panchami', devanagari: 'विवाह पंचमी', categoria: 'deidad', icono: 'anillos', deidad: 'Rama · Sita',
      resumen: 'Aniversario de la boda de Rama y Sita.' },
    { id: 'gita-jayanti-2026', base: 'gita-jayanti', fecha: '2026-12-20', nombre: 'Gita Jayanti', devanagari: 'गीता जयंती', categoria: 'mayor', icono: 'libro', deidad: 'Krishna · Arjuna',
      resumen: 'Aniversario de la Bhagavad Gita, el diálogo sobre el deber (dharma) y la acción ética.' },
    { id: 'dattatreya-jayanti-2026', base: 'dattatreya-jayanti', fecha: '2026-12-23', nombre: 'Dattatreya Jayanti', devanagari: 'दत्तात्रेय जयंती', categoria: 'deidad', icono: 'om', deidad: 'Dattatreya',
      resumen: 'Nacimiento de Dattatreya, que reúne a Brahma, Vishnu y Shiva.' },

    // Enero 2027
    { id: 'makar-sankranti', fecha: '2027-01-15', nombre: 'Makar Sankranti', devanagari: 'मकर संक्रांति', categoria: 'mayor', icono: 'cometa', deidad: 'Surya',
      resumen: 'El Sol entra en Capricornio: comienza Uttarayana y el cielo se llena de cometas.' },
    { id: 'pongal', fecha: '2027-01-15', nombre: 'Pongal', devanagari: 'पोंगल', categoria: 'regional', icono: 'olla',
      resumen: 'Cosecha tamil: el arroz con leche se hierve hasta desbordarse, signo de abundancia.' },

    // Febrero 2027
    { id: 'mauni-amavasya', fecha: '2027-02-06', nombre: 'Mauni Amavasya', devanagari: 'मौनी अमावस्या', categoria: 'vrata', icono: 'luna',
      resumen: 'Día de silencio (mauna) y baño sagrado en los ríos.' },
    { id: 'vasant-panchami', fecha: '2027-02-11', nombre: 'Vasant Panchami', devanagari: 'वसंत पंचमी', categoria: 'mayor', icono: 'loto', deidad: 'Saraswati',
      resumen: 'Llega la primavera; se honra a Saraswati, diosa del saber y las artes.' },
    { id: 'ratha-saptami', fecha: '2027-02-13', nombre: 'Ratha Saptami', devanagari: 'रथ सप्तमी', categoria: 'deidad', icono: 'sol', deidad: 'Surya',
      resumen: 'Nacimiento simbólico de Surya, que conduce su carro de siete caballos.' },

    // Marzo 2027
    { id: 'maha-shivaratri', fecha: '2027-03-06', nombre: 'Maha Shivaratri', devanagari: 'महाशिवरात्रि', categoria: 'mayor', icono: 'trishula', deidad: 'Shiva',
      resumen: 'La gran noche de Shiva: vigilia, ayuno y meditación hasta el amanecer.' },
    { id: 'holika-dahan', fecha: '2027-03-21', nombre: 'Holika Dahan', devanagari: 'होलिका दहन', categoria: 'deidad', icono: 'fuego', deidad: 'Vishnu · Prahlada',
      resumen: 'Hogueras que recuerdan cómo la fe de Prahlada venció a Holika.' },
    { id: 'holi', fecha: '2027-03-22', nombre: 'Holi', devanagari: 'होली', categoria: 'mayor', icono: 'colores', deidad: 'Krishna · Radha',
      resumen: 'Festival de los colores: polvos, música y reconciliación al llegar la primavera.' },

    // Abril 2027
    { id: 'chaitra-navratri', fecha: '2027-04-07', nombre: 'Chaitra Navratri', devanagari: 'चैत्र नवरात्रि', categoria: 'deidad', icono: 'dandiya', deidad: 'Durga',
      resumen: 'Nueve noches de primavera dedicadas a la Diosa Madre.' },
    { id: 'ugadi', fecha: '2027-04-07', nombre: 'Ugadi · Gudi Padwa', devanagari: 'उगादि · गुढी पाडवा', categoria: 'regional', icono: 'kalasha',
      resumen: 'Año Nuevo lunar en el sur y el oeste de la India.' },
    { id: 'puthandu', fecha: '2027-04-14', nombre: 'Puthandu · Vishu', devanagari: 'पुथंडु · विषु', categoria: 'regional', icono: 'flor',
      resumen: 'Año Nuevo solar tamil y malayali; se contempla el kani, ofrenda de buen augurio.' },
    { id: 'rama-navami', fecha: '2027-04-15', nombre: 'Rama Navami', devanagari: 'राम नवमी', categoria: 'mayor', icono: 'arco', deidad: 'Rama',
      resumen: 'Nacimiento de Rama, séptimo avatar de Vishnu y modelo de dharma.' },
    { id: 'hanuman-jayanti', fecha: '2027-04-20', nombre: 'Hanuman Jayanti', devanagari: 'हनुमान जयंती', categoria: 'deidad', icono: 'gada', deidad: 'Hanuman',
      resumen: 'Nacimiento de Hanuman, símbolo de devoción, valor y servicio.' },

    // Mayo 2027
    { id: 'akshaya-tritiya', fecha: '2027-05-09', nombre: 'Akshaya Tritiya', devanagari: 'अक्षय तृतीया', categoria: 'vrata', icono: 'monedas',
      resumen: 'El día de lo “inagotable”: comienzos auspiciosos y actos de caridad.' },
    { id: 'narasimha-jayanti', fecha: '2027-05-18', nombre: 'Narasimha Jayanti', devanagari: 'नृसिंह जयंती', categoria: 'deidad', icono: 'om', deidad: 'Narasimha',
      resumen: 'Aparición de Narasimha, el avatar mitad hombre, mitad león.' },
    { id: 'buddha-purnima', fecha: '2027-05-20', nombre: 'Buddha Purnima', devanagari: 'बुद्ध पूर्णिमा', categoria: 'deidad', icono: 'loto', deidad: 'Buda',
      resumen: 'Luna llena del nacimiento de Buda, venerado también en tradiciones hindúes.' },

    // Junio 2027
    { id: 'vat-savitri', fecha: '2027-06-04', nombre: 'Vat Savitri Vrat', devanagari: 'वट सावित्री व्रत', categoria: 'vrata', icono: 'arbol',
      resumen: 'Ayuno junto al árbol banyan en honor a la fidelidad de Savitri.' },
    { id: 'ganga-dussehra', fecha: '2027-06-13', nombre: 'Ganga Dussehra', devanagari: 'गंगा दशहरा', categoria: 'deidad', icono: 'olas', deidad: 'Ganga',
      resumen: 'Celebra el descenso del río Ganga desde el cielo a la Tierra.' },
    { id: 'nirjala-ekadashi', fecha: '2027-06-14', nombre: 'Nirjala Ekadashi', devanagari: 'निर्जला एकादशी', categoria: 'vrata', icono: 'gota',
      resumen: 'El ayuno más estricto del año: sin alimento y sin agua.' },

    // Julio 2027
    { id: 'rath-yatra', fecha: '2027-07-05', nombre: 'Rath Yatra', devanagari: 'रथ यात्रा', categoria: 'mayor', icono: 'rueda', deidad: 'Jagannath',
      resumen: 'Jagannath recorre Puri en enormes carros tirados por miles de devotos.' },
    { id: 'devshayani-ekadashi', fecha: '2027-07-14', nombre: 'Devshayani Ekadashi', devanagari: 'देवशयनी एकादशी', categoria: 'vrata', icono: 'olas', deidad: 'Vishnu',
      resumen: 'Vishnu inicia su sueño cósmico y comienza Chaturmas, cuatro meses de recogimiento.' },
    { id: 'guru-purnima', fecha: '2027-07-18', nombre: 'Guru Purnima', devanagari: 'गुरु पूर्णिमा', categoria: 'mayor', icono: 'libro', deidad: 'Vyasa',
      resumen: 'Gratitud a los maestros espirituales y al sabio Vyasa.' },

    // Agosto 2027
    { id: 'hariyali-teej', fecha: '2027-08-04', nombre: 'Hariyali Teej', devanagari: 'हरियाली तीज', categoria: 'regional', icono: 'planta', deidad: 'Parvati',
      resumen: 'Fiesta del monzón: columpios, vestidos verdes y cantos a Parvati.' },
    { id: 'nag-panchami', fecha: '2027-08-06', nombre: 'Nag Panchami', devanagari: 'नाग पंचमी', categoria: 'deidad', icono: 'serpiente', deidad: 'Nagas',
      resumen: 'Se honra a las serpientes sagradas con leche y flores.' },
    { id: 'raksha-bandhan', fecha: '2027-08-17', nombre: 'Raksha Bandhan', devanagari: 'रक्षा बंधन', categoria: 'mayor', icono: 'rakhi',
      resumen: 'Las hermanas atan un hilo protector (rakhi) en la muñeca de sus hermanos.' },
    { id: 'janmashtami', fecha: '2027-08-25', nombre: 'Krishna Janmashtami', devanagari: 'कृष्ण जन्माष्टमी', categoria: 'mayor', icono: 'flauta', deidad: 'Krishna',
      resumen: 'Medianoche del nacimiento de Krishna: cantos, ayuno y la dahi handi.' },

    // Septiembre 2027
    { id: 'hartalika-teej', fecha: '2027-09-03', nombre: 'Hartalika Teej', devanagari: 'हरतालिका तीज', categoria: 'vrata', icono: 'planta', deidad: 'Parvati · Shiva',
      resumen: 'Ayuno que recuerda la devoción de Parvati para unirse a Shiva.' },
    { id: 'ganesh-chaturthi', fecha: '2027-09-04', nombre: 'Ganesh Chaturthi', devanagari: 'गणेश चतुर्थी', categoria: 'mayor', icono: 'modak', deidad: 'Ganesha',
      resumen: 'Nacimiento de Ganesha, el que remueve obstáculos: diez días de fiesta.' },
    { id: 'onam', fecha: '2027-09-12', nombre: 'Onam', devanagari: 'ओणम', categoria: 'regional', icono: 'flor', deidad: 'Mahabali · Vamana',
      resumen: 'Kerala recibe al rey Mahabali con alfombras de flores y un gran banquete.' },
    { id: 'anant-chaturdashi', fecha: '2027-09-14', nombre: 'Anant Chaturdashi', devanagari: 'अनंत चतुर्दशी', categoria: 'deidad', icono: 'olas', deidad: 'Ganesha · Vishnu',
      resumen: 'Ganesh Visarjan: las imágenes de Ganesha se despiden en el agua.' },
    { id: 'pitru-paksha', fecha: '2027-09-16', nombre: 'Inicio de Pitru Paksha', devanagari: 'पितृ पक्ष', categoria: 'vrata', icono: 'gota',
      resumen: 'Quincena para honrar a los ancestros con ofrendas de agua y alimento.' },
    { id: 'sharad-navratri', fecha: '2027-09-30', nombre: 'Sharad Navratri', devanagari: 'शारदीय नवरात्रि', categoria: 'mayor', icono: 'dandiya', deidad: 'Durga',
      resumen: 'Nueve noches de la Diosa Durga, con danzas garba y dandiya.' },

    // Octubre 2027
    { id: 'durga-ashtami', fecha: '2027-10-07', nombre: 'Durga Ashtami', devanagari: 'दुर्गा अष्टमी', categoria: 'deidad', icono: 'trishula', deidad: 'Durga',
      resumen: 'Clímax de Durga Puja: la Diosa vence al demonio Mahishasura.' },
    { id: 'dussehra', fecha: '2027-10-09', nombre: 'Dussehra', devanagari: 'दशहरा', categoria: 'mayor', icono: 'arco', deidad: 'Rama',
      resumen: 'Vijayadashami: Rama vence a Ravana y se queman sus efigies.' },
    { id: 'sharad-purnima', fecha: '2027-10-15', nombre: 'Sharad Purnima', devanagari: 'शरद पूर्णिमा', categoria: 'vrata', icono: 'luna', deidad: 'Lakshmi',
      resumen: 'La luna más brillante del año; se deja kheer bajo su luz.' },
    { id: 'karwa-chauth', fecha: '2027-10-18', nombre: 'Karwa Chauth', devanagari: 'करवा चौथ', categoria: 'vrata', icono: 'luna',
      resumen: 'Ayuno de amanecer a salida de la luna por el bienestar de la pareja.' },
    { id: 'dhanteras', fecha: '2027-10-27', nombre: 'Dhanteras', devanagari: 'धनतेरस', categoria: 'deidad', icono: 'monedas', deidad: 'Dhanvantari · Lakshmi',
      resumen: 'Primer día de Diwali: se honra a Dhanvantari y se estrena metal nuevo.' },
    { id: 'naraka-chaturdashi', fecha: '2027-10-28', nombre: 'Naraka Chaturdashi', devanagari: 'नरक चतुर्दशी', categoria: 'deidad', icono: 'diya', deidad: 'Krishna',
      resumen: 'Chhoti Diwali: Krishna vence al demonio Narakasura.' },
    { id: 'diwali', fecha: '2027-10-29', nombre: 'Diwali', devanagari: 'दीपावली', categoria: 'mayor', icono: 'diya', deidad: 'Lakshmi · Rama',
      resumen: 'Festival de las luces: lámparas, Lakshmi Puja y el regreso de Rama a Ayodhya.' },
    { id: 'govardhan-puja', fecha: '2027-10-30', nombre: 'Govardhan Puja', devanagari: 'गोवर्धन पूजा', categoria: 'deidad', icono: 'monte', deidad: 'Krishna',
      resumen: 'Krishna levanta el monte Govardhan para proteger a su pueblo.' },
    { id: 'bhai-dooj', fecha: '2027-10-31', nombre: 'Bhai Dooj', devanagari: 'भाई दूज', categoria: 'regional', icono: 'rakhi',
      resumen: 'Cierre de Diwali: celebración del lazo entre hermanos y hermanas.' },

    // Noviembre 2027
    { id: 'chhath-puja', fecha: '2027-11-04', nombre: 'Chhath Puja', devanagari: 'छठ पूजा', categoria: 'mayor', icono: 'sol', deidad: 'Surya · Chhathi Maiya',
      resumen: 'Ofrendas al Sol poniente y naciente desde ríos y estanques.' },
    { id: 'prabodhini-ekadashi', fecha: '2027-11-10', nombre: 'Prabodhini Ekadashi', devanagari: 'प्रबोधिनी एकादशी', categoria: 'vrata', icono: 'loto', deidad: 'Vishnu',
      resumen: 'Vishnu despierta de su sueño cósmico y termina Chaturmas.' },
    { id: 'tulsi-vivah', fecha: '2027-11-11', nombre: 'Tulsi Vivah', devanagari: 'तुलसी विवाह', categoria: 'deidad', icono: 'planta', deidad: 'Tulsi · Vishnu',
      resumen: 'Boda ritual de la planta sagrada tulsi con Vishnu.' },
    { id: 'kartik-purnima', fecha: '2027-11-14', nombre: 'Kartik Purnima', devanagari: 'कार्तिक पूर्णिमा', categoria: 'mayor', icono: 'diya', deidad: 'Shiva · Vishnu',
      resumen: 'Dev Deepawali: miles de lámparas iluminan los ghats de Varanasi.' },
    { id: 'kalabhairav-jayanti', fecha: '2027-11-20', nombre: 'Kalabhairav Jayanti', devanagari: 'कालभैरव जयंती', categoria: 'deidad', icono: 'trishula', deidad: 'Bhairava',
      resumen: 'Aparición de Kala Bhairava, guardián del tiempo.' },

    // Diciembre 2027
    { id: 'vivah-panchami', fecha: '2027-12-03', nombre: 'Vivah Panchami', devanagari: 'विवाह पंचमी', categoria: 'deidad', icono: 'anillos', deidad: 'Rama · Sita',
      resumen: 'Aniversario de la boda de Rama y Sita.' },
    { id: 'gita-jayanti', fecha: '2027-12-09', nombre: 'Gita Jayanti', devanagari: 'गीता जयंती', categoria: 'mayor', icono: 'libro', deidad: 'Krishna · Arjuna',
      resumen: 'Aniversario de la Bhagavad Gita, el diálogo sobre el deber (dharma) y la acción ética.' },
    { id: 'dattatreya-jayanti', fecha: '2027-12-13', nombre: 'Dattatreya Jayanti', devanagari: 'दत्तात्रेय जयंती', categoria: 'deidad', icono: 'om', deidad: 'Dattatreya',
      resumen: 'Nacimiento de Dattatreya, que reúne a Brahma, Vishnu y Shiva.' }
  ];

  /* Lunas sagradas: Purnima (luna llena) y Amavasya (luna nueva). */
  U.LUNAS = [
    { fecha: '2026-11-09', tipo: 'amavasya' }, { fecha: '2026-11-24', tipo: 'purnima', nombre: 'Kartika Purnima' },
    { fecha: '2026-12-08', tipo: 'amavasya' }, { fecha: '2026-12-23', tipo: 'purnima', nombre: 'Margashirsha Purnima' },
    { fecha: '2027-01-07', tipo: 'amavasya' }, { fecha: '2027-01-22', tipo: 'purnima', nombre: 'Pausha Purnima' },
    { fecha: '2027-02-06', tipo: 'amavasya' }, { fecha: '2027-02-20', tipo: 'purnima', nombre: 'Magha Purnima' },
    { fecha: '2027-03-08', tipo: 'amavasya' }, { fecha: '2027-03-21', tipo: 'purnima', nombre: 'Phalguna Purnima' },
    { fecha: '2027-04-06', tipo: 'amavasya' }, { fecha: '2027-04-20', tipo: 'purnima', nombre: 'Chaitra Purnima' },
    { fecha: '2027-05-06', tipo: 'amavasya' }, { fecha: '2027-05-20', tipo: 'purnima', nombre: 'Vaishakha Purnima' },
    { fecha: '2027-06-04', tipo: 'amavasya' }, { fecha: '2027-06-18', tipo: 'purnima', nombre: 'Jyeshtha Purnima' },
    { fecha: '2027-07-04', tipo: 'amavasya' }, { fecha: '2027-07-18', tipo: 'purnima', nombre: 'Ashadha Purnima' },
    { fecha: '2027-08-02', tipo: 'amavasya' }, { fecha: '2027-08-17', tipo: 'purnima', nombre: 'Shravana Purnima' },
    { fecha: '2027-08-31', tipo: 'amavasya' }, { fecha: '2027-09-15', tipo: 'purnima', nombre: 'Bhadrapada Purnima' },
    { fecha: '2027-09-29', tipo: 'amavasya' }, { fecha: '2027-10-15', tipo: 'purnima', nombre: 'Ashvin Purnima' },
    { fecha: '2027-10-29', tipo: 'amavasya' }, { fecha: '2027-11-14', tipo: 'purnima', nombre: 'Kartika Purnima' },
    { fecha: '2027-11-28', tipo: 'amavasya' }, { fecha: '2027-12-13', tipo: 'purnima', nombre: 'Margashirsha Purnima' },
    { fecha: '2027-12-27', tipo: 'amavasya' }
  ];
})(window.Utsava = window.Utsava || {});
