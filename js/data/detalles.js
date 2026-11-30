/* ==========================================================================
   Utsava · Fichas de detalle de cada festividad
   --------------------------------------------------------------------------
   Se buscan por el id de la festividad (o por su campo "base" cuando la
   misma fiesta aparece en 2026 y en 2027).

   escena       ilustración de js/escenas.js (variante opcional)
   historia     párrafos: qué se celebra y su origen
   celebracion  cómo se celebra (icono de js/icons.js, título y texto)
   curiosos     datos curiosos
   valor        valor ético principal · reflexion · pregunta para el aula
   ========================================================================== */
(function (U) {
  'use strict';

  U.DETALLES = {

    'makar-sankranti': {
      escena: 'cometas',
      historia: [
        'Es una de las pocas fiestas hindúes que siguen al Sol y no a la Luna: marca el día en que el Sol entra en el signo de Makara (Capricornio). Por eso casi siempre cae el 14 o 15 de enero.',
        'Ese día comienza Uttarayana, el “camino del Sol hacia el norte”, un periodo muy auspicioso. En el Mahabharata, el gran guerrero Bhishma esperó acostado sobre un lecho de flechas a que llegara Uttarayana para dejar su cuerpo.'
      ],
      celebracion: [
        { icono: 'cometa', titulo: 'Cielos llenos de cometas', texto: 'En Gujarat la fiesta se llama Uttarayan y millones de personas vuelan cometas desde las azoteas durante todo el día.' },
        { icono: 'dulce', titulo: 'Sésamo y jaggery', texto: 'Se regalan dulces de sésamo con azúcar de caña (til-gul) diciendo: “toma este dulce y habla con dulzura”.' },
        { icono: 'olas', titulo: 'Baño sagrado', texto: 'Muchos peregrinos se bañan en los ríos, sobre todo en Ganga Sagar, donde el Ganges llega al mar.' }
      ],
      curiosos: [
        'Tiene muchos nombres: Pongal en Tamil Nadu, Lohri en Punjab (la víspera), Magh Bihu en Assam y Uttarayan en Gujarat.',
        'Ahmedabad organiza un Festival Internacional de Cometas al que llegan participantes de todo el mundo.',
        'Hace unos 1,700 años coincidía con el solsticio de invierno. Por un lento bamboleo del eje de la Tierra, se recorre más o menos un día cada 70 años.'
      ],
      valor: 'Dulzura en el trato',
      reflexion: 'El til-gul recuerda que las palabras pueden endulzar o amargar nuestras relaciones. Hablar con amabilidad es una decisión diaria.',
      pregunta: '¿Qué relación tuya mejoraría si eligieras hablar con más dulzura?'
    },

    'pongal': {
      escena: 'pongal',
      historia: [
        'Pongal es el gran festival de la cosecha del pueblo tamil. Su nombre significa “hervir hasta desbordar”, y se dedica a agradecer al Sol, a la tierra y al ganado por los alimentos del año.',
        'Dura cuatro días: Bhogi (se queman cosas viejas), Thai Pongal (se cocina el pongal al sol), Mattu Pongal (se honra a vacas y bueyes) y Kaanum Pongal (visitas a familiares y paseos).'
      ],
      celebracion: [
        { icono: 'olla', titulo: 'La olla que desborda', texto: 'Se hierve arroz con leche y jaggery en una olla de barro. Cuando la espuma se derrama, todos gritan “¡Pongalo pongal!”.' },
        { icono: 'flor', titulo: 'Kolam en la entrada', texto: 'Las familias dibujan figuras con harina de arroz frente a sus casas para dar la bienvenida a la prosperidad.' },
        { icono: 'planta', titulo: 'Gracias al ganado', texto: 'En Mattu Pongal los cuernos de vacas y bueyes se pintan de colores y se adornan con campanas y flores.' }
      ],
      curiosos: [
        'Un dicho tamil afirma: “Cuando nace el mes de Thai, nace un camino”, es decir, siempre hay esperanza en el nuevo ciclo.',
        'El kolam de harina de arroz también alimenta a hormigas y pájaros: es arte y caridad al mismo tiempo.',
        'Coincide con Makar Sankranti porque también sigue el movimiento del Sol.'
      ],
      valor: 'Gratitud',
      reflexion: 'Pongal agradece incluso a los animales que ayudaron en el campo. La gratitud se extiende a todo lo que hace posible nuestra vida.',
      pregunta: '¿A quién o a qué casi nunca le das las gracias aunque dependes de ello todos los días?'
    },

    'mauni-amavasya': {
      escena: 'luna', variante: 'nueva',
      historia: [
        'Cae en la luna nueva del mes de Magha. “Mauna” significa silencio: muchas personas guardan silencio todo el día para aquietar la mente y escuchar su interior.',
        'La tradición la relaciona con Manu, considerado el primer ser humano, y con el baño sagrado en los ríos, que se cree especialmente purificador en esta fecha.'
      ],
      celebracion: [
        { icono: 'om', titulo: 'Voto de silencio', texto: 'Se practica el mauna vrata: no hablar durante el día, o al menos durante el baño y la oración.' },
        { icono: 'olas', titulo: 'Baño en el Sangam', texto: 'En Prayagraj se reúnen tres ríos sagrados (Ganga, Yamuna y el mítico Sarasvati). Es el día de baño más importante del Magh Mela.' },
        { icono: 'manos', titulo: 'Caridad', texto: 'Se ofrece comida, ropa y mantas a quienes lo necesitan, y oraciones por los ancestros.' }
      ],
      curiosos: [
        'Durante el Kumbh Mela de 2025, decenas de millones de personas se bañaron en el río en este solo día.',
        'En el hinduismo el silencio se considera tapas (disciplina): ahorra energía y evita palabras que hieren.',
        'Es luna nueva: el cielo está completamente oscuro y las estrellas brillan más.'
      ],
      valor: 'Silencio interior',
      reflexion: 'Callar no es solo dejar de hablar: es aprender a escuchar a los demás y a uno mismo.',
      pregunta: '¿Cuándo fue la última vez que pasaste una hora sin pantallas ni palabras? ¿Qué descubriste?'
    },

    'vasant-panchami': {
      escena: 'saraswati',
      historia: [
        'El quinto día de la quincena luminosa de Magha anuncia la llegada de la primavera (vasanta). Los campos de mostaza se cubren de flores amarillas.',
        'Se honra a Saraswati, diosa del conocimiento, la música y las artes. Se le representa vestida de blanco, sentada sobre un loto, con una vina (instrumento de cuerdas) y un libro.'
      ],
      celebracion: [
        { icono: 'flor', titulo: 'Todo de amarillo', texto: 'Se usa ropa amarilla y se preparan dulces de ese color, como el arroz con azafrán.' },
        { icono: 'libro', titulo: 'Primeras letras', texto: 'Muchos niños pequeños escriben sus primeras letras ese día, guiados por sus padres o maestros.' },
        { icono: 'musica', titulo: 'Libros e instrumentos', texto: 'Se colocan cuadernos e instrumentos frente a Saraswati para pedir sabiduría.' }
      ],
      curiosos: [
        'Saraswati también es el nombre de un río sagrado que aparece en el Rig Veda, uno de los textos más antiguos de la humanidad.',
        'En Punjab y otras regiones del norte se vuelan cometas amarillas.',
        'Su cisne blanco simboliza la capacidad de distinguir lo verdadero de lo falso.'
      ],
      valor: 'Amor por el conocimiento',
      reflexion: 'En esta tradición el saber es sagrado: se estudia con humildad, gratitud y para servir a los demás.',
      pregunta: '¿Para qué quieres aprender lo que estudias: para tener más o para ser mejor?'
    },

    'ratha-saptami': {
      escena: 'surya',
      historia: [
        'El séptimo día de la quincena luminosa de Magha celebra el nacimiento simbólico de Surya, el dios Sol.',
        'Surya recorre el cielo en un carro tirado por siete caballos. Se dice que los siete caballos son los siete colores de la luz o los siete días de la semana.'
      ],
      celebracion: [
        { icono: 'gota', titulo: 'Baño al amanecer', texto: 'Antes de salir el Sol, las personas se bañan con hojas de arka sobre la cabeza.' },
        { icono: 'rueda', titulo: 'Carros de rangoli', texto: 'Se dibujan carros solares con polvos de colores frente a las casas.' },
        { icono: 'sol', titulo: 'Ofrenda de agua', texto: 'Se ofrece agua al Sol naciente (arghya) y se recitan himnos como el Aditya Hridayam.' }
      ],
      curiosos: [
        'El Templo del Sol de Konark (siglo XIII) tiene forma de carro gigante, con 24 ruedas de piedra y siete caballos.',
        'Las ruedas de Konark funcionan como relojes de sol: su sombra marca la hora.',
        'En Tirumala lo llaman el “Brahmotsavam de un día”: la deidad sale en siete vehículos distintos.'
      ],
      valor: 'Constancia',
      reflexion: 'El Sol sale cada día sin pedir nada a cambio. La constancia en lo pequeño transforma la vida.',
      pregunta: '¿Qué buen hábito podrías mantener con la constancia del Sol?'
    },

    'maha-shivaratri': {
      escena: 'shiva',
      historia: [
        '“La gran noche de Shiva” se celebra en la noche más oscura antes de la luna nueva. Según la tradición, Shiva danzó esa noche el Tandava, la danza cósmica de la creación y la destrucción.',
        'Otra historia cuenta que, cuando dioses y demonios batieron el océano, surgió un veneno mortal. Shiva lo bebió para salvar al mundo y su garganta se volvió azul; por eso lo llaman Nilakantha.'
      ],
      celebracion: [
        { icono: 'luna', titulo: 'Vigilia toda la noche', texto: 'Se permanece despierto cantando “Om Namah Shivaya” hasta el amanecer.' },
        { icono: 'gota', titulo: 'Abhisheka', texto: 'Se baña el lingam (símbolo de Shiva) con agua, leche y miel, y se le ofrecen hojas de bilva.' },
        { icono: 'manos', titulo: 'Ayuno', texto: 'Muchos devotos ayunan durante el día y la noche como disciplina espiritual.' }
      ],
      curiosos: [
        'La hoja de bilva tiene tres partes, como los tres ojos de Shiva o las tres puntas de su tridente.',
        'Cada mes hay una pequeña Shivaratri; esta es la más grande del año.',
        'En Varanasi y Ujjain hay procesiones que duran toda la noche.'
      ],
      valor: 'Sacrificio por los demás',
      reflexion: 'Shiva tomó el veneno para que otros no sufrieran. A veces hacer lo correcto significa cargar con algo difícil por el bien común.',
      pregunta: '¿Qué “veneno” (un enojo, una crítica) podrías contener en lugar de devolverlo?'
    },

    'holika-dahan': {
      escena: 'hoguera',
      historia: [
        'El rey Hiranyakashipu quería ser adorado como un dios, pero su hijo Prahlada seguía fiel a Vishnu. Furioso, el rey intentó castigarlo muchas veces.',
        'Su hermana Holika, que no podía quemarse, se sentó en una hoguera con Prahlada en su regazo. Gracias a su fe, Prahlada salió ileso y Holika ardió. La hoguera recuerda que el bien vence al mal.'
      ],
      celebracion: [
        { icono: 'fuego', titulo: 'Grandes hogueras', texto: 'La noche de luna llena se encienden fogatas en barrios y plazas.' },
        { icono: 'planta', titulo: 'Granos nuevos', texto: 'Se dan vueltas alrededor del fuego ofreciendo trigo, cebada y coco de la nueva cosecha.' },
        { icono: 'manos', titulo: 'Dejar atrás', texto: 'Se queman cosas viejas, como símbolo de soltar lo negativo del año.' }
      ],
      curiosos: [
        'Algunas personas se marcan la frente con las cenizas, que se consideran protectoras.',
        'La historia de Prahlada continúa con Narasimha, el avatar mitad hombre y mitad león.',
        'Siempre se celebra la noche anterior al día de los colores de Holi.'
      ],
      valor: 'Fe y valentía',
      reflexion: 'Prahlada se mantuvo fiel a lo que creía correcto aunque el poder estuviera en su contra.',
      pregunta: '¿Mantendrías una decisión correcta aunque todos te presionaran para cambiarla?'
    },

    'holi': {
      escena: 'holi',
      historia: [
        'Holi celebra la llegada de la primavera y la victoria del bien sobre el mal. Es una de las fiestas más alegres del mundo.',
        'También se relaciona con Krishna: de niño le preocupaba que su piel oscura no le gustara a Radha. Su madre le sugirió pintar el rostro de Radha del color que quisiera, y así nació el juego de los colores.'
      ],
      celebracion: [
        { icono: 'colores', titulo: 'Polvos y agua de colores', texto: 'Todos se lanzan gulal (polvo de color) sin importar edad, riqueza o casta.' },
        { icono: 'dulce', titulo: 'Gujiya y thandai', texto: 'Se comen dulces rellenos de coco y nueces, y una bebida fría de leche con especias.' },
        { icono: 'manos', titulo: 'Reconciliación', texto: 'Es costumbre perdonar ofensas y renovar amistades.' }
      ],
      curiosos: [
        'En Barsana se celebra “Lathmar Holi”: las mujeres persiguen en broma con varas a los hombres del pueblo de Krishna.',
        'Antes los colores se hacían con flores, cúrcuma y hojas; hoy se promueven de nuevo los colores naturales.',
        'En Vrindavan y Mathura las celebraciones duran más de una semana.'
      ],
      valor: 'Igualdad y perdón',
      reflexion: 'Bajo los colores nadie puede distinguir quién es rico o pobre. Holi invita a vernos como iguales.',
      pregunta: '¿Con quién te gustaría “empezar de nuevo”, como se hace en Holi?'
    },

    'chaitra-navratri': {
      escena: 'navratri', variante: 'primavera',
      historia: [
        'Son nueve noches de primavera dedicadas a las nueve formas de la Diosa Durga (Navadurga), una para cada noche.',
        'Comienzan el primer día del mes lunar Chaitra, que en muchas regiones es Año Nuevo, y terminan con Rama Navami, el nacimiento de Rama.'
      ],
      celebracion: [
        { icono: 'kalasha', titulo: 'La vasija sagrada', texto: 'Se instala un kalasha y se siembran granos de cebada que germinan durante los nueve días.' },
        { icono: 'manos', titulo: 'Ayuno', texto: 'Muchas personas comen solo frutas, leche y algunos alimentos sin granos.' },
        { icono: 'flor', titulo: 'Kanya Puja', texto: 'El octavo o noveno día se honra a niñas pequeñas como encarnaciones de la Diosa.' }
      ],
      curiosos: [
        'Hay cuatro Navratri al año, pero solo dos (primavera y otoño) se celebran en toda la India.',
        'Cada noche tiene un color asociado que muchas personas eligen para vestir.',
        'Los brotes de cebada se consideran una señal de prosperidad para el año.'
      ],
      valor: 'Respeto y dignidad',
      reflexion: 'La Diosa representa la fuerza creadora de la vida. Honrar a las niñas recuerda su dignidad y su valor.',
      pregunta: '¿Cómo puedes mostrar respeto a las mujeres y niñas de tu entorno con tus acciones diarias?'
    },

    'ugadi': {
      escena: 'gudi',
      historia: [
        'Ugadi significa “inicio de una era”. Junto con Gudi Padwa, marca el Año Nuevo lunar en Karnataka, Andhra Pradesh, Telangana y Maharashtra.',
        'Según la tradición, ese día Brahma comenzó la creación del universo, por eso es un día ideal para empezar proyectos.'
      ],
      celebracion: [
        { icono: 'dulce', titulo: 'Ugadi pachadi', texto: 'Se come un platillo con seis sabores: dulce, amargo, ácido, salado, picante y astringente.' },
        { icono: 'kalasha', titulo: 'El gudi', texto: 'En Maharashtra se iza un palo con tela de seda, una vasija invertida, hojas de neem y flores.' },
        { icono: 'libro', titulo: 'Lectura del almanaque', texto: 'Se escucha el Panchanga del nuevo año, con predicciones sobre lluvias y cosechas.' }
      ],
      curiosos: [
        'Los seis sabores del pachadi representan las emociones que traerá el año: alegría, tristeza, enojo, miedo, sorpresa y disgusto.',
        'El gudi recuerda victorias legendarias, como el regreso de Rama a Ayodhya.',
        'Las puertas se adornan con guirnaldas de hojas de mango, símbolo de buena suerte.'
      ],
      valor: 'Aceptación',
      reflexion: 'El pachadi enseña a recibir la vida con todos sus sabores, no solo los dulces.',
      pregunta: '¿Qué experiencia “amarga” de tu año te enseñó algo valioso?'
    },

    'puthandu': {
      escena: 'vishu',
      historia: [
        'Puthandu (Tamil Nadu) y Vishu (Kerala) celebran el Año Nuevo solar, cuando el Sol entra en el signo de Aries.',
        'Se cree que lo primero que ves al despertar ese día marcará cómo será tu año, por eso se prepara una ofrenda llena de cosas buenas.'
      ],
      celebracion: [
        { icono: 'flor', titulo: 'Vishukkani', texto: 'La noche anterior se prepara una ofrenda con arroz, frutas, monedas, un espejo, una lámpara y flores amarillas. Se mira al abrir los ojos.' },
        { icono: 'monedas', titulo: 'Regalo de los mayores', texto: 'Los abuelos y padres regalan monedas a los niños (vishukkaineetam).' },
        { icono: 'dulce', titulo: 'Sabores del año', texto: 'En Tamil Nadu se prepara un pachadi de mango con sabores dulces, ácidos y amargos.' }
      ],
      curiosos: [
        'La flor amarilla de konna (“lluvia de oro”) es la flor estatal de Kerala.',
        'En la misma época se celebran Baisakhi en Punjab, Bohag Bihu en Assam y el Año Nuevo bengalí.',
        'Se encienden lámparas de bronce llamadas nilavilakku.'
      ],
      valor: 'Esperanza',
      reflexion: 'Empezar el año mirando algo bello es decidir enfocarse en lo bueno.',
      pregunta: '¿Qué es lo primero que miras al despertar? ¿Te ayuda a empezar bien el día?'
    },

    'rama-navami': {
      escena: 'rama',
      historia: [
        'Celebra el nacimiento de Rama, príncipe de Ayodhya y séptimo avatar de Vishnu, a mediodía del noveno día de Chaitra.',
        'Su vida se narra en el Ramayana, atribuido al sabio Valmiki. Rama es llamado “maryada purushottama”: el ser humano ideal que respeta sus deberes y su palabra.'
      ],
      celebracion: [
        { icono: 'sol', titulo: 'Nacimiento a mediodía', texto: 'Cuando el Sol está en lo más alto se mece una cuna con una imagen del niño Rama.' },
        { icono: 'libro', titulo: 'Lectura del Ramayana', texto: 'En templos y casas se lee o canta la historia de Rama durante días.' },
        { icono: 'rueda', titulo: 'Procesiones', texto: 'Se pasean imágenes de Rama, Sita, Lakshmana y Hanuman en carros adornados.' }
      ],
      curiosos: [
        'Rama pertenece a la dinastía solar; por eso su nacimiento se celebra a mediodía.',
        'Desde 2024, en el templo de Ayodhya un sistema de espejos ilumina la frente de la imagen de Rama con un rayo de sol en este día.',
        'El Ramayana de Valmiki tiene alrededor de 24,000 versos.'
      ],
      valor: 'Rectitud (dharma)',
      reflexion: 'Rama aceptó 14 años de exilio para cumplir la palabra de su padre. Para él, cumplir un compromiso valía más que un trono.',
      pregunta: '¿Qué tan importante es para ti cumplir tu palabra aunque te cueste?'
    },

    'hanuman-jayanti': {
      escena: 'hanuman',
      historia: [
        'Celebra el nacimiento de Hanuman, hijo de Anjana y de Vayu, el dios del viento. En el Ramayana es el devoto más fiel de Rama.',
        'Cruzó el océano de un salto para encontrar a Sita en Lanka y, cuando Lakshmana fue herido, llevó una montaña entera con la hierba curativa sanjivani.'
      ],
      celebracion: [
        { icono: 'musica', titulo: 'Hanuman Chalisa', texto: 'Se recitan los 40 versos del Hanuman Chalisa, uno de los himnos más populares de la India.' },
        { icono: 'gada', titulo: 'Sindoor y aceite', texto: 'Las imágenes de Hanuman se cubren con pasta naranja de sindoor.' },
        { icono: 'dulce', titulo: 'Ladoos', texto: 'Se reparten dulces redondos de harina de garbanzo, sus favoritos.' }
      ],
      curiosos: [
        'Se cuenta que Hanuman se cubrió de sindoor porque vio que Sita lo usaba por el bienestar de Rama.',
        'Es chiranjeevi (inmortal): vive mientras se cuente la historia de Rama.',
        'En el sur de la India su nacimiento se celebra en otras fechas, como en diciembre o enero en Tamil Nadu.'
      ],
      valor: 'Servicio y humildad',
      reflexion: 'Teniendo una fuerza enorme, Hanuman la usó solo para servir y nunca para presumir.',
      pregunta: '¿Cómo usas tus talentos: para destacar o para ayudar?'
    },

    'akshaya-tritiya': {
      escena: 'oro',
      historia: [
        '“Akshaya” significa inagotable. Se cree que todo lo bueno que se empieza o se regala este día crecerá sin fin.',
        'Según la tradición, ese día Krishna recibió a su amigo pobre Sudama, que solo le llevó un puñado de arroz, y lo bendijo con abundancia. También se dice que entregó a los Pandavas una vasija de comida inagotable.'
      ],
      celebracion: [
        { icono: 'monedas', titulo: 'Oro y comienzos', texto: 'Se compra oro, se inauguran negocios y se celebran bodas sin buscar una hora especial: todo el día es auspicioso.' },
        { icono: 'manos', titulo: 'Caridad', texto: 'Se regala agua, comida, ropa y sombrillas a quienes lo necesitan.' },
        { icono: 'kalasha', titulo: 'Puja a Lakshmi y Vishnu', texto: 'Se ofrecen granos, frutas y flores para pedir prosperidad.' }
      ],
      curiosos: [
        'En Puri comienza ese día la construcción de los carros del Rath Yatra.',
        'Los templos himalayos de Gangotri y Yamunotri abren sus puertas en esta fecha después del invierno.',
        'Es uno de los días con más ventas de oro en toda la India.'
      ],
      valor: 'Generosidad',
      reflexion: 'Sudama solo tenía arroz para dar, y Krishna lo recibió como el mejor regalo. Lo valioso es la intención.',
      pregunta: '¿Qué podrías dar hoy que no cueste dinero?'
    },

    'narasimha-jayanti': {
      escena: 'pilar',
      historia: [
        'Hiranyakashipu había recibido un don: no podía morir ni de día ni de noche, ni adentro ni afuera, ni por un hombre ni por un animal.',
        'Cuando retó a su hijo Prahlada señalando una columna (“¿Está tu dios aquí?”), Vishnu salió de ella como Narasimha, mitad hombre y mitad león. Era el atardecer y estaban en el umbral de la puerta: así venció al tirano sin romper el don.'
      ],
      celebracion: [
        { icono: 'sol', titulo: 'Ayuno hasta el atardecer', texto: 'Se ayuna hasta la hora en que apareció Narasimha.' },
        { icono: 'campana', titulo: 'Templos de Narasimha', texto: 'Hay grandes celebraciones en Ahobilam y Simhachalam, en el sur de la India.' },
        { icono: 'libro', titulo: 'La historia de Prahlada', texto: 'Se narra a los niños como ejemplo de fe y valentía.' }
      ],
      curiosos: [
        'Narasimha es el cuarto avatar de Vishnu.',
        'Cumplió cada condición del don: ni día ni noche (atardecer), ni adentro ni afuera (umbral), ni hombre ni animal.',
        'En Simhachalam la imagen está cubierta de pasta de sándalo y solo se muestra sin ella un día al año.'
      ],
      valor: 'Protección del inocente',
      reflexion: 'El poder que se cree intocable siempre encuentra un límite cuando se usa para dañar a los demás.',
      pregunta: '¿Has defendido alguna vez a alguien que no podía defenderse?'
    },

    'buddha-purnima': {
      escena: 'bodhi',
      historia: [
        'Esta luna llena conmemora el nacimiento, la iluminación y la muerte de Siddhartha Gautama, el Buda.',
        'Muchas tradiciones hindúes lo consideran el noveno avatar de Vishnu, aunque el budismo es una religión propia. Es un ejemplo de cómo dos tradiciones comparten raíces.'
      ],
      celebracion: [
        { icono: 'arbol', titulo: 'Bodh Gaya', texto: 'Peregrinos visitan el árbol donde Buda alcanzó la iluminación.' },
        { icono: 'diya', titulo: 'Lámparas y flores', texto: 'Se encienden lámparas, se ofrecen flores y se medita en silencio.' },
        { icono: 'manos', titulo: 'Dana (dar)', texto: 'Se reparte comida y se hacen actos de bondad.' }
      ],
      curiosos: [
        'El árbol de Bodh Gaya desciende del árbol original bajo el que meditó Buda.',
        'La hoja del árbol pipal (bodhi) tiene forma de corazón.',
        'Es una fiesta compartida por hindúes y budistas: un ejemplo de diálogo interreligioso.'
      ],
      valor: 'Compasión',
      reflexion: 'Buda enseñó que el sufrimiento nace del apego y que una mente en calma puede superarlo.',
      pregunta: '¿A qué estás tan apegado que te causa preocupación constante?'
    },

    'vat-savitri': {
      escena: 'banyan',
      historia: [
        'Savitri se casó con Satyavan sabiendo que él moriría en un año. Cuando Yama, dios de la muerte, se llevó su alma, Savitri lo siguió sin rendirse.',
        'Con inteligencia le pidió a Yama un don: tener hijos con Satyavan. Para cumplirlo, Yama tuvo que devolverle la vida. Todo ocurrió bajo un árbol banyan (vat).'
      ],
      celebracion: [
        { icono: 'arbol', titulo: 'Hilos al banyan', texto: 'Las mujeres dan vueltas alrededor del árbol atando hilos rojos y amarillos.' },
        { icono: 'manos', titulo: 'Ayuno', texto: 'Muchas mujeres casadas ayunan por el bienestar de su familia.' },
        { icono: 'libro', titulo: 'La historia de Savitri', texto: 'Se narra en grupo la historia de Savitri y Satyavan.' }
      ],
      curiosos: [
        'El banyan es el árbol nacional de la India.',
        'Sus raíces aéreas bajan al suelo y se convierten en nuevos troncos: un solo árbol puede parecer un bosque.',
        'Savitri no venció a la muerte con fuerza, sino con argumentos.'
      ],
      valor: 'Perseverancia e inteligencia',
      reflexion: 'Savitri resolvió lo imposible con constancia y razonamiento. Las palabras bien pensadas pueden más que la fuerza.',
      pregunta: '¿Cómo podrías usar el diálogo y la razón para resolver un conflicto que tienes?'
    },

    'ganga-dussehra': {
      escena: 'ganga',
      historia: [
        'El rey Bhagiratha hizo penitencia durante años para que la diosa Ganga bajara del cielo y purificara las cenizas de sus antepasados.',
        'La caída del río era tan fuerte que podía destruir la Tierra, así que Shiva la recibió en su cabello para suavizarla. “Dussehra” significa “diez”: se cree que el baño limpia diez tipos de faltas.'
      ],
      celebracion: [
        { icono: 'olas', titulo: 'Baño en el Ganges', texto: 'Miles de personas se bañan en Haridwar, Varanasi y Prayagraj.' },
        { icono: 'diya', titulo: 'Ganga Aarti', texto: 'Al atardecer los sacerdotes mueven grandes lámparas de fuego frente al río.' },
        { icono: 'flor', titulo: 'Diez ofrendas', texto: 'Se ofrecen diez flores, diez lámparas o diez frutas.' }
      ],
      curiosos: [
        'En hindi, “el esfuerzo de Bhagiratha” significa un esfuerzo enorme.',
        'El Ganges nace de un glaciar llamado Gaumukh (“boca de vaca”) y recorre unos 2,500 km.',
        'Hoy existen grandes proyectos para limpiar el río de la contaminación.'
      ],
      valor: 'Cuidado del agua',
      reflexion: 'Un río sagrado que hoy sufre contaminación nos recuerda que lo sagrado también se cuida.',
      pregunta: '¿Qué acción concreta podrías hacer para cuidar el agua que usas?'
    },

    'nirjala-ekadashi': {
      escena: 'nirjala',
      historia: [
        'Ekadashi es el día 11 de cada quincena lunar, dedicado a Vishnu; hay 24 al año. Nirjala significa “sin agua”.',
        'Bhima, el más fuerte de los hermanos Pandavas, no podía ayunar por su gran apetito. El sabio Vyasa le dijo que si ayunaba un solo día sin agua obtendría el mérito de todos. Por eso también se llama Bhimseni Ekadashi.'
      ],
      celebracion: [
        { icono: 'gota', titulo: 'Ayuno sin agua', texto: 'Se ayuna de amanecer a amanecer sin comer ni beber.' },
        { icono: 'olla', titulo: 'Regalar agua', texto: 'Se regalan jarras de barro, abanicos y bebidas frescas a los transeúntes en pleno calor.' },
        { icono: 'musica', titulo: 'Cantos a Vishnu', texto: 'Se pasa la noche cantando y meditando.' }
      ],
      curiosos: [
        'Cae en junio, uno de los meses más calurosos del año en la India.',
        'Las personas mayores, los niños y los enfermos no deben hacerlo: el ayuno no debe dañar la salud.',
        'Ofrecer agua a desconocidos ese día se considera un gran acto de mérito.'
      ],
      valor: 'Autodisciplina',
      reflexion: 'El ayuno entrena la voluntad; no busca castigar al cuerpo, sino fortalecer el carácter.',
      pregunta: '¿A qué podrías renunciar por un día para fortalecer tu voluntad?'
    },

    'devshayani-ekadashi': {
      escena: 'vishnu', variante: 'noche',
      historia: [
        'Este día Vishnu entra en su sueño cósmico (yoga nidra), recostado sobre la serpiente Shesha en el océano de leche.',
        'Comienza Chaturmas: cuatro meses de lluvias dedicados a la reflexión y la disciplina, que terminan en Prabodhini Ekadashi.'
      ],
      celebracion: [
        { icono: 'manos', titulo: 'La gran peregrinación', texto: 'Cientos de miles de personas caminan unos 250 km hasta el templo de Vitthal en Pandharpur.' },
        { icono: 'musica', titulo: 'Cantos (abhangas)', texto: 'Los peregrinos cantan poemas de santos como Tukaram y Dnyaneshwar.' },
        { icono: 'gota', titulo: 'Ayuno', texto: 'Se ayuna y se reza a Vishnu.' }
      ],
      curiosos: [
        'La peregrinación a pie (Wari) dura unos 21 días.',
        'Durante Chaturmas tradicionalmente no se celebran bodas.',
        'Según los textos, la serpiente Shesha tiene mil cabezas.'
      ],
      valor: 'Pausa y recogimiento',
      reflexion: 'Incluso lo divino descansa. Saber detenerse también es una forma de sabiduría.',
      pregunta: '¿Te das tiempo para descansar y reflexionar, o vives siempre con prisa?'
    },

    'rath-yatra': {
      escena: 'ratha',
      historia: [
        'Jagannath (“señor del universo”, una forma de Krishna), su hermano Balabhadra y su hermana Subhadra salen del templo de Puri en tres carros gigantes.',
        'Viajan unos 3 km hasta el templo de Gundicha. Es el único momento del año en que cualquier persona puede verlos sin entrar al templo.'
      ],
      celebracion: [
        { icono: 'rueda', titulo: 'Tirar de los carros', texto: 'Miles de devotos tiran de los carros con gruesas cuerdas.' },
        { icono: 'manos', titulo: 'El rey barre', texto: 'En el ritual Chhera Pahara, el rey de Puri barre el camino con una escoba de mango dorado.' },
        { icono: 'arbol', titulo: 'Carros nuevos', texto: 'Cada año los carros se construyen de nuevo con madera.' }
      ],
      curiosos: [
        'El carro de Jagannath tiene 16 ruedas y mide unos 13 metros de alto.',
        'La palabra inglesa “juggernaut” (fuerza imparable) viene de Jagannath.',
        'Las imágenes de madera de las deidades se cambian por nuevas cada 12 a 19 años.'
      ],
      valor: 'Humildad',
      reflexion: 'Un rey barriendo el suelo enseña que nadie está por encima del servicio.',
      pregunta: '¿Qué tarea sencilla podrías hacer sin esperar reconocimiento?'
    },

    'guru-purnima': {
      escena: 'guru',
      historia: [
        'Esta luna llena se dedica a los gurus (maestros). Se considera el nacimiento de Vyasa, el sabio que organizó los Vedas y escribió el Mahabharata.',
        'En sánscrito, “gu” significa oscuridad y “ru” quien la quita: el guru es quien disipa la oscuridad de la ignorancia.'
      ],
      celebracion: [
        { icono: 'manos', titulo: 'Gracias a los maestros', texto: 'Se visita o se escribe a los maestros para agradecerles.' },
        { icono: 'flor', titulo: 'Guru puja', texto: 'En los ashrams se ofrecen flores y frutas a los maestros espirituales.' },
        { icono: 'libro', titulo: 'Estudio', texto: 'Se dedica el día a leer y estudiar textos sagrados.' }
      ],
      curiosos: [
        'También es sagrada para los budistas: Buda dio su primer sermón en esta luna llena.',
        'Vyasa dividió el Veda en cuatro partes; por eso se le llama Veda Vyasa.',
        'En muchas escuelas de la India se celebra a los profesores ese día.'
      ],
      valor: 'Gratitud a quienes enseñan',
      reflexion: 'Nadie aprende solo: siempre hay alguien que nos abrió el camino.',
      pregunta: '¿Qué maestro o maestra marcó tu vida? ¿Ya le diste las gracias?'
    },

    'hariyali-teej': {
      escena: 'teej',
      historia: [
        '“Teej verde” celebra la llegada de las lluvias del monzón y la unión de Parvati con Shiva después de una larga devoción.',
        'Es una fiesta muy querida por las mujeres del norte de la India, especialmente en Rajasthan, Uttar Pradesh y Haryana.'
      ],
      celebracion: [
        { icono: 'arbol', titulo: 'Columpios', texto: 'Se cuelgan columpios (jhula) de los árboles y se adornan con flores.' },
        { icono: 'planta', titulo: 'Mehendi y verde', texto: 'Las mujeres pintan sus manos con henna y visten de verde.' },
        { icono: 'dulce', titulo: 'Ghevar', texto: 'Se come ghevar, un dulce redondo en forma de panal.' }
      ],
      curiosos: [
        'En Jaipur una procesión saca a la diosa Teej por las calles.',
        'Hay tres fiestas Teej en la temporada de lluvias: Hariyali, Kajari y Hartalika.',
        'Una creencia popular dice que cuanto más oscuro queda el mehendi, más amor hay.'
      ],
      valor: 'Alegría y naturaleza',
      reflexion: 'La lluvia trae vida. Celebrarla recuerda cuánto dependemos de la naturaleza.',
      pregunta: '¿Cuándo fue la última vez que disfrutaste la lluvia en lugar de quejarte de ella?'
    },

    'nag-panchami': {
      escena: 'naga',
      historia: [
        'El quinto día de Shravana se dedica a las nagas, serpientes divinas. Shesha sostiene a Vishnu y Vasuki rodea el cuello de Shiva.',
        'Krishna, de niño, venció a la serpiente Kaliya que envenenaba el río Yamuna, bailando sobre sus cabezas.'
      ],
      celebracion: [
        { icono: 'serpiente', titulo: 'Imágenes de serpientes', texto: 'Se ofrecen flores y leche a imágenes de serpientes o a hormigueros.' },
        { icono: 'planta', titulo: 'No se ara la tierra', texto: 'Muchos campesinos no trabajan la tierra ese día para no dañar a las serpientes.' },
        { icono: 'flor', titulo: 'Dibujos en las paredes', texto: 'Se pintan serpientes en las puertas para proteger el hogar.' }
      ],
      curiosos: [
        'Las serpientes no beben leche como alimento; por eso hoy se promueve honrar imágenes y no animales vivos.',
        'Las serpientes ayudan a las cosechas porque controlan a los roedores.',
        'En temporada de lluvias salen de sus nidos inundados, y la fiesta invita a convivir con respeto.'
      ],
      valor: 'Respeto por todos los seres',
      reflexion: 'Honrar a un animal temido invita a convivir con él en vez de destruirlo.',
      pregunta: '¿Qué animal te da miedo y cómo podrías respetarlo?'
    },

    'raksha-bandhan': {
      escena: 'rakhi',
      historia: [
        '“Lazo de protección”. En la luna llena de Shravana, las hermanas atan un hilo (rakhi) en la muñeca de sus hermanos, y ellos prometen protegerlas.',
        'Se cuenta que Draupadi rasgó su sari para vendar el dedo herido de Krishna. Él prometió protegerla siempre, y cumplió cuando ella fue humillada en la corte.'
      ],
      celebracion: [
        { icono: 'rakhi', titulo: 'El rakhi', texto: 'La hermana ata el hilo, pone un tilak rojo en la frente y da un dulce.' },
        { icono: 'diya', titulo: 'La bandeja ritual', texto: 'Se prepara un thali con lámpara, polvo rojo, arroz y dulces.' },
        { icono: 'manos', titulo: 'Promesa y regalo', texto: 'El hermano promete cuidar a su hermana y le hace un regalo.' }
      ],
      curiosos: [
        'En 1905, el poeta Rabindranath Tagore usó el rakhi para unir a hindúes y musulmanes en Bengala.',
        'Hoy se ata rakhi también a primos, amigos, soldados e incluso a los árboles.',
        'Una leyenda popular dice que la reina Karnavati envió un rakhi al emperador Humayun pidiéndole ayuda.'
      ],
      valor: 'Lealtad y cuidado mutuo',
      reflexion: 'Proteger no depende de la fuerza, sino del compromiso de cuidarse unos a otros.',
      pregunta: '¿A quién te has comprometido a cuidar y cómo lo cumples?'
    },

    'janmashtami': {
      escena: 'krishna',
      historia: [
        'Krishna, octavo avatar de Vishnu, nació a medianoche en una prisión de Mathura, donde el tirano Kamsa tenía encerrados a sus padres.',
        'Su padre Vasudeva lo llevó en una canasta a través del río Yamuna durante una tormenta, protegido por la serpiente Shesha, hasta Gokul, donde creció con Yashoda.'
      ],
      celebracion: [
        { icono: 'luna', titulo: 'Ayuno hasta medianoche', texto: 'Se ayuna y se canta hasta la hora de su nacimiento, cuando se mece una cuna.' },
        { icono: 'olla', titulo: 'Dahi Handi', texto: 'Se forman pirámides humanas para romper una olla con yogur colgada en lo alto.' },
        { icono: 'flauta', titulo: 'Raslila', texto: 'Se representan escenas de su infancia con música y danza.' }
      ],
      curiosos: [
        'De niño le decían “Makhan Chor”, el ladrón de mantequilla, porque la robaba de las casas.',
        'Algunas pirámides humanas del Dahi Handi alcanzan nueve niveles.',
        'Krishna es quien enseña a Arjuna la Bhagavad Gita.'
      ],
      valor: 'Alegría y amor',
      reflexion: 'Krishna muestra que lo sagrado también puede ser alegre, cercano y juguetón.',
      pregunta: '¿Qué lugar tiene la alegría en tu manera de vivir tus valores?'
    },

    'hartalika-teej': {
      escena: 'teej', variante: 'noche',
      historia: [
        '“Harat” significa llevarse y “aalika” amiga: las amigas de Parvati la llevaron al bosque para que su padre no la casara con alguien que ella no eligió.',
        'En el bosque, Parvati hizo penitencia hasta que Shiva aceptó casarse con ella.'
      ],
      celebracion: [
        { icono: 'gota', titulo: 'Ayuno sin agua', texto: 'Muchas mujeres ayunan todo el día sin beber agua.' },
        { icono: 'planta', titulo: 'Figuras de arena', texto: 'Se hacen figuras de Shiva y Parvati con arena o barro.' },
        { icono: 'musica', titulo: 'Vigilia', texto: 'Se pasa la noche despierta cantando canciones tradicionales.' }
      ],
      curiosos: [
        'Lo celebran tanto mujeres casadas como solteras.',
        'En Nepal es una de las fiestas más grandes; las mujeres visten de rojo y bailan.',
        'Se celebra un día antes de Ganesh Chaturthi.'
      ],
      valor: 'Libertad de elegir',
      reflexion: 'Parvati eligió su propio camino y luchó por él con constancia.',
      pregunta: '¿Qué meta tuya merece tu esfuerzo aunque otros no la entiendan?'
    },

    'ganesh-chaturthi': {
      escena: 'ganesha',
      historia: [
        'Parvati creó a Ganesha con pasta de cúrcuma y le pidió cuidar la puerta. Shiva, que no lo conocía, le cortó la cabeza en una pelea.',
        'Para reparar el error, Shiva le dio la cabeza de un elefante y lo nombró jefe de sus seguidores. Ganesha es quien remueve los obstáculos, y se le invoca al comenzar cualquier cosa.'
      ],
      celebracion: [
        { icono: 'modak', titulo: 'Modak', texto: 'Se prepara su dulce favorito: bolitas de arroz rellenas de coco y jaggery.' },
        { icono: 'campana', titulo: 'Pandales', texto: 'Se instalan imágenes de Ganesha en casas y en grandes escenarios públicos de 1 a 10 días.' },
        { icono: 'musica', titulo: '¡Ganpati Bappa Morya!', texto: 'Se canta y baila al ritmo de tambores en las calles.' }
      ],
      curiosos: [
        'Bal Gangadhar Tilak convirtió la fiesta en celebración pública en 1893 para unir a la gente contra el dominio británico.',
        'Se dice que Ganesha escribió el Mahabharata mientras Vyasa se lo dictaba, usando su propio colmillo como pluma.',
        'Según una leyenda, no se debe mirar la luna esa noche.'
      ],
      valor: 'Perseverancia',
      reflexion: 'Ganesha enseña que los obstáculos se superan con inteligencia y paciencia, no con fuerza.',
      pregunta: '¿Qué obstáculo tienes ahora y cuál sería el primer paso para superarlo?'
    },

    'onam': {
      escena: 'onam',
      historia: [
        'Mahabali fue un rey generoso; bajo su gobierno todos eran iguales y felices. Vishnu, como el enano Vamana, le pidió tres pasos de tierra.',
        'Con dos pasos cubrió el cielo y la tierra, y Mahabali ofreció su propia cabeza para el tercero. Por su generosidad, se le permitió volver una vez al año a visitar a su pueblo: eso es Onam.'
      ],
      celebracion: [
        { icono: 'flor', titulo: 'Pookalam', texto: 'Se hacen alfombras de flores frente a las casas que crecen cada día durante diez días.' },
        { icono: 'dulce', titulo: 'Onasadya', texto: 'Se sirve un banquete de más de 20 platillos sobre una hoja de plátano.' },
        { icono: 'olas', titulo: 'Botes serpiente', texto: 'Hay carreras de botes largos con más de cien remeros que reman al ritmo de canciones.' }
      ],
      curiosos: [
        'Una canción tradicional dice que en el reino de Mahabali “todas las personas eran iguales” y no había mentiras ni engaños.',
        'Los botes serpiente pueden medir más de 30 metros.',
        'En Kerala lo celebran personas de todas las religiones.'
      ],
      valor: 'Igualdad y generosidad',
      reflexion: 'El recuerdo de un gobernante justo sigue uniendo a todo un pueblo siglos después.',
      pregunta: '¿Cómo sería tu escuela si todos se trataran como iguales?'
    },

    'anant-chaturdashi': {
      escena: 'ganesha', variante: 'agua',
      historia: [
        'El día 14 de Bhadrapada se honra a Vishnu como Ananta, “el infinito”.',
        'También termina el festival de Ganesha: sus imágenes se llevan en procesión y se sumergen en ríos, lagos y el mar (visarjan).'
      ],
      celebracion: [
        { icono: 'olas', titulo: 'Visarjan', texto: 'Las imágenes de Ganesha se despiden en el agua entre música y danza.' },
        { icono: 'musica', titulo: '“Vuelve pronto”', texto: 'Se canta “Ganpati Bappa Morya, el próximo año vuelve pronto”.' },
        { icono: 'rakhi', titulo: 'Hilo de 14 nudos', texto: 'Se ata en el brazo un hilo con 14 nudos (anant sutra) como protección.' }
      ],
      curiosos: [
        'En Mumbai algunas procesiones duran más de 20 horas.',
        'Hoy se promueven imágenes de barro natural para no contaminar el agua.',
        'El visarjan recuerda que las formas son pasajeras y lo divino no tiene forma.'
      ],
      valor: 'Desapego',
      reflexion: 'Despedir con alegría lo que amamos enseña a no aferrarnos a las cosas.',
      pregunta: '¿Qué te cuesta trabajo dejar ir?'
    },

    'pitru-paksha': {
      escena: 'ancestros',
      historia: [
        'Son 16 días dedicados a los antepasados (pitrus), a quienes se les ofrece agua y comida.',
        'El Mahabharata cuenta que el guerrero Karna, al llegar al cielo, solo recibió oro como alimento: en vida había donado oro, pero nunca comida a sus ancestros. Se le permitió volver a la Tierra para corregirlo.'
      ],
      celebracion: [
        { icono: 'gota', titulo: 'Tarpan', texto: 'Se ofrece agua con semillas de sésamo a los ancestros.' },
        { icono: 'olla', titulo: 'Pinda', texto: 'Se preparan bolitas de arroz como ofrenda sobre hojas de plátano.' },
        { icono: 'manos', titulo: 'Alimentar a los animales', texto: 'Se da de comer a cuervos, vacas y perros, considerados mensajeros.' }
      ],
      curiosos: [
        'La ciudad de Gaya, en Bihar, es el lugar más importante para hacer estas ofrendas.',
        'Se suele cocinar la comida favorita del familiar fallecido.',
        'Termina con Mahalaya Amavasya, que en Bengala anuncia la llegada de la diosa Durga.'
      ],
      valor: 'Memoria y gratitud',
      reflexion: 'Somos parte de una cadena: mucho de lo que somos se lo debemos a quienes vinieron antes. Se parece a nuestro Día de Muertos.',
      pregunta: '¿Qué aprendiste de tus abuelos o bisabuelos que quieres conservar?'
    },

    'sharad-navratri': {
      escena: 'navratri',
      historia: [
        'Son las nueve noches de otoño. Durga lucha contra el demonio búfalo Mahishasura durante nueve días y lo vence en el décimo.',
        'La batalla simboliza la victoria de la conciencia sobre la ignorancia y el ego.'
      ],
      celebracion: [
        { icono: 'dandiya', titulo: 'Garba y dandiya', texto: 'En Gujarat se baila en círculos alrededor de una lámpara, chocando bastones de colores.' },
        { icono: 'flor', titulo: 'Golu', texto: 'En el sur se exhiben muñecas y figuras en escalones decorados.' },
        { icono: 'manos', titulo: 'Ayuno y oración', texto: 'Cada noche se honra a una forma distinta de la Diosa.' }
      ],
      curiosos: [
        'La danza garba fue reconocida por la UNESCO como Patrimonio Cultural Inmaterial en 2023.',
        'La palabra garba viene de garbha, “vientre”: el círculo de la vida.',
        'En Bengala coincide con Durga Puja.'
      ],
      valor: 'Valentía',
      reflexion: 'Durga simboliza la fuerza para enfrentar lo que nos daña, también dentro de nosotros mismos.',
      pregunta: '¿Qué “demonio interno” (pereza, ira, miedo) te gustaría vencer?'
    },

    'durga-ashtami': {
      escena: 'durga',
      historia: [
        'Es el octavo día de Navratri y el momento más intenso de Durga Puja en Bengala.',
        'Según el mito, ningún dios podía vencer a Mahishasura, así que todos unieron su poder para crear a Durga. Montada en un león y con diez brazos, la Diosa lo derrotó.'
      ],
      celebracion: [
        { icono: 'campana', titulo: 'Pandales', texto: 'Se levantan templos temporales con imágenes artísticas de Durga.' },
        { icono: 'diya', titulo: 'Sandhi Puja', texto: 'Se ofrecen 108 lámparas y 108 flores de loto en el momento exacto entre el día 8 y el 9.' },
        { icono: 'flor', titulo: 'Kumari Puja', texto: 'Se honra a una niña como encarnación de la Diosa.' }
      ],
      curiosos: [
        'La Durga Puja de Kolkata fue reconocida por la UNESCO en 2021.',
        'En el ritual chokkhu daan, los ojos de la Diosa se pintan al final para “darle vida” a la imagen.',
        'Cada uno de sus diez brazos sostiene el arma de un dios distinto.'
      ],
      valor: 'Unión',
      reflexion: 'Durga nace cuando todos los dioses unen sus fuerzas: juntos podemos lo que solos no.',
      pregunta: '¿Qué problema de tu comunidad se resolvería si todos colaboraran?'
    },

    'dussehra': {
      escena: 'dussehra',
      historia: [
        'Vijayadashami significa “el décimo día de la victoria”. Celebra que Rama venció a Ravana, el rey de Lanka de diez cabezas que había secuestrado a Sita.',
        'También recuerda la victoria de Durga sobre Mahishasura al final de Navratri.'
      ],
      celebracion: [
        { icono: 'libro', titulo: 'Ramlila', texto: 'Durante las noches anteriores se representa el Ramayana como obra de teatro.' },
        { icono: 'fuego', titulo: 'Quema de Ravana', texto: 'Se queman enormes figuras de Ravana llenas de fuegos artificiales.' },
        { icono: 'planta', titulo: 'Hojas de oro', texto: 'Se intercambian hojas del árbol shami como si fueran oro, deseando prosperidad.' }
      ],
      curiosos: [
        'Las diez cabezas de Ravana se interpretan como diez defectos: ira, ego, envidia, codicia, entre otros.',
        'La Ramlila fue reconocida por la UNESCO en 2008.',
        'En Mysore se celebra con una procesión de elefantes adornados.'
      ],
      valor: 'Victoria sobre el ego',
      reflexion: 'Ravana era sabio y poderoso, pero su orgullo lo destruyó. El conocimiento sin ética no basta.',
      pregunta: '¿Cuál de tus “cabezas” (defectos) te gustaría quemar este año?'
    },

    'sharad-purnima': {
      escena: 'luna', variante: 'llena',
      historia: [
        'Es la luna llena del mes de Ashvin, considerada la más brillante del año. Se dice que esa noche la Luna muestra sus 16 fases (kalas) completas.',
        'Según la tradición, Krishna bailó esa noche la gran danza Raas con las gopis en Vrindavan. También es la noche en que la diosa Lakshmi pregunta: “¿Quién está despierto?”.'
      ],
      celebracion: [
        { icono: 'olla', titulo: 'Kheer a la luz de la luna', texto: 'Se deja arroz con leche bajo la luna toda la noche y se come al amanecer.' },
        { icono: 'luna', titulo: 'Vigilia', texto: 'Se cree que Lakshmi bendice a quienes permanecen despiertos.' },
        { icono: 'musica', titulo: 'Música y danza', texto: 'Se canta y se baila bajo la luz de la luna.' }
      ],
      curiosos: [
        'En Bengala se llama Kojagari Lakshmi Puja, de “ko jagarti”: ¿quién está despierto?',
        'Marca el fin de las lluvias del monzón: el cielo está despejado.',
        'Se cree que los rayos de esta luna tienen propiedades curativas.'
      ],
      valor: 'Vivir despierto',
      reflexion: '“¿Quién está despierto?” también puede significar: ¿quién vive con conciencia de lo que hace?',
      pregunta: '¿En qué momentos de tu día vives “en automático”?'
    },

    'karwa-chauth': {
      escena: 'karwa',
      historia: [
        'Muchas mujeres casadas ayunan desde el amanecer hasta que sale la luna, pidiendo bienestar para su pareja.',
        '“Karwa” es una vasija de barro y “chauth” significa cuarto día. Se cuenta la leyenda de la reina Veeravati, que rompió el ayuno por un engaño de sus hermanos.'
      ],
      celebracion: [
        { icono: 'dulce', titulo: 'Sargi', texto: 'Antes del amanecer, la suegra prepara una comida para que la nuera aguante el ayuno.' },
        { icono: 'luna', titulo: 'Mirar la luna', texto: 'Por la noche se mira la luna a través de un colador y luego el rostro de la pareja.' },
        { icono: 'gota', titulo: 'Primer sorbo', texto: 'La pareja ofrece el primer sorbo de agua para romper el ayuno.' }
      ],
      curiosos: [
        'Hoy muchos esposos también ayunan para acompañar a su pareja.',
        'El cine de Bollywood hizo esta fiesta muy popular.',
        'También es un día de amistad entre mujeres, que se reúnen a contar historias.'
      ],
      valor: 'Compromiso equitativo',
      reflexion: 'Hoy se debate si este ayuno debería ser de ambos. Muchas parejas lo hacen juntas como señal de igualdad.',
      pregunta: '¿Cómo se demuestra el cuidado en una relación de forma equitativa?'
    },

    'dhanteras': {
      escena: 'oro', variante: 'diyas',
      historia: [
        'Es el primer día de Diwali. Se honra a Dhanvantari, médico de los dioses, que surgió del océano con una vasija de amrita (néctar de inmortalidad).',
        'Otra historia cuenta que una esposa salvó a su esposo de la muerte llenando la entrada de monedas y lámparas: Yama, deslumbrado, se distrajo escuchando sus cantos hasta el amanecer.'
      ],
      celebracion: [
        { icono: 'monedas', titulo: 'Metal nuevo', texto: 'Se compran utensilios de cobre, plata u oro para atraer prosperidad.' },
        { icono: 'diya', titulo: 'Lámpara para Yama', texto: 'Se enciende una lámpara afuera de la casa mirando al sur.' },
        { icono: 'planta', titulo: 'Día de Dhanvantari', texto: 'Se honra al padre del Ayurveda, la medicina tradicional india.' }
      ],
      curiosos: [
        '“Dhan” significa riqueza y “teras” trece: se celebra el día 13 de la quincena lunar.',
        'Es uno de los días de mayor venta de oro en la India.',
        'Muchas familias limpian y pintan su casa para recibir a Lakshmi.'
      ],
      valor: 'La salud como riqueza',
      reflexion: 'Dhanvantari recuerda que la salud es el primer tesoro que tenemos.',
      pregunta: '¿Cuidas tu salud como cuidarías algo muy valioso?'
    },

    'naraka-chaturdashi': {
      escena: 'diwali', variante: 'amanecer',
      historia: [
        'Narakasura era un demonio que tenía prisioneras a 16,000 mujeres. Krishna y su esposa Satyabhama lo vencieron y las liberaron.',
        'Antes de morir, Naraka se arrepintió y pidió que el día se celebrara con luces. Por eso se le llama Chhoti Diwali, el “pequeño Diwali”.'
      ],
      celebracion: [
        { icono: 'gota', titulo: 'Baño de aceite', texto: 'Antes del amanecer se toma un baño con aceite y pasta de hierbas (abhyanga snan).' },
        { icono: 'diya', titulo: 'Primeras lámparas', texto: 'Se encienden lámparas y pequeños fuegos artificiales.' },
        { icono: 'dulce', titulo: 'Dulces', texto: 'Se preparan y comparten dulces con vecinos y familiares.' }
      ],
      curiosos: [
        'En Tamil Nadu y otras regiones del sur, este es el día principal de Deepavali.',
        'En Maharashtra se aplasta un fruto amargo que representa a Narakasura.',
        'En algunas regiones se llama Kali Chaudas y se honra a la diosa Kali.'
      ],
      valor: 'Liberación',
      reflexion: 'Krishna liberó a quienes estaban presos injustamente y les devolvió su dignidad.',
      pregunta: '¿Qué hábito te mantiene “prisionero” y cómo podrías liberarte?'
    },

    'diwali': {
      escena: 'diwali',
      historia: [
        'Diwali o Deepavali significa “hilera de lámparas”. Celebra el regreso de Rama a Ayodhya después de 14 años de exilio y de vencer a Ravana: el pueblo iluminó la ciudad para recibirlo.',
        'Cae en la noche de luna nueva, la más oscura del mes, y se hace la Lakshmi Puja para recibir a la diosa de la prosperidad.'
      ],
      celebracion: [
        { icono: 'diya', titulo: 'Lámparas de aceite', texto: 'Se encienden diyas en ventanas, puertas, techos y ríos.' },
        { icono: 'flor', titulo: 'Rangoli', texto: 'Se dibujan figuras de colores en la entrada para recibir a Lakshmi.' },
        { icono: 'dulce', titulo: 'Dulces y regalos', texto: 'Se comparten mithai (dulces) y regalos, y hay fuegos artificiales.' }
      ],
      curiosos: [
        'También lo celebran los jainistas (nirvana de Mahavira) y los sijes (Bandi Chhor Divas).',
        'En Ayodhya se han encendido más de dos millones de lámparas en una sola noche, rompiendo récords mundiales.',
        'Es luna nueva: las lámparas vencen literalmente a la noche más oscura.'
      ],
      valor: 'Luz interior',
      reflexion: 'Encender una lámpara es un acto pequeño que vence a la oscuridad. Cada persona puede ser luz para otra.',
      pregunta: '¿Qué pequeña “luz” podrías llevar a la vida de alguien esta semana?'
    },

    'govardhan-puja': {
      escena: 'govardhan',
      historia: [
        'Krishna convenció a los pastores de Vrindavan de honrar al monte Govardhan, que les daba pasto y agua, en lugar de al dios Indra.',
        'Indra, ofendido, envió lluvias torrenciales. Krishna levantó el monte con su dedo meñique y lo sostuvo siete días como un enorme paraguas para proteger a todos.'
      ],
      celebracion: [
        { icono: 'dulce', titulo: 'Annakut', texto: 'Se ofrece una “montaña de comida” con cientos de platillos.' },
        { icono: 'monte', titulo: 'Montes en miniatura', texto: 'Se forman pequeños montes Govardhan con comida o barro y se adornan.' },
        { icono: 'planta', titulo: 'Honrar a las vacas', texto: 'Se bañan y decoran las vacas en agradecimiento.' }
      ],
      curiosos: [
        'En Gujarat este día es el Año Nuevo.',
        'Muchos peregrinos caminan unos 21 km alrededor del monte Govardhan real, cerca de Mathura.',
        'La historia tiene un mensaje ecológico: honrar a la naturaleza que nos alimenta.'
      ],
      valor: 'Respeto a la naturaleza',
      reflexion: 'Krishna enseñó a agradecer a la naturaleza que nos sostiene, no solo a los poderosos.',
      pregunta: '¿Qué parte de la naturaleza de tu entorno deberías valorar más?'
    },

    'bhai-dooj': {
      escena: 'rakhi', variante: 'thali',
      historia: [
        'Yama, dios de la muerte, visitó a su hermana Yamuna después de mucho tiempo. Ella lo recibió con un tilak en la frente y una gran comida.',
        'Feliz, Yama declaró que todo hermano que reciba el tilak de su hermana ese día tendrá una vida larga. Así se cierra el festival de Diwali.'
      ],
      celebracion: [
        { icono: 'diya', titulo: 'Tilak', texto: 'La hermana pone una marca roja en la frente de su hermano y reza por él.' },
        { icono: 'dulce', titulo: 'Comida especial', texto: 'La hermana cocina los platillos favoritos de su hermano.' },
        { icono: 'manos', titulo: 'Regalos', texto: 'El hermano le hace un regalo como muestra de cariño.' }
      ],
      curiosos: [
        'Tiene muchos nombres: Bhau Beej en Maharashtra, Bhai Phonta en Bengala y Bhai Tika en Nepal.',
        'En Nepal se pone un tilak de siete colores.',
        'También se llama Yama Dwitiya por la historia de Yama y Yamuna.'
      ],
      valor: 'Fraternidad',
      reflexion: 'Los lazos de familia se fortalecen cuando dedicamos tiempo a cuidarlos.',
      pregunta: '¿Cuándo fue la última vez que le dijiste a un hermano, primo o amigo cuánto lo aprecias?'
    },

    'chhath-puja': {
      escena: 'chhath',
      historia: [
        'Durante cuatro días se honra a Surya, el dios Sol, y a Chhathi Maiya, diosa protectora de los niños. Es una de las celebraciones más antiguas.',
        'No necesita imágenes ni sacerdotes: el propio Sol es la deidad. Se cuenta que Sita y Draupadi también la practicaron.'
      ],
      celebracion: [
        { icono: 'gota', titulo: 'Ayuno de 36 horas', texto: 'Las personas que hacen el voto ayunan sin agua durante unas 36 horas.' },
        { icono: 'sol', titulo: 'Ofrenda al Sol', texto: 'De pie en el agua, se ofrece al Sol poniente y, al día siguiente, al Sol naciente.' },
        { icono: 'dulce', titulo: 'Thekua y frutas', texto: 'Se llevan galletas de trigo y jaggery y frutas en canastas de bambú.' }
      ],
      curiosos: [
        'Es uno de los pocos rituales en los que se honra también al Sol que se pone.',
        'Se celebra sobre todo en Bihar, Jharkhand, el este de Uttar Pradesh y Nepal.',
        'Las familias limpian juntas las orillas de ríos y estanques antes de la fiesta.'
      ],
      valor: 'Gratitud y pureza',
      reflexion: 'Agradecer al Sol que se pone es aprender a reconocer también los finales.',
      pregunta: '¿Sabes agradecer cuando algo termina?'
    },

    'prabodhini-ekadashi': {
      escena: 'vishnu', variante: 'amanecer',
      historia: [
        'Vishnu despierta de su sueño cósmico de cuatro meses. Termina Chaturmas, el periodo de recogimiento que empezó en Devshayani Ekadashi.',
        'También se llama Dev Uthani Ekadashi, “el día en que los dioses se levantan”.'
      ],
      celebracion: [
        { icono: 'campana', titulo: 'Despertar a Vishnu', texto: 'Se tocan campanas y caracolas para “despertar” al dios.' },
        { icono: 'gota', titulo: 'Ayuno', texto: 'Se ayuna y se hacen oraciones a Vishnu.' },
        { icono: 'manos', titulo: 'Peregrinación', texto: 'Muchos devotos vuelven a peregrinar a Pandharpur.' }
      ],
      curiosos: [
        'Con este día comienza de nuevo la temporada de bodas en la India.',
        'En los rituales se usa caña de azúcar.',
        'Al día siguiente se celebra Tulsi Vivah.'
      ],
      valor: 'Renovación',
      reflexion: 'Después de una pausa llega el momento de despertar y volver a actuar con energía.',
      pregunta: '¿Qué propósito tuyo está “dormido” y necesita despertar?'
    },

    'tulsi-vivah': {
      escena: 'tulsi',
      historia: [
        'Es la boda ritual entre la planta tulsi (albahaca sagrada) y Vishnu, representado por una piedra sagrada (shaligram) o por Krishna.',
        'Según la leyenda, Vrinda era una mujer de gran virtud que se transformó en la planta tulsi, y Vishnu le prometió casarse con ella.'
      ],
      celebracion: [
        { icono: 'planta', titulo: 'La novia tulsi', texto: 'La maceta de tulsi se adorna con un sari, joyas y flores.' },
        { icono: 'anillos', titulo: 'Mandap de caña', texto: 'Se construye un pequeño altar de boda con cañas de azúcar.' },
        { icono: 'dulce', titulo: 'Fiesta familiar', texto: 'Se cantan canciones de boda y se reparten dulces.' }
      ],
      curiosos: [
        'Casi todos los hogares hindúes tradicionales tienen una planta de tulsi en el patio.',
        'El tulsi se usa en la medicina ayurvédica.',
        'Marca el inicio de la temporada de bodas.'
      ],
      valor: 'Lo sagrado en lo cotidiano',
      reflexion: 'Una sencilla planta del patio puede recordarnos cada día lo sagrado de la vida.',
      pregunta: '¿Qué objeto o lugar cotidiano tiene un significado especial para ti?'
    },

    'kartik-purnima': {
      escena: 'devdeepawali',
      historia: [
        'Es la luna llena del mes de Kartika. Celebra que Shiva venció al demonio Tripurasura y sus tres ciudades.',
        'Se dice que ese día los dioses bajan a Varanasi a celebrar: por eso se llama Dev Deepawali, “el Diwali de los dioses”.'
      ],
      celebracion: [
        { icono: 'diya', titulo: 'Un millón de lámparas', texto: 'Las escalinatas (ghats) de Varanasi se iluminan con más de un millón de lámparas.' },
        { icono: 'olas', titulo: 'Baño sagrado', texto: 'Al amanecer se toma un baño en el Ganges y otros ríos.' },
        { icono: 'flor', titulo: 'Lámparas en el río', texto: 'Se ponen a flotar pequeñas lámparas sobre hojas.' }
      ],
      curiosos: [
        'El mismo día los sijes celebran el nacimiento de Guru Nanak.',
        'Termina la famosa feria de camellos de Pushkar, en Rajasthan.',
        'Se asocia con Matsya, el primer avatar de Vishnu.'
      ],
      valor: 'Luz compartida',
      reflexion: 'Un millón de lámparas encendidas por miles de personas: la belleza de lo que se hace en comunidad.',
      pregunta: '¿En qué proyecto de tu comunidad podrías aportar tu “lámpara”?'
    },

    'kalabhairav-jayanti': {
      escena: 'bhairava',
      historia: [
        'Kala Bhairava es una forma feroz de Shiva. Apareció para corregir el orgullo de Brahma, que se creía superior a todos.',
        'Es el guardián de la ciudad sagrada de Varanasi; se dice que los peregrinos deben pedirle permiso al llegar. “Kala” significa tiempo.'
      ],
      celebracion: [
        { icono: 'campana', titulo: 'Templos de Bhairava', texto: 'Se hacen ofrendas especiales en sus templos, sobre todo en Varanasi y Ujjain.' },
        { icono: 'manos', titulo: 'Alimentar perros', texto: 'Se da de comer a los perros, porque el perro es el vehículo de Bhairava.' },
        { icono: 'luna', titulo: 'Vigilia', texto: 'Se pasa la noche en oración.' }
      ],
      curiosos: [
        'Se le llama el “kotwal” (policía) de Kashi, otro nombre de Varanasi.',
        'Su vehículo es un perro negro.',
        'Se le considera el señor del tiempo: nadie escapa de él.'
      ],
      valor: 'Humildad',
      reflexion: 'Incluso Brahma, el creador, tuvo que corregir su orgullo. Nadie es tan grande como para no equivocarse.',
      pregunta: '¿Te cuesta reconocer cuando te equivocas?'
    },

    'vivah-panchami': {
      escena: 'boda',
      historia: [
        'Celebra la boda de Rama y Sita en Janakpur, en el actual Nepal.',
        'El rey Janaka prometió casar a Sita con quien pudiera tensar el arco de Shiva. Nadie pudo moverlo, pero Rama lo levantó con facilidad y, al tensarlo, el arco se rompió.'
      ],
      celebracion: [
        { icono: 'anillos', titulo: 'Recreación de la boda', texto: 'En Janakpur y Ayodhya se representa la boda con música y procesiones.' },
        { icono: 'flor', titulo: 'Guirnaldas', texto: 'Se intercambian guirnaldas de flores (varmala), como en las bodas hindúes.' },
        { icono: 'libro', titulo: 'Lectura sagrada', texto: 'Se lee el Ramcharitmanas, el Ramayana en lengua hindi antigua.' }
      ],
      curiosos: [
        'Es una fiesta que une a India y Nepal.',
        'En algunas regiones evitan casarse ese día, porque la vida de Rama y Sita tuvo mucho sufrimiento.',
        'Según el Ramayana, Sita nació de un surco de la tierra cuando su padre araba el campo.'
      ],
      valor: 'Respeto mutuo',
      reflexion: 'La historia de Rama y Sita habla de lealtad en tiempos difíciles, pero también invita a pensar en la igualdad dentro de la pareja.',
      pregunta: '¿Qué valores consideras indispensables en una relación de pareja?'
    },

    'gita-jayanti': {
      escena: 'gita',
      historia: [
        'Celebra el día en que Krishna enseñó la Bhagavad Gita a Arjuna en el campo de batalla de Kurukshetra, justo antes de la gran guerra del Mahabharata.',
        'Arjuna dudaba en luchar contra su propia familia. Krishna le habló del deber (dharma), de actuar sin apegarse a los resultados (karma yoga) y de la devoción.'
      ],
      celebracion: [
        { icono: 'libro', titulo: 'Recitar la Gita', texto: 'Se recitan sus 700 versos en templos, escuelas y casas.' },
        { icono: 'campana', titulo: 'Gita Mahotsav', texto: 'En Kurukshetra se organiza un gran festival con lecturas y exposiciones.' },
        { icono: 'manos', titulo: 'Debates', texto: 'Se reflexiona en grupo sobre sus enseñanzas de ética y vida.' }
      ],
      curiosos: [
        'Tiene 700 versos en 18 capítulos y forma parte del Mahabharata.',
        'Gandhi la consideraba su guía espiritual en los momentos difíciles.',
        'El físico Robert Oppenheimer citó un verso de la Gita al ver la primera explosión nuclear.'
      ],
      valor: 'Deber y acción ética',
      reflexion: '“Tienes derecho a actuar, pero no a los frutos de tu acción” (Gita 2.47). Hacer lo correcto vale por sí mismo, no por la recompensa.',
      pregunta: '¿Harías lo correcto aunque nadie lo reconociera?'
    },

    'dattatreya-jayanti': {
      escena: 'datta',
      historia: [
        'Dattatreya, hijo del sabio Atri y de Anasuya, reúne en una sola figura a Brahma, Vishnu y Shiva, por eso se le representa con tres cabezas.',
        'Se le considera el primer maestro (Adi Guru). Se cuenta que aprendió de 24 maestros de la naturaleza: la tierra, el agua, el aire, la abeja, el océano y otros.'
      ],
      celebracion: [
        { icono: 'libro', titulo: 'Guru Charitra', texto: 'Se lee el libro sagrado que narra su vida.' },
        { icono: 'arbol', titulo: 'Árbol audumbar', texto: 'Se honra al árbol de higo silvestre, asociado con Dattatreya.' },
        { icono: 'musica', titulo: 'Cantos', texto: 'Se cantan bhajans en templos de Maharashtra y Karnataka.' }
      ],
      curiosos: [
        'Siempre aparece con una vaca (la Tierra) y cuatro perros (los cuatro Vedas).',
        'De la tierra aprendió la paciencia y del aire, el desapego.',
        'Cae en la luna llena de Margashirsha.'
      ],
      valor: 'Aprender de todo',
      reflexion: 'Dattatreya vio maestros en todas partes. Quien tiene humildad puede aprender incluso de una abeja.',
      pregunta: '¿Qué te ha enseñado la naturaleza?'
    }
  };

  /* Devuelve la ficha de una festividad (busca por id y luego por base). */
  U.detalleDe = function (f) {
    return U.DETALLES[f.id] || U.DETALLES[f.base] || null;
  };
})(window.Utsava = window.Utsava || {});
