/* ==========================================================================
   Utsava · Información ampliada de cada festividad
   --------------------------------------------------------------------------
   Se busca por id o por "base", igual que U.DETALLES.

   leyenda   { titulo, texto: [párrafos] }  el relato mitológico completo
   origen    [párrafos]                      la historia real: desde cuándo y dónde
   simbolos  [[nombre, significado]]
   rituales  [[paso, explicación]]           en orden, como se viven el día
   comida    [[platillo, descripción]]
   ropa      texto sobre la vestimenta
   ========================================================================== */
(function (U) {
  'use strict';
  var A = U.AMPLIADO = U.AMPLIADO || {};

  A['makar-sankranti'] = {
    leyenda: { titulo: 'Bhishma y el camino del Sol', texto: [
      'Bhishma era hijo del rey Shantanu y de la diosa del río Ganga. Para que su padre pudiera casarse con la mujer que amaba, juró no casarse nunca ni reclamar el trono. Los dioses, conmovidos por ese sacrificio, le concedieron un don extraordinario: él mismo podría elegir el momento de su muerte.',
      'Muchos años después, en la gran guerra de Kurukshetra que narra el Mahabharata, Bhishma cayó atravesado por tantas flechas que su cuerpo quedó suspendido sobre ellas, como en una cama. Aunque podía morir, decidió esperar: faltaban días para que el Sol iniciara su camino hacia el norte, Uttarayana, el tiempo más luminoso del año.',
      'Durante esa espera, que duró casi dos meses, Bhishma enseñó al joven rey Yudhishthira cómo gobernar con justicia, cómo tratar a los demás y cómo vivir según el dharma. Cuando por fin llegó Makar Sankranti, cerró los ojos en paz. Por eso este día se asocia con la luz, la sabiduría y los buenos comienzos.',
      'Otra leyenda cuenta que ese día el dios Sol, Surya, visita a su hijo Shani, señor del signo de Capricornio, con quien tenía una relación difícil. Padre e hijo se reconcilian, y por eso la fiesta también recuerda que las familias pueden sanar sus heridas.'
    ] },
    origen: [
      'Es una de las fiestas más antiguas de la India y está ligada a la cosecha de invierno: arroz, caña de azúcar, sésamo y legumbres. Sankranti significa “paso” y hay doce al año, uno por cada signo que recorre el Sol; el de Makara (Capricornio) es el más importante.',
      'Como el calendario hindú usa el zodiaco de las estrellas fijas (sideral) y no el de las estaciones, la fiesta ya no coincide con el solsticio del 21 de diciembre, sino que cae a mediados de enero.'
    ],
    simbolos: [
      ['Las cometas', 'Saludan al Sol que vuelve y representan el deseo de elevarse. Antes se decía que pasar el día en la azotea al sol de invierno era bueno para la salud.'],
      ['El sésamo (til)', 'Da calor al cuerpo en invierno. Al regalarlo se ofrece también una disculpa por cualquier ofensa del año anterior.'],
      ['El jaggery', 'Azúcar de caña sin refinar: representa la dulzura que debe haber en las palabras.'],
      ['El Sol', 'Fuente de vida y de las cosechas. Se le agradece con agua ofrecida en las manos al amanecer.']
    ],
    rituales: [
      ['Baño al amanecer', 'Las familias se bañan temprano, de preferencia en un río sagrado. En Ganga Sagar, donde el Ganges llega al mar, se reúnen cientos de miles de peregrinos.'],
      ['Ofrenda al Sol', 'Mirando al este, se vierte agua desde un recipiente de cobre mientras se recita un mantra a Surya.'],
      ['Dar y compartir', 'Es día de dana (donación): se regalan mantas, sésamo, arroz y lentejas a quienes lo necesitan.'],
      ['Cometas y dulces', 'Después, todos suben a las azoteas a volar cometas y se intercambian dulces de sésamo diciendo “come dulce y habla dulce”.']
    ],
    comida: [
      ['Til-gul laddoo', 'Bolitas de sésamo tostado con jaggery, la golosina del día en Maharashtra.'],
      ['Khichdi', 'Arroz con lentejas y especias. En el norte la fiesta incluso se llama “Khichdi” y se regala a los pobres.'],
      ['Undhiyu y chikki', 'En Gujarat se come undhiyu, un guiso de verduras de invierno, y chikki, barras crujientes de cacahuate o sésamo.']
    ],
    ropa: 'En Maharashtra es el único día festivo en que se usa ropa negra: el negro absorbe el calor del sol en pleno invierno, y las mujeres lucen saris negros con bordados dorados. En Gujarat la gente sube a las azoteas con gorras, gafas de sol y ropa de colores vivos.'
  };

  A['pongal'] = {
    leyenda: { titulo: 'Nandi y el mensaje equivocado', texto: [
      'Cuenta la tradición tamil que el dios Shiva envió a la Tierra a Nandi, su toro, con un mensaje para la humanidad: “bañarse con aceite todos los días y comer solo una vez al mes”.',
      'Nandi, distraído, entregó el mensaje al revés: “comer todos los días y bañarse con aceite una vez al mes”. Shiva se enojó: ahora los humanos necesitarían mucha más comida. Como castigo, le ordenó a Nandi quedarse en la Tierra y ayudar a arar los campos.',
      'Desde entonces los bueyes trabajan junto a los campesinos, y por eso el tercer día de Pongal, Mattu Pongal, se dedica a agradecerles: se les baña, se pintan sus cuernos y se les cuelgan campanas y flores.',
      'Otra historia relaciona el primer día, Bhogi, con Krishna: cuando el dios Indra, enojado, envió lluvias sin fin, Krishna levantó la colina Govardhan para proteger a la gente. Indra aprendió humildad, y por eso el día de Bhogi se le honra pero también se queman las cosas viejas.'
    ] },
    origen: [
      'Pongal es la gran fiesta de la cosecha del pueblo tamil y tiene más de 2,000 años. La literatura sangam, la poesía tamil más antigua, ya menciona baños rituales en el mes de Thai para pedir lluvias y prosperidad.',
      'Dura cuatro días: Bhogi, Thai Pongal, Mattu Pongal y Kaanum Pongal. Un dicho tamil resume su esperanza: “cuando nace Thai, se abre el camino”.'
    ],
    simbolos: [
      ['La olla que se desborda', 'Cuando la leche con arroz hierve y se derrama, significa que el año será abundante. Por eso la fiesta se llama “Pongal”, que quiere decir “hervir y desbordar”.'],
      ['La caña de azúcar', 'Fruto de la cosecha y símbolo de la dulzura de la vida. Se colocan cañas enteras junto a la olla.'],
      ['El kolam', 'Dibujos hechos con harina de arroz en la entrada de las casas: dan la bienvenida y además alimentan a hormigas y aves.'],
      ['La cúrcuma', 'Una planta fresca de cúrcuma se ata al cuello de la olla como señal de buena suerte y pureza.']
    ],
    rituales: [
      ['Bhogi: despedir lo viejo', 'El primer día se limpia la casa y se queman objetos viejos en una hoguera al amanecer.'],
      ['Thai Pongal: cocinar al Sol', 'Al aire libre y en una olla de barro nueva se cocina arroz con leche. Cuando hierve y se desborda, todos gritan “¡Pongalo Pongal!” y lo ofrecen al Sol.'],
      ['Mattu Pongal: honrar al ganado', 'Se bañan las vacas y los toros, se pintan sus cuernos de colores y se les da de comer pongal. En algunas aldeas se celebra el jallikattu, una tradicional prueba con toros.'],
      ['Kaanum Pongal: visitar', 'El último día es para visitar a familiares y amigos, salir de paseo y, en muchas familias, rezar las hermanas por sus hermanos.']
    ],
    comida: [
      ['Sakkarai pongal', 'Arroz y lentejas cocidos con jaggery, ghee, cardamomo, anacardos y pasas: el plato estrella.'],
      ['Ven pongal', 'La versión salada, con pimienta negra, comino, jengibre y ghee.'],
      ['Caña de azúcar', 'Se mastica cruda durante todo el día, sobre todo los niños.']
    ],
    ropa: 'Es costumbre estrenar ropa. Los hombres visten el veshti, una tela blanca enrollada a la cintura, y las mujeres saris de seda brillante; las niñas usan la pavadai, una falda larga de seda.'
  };

  A['mauni-amavasya'] = {
    leyenda: { titulo: 'Las gotas de néctar', texto: [
      'Hace mucho, los dioses (devas) y los demonios (asuras) se unieron para batir el océano cósmico y obtener amrita, el néctar de la inmortalidad. Usaron la montaña Mandara como palo para batir y la enorme serpiente Vasuki como cuerda.',
      'Del océano salieron muchos tesoros, y al final apareció Dhanvantari, el médico de los dioses, con un cántaro (kumbha) lleno de néctar. Para que los asuras no se lo robaran, el cántaro fue llevado volando por el cielo durante doce días divinos.',
      'En el camino cayeron cuatro gotas de néctar sobre la Tierra: en Prayagraj, Haridwar, Ujjain y Nashik. Allí se celebra el Kumbh Mela, la reunión religiosa más grande del mundo. Se cree que en Mauni Amavasya las aguas de Prayagraj vuelven a ser como néctar.',
      'Además, la tradición dice que este día nació Manu, el primer ser humano según los textos hindúes. Por eso se honra con silencio: antes de la palabra, estaba la quietud.'
    ] },
    origen: [
      'Cada año, durante el mes de Magha, se realiza el Magh Mela en el Triveni Sangam de Prayagraj, donde se unen los ríos Ganga, Yamuna y el río invisible Saraswati. Miles de personas, llamadas kalpavasis, viven un mes entero en tiendas junto al río.',
      'Mauni Amavasya es el día principal de baño. En el Kumbh Mela de 2013 se calcula que unos 30 millones de personas se bañaron en un solo día.'
    ],
    simbolos: [
      ['El silencio (mauna)', 'Callar un día entero ayuda a escuchar la propia mente y a hablar después con más cuidado.'],
      ['La Sangam', 'La unión de tres ríos representa la unión del cuerpo, la mente y el espíritu.'],
      ['La luna nueva', 'Una noche sin luna invita a mirar hacia dentro y a recordar a quienes ya no están.'],
      ['El sésamo negro', 'Se ofrece con agua a los antepasados en un rito llamado tarpan.']
    ],
    rituales: [
      ['Despertar en silencio', 'Desde que se levantan, muchos devotos no dicen una sola palabra hasta terminar sus oraciones, o durante todo el día.'],
      ['Baño sagrado', 'Antes del amanecer se sumergen en el río. Si no es posible, se mezclan unas gotas de agua del Ganges en el baño de casa.'],
      ['Tarpan', 'Con las manos se ofrece agua con sésamo negro a los antepasados, nombrándolos con gratitud.'],
      ['Donar', 'Se regalan comida, mantas y ropa de abrigo a peregrinos y personas pobres.']
    ],
    comida: [
      ['Ayuno', 'Muchos no comen hasta después del baño y las oraciones, o comen una sola vez.'],
      ['Khichdi y dulces de sésamo', 'Comidas sencillas y calientes, propias del invierno, que también se reparten como ofrenda.']
    ],
    ropa: 'Se prefiere ropa sencilla, blanca o de colores claros. En el Magh Mela llaman la atención los sadhus, ascetas que han dejado todo; algunos, los naga sadhus, cubren su cuerpo con ceniza.'
  };

  A['vasant-panchami'] = {
    leyenda: { titulo: 'La voz que despertó al mundo', texto: [
      'Cuando Brahma terminó de crear el universo, sintió que algo faltaba: todo estaba en silencio. Los ríos no sonaban, el viento no cantaba y los seres no sabían hablar.',
      'Entonces tomó agua de su jarra y la esparció. De esas gotas surgió una diosa vestida de blanco, con un veena (un instrumento de cuerdas) en las manos. Al tocarlo, el mundo se llenó de sonido: los ríos murmuraron, las aves cantaron y los humanos recibieron la palabra. Era Saraswati, diosa del conocimiento, la música y el habla.',
      'Una historia popular cuenta que Kalidasa, que de joven era considerado un tonto, fue engañado para casarse con una princesa muy sabia. Humillado, se fue a rezar a la orilla de un río. La diosa le concedió sabiduría y llegó a ser el poeta más grande de la lengua sánscrita.',
      'Por eso en este día los estudiantes piden a Saraswati que les ayude a aprender, y los artistas le dedican su música.'
    ] },
    origen: [
      'Se celebra el quinto día (panchami) de la luna creciente del mes de Magha y anuncia la primavera (vasanta), cuando los campos de mostaza se llenan de flores amarillas en el norte de la India.',
      'En Bengala, la Saraswati Puja es una gran fiesta escolar. En Punjab se vuelan cometas amarillas, y desde el siglo XIII el santuario sufí de Nizamuddin, en Delhi, también celebra el “Basant” con flores amarillas: un ejemplo de cómo las culturas comparten fiestas.'
    ],
    simbolos: [
      ['El amarillo', 'Color de las flores de mostaza, de la madurez y del conocimiento. Casi todo ese día es amarillo.'],
      ['El veena', 'El instrumento de la diosa representa la armonía: una vida equilibrada “suena” bien.'],
      ['El cisne (hamsa)', 'Se dice que puede separar la leche del agua: simboliza saber distinguir lo verdadero de lo falso.'],
      ['Los libros y plumas', 'Se colocan a los pies de la diosa y ese día no se usan, para honrarlos.']
    ],
    rituales: [
      ['Altar en casa y en la escuela', 'Se pone una imagen de Saraswati con flores amarillas, frutas y dulces.'],
      ['Ofrecer los útiles', 'Estudiantes y músicos dejan libros, cuadernos e instrumentos ante la diosa para que los bendiga.'],
      ['Las primeras letras', 'A los niños pequeños se les guía para escribir sus primeras letras en arroz o en una pizarra. Se llama vidyarambham, “inicio del saber”.'],
      ['Ofrenda de flores', 'Todos juntos lanzan flores a la diosa recitando un mantra (pushpanjali) y después comparten la comida.']
    ],
    comida: [
      ['Arroz dulce amarillo', 'Meethe chawal o kesari bhat: arroz con azafrán, azúcar, cardamomo y frutos secos.'],
      ['Khichdi', 'En Bengala se cocina khichdi con verduras como comida de la puja.'],
      ['Kul (azufaifa)', 'Muchos estudiantes bengalíes no comen esta fruta hasta ofrecerla primero a Saraswati.']
    ],
    ropa: 'Todo el mundo se viste de amarillo. En Bengala es tradicional que las adolescentes usen por primera vez un sari, normalmente amarillo, y los chicos una camisa larga llamada panjabi.'
  };

  A['ratha-saptami'] = {
    leyenda: { titulo: 'El carro de siete caballos', texto: [
      'Surya, el dios Sol, recorre el cielo en un carro de oro tirado por siete caballos. Su cochero es Aruna, el amanecer, que nació sin piernas porque su madre, impaciente, rompió su huevo antes de tiempo. Aun así, Aruna se convirtió en quien guía la luz cada mañana.',
      'Se dice que en Ratha Saptami Surya gira su carro hacia el norte, y que este es el día en que nació, hijo de la diosa Aditi y del sabio Kashyapa. Por eso también se llama Surya Jayanti, el cumpleaños del Sol.',
      'Una leyenda cuenta que el rey Yashovarma tenía un hijo muy enfermo. Un sabio le aconsejó guardar el ayuno de Ratha Saptami y ofrecer agua al Sol. El niño sanó, y desde entonces se cree que este día da salud y fuerza.'
    ] },
    origen: [
      'Se celebra el séptimo día (saptami) de la luna creciente de Magha. Marca el paso hacia la primavera y el inicio de la temporada de cosecha en el sur.',
      'El Templo del Sol de Konark, en Odisha (siglo XIII), fue construido como un carro gigante de piedra con 24 ruedas y 7 caballos. En Tirumala, el dios Venkateswara sale ese día en siete procesiones distintas, del amanecer a la noche.'
    ],
    simbolos: [
      ['Los siete caballos', 'Representan los siete días de la semana y los siete colores de la luz.'],
      ['La rueda', 'Las ruedas del carro son el tiempo que gira sin detenerse.'],
      ['Las hojas de arka', 'Hojas de una planta dedicada al Sol que se colocan sobre la cabeza y los hombros al bañarse.'],
      ['La leche que hierve', 'Se calienta al aire libre, mirando al Sol, como señal de abundancia.']
    ],
    rituales: [
      ['Baño con siete hojas', 'Al amanecer, con siete hojas de arka sobre el cuerpo, se toma un baño y se recita una oración para quedar libre de errores.'],
      ['Arghya', 'Se ofrece agua al Sol naciente desde las manos o un recipiente de cobre.'],
      ['Dibujar un carro', 'Frente a la casa se dibuja con polvo de colores un carro con el Sol.'],
      ['Cocinar al Sol', 'Se hierve leche en una olla de barro al aire libre y se prepara un arroz dulce como ofrenda.']
    ],
    comida: [
      ['Paramannam', 'Arroz con leche y jaggery cocinado al sol, ofrecido primero a Surya.'],
      ['Comida sin sal', 'Algunos devotos evitan la sal ese día como parte de su ayuno.']
    ],
    ropa: 'Se usa ropa limpia de colores claros, y muchos eligen tonos rojos o naranjas, los colores del Sol al amanecer.'
  };

  A['maha-shivaratri'] = {
    leyenda: { titulo: 'El cazador y el árbol de bilva', texto: [
      'Un cazador salió una tarde al bosque y no encontró nada que cazar. Cayó la noche y, para protegerse de los animales, subió a un árbol de bilva. Para no dormirse y caer, fue arrancando hojas y dejándolas caer, una por una.',
      'Sin saberlo, al pie del árbol había un linga, el símbolo de Shiva. Las hojas caían sobre él, y también las gotas de agua de su cantimplora. Así, sin comer, despierto toda la noche y ofreciendo hojas de bilva, el cazador hizo el culto completo de Shivaratri.',
      'Durante la noche llegaron una cierva y su familia. Cada vez que él iba a disparar, la cierva le pedía permiso para despedirse de sus crías y prometía volver. Y volvió. Conmovido por su honestidad, el cazador bajó el arco. Al amanecer, Shiva se le apareció y lo liberó de todas sus faltas.',
      'Otras historias dicen que esa noche Shiva bebió el veneno que salió del océano para salvar al mundo, por lo que su garganta quedó azul. Los devotos se quedan despiertos acompañándolo.'
    ] },
    origen: [
      'Se celebra la noche 14 de la luna menguante, justo antes de la luna nueva de Phalguna, y aparece en textos antiguos como el Shiva Purana y el Skanda Purana. Hay un Shivaratri cada mes, pero este es el “gran” Shivaratri.',
      'Los templos de los doce jyotirlingas, como Kashi Vishwanath en Varanasi, reciben multitudes. En Pashupatinath, Nepal, llegan miles de sadhus, y en Mandi (Himachal Pradesh) se celebra una feria de una semana.'
    ],
    simbolos: [
      ['El linga', 'Una forma sin rostro que representa lo infinito, lo que no tiene principio ni fin.'],
      ['La hoja de bilva', 'Tiene tres hojitas, como los tres ojos de Shiva o el pasado, presente y futuro.'],
      ['La ceniza (vibhuti)', 'Recuerda que todo lo material termina; lo que queda es lo esencial. Se pinta en la frente en tres líneas.'],
      ['El rudraksha', 'Semillas que, según la leyenda, nacieron de las lágrimas de Shiva. Se usan como collar para rezar.']
    ],
    rituales: [
      ['Ayuno', 'Muchos no comen en todo el día; otros solo toman frutas y leche.'],
      ['Abhishekam', 'Se baña el linga con agua, leche, miel, yogur y ghee, repitiendo “Om Namah Shivaya”.'],
      ['Cuatro vigilias', 'La noche se divide en cuatro partes (prahar) y en cada una se repite la ofrenda.'],
      ['Jagaran', 'Nadie duerme: se canta, se medita y se escuchan historias de Shiva hasta el amanecer.']
    ],
    comida: [
      ['Thandai', 'Bebida fría de leche con almendras, hinojo, pimienta, cardamomo y pétalos de rosa.'],
      ['Sabudana khichdi', 'Perlas de tapioca con cacahuate y papa, una comida típica de ayuno.'],
      ['Frutas', 'Plátanos, manzanas y dátiles para romper el ayuno al día siguiente.']
    ],
    ropa: 'Se prefiere el blanco, que simboliza la pureza. Muchos devotos llevan collares de rudraksha y la frente pintada con tres líneas de ceniza (tripundra).'
  };

  A['holika-dahan'] = {
    leyenda: { titulo: 'Prahlada y Holika', texto: [
      'El rey demonio Hiranyakashipu había recibido un poder casi absoluto: no podía morir ni de día ni de noche, ni dentro ni fuera de una casa, ni por un hombre ni por un animal. Orgulloso, ordenó que todos lo adoraran solo a él.',
      'Pero su propio hijo, Prahlada, seguía rezando a Vishnu. Furioso, el rey intentó castigarlo de muchas formas: lo arrojó a serpientes, a elefantes y desde un acantilado. Prahlada siempre salía ileso, repitiendo con calma el nombre de Vishnu.',
      'Entonces el rey llamó a su hermana Holika, que tenía un manto que la protegía del fuego. Ella se sentó en una hoguera con el niño en brazos. Pero cuando las llamas subieron, el manto voló hacia Prahlada y lo cubrió. Holika ardió y el niño salió sano y salvo.',
      'Así la hoguera recuerda que la fe sincera vence a la arrogancia. Poco después Vishnu apareció como Narasimha para poner fin al reinado del tirano.'
    ] },
    origen: [
      'Se celebra la noche de luna llena de Phalguna, víspera de Holi. Es muy antigua: textos de hace casi 2,000 años mencionan una fiesta llamada Holaka.',
      'Coincide con la llegada de la primera cosecha de trigo y cebada. Los campesinos tuestan las espigas nuevas en el fuego; algunos estudiosos piensan que el nombre viene de “hola”, el grano tostado.'
    ],
    simbolos: [
      ['La hoguera', 'Quema lo malo: el orgullo, el rencor y los malos hábitos.'],
      ['El palo del centro', 'Representa a Prahlada. En muchos lugares se saca del fuego antes de que se queme.'],
      ['El hilo crudo', 'Las mujeres rodean la pira con hilo de algodón sin teñir para proteger a su familia.'],
      ['Las espigas', 'Trigo y cebada tostados en el fuego, primer fruto de la cosecha.']
    ],
    rituales: [
      ['Juntar la leña', 'Semanas antes, el barrio reúne ramas y estiércol seco en un cruce de calles.'],
      ['Rodear la pira', 'Se dan tres o siete vueltas alrededor atándole hilo y se ofrecen agua, flores, arroz y coco.'],
      ['Encender el fuego', 'Al anochecer, en la hora indicada por el Panchang, se prende la hoguera entre cantos.'],
      ['Llevarse las cenizas', 'Al día siguiente se toman cenizas como protección, y comienzan los colores de Holi.']
    ],
    comida: [
      ['Espigas tostadas', 'Granos de trigo y garbanzos verdes asados en la hoguera.'],
      ['Puran poli', 'En Maharashtra, donde la fiesta se llama Shimga, se ofrece al fuego este pan dulce relleno de lenteja y jaggery.']
    ],
    ropa: 'Se usa ropa tradicional limpia. Las mujeres suelen vestir saris de colores festivos, y muchos reservan ropa blanca y vieja para jugar con los colores al día siguiente.'
  };

  A['holi'] = {
    leyenda: { titulo: 'Krishna, Radha y los colores', texto: [
      'Cuando Krishna era bebé, una demonia llamada Putana intentó envenenarlo. Krishna sobrevivió, pero su piel quedó de un tono azul oscuro. De joven, se quejaba con su madre Yashoda: “¿Por qué Radha es tan clara y yo tan oscuro?”.',
      'Yashoda, divertida, le respondió: “Ve y pinta la cara de Radha del color que quieras”. Krishna lo hizo, y Radha y las pastoras (gopis) respondieron llenándolo de colores también. Así nació el juego de Holi en la región de Braj, donde creció Krishna.',
      'En Barsana, el pueblo de Radha, se celebra la Lathmar Holi: las mujeres persiguen con palos a los hombres que llegan del pueblo de Krishna, recordando cómo él bromeaba con las gopis. Es todo un juego, entre risas.',
      'En el sur de la India se cuenta otra historia: Kamadeva, el dios del amor, despertó a Shiva de su meditación con una flecha, y Shiva lo redujo a cenizas con su tercer ojo. Por eso allí la fiesta recuerda el poder del amor y del sacrificio.'
    ] },
    origen: [
      'Holi es una fiesta de primavera de hace más de mil años. Ya la menciona el drama Ratnavali, del rey Harsha (siglo VII), y el viajero persa Al-Biruni la describió en el siglo XI. En la corte mogol también se celebraba, con agua de rosas y colores.',
      'Antes los colores se hacían con flores y plantas: flor de palash (naranja), cúrcuma (amarillo), hojas de neem (verde) y kumkum (rojo). Hoy se busca volver a los colores naturales para cuidar la piel y el ambiente.'
    ],
    simbolos: [
      ['El gulal (polvo de colores)', 'Al cubrirse de colores, todas las personas se ven iguales: desaparecen las diferencias de casta, edad o riqueza.'],
      ['El rojo y el rosa', 'El amor y la alegría.'],
      ['El azul', 'El color de Krishna.'],
      ['La pichkari', 'La pistola de agua de colores, el juguete más querido del día.']
    ],
    rituales: [
      ['La mañana de colores', 'Desde temprano, en calles y patios, todos se lanzan polvo y agua de colores. Nadie se libra.'],
      ['El perdón', 'Es día de reconciliarse: se dice “bura na mano, Holi hai” (“no te enojes, es Holi”) y se abraza incluso a quien se había ofendido.'],
      ['Música y baile', 'Se toca el dhol (tambor) y se cantan canciones de primavera.'],
      ['Visitas de la tarde', 'Después del baño, con ropa limpia, se visita a familiares y amigos llevando dulces.']
    ],
    comida: [
      ['Gujiya', 'Empanadillas fritas rellenas de leche reducida (khoya), coco y frutos secos.'],
      ['Thandai', 'Leche fría con almendras, hinojo y especias.'],
      ['Dahi vada', 'Bolitas de lenteja en yogur con chutney dulce y especias.']
    ],
    ropa: 'Se usa ropa blanca, preferiblemente vieja, porque terminará llena de colores. Las camisetas blancas manchadas de Holi se convierten en un recuerdo de la fiesta.'
  };

  A['chaitra-navratri'] = {
    leyenda: { titulo: 'El rey, el comerciante y la diosa', texto: [
      'El texto sagrado Devi Mahatmya comienza con dos hombres tristes. El rey Suratha había perdido su reino por la traición de sus ministros; el comerciante Samadhi había sido expulsado de su casa por su propia familia.',
      'Se encontraron en el bosque, en la ermita del sabio Medhas, y le preguntaron: “¿Por qué seguimos pensando en quienes nos hicieron daño?”. El sabio les respondió con las historias de la Diosa, la gran energía (shakti) que crea, protege y transforma el mundo.',
      'Les contó cómo la Diosa venció a demonios que representaban el orgullo, la ira y el deseo sin límite. Suratha y Samadhi se fueron a la orilla de un río a rezarle durante tres años. Al final, ella les dio a cada uno lo que su corazón pedía: al rey, su reino; al comerciante, la sabiduría para estar en paz.',
      'Además, la tradición dice que en el primer día de Chaitra el dios Brahma comenzó a crear el universo, por eso este Navratri también inicia el año nuevo hindú en el norte de la India.'
    ] },
    origen: [
      'Navratri significa “nueve noches”. Hay cuatro al año, pero los más importantes son el de primavera (Chaitra) y el de otoño (Sharad). Este se celebra en la primera quincena de luna creciente de Chaitra y termina con Rama Navami.',
      'En cada noche se honra una de las nueve formas de Durga (Navadurga): Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri y Siddhidatri.'
    ],
    simbolos: [
      ['El kalasha', 'Una vasija con agua, hojas de mango y un coco encima: representa a la Diosa y la vida.'],
      ['Los brotes de cebada', 'Se siembran el primer día; si crecen verdes y altos, el año será próspero.'],
      ['La lámpara eterna', 'Una lámpara (akhand jyoti) que no debe apagarse durante las nueve noches.'],
      ['El rojo', 'El color de la Diosa, de la energía y de la protección.']
    ],
    rituales: [
      ['Ghatasthapana', 'El primer día se instala el kalasha y se siembran semillas en una maceta de barro.'],
      ['Nueve noches, nueve diosas', 'Cada día se reza a una forma distinta de Durga y se leen sus historias.'],
      ['Ayuno', 'Muchos ayunan los nueve días comiendo solo frutas, leche y harinas especiales.'],
      ['Kanya puja', 'El octavo o noveno día se invita a nueve niñas, que representan a la Diosa: se les lavan los pies, se les sirve comida y se les dan regalos.']
    ],
    comida: [
      ['Kuttu puri', 'Pan frito de harina de alforfón, permitido en el ayuno.'],
      ['Puri, chana y halwa', 'Pan inflado, garbanzos especiados y pudín de sémola: la comida de la kanya puja.'],
      ['Sabudana vada', 'Croquetas de tapioca y cacahuate.']
    ],
    ropa: 'Las mujeres suelen vestir de rojo, amarillo o naranja. En algunas regiones hay un color distinto para cada uno de los nueve días, y a la Diosa se le ofrece un chal rojo con bordes dorados (chunri).'
  };

  A['ugadi'] = {
    leyenda: { titulo: 'El primer día de la creación', texto: [
      'Según el Brahma Purana, el dios Brahma comenzó a crear el universo en el primer día del mes de Chaitra. Por eso este día es el inicio de un nuevo ciclo: el nombre Ugadi viene de “yuga” (era) y “adi” (comienzo).',
      'En Maharashtra se cuenta que, cuando el príncipe Rama volvió a Ayodhya tras vencer a Ravana, la gente levantó banderas para celebrarlo. Esas banderas son las gudis que hoy se colocan en las ventanas.',
      'Otra historia recuerda al rey Shalivahana, que según la tradición venció a los invasores shakas. La gente de su ciudad levantó gudis de victoria, y desde entonces se cuenta una era, la Shaka, que inicia en este día.'
    ] },
    origen: [
      'Es el Año Nuevo en Karnataka, Andhra Pradesh y Telangana (Ugadi), y en Maharashtra y Goa (Gudi Padwa). El astrónomo Bhaskaracharya, en el siglo XII, ya lo calculaba como el inicio del año.',
      'Una tradición muy querida es el Panchanga Sravanam: un sacerdote lee en público el nuevo almanaque y anuncia cómo serán las lluvias, las cosechas y el año en general.'
    ],
    simbolos: [
      ['La gudi', 'Un bambú con una tela de seda, una olla de cobre boca abajo, hojas de neem y mango y una guirnalda de dulces: es una bandera de victoria y de bienvenida.'],
      ['El pachadi de seis sabores', 'Dulce, amargo, ácido, salado, picante y astringente: la vida trae de todo y hay que recibirlo con equilibrio.'],
      ['Las hojas de mango', 'Se cuelgan en las puertas (toran) para atraer frescura y buena suerte.'],
      ['El neem', 'Su amargor recuerda que también los momentos difíciles nos hacen bien.']
    ],
    rituales: [
      ['Baño de aceite', 'Al amanecer se toma un baño con aceite de sésamo, que purifica y da frescura.'],
      ['Levantar la gudi', 'Se coloca en la ventana o en la entrada, del lado derecho, y se le ofrecen flores.'],
      ['Probar el pachadi', 'Lo primero que se come es la mezcla de seis sabores.'],
      ['Escuchar el año', 'Por la tarde se asiste a la lectura del Panchanga y, en Maharashtra, a los desfiles Shobha Yatra.']
    ],
    comida: [
      ['Ugadi pachadi', 'Flor de neem, jaggery, tamarindo, chile, sal y mango verde mezclados.'],
      ['Puran poli u obbattu', 'Pan plano relleno de lenteja dulce con jaggery.'],
      ['Shrikhand-puri', 'Yogur colado dulce con azafrán, servido con pan inflado.']
    ],
    ropa: 'En Maharashtra las mujeres visten el nauvari, un sari de nueve yardas atado como pantalón, con un aro en la nariz (nath); los hombres usan kurta blanca y turbante naranja (pheta). En el sur se estrenan saris de seda y ropa nueva.'
  };

})(window.Utsava = window.Utsava || {});
(function (U) {
  'use strict';
  var A = U.AMPLIADO = U.AMPLIADO || {};

  A['puthandu'] = {
    leyenda: { titulo: 'El Sol que volvió a salir por el este', texto: [
      'Una leyenda de Kerala cuenta que Ravana, el poderoso rey de Lanka, estaba tan orgulloso que no permitía que el Sol saliera directamente por el este: no quería que su luz entrara en su palacio.',
      'Cuando Rama venció a Ravana, el Sol por fin pudo salir otra vez por el lugar correcto. Ese primer amanecer “en orden” es el que se celebra en Vishu, el año nuevo de Kerala.',
      'En Tamil Nadu, Puthandu se relaciona con el dios Brahma, que habría comenzado la creación ese día. Y en ambas regiones la idea es la misma: lo primero que veas el primer día del año marcará cómo te irá durante todo el año.'
    ] },
    origen: [
      'Es un año nuevo solar: llega cuando el Sol entra en Aries (Mesha), hacia el 14 de abril. Ese mismo día otras regiones celebran su propio año nuevo: Baisakhi en Punjab, Bohag Bihu en Assam y Pohela Boishakh en Bengala. En Sri Lanka también es Año Nuevo, y Tailandia celebra Songkran por el mismo origen.',
      'En Madurai, durante este mes de Chithirai, se celebra durante días la boda de la diosa Meenakshi con Shiva, una de las fiestas más grandes del sur.'
    ],
    simbolos: [
      ['El Vishukkani', 'Una vasija de bronce con arroz, pepino dorado, flores amarillas de konna, frutas, monedas, un espejo y una lámpara. Es “lo primero que se ve” el año nuevo.'],
      ['La flor de konna', 'Racimos amarillos (lluvia de oro) que florecen en abril: representan la prosperidad.'],
      ['El espejo', 'Al mirarte en él ves tu propio rostro junto a la abundancia: también tú eres parte de la riqueza del año.'],
      ['El kolam', 'Dibujo de harina de arroz en la entrada de las casas tamiles para dar la bienvenida al año.']
    ],
    rituales: [
      ['Ver el Kani', 'Antes del amanecer, la mayor de la familia lleva a cada uno con los ojos tapados hasta el Vishukkani para que sea lo primero que vean.'],
      ['Vishukkaineettam', 'Los mayores regalan monedas a los niños y a los empleados, deseándoles un año próspero.'],
      ['Templo y fuegos', 'Se visita el templo de Guruvayur o Sabarimala y, en Kerala, los niños encienden petardos.'],
      ['El gran almuerzo', 'La familia comparte un banquete servido sobre hojas de plátano.']
    ],
    comida: [
      ['Vishu sadya', 'Banquete de muchos platillos con arroz, curris y payasam.'],
      ['Veppampoo rasam', 'Sopa con flores de neem: un poco amarga, para recordar que la vida tiene de todo.'],
      ['Mango pachadi', 'En Tamil Nadu, mango con jaggery, neem y chile: dulce, ácido, amargo y picante a la vez.']
    ],
    ropa: 'En Kerala se usa el kasavu: ropa color crema con borde dorado, en sari para las mujeres y mundu para los hombres. En Tamil Nadu se estrenan saris de seda y veshtis blancos.'
  };

  A['rama-navami'] = {
    leyenda: { titulo: 'El nacimiento del príncipe Rama', texto: [
      'El rey Dasharatha de Ayodhya tenía tres esposas, pero ningún hijo. Desesperado, organizó un gran sacrificio de fuego (yajna) guiado por el sabio Rishyashringa.',
      'De las llamas surgió un ser divino con un cuenco de arroz dulce. El rey lo repartió entre sus esposas: Kaushalya dio a luz a Rama; Kaikeyi, a Bharata; y Sumitra, que recibió dos porciones, a los gemelos Lakshmana y Shatrughna.',
      'Rama nació al mediodía del noveno día de la luna creciente de Chaitra. Era una encarnación del dios Vishnu, venido a la Tierra para vencer al rey Ravana y, sobre todo, para mostrar cómo vivir con rectitud. Por eso se le llama Maryada Purushottam: “el ser humano ideal que respeta los límites”.'
    ] },
    origen: [
      'La historia de Rama se cuenta en el Ramayana del sabio Valmiki, uno de los grandes poemas épicos de la humanidad. En el siglo XVI, el poeta Tulsidas lo volvió a contar en hindi popular en el Ramcharitmanas, y la tradición dice que comenzó a escribirlo precisamente en Rama Navami.',
      'En Ayodhya, la ciudad natal de Rama, se reúnen millones de peregrinos. En Bhadrachalam (Telangana) se celebra ese día la boda de Rama y Sita con gran solemnidad.'
    ],
    simbolos: [
      ['La cuna', 'Al mediodía se mece una pequeña cuna con la imagen del bebé Rama, como si acabara de nacer.'],
      ['El arco', 'El arma de Rama: la fuerza al servicio de la protección de los demás.'],
      ['El nombre “Rama”', 'Muchos devotos lo escriben miles de veces en cuadernos como forma de meditación.'],
      ['Las banderas color azafrán', 'Se colocan en casas y templos como señal de fiesta y devoción.']
    ],
    rituales: [
      ['Nueve días de lectura', 'Durante Chaitra Navratri se lee el Ramayana completo, a veces sin interrupción.'],
      ['El mediodía del nacimiento', 'A las doce se tocan caracolas y campanas, se mece la cuna y se canta.'],
      ['Procesiones', 'Por las calles pasan carros con personas vestidas de Rama, Sita, Lakshmana y Hanuman.'],
      ['Romper el ayuno', 'Muchos ayunan hasta el mediodía y luego comparten la comida ofrecida (prasad).']
    ],
    comida: [
      ['Panakam', 'Agua con jaggery, jengibre, cardamomo y pimienta: refrescante para el calor de abril.'],
      ['Neer mor', 'Suero de leche con especias y hojas de curry.'],
      ['Panjiri', 'Harina de trigo tostada con ghee, azúcar y frutos secos, típica del norte.']
    ],
    ropa: 'Predominan el azafrán y el amarillo. A muchos niños se les viste de Rama, con corona, arco y flechas de juguete.'
  };

  A['hanuman-jayanti'] = {
    leyenda: { titulo: 'El niño que quiso comerse el Sol', texto: [
      'Anjana era una ninfa celestial que, por una maldición, nació en la Tierra con forma de vanara (un pueblo de monos). Rezó con gran devoción y el dios del viento, Vayu, le llevó un regalo divino. Así nació Hanuman, hijo del viento.',
      'Una mañana, el pequeño Hanuman vio el Sol naciente y pensó que era un mango maduro. De un salto voló hacia el cielo para comérselo. El dios Indra, asustado, lo golpeó con su rayo en la mandíbula (hanu). Por eso se llama Hanuman, “el de la mandíbula marcada”.',
      'Vayu se enojó tanto que retiró el aire del mundo. Para calmarlo, los dioses llenaron a Hanuman de dones: fuerza, inteligencia y la capacidad de cambiar de tamaño. Pero como era muy travieso, unos sabios hicieron que olvidara sus poderes hasta que alguien se los recordara.',
      'Años después, cuando nadie sabía cómo cruzar el mar para rescatar a Sita, el sabio oso Jambavan le recordó quién era. Hanuman saltó hasta Lanka, encontró a Sita y le entregó el anillo de Rama. Más tarde llevó volando una montaña entera para salvar a Lakshmana con sus plantas medicinales.'
    ] },
    origen: [
      'En el norte se celebra en la luna llena de Chaitra; en el sur, en otras fechas del año. Muchos templos abren al amanecer porque se cree que Hanuman nació a esa hora.',
      'El Hanuman Chalisa, 40 versos escritos por Tulsidas en el siglo XVI, es una de las oraciones más recitadas de la India. Hanuman es también el patrono de los luchadores tradicionales (pehlwani).'
    ],
    simbolos: [
      ['La maza (gada)', 'La fuerza, usada para proteger y no para dominar.'],
      ['El color naranja', 'Al ver que Sita se ponía sindoor para desearle larga vida a Rama, Hanuman se cubrió todo el cuerpo con él. Por eso sus imágenes son anaranjadas.'],
      ['La montaña', 'Representa el servicio: hacer lo que haga falta por quien amas.'],
      ['Rama y Sita en su pecho', 'Según la historia, abrió su pecho para mostrar que ellos vivían en su corazón.']
    ],
    rituales: [
      ['Al amanecer', 'Se visita el templo para el momento del nacimiento.'],
      ['Sindoor y aceite', 'Se unta la imagen de Hanuman con polvo naranja mezclado con aceite de jazmín.'],
      ['Hanuman Chalisa', 'Se recita una y otra vez, a veces 108 veces seguidas, en grupo.'],
      ['Procesiones y servicio', 'Hay desfiles con banderas naranjas y se reparte comida; algunos alimentan a los monos.']
    ],
    comida: [
      ['Boondi laddoo', 'Bolitas de gotitas fritas de harina de garbanzo en almíbar: el dulce favorito de Hanuman.'],
      ['Garbanzos con jaggery', 'Ofrenda sencilla que da energía, como la de un luchador.']
    ],
    ropa: 'Se usan prendas rojas o naranjas y hilos rojos atados en la muñeca. Los luchadores de las escuelas tradicionales hacen demostraciones de fuerza en su honor.'
  };

  A['akshaya-tritiya'] = {
    leyenda: { titulo: 'El cuenco que nunca se vacía', texto: [
      'Durante su exilio en el bosque, los cinco hermanos Pandava y su esposa Draupadi recibieron del dios Sol un cuenco mágico: el Akshaya Patra, que daba comida sin fin hasta que Draupadi terminara de comer.',
      'Un día llegó el sabio Durvasa, famoso por su mal carácter, con diez mil discípulos hambrientos. Draupadi ya había comido y el cuenco estaba vacío. Desesperada, llamó a Krishna. Él encontró un solo grano de arroz pegado al borde y se lo comió. En ese instante, todos los discípulos se sintieron tan llenos que se fueron sin pedir nada.',
      'Otra historia ocurrió también en este día: Sudama, un amigo de la infancia de Krishna, era muy pobre. Fue a visitarlo con un puñado de arroz aplanado (poha), lo único que tenía. Krishna lo comió con alegría. Al volver, Sudama encontró su choza convertida en una casa llena de todo lo necesario.'
    ] },
    origen: [
      'Se celebra el tercer día (tritiya) de la luna creciente de Vaishakha. “Akshaya” significa “que no se agota”: se cree que todo lo bueno que se haga ese día crecerá sin fin.',
      'Es uno de los pocos días tan favorables que no hace falta consultar a un astrólogo. Ese día comienza la construcción de los carros del Rath Yatra en Puri y, para los jainistas, se recuerda cómo el primer maestro, Rishabhanatha, rompió un ayuno de un año con jugo de caña.'
    ],
    simbolos: [
      ['El Akshaya Patra', 'La abundancia que surge de compartir.'],
      ['El oro', 'Se compra algo de oro porque no pierde su valor, como deberían ser las buenas acciones.'],
      ['El arroz aplanado', 'El regalo humilde de Sudama: lo valioso es el cariño, no el precio.'],
      ['La jarra de agua', 'En pleno verano, regalar agua es uno de los actos más generosos.']
    ],
    rituales: [
      ['Oración a Vishnu y Lakshmi', 'Se les ofrecen flores, arroz entero y dulces.'],
      ['Donaciones de verano', 'Se regalan jarras de barro, abanicos, sombrillas y sandalias para soportar el calor.'],
      ['Nuevos comienzos', 'Se inauguran negocios, se compran casas y se celebran muchas bodas.'],
      ['Libros nuevos', 'En Bengala muchos comerciantes abren ese día su nuevo libro de cuentas.']
    ],
    comida: [
      ['Kheer', 'Arroz con leche y cardamomo, ofrecido a Lakshmi.'],
      ['Poha', 'Arroz aplanado dulce o salado, en recuerdo de Sudama.'],
      ['Bebidas frescas', 'Sattu, panakam y jugos de mango para el calor.']
    ],
    ropa: 'Se estrena ropa y se lucen joyas, en especial de oro. Las novias, porque hay muchas bodas ese día, visten de rojo y dorado.'
  };

  A['narasimha-jayanti'] = {
    leyenda: { titulo: 'El león que salió de la columna', texto: [
      'El rey Hiranyakashipu creía que nadie podía vencerlo. Su don decía que no moriría ni de día ni de noche, ni dentro ni fuera, ni en la tierra ni en el cielo, ni por un hombre ni por un animal, ni con un arma.',
      'Cansado de que su hijo Prahlada siguiera rezando a Vishnu, le gritó: “¿Dónde está tu Dios? ¿Está en esta columna?”. Prahlada respondió con calma: “Está en todas partes”. El rey golpeó la columna con furia.',
      'La columna se partió y de ella salió Narasimha: mitad hombre, mitad león. Era el atardecer, ni de día ni de noche. Llevó al rey al umbral de la puerta, ni dentro ni fuera; lo puso sobre sus rodillas, ni en la tierra ni en el cielo; y lo venció con sus garras, que no eran un arma. Cada condición del don se cumplió.',
      'La furia de Narasimha era tan grande que nadie se atrevía a acercarse. Fue el pequeño Prahlada quien lo calmó cantándole con amor.'
    ] },
    origen: [
      'Se celebra el día 14 de la luna creciente de Vaishakha, al atardecer, la hora en que apareció Narasimha. Es muy importante en el sur de la India.',
      'En Ahobilam (Andhra Pradesh) hay nueve templos de Narasimha entre montañas. En Simhachalam la imagen del dios está cubierta todo el año con pasta de sándalo, y en Mangalagiri se le ofrece panakam: se dice que el dios bebe exactamente la mitad.'
    ],
    simbolos: [
      ['La columna', 'Lo divino puede estar en todas partes, incluso donde menos lo esperamos.'],
      ['El atardecer y el umbral', 'Los “entre medio”: el orgullo busca trampas, pero siempre hay una salida para la justicia.'],
      ['El león-hombre', 'La unión de la fuerza y la inteligencia.'],
      ['Prahlada', 'La valentía tranquila de un niño que no cambia lo que cree por miedo.']
    ],
    rituales: [
      ['Ayuno del día', 'Muchos ayunan desde el amanecer hasta la oración del atardecer.'],
      ['Abhishekam al atardecer', 'Se baña la imagen con leche, agua de coco y miel exactamente a la hora del crepúsculo.'],
      ['Contar la historia', 'Se lee en voz alta el relato de Prahlada para los niños.'],
      ['Compartir', 'Al día siguiente se da comida y ropa a quienes lo necesitan.']
    ],
    comida: [
      ['Panakam', 'Bebida de jaggery y pimienta que, según se dice, calma el fuego de Narasimha.'],
      ['Kosambari', 'Ensalada fresca de lentejas, pepino y coco.']
    ],
    ropa: 'Se usa ropa limpia, a menudo amarilla, el color asociado a Vishnu.'
  };

  A['buddha-purnima'] = {
    leyenda: { titulo: 'El príncipe bajo el árbol', texto: [
      'Siddhartha Gautama era un príncipe que vivía en un palacio lleno de lujos en Kapilavastu. Su padre quería protegerlo de todo sufrimiento. Pero un día, fuera del palacio, vio a un anciano, a un enfermo, a un muerto y a un monje que buscaba la paz.',
      'A los 29 años dejó el palacio para entender por qué sufrimos. Probó ayunos extremos hasta quedar casi sin fuerzas, hasta que aceptó un cuenco de arroz con leche de una joven llamada Sujata y comprendió que el camino estaba en el equilibrio: el camino medio.',
      'Se sentó a meditar bajo un árbol en Bodh Gaya. Mara, el tentador, intentó distraerlo con miedos y deseos. Siddhartha tocó la tierra con la mano, como pidiéndole que fuera testigo, y siguió meditando. En la noche de luna llena de Vaishakha despertó: se convirtió en el Buda, “el que despertó”.',
      'La tradición dice que en esa misma luna llena nació y, ochenta años después, también murió.'
    ] },
    origen: [
      'El budismo nació en la India hace unos 2,500 años. Muchos textos hindúes, como el poema Gita Govinda del siglo XII, cuentan al Buda entre las diez encarnaciones de Vishnu, por lo que hindúes y budistas celebran este día.',
      'El Templo Mahabodhi de Bodh Gaya es Patrimonio de la Humanidad desde 2002. La ONU reconoce esta fecha, llamada Vesak, como día internacional desde 1999.'
    ],
    simbolos: [
      ['El árbol Bodhi', 'Una higuera de hojas en forma de corazón. El árbol actual de Bodh Gaya desciende del original.'],
      ['La rueda del dharma', 'La enseñanza del Buda. Una rueda así aparece en el centro de la bandera de la India.'],
      ['La mano que toca la tierra', 'La firmeza ante las tentaciones.'],
      ['El loto', 'Crece en el lodo y florece limpio: así puede ser la mente.']
    ],
    rituales: [
      ['Visitar templos', 'Se ofrecen flores, velas e incienso ante las imágenes del Buda.'],
      ['Regar el árbol Bodhi', 'Se vierte agua o leche en sus raíces y se cuelgan banderines de colores.'],
      ['Compasión', 'Se evita hacer daño a cualquier ser vivo, se come vegetariano y se ayuda a los necesitados.'],
      ['Meditación', 'Se escuchan enseñanzas y se medita, muchas veces al aire libre bajo la luna llena.']
    ],
    comida: [
      ['Kheer', 'Arroz con leche, en recuerdo del cuenco que ofreció Sujata.'],
      ['Comida vegetariana', 'Se comparte comida sencilla y sin carne.']
    ],
    ropa: 'Se viste de blanco, color de la pureza y la sencillez. Los monjes llevan sus túnicas naranjas, granates o amarillas.'
  };

  A['vat-savitri'] = {
    leyenda: { titulo: 'Savitri contra la muerte', texto: [
      'La princesa Savitri eligió como esposo a Satyavan, un príncipe que vivía pobre en el bosque cuidando a sus padres ciegos. El sabio Narada le advirtió: “Satyavan morirá dentro de un año”. Aun así, ella se casó con él.',
      'El día señalado, Savitri acompañó a su esposo a cortar leña. Satyavan cayó sin vida bajo un árbol baniano, y apareció Yama, el dios de la muerte, para llevarse su alma.',
      'Savitri lo siguió sin descanso. Yama, admirado por su firmeza, le ofreció deseos, siempre que no pidiera la vida de Satyavan. Ella pidió la vista y el reino para sus suegros, hijos para su padre y, al final, cien hijos con Satyavan. Yama aceptó sin pensar, y entonces se dio cuenta: para cumplir el deseo, tenía que devolverle la vida a su esposo.',
      'Savitri no venció a la muerte con fuerza, sino con inteligencia, lealtad y perseverancia.'
    ] },
    origen: [
      'La historia aparece en el Mahabharata, narrada por el sabio Markandeya. En el norte se celebra en la luna nueva de Jyeshtha y en Maharashtra y Gujarat en la luna llena, donde se llama Vat Purnima.',
      'El baniano puede vivir siglos: el Gran Baniano del Jardín Botánico de Calcuta tiene más de 250 años y sus raíces aéreas cubren más de una hectárea y media.'
    ],
    simbolos: [
      ['El árbol baniano', 'Sus raíces bajan de las ramas y se convierten en nuevos troncos: representa una vida larga y una familia unida.'],
      ['El hilo de algodón', 'Al rodear el árbol con él se simboliza un lazo fuerte que protege.'],
      ['Los garbanzos remojados', 'Semillas listas para brotar: la vida que vuelve.'],
      ['La inteligencia de Savitri', 'No una espera pasiva, sino palabras bien pensadas.']
    ],
    rituales: [
      ['Ayuno', 'Las mujeres casadas ayunan pidiendo salud y larga vida para su familia.'],
      ['Reunión bajo el árbol', 'Van en grupo a un baniano con agua, flores, frutas y garbanzos.'],
      ['Las vueltas', 'Rodean el árbol 7 o 108 veces envolviendo su tronco con hilo.'],
      ['Escuchar la historia', 'Una mujer mayor narra la historia de Savitri y después se comparte la comida.']
    ],
    comida: [
      ['Garbanzos negros', 'Remojados o guisados, son la ofrenda principal.'],
      ['Frutas de temporada', 'Mango y yaca, propias del inicio del verano.'],
      ['Puri y dulces caseros', 'Para romper el ayuno.']
    ],
    ropa: 'Las mujeres se visten casi como novias: saris rojos o verdes, pulseras de vidrio, mehndi en las manos y sindoor en el cabello. En Maharashtra se usa el sari nauvari.'
  };

  A['ganga-dussehra'] = {
    leyenda: { titulo: 'Bhagiratha y el descenso del Ganges', texto: [
      'El rey Sagara tenía 60,000 hijos. Cuando el caballo de su gran ceremonia desapareció, sus hijos lo encontraron junto al sabio Kapila, que meditaba. Lo acusaron de ladrón y el sabio, molesto, los convirtió en cenizas con una sola mirada.',
      'Para que sus almas encontraran paz, sus cenizas debían ser tocadas por las aguas del Ganges, que entonces corría solo en el cielo. Generaciones después, el rey Bhagiratha hizo una penitencia tan larga y tan firme que la diosa Ganga aceptó bajar a la Tierra.',
      'Pero la fuerza de su caída habría destruido el mundo. Bhagiratha pidió ayuda a Shiva, que recibió a Ganga en su cabello enredado y la dejó salir poco a poco, en arroyos suaves. Ganga siguió el carro de Bhagiratha hasta el mar y liberó a sus antepasados.',
      'Hasta hoy, en la India se le llama “esfuerzo de Bhagiratha” a un trabajo enorme que parece imposible.'
    ] },
    origen: [
      'Se celebra el décimo día de la luna creciente de Jyeshtha. “Dussehra” significa aquí “que quita diez”: se cree que el baño en el Ganges limpia diez errores, tres del cuerpo, cuatro de la palabra y tres de la mente.',
      'El Ganges recorre unos 2,500 kilómetros desde un glaciar del Himalaya hasta el golfo de Bengala, y de él dependen cientos de millones de personas. Hoy la fiesta también impulsa campañas para limpiarlo.'
    ],
    simbolos: [
      ['El agua', 'Purifica y da vida.'],
      ['El cabello de Shiva', 'Contener una fuerza enorme para que haga bien y no daño.'],
      ['El número diez', 'Se ofrecen diez flores, diez frutas o diez lámparas.'],
      ['La lámpara flotante', 'Un pequeño barco de hojas con una llama: un deseo que se entrega al río.']
    ],
    rituales: [
      ['Baño en el río', 'Desde la madrugada, miles de personas se sumergen en Haridwar, Rishikesh y Varanasi.'],
      ['Deepdaan', 'Al atardecer se sueltan en el agua barquitos de hojas con flores y una lámpara encendida.'],
      ['Ganga Aarti', 'Los sacerdotes agitan grandes lámparas de varios pisos entre campanas y cantos.'],
      ['Diez regalos', 'Se donan diez objetos o alimentos a personas necesitadas.']
    ],
    comida: [
      ['Sattu', 'Bebida fría de harina de garbanzo tostado, perfecta para el calor de junio.'],
      ['Mangos y sandías', 'Frutas de temporada que también se ofrecen al río.']
    ],
    ropa: 'Por el calor, se usa ropa ligera de algodón, blanca o de colores claros. Muchos devotos llevan un pequeño recipiente para guardar agua del Ganges.'
  };

  A['nirjala-ekadashi'] = {
    leyenda: { titulo: 'Bhima, el que no podía ayunar', texto: [
      'De los cinco hermanos Pandava, Bhima era el más fuerte y también el que más comía. Sus hermanos, su madre y Draupadi guardaban el ayuno de todos los Ekadashi, veinticuatro al año, pero él simplemente no podía.',
      'Preocupado, fue a ver al sabio Vyasa: “No puedo pasar un día sin comer. ¿Perderé todos los méritos?”. Vyasa le respondió: “Hay una solución. Guarda un solo Ekadashi en el mes de Jyeshtha, pero sin comer y sin beber ni una gota de agua. Valdrá como los veinticuatro juntos”.',
      'Bhima aceptó el reto, en el mes más caluroso del año. Por eso este día también se llama Bhimseni Ekadashi o Pandava Ekadashi: demuestra que hasta el más débil para algo puede lograrlo si se lo propone una vez con todo el corazón.'
    ] },
    origen: [
      'Ekadashi es el día once de cada quincena lunar, dos veces al mes, y está dedicado a Vishnu. Según el Padma Purana, Ekadashi era una diosa que surgió de Vishnu para vencer al demonio Mura.',
      'Nirjala significa “sin agua”. Cae entre mayo y junio, con temperaturas que pueden pasar de 45 °C, por eso se considera el más difícil. Los niños, los ancianos y las personas enfermas no deben hacerlo.'
    ],
    simbolos: [
      ['El agua', 'Lo que uno no toma ese día, se regala a otros.'],
      ['El tulsi', 'La planta de albahaca sagrada, preferida de Vishnu.'],
      ['El número once', 'Las diez capacidades del cuerpo y la mente, más la voluntad que las dirige.'],
      ['Bhima', 'La fuerza de voluntad, más importante que la fuerza física.']
    ],
    rituales: [
      ['Promesa al amanecer', 'Se hace el sankalpa: la intención de ayunar con un propósito.'],
      ['Ayuno total', 'No se come ni se bebe hasta el amanecer del día siguiente.'],
      ['Oración a Vishnu', 'Con hojas de tulsi y flores amarillas, repitiendo su mantra.'],
      ['Regalar agua', 'En las calles se ponen puestos que regalan agua fresca y bebidas a quien pasa, y se donan jarras, abanicos y sombrillas.']
    ],
    comida: [
      ['Nada ese día', 'El ayuno es total.'],
      ['Parana', 'Al día siguiente, a la hora indicada, se rompe el ayuno con agua y después con una comida sencilla.']
    ],
    ropa: 'Se prefiere el amarillo, color de Vishnu, y ropa ligera de algodón por el calor.'
  };

  A['rath-yatra'] = {
    leyenda: { titulo: 'El carpintero misterioso', texto: [
      'El rey Indradyumna quería un templo para Vishnu. Una noche soñó que debía buscar un tronco sagrado que flotaba en el mar. Lo encontró, pero nadie sabía cómo tallarlo.',
      'Apareció un viejo carpintero que prometió tallar las imágenes, con una condición: trabajaría 21 días encerrado y nadie podría abrir la puerta. Pasaron los días y del cuarto no salía ningún ruido. La reina, preocupada, convenció al rey de abrir antes de tiempo.',
      'El carpintero había desaparecido: era Vishwakarma, el arquitecto de los dioses. Las tres imágenes, Jagannath, su hermano Balabhadra y su hermana Subhadra, habían quedado sin terminar, sin manos ni pies. Una voz divina dijo que debían adorarse así. Por eso Jagannath tiene esos enormes ojos redondos.',
      'Cada año, Jagannath sale de su templo con sus hermanos para visitar el templo de su tía, Gundicha, a unos 3 kilómetros. La diosa Lakshmi, su esposa, se queda en casa y se enoja por no haber sido invitada.'
    ] },
    origen: [
      'El templo de Jagannath en Puri (Odisha) es del siglo XII. Cada año se construyen tres carros nuevos de madera: el de Jagannath, Nandighosha, tiene 16 ruedas y unos 13 metros de altura.',
      'La palabra inglesa “juggernaut”, que significa “fuerza imparable”, viene de Jagannath. Desde 1967 la fiesta se celebra también en más de cien ciudades del mundo.'
    ],
    simbolos: [
      ['Los tres carros', 'Cada uno con sus colores: rojo y amarillo para Jagannath, rojo y verde para Balabhadra, rojo y negro para Subhadra.'],
      ['Los ojos redondos', 'Un Dios que lo ve todo y que nunca cierra los ojos.'],
      ['Las cuerdas', 'Cualquier persona puede jalarlas, sin importar su origen, casta o religión.'],
      ['La escoba de oro', 'El rey de Puri barre los carros: incluso el rey es un servidor.']
    ],
    rituales: [
      ['Pahandi', 'Las enormes imágenes se llevan a los carros meciéndolas al ritmo de gongs y címbalos.'],
      ['Chhera Pahanra', 'El rey barre el suelo de los carros con una escoba de mango dorado.'],
      ['Jalar los carros', 'Miles de personas tiran de las gruesas cuerdas por la avenida principal.'],
      ['El regreso', 'Tras una semana en Gundicha, los dioses vuelven en el Bahuda Yatra y se visten de oro.']
    ],
    comida: [
      ['Mahaprasad', 'La cocina del templo, una de las más grandes del mundo, cocina en ollas de barro apiladas sobre leña, y la de arriba se cuece primero.'],
      ['Poda pitha', 'Pastel horneado de arroz, coco y jaggery, el dulce favorito de Jagannath.']
    ],
    ropa: 'Los devotos visten sencillo: los hombres dhoti y las mujeres saris de algodón de Odisha. Hay grupos que bailan y cantan durante todo el recorrido.'
  };

})(window.Utsava = window.Utsava || {});
(function (U) {
  'use strict';
  var A = U.AMPLIADO = U.AMPLIADO || {};

  A['devshayani-ekadashi'] = {
    leyenda: { titulo: 'Pundalik y el dios que espera sobre un ladrillo', texto: [
      'Pundalik era un joven que había descuidado a sus padres ancianos, hasta que un día entendió su error y decidió dedicarse por completo a cuidarlos.',
      'Un día, mientras le daba masaje en los pies a su padre, Vishnu en persona llegó a su puerta. Pundalik no quiso dejar su tarea a medias. Le lanzó un ladrillo (vit) y le dijo con respeto: “Por favor, espérame de pie sobre este ladrillo; primero termino de servir a mis padres”.',
      'Vishnu, conmovido por esa devoción, se quedó esperando con las manos en la cintura. Así nació Vitthal, “el que está sobre el ladrillo”, cuyo templo está en Pandharpur. Hasta hoy se le representa de pie, esperando con paciencia a sus devotos.',
      'Además, en este Ekadashi Vishnu se acuesta a dormir sobre la serpiente Shesha en el océano de leche. Dormirá cuatro meses, el Chaturmas, hasta Prabodhini Ekadashi.'
    ] },
    origen: [
      'En Maharashtra se llama Ashadhi Ekadashi y es el final de la Wari, una peregrinación de más de 800 años. Cientos de miles de peregrinos, los warkaris, caminan unos 250 kilómetros durante unas tres semanas desde Alandi y Dehu hasta Pandharpur.',
      'Llevan en palanquines las sandalias de plata de dos santos poetas, Dnyaneshwar y Tukaram, cantando sus poemas (abhangas) todo el camino. Los pueblos del recorrido los reciben con comida y agua.'
    ],
    simbolos: [
      ['El ladrillo', 'Servir a los padres puede valer más que cualquier ritual.'],
      ['Las manos en la cintura', 'Un Dios que espera con paciencia, sin prisa.'],
      ['La serpiente Shesha', 'El descanso de Vishnu: hasta el universo necesita una pausa.'],
      ['Las sandalias de los santos', 'Se lleva el ejemplo de los maestros, no su cuerpo.']
    ],
    rituales: [
      ['La caminata', 'Los warkaris caminan en grupos (dindis), cantando y tocando címbalos.'],
      ['El ringan', 'En campo abierto, un caballo sagrado corre en círculo entre los peregrinos: es uno de los momentos más emocionantes.'],
      ['Darshan', 'El día de Ekadashi, los peregrinos hacen fila durante horas para ver a Vitthal.'],
      ['Promesa de Chaturmas', 'Muchas personas renuncian a algún alimento o hábito durante los cuatro meses de “sueño” de Vishnu.']
    ],
    comida: [
      ['Sabudana khichdi', 'Tapioca con cacahuate, comida típica de ayuno.'],
      ['Rajgira y frutas', 'Dulces de amaranto, plátanos y otras frutas.']
    ],
    ropa: 'Los warkaris visten de blanco, con gorra blanca, un collar de cuentas de tulsi y banderas color azafrán. Muchas mujeres llevan sobre la cabeza una maceta con una planta de tulsi.'
  };

  A['guru-purnima'] = {
    leyenda: { titulo: 'Vyasa, el que ordenó el saber', texto: [
      'Vyasa nació en una isla del río Yamuna, hijo del sabio Parashara y de Satyavati, la hija de un pescador. Desde niño mostró una inteligencia asombrosa.',
      'En su época, los Vedas, los textos sagrados más antiguos, eran un enorme conjunto difícil de aprender. Vyasa los dividió en cuatro partes para que fueran más fáciles de estudiar. Por eso se llama Veda Vyasa, “el que organizó los Vedas”.',
      'Después compuso el Mahabharata, el poema más largo del mundo. Le pidió a Ganesha que lo escribiera. Ganesha aceptó, con una condición: Vyasa no podía dejar de dictar. Vyasa puso la suya: Ganesha debía entender cada verso antes de escribirlo. Así, cuando Vyasa necesitaba tiempo para pensar, dictaba un verso muy complicado.',
      'Guru Purnima es el cumpleaños de Vyasa, el primer maestro. Para los budistas, en esta misma luna llena el Buda dio su primera enseñanza en Sarnath.'
    ] },
    origen: [
      'Se celebra en la luna llena de Ashadha, al inicio de las lluvias. Antiguamente los monjes dejaban de viajar durante la temporada de lluvias y se quedaban en un lugar, y los alumnos aprovechaban para estudiar con ellos.',
      'Hoy es el día de agradecer a los maestros. En Nepal es el Día del Maestro en las escuelas, y en la música clásica india los alumnos honran a sus maestros.'
    ],
    simbolos: [
      ['La luna llena', 'Ilumina la noche con luz prestada del Sol, como el maestro comparte una sabiduría que también recibió.'],
      ['Las sandalias (paduka)', 'Se honran las sandalias del maestro: el camino que recorrió y que nos enseña.'],
      ['La lámpara', 'Guru significa “el que quita la oscuridad”.'],
      ['Los libros', 'El conocimiento que pasa de generación en generación.']
    ],
    rituales: [
      ['Pada puja', 'Los alumnos lavan simbólicamente los pies de su maestro y le ofrecen flores.'],
      ['Guru dakshina', 'Se entrega un regalo de agradecimiento al maestro.'],
      ['Estudio y lectura', 'Se leen textos de Vyasa o de los propios maestros.'],
      ['Agradecer en la escuela', 'Los estudiantes preparan tarjetas, canciones y pequeños homenajes para sus profesores.']
    ],
    comida: [
      ['Kheer', 'Arroz con leche ofrecido a los maestros y compartido.'],
      ['Frutas y dulces', 'Se ofrecen como agradecimiento y se reparten como prasad.']
    ],
    ropa: 'Se usa ropa sencilla y limpia, blanca o amarilla. En las ceremonias de música, maestro y alumnos suelen vestir de forma tradicional.'
  };

  A['hariyali-teej'] = {
    leyenda: { titulo: 'Las 108 vidas de Parvati', texto: [
      'Parvati amaba a Shiva desde siempre, pero él era un asceta sumido en la meditación, sin interés por el matrimonio.',
      'Según la tradición, Parvati nació 107 veces y en todas lo esperó con paciencia y devoción. En su vida número 108 hizo una penitencia tan sincera, en medio de las lluvias, que por fin Shiva la reconoció como su compañera.',
      'Hariyali Teej celebra ese reencuentro. Por eso las mujeres rezan por un matrimonio lleno de amor, y las solteras piden encontrar una pareja con la que se entiendan como Shiva y Parvati.'
    ] },
    origen: [
      'Se celebra el tercer día de la luna creciente de Shravana, en plena temporada de lluvias, cuando todo se vuelve verde: hariyali significa “verdor”.',
      'Es muy importante en Rajasthan, donde la lluvia se espera con ansias. En Jaipur una procesión saca a la diosa Teej Mata del Palacio de la Ciudad, con elefantes y música.'
    ],
    simbolos: [
      ['El verde', 'La vida que renace con la lluvia.'],
      ['Los columpios', 'Se cuelgan de los árboles y se adornan con flores: la alegría de la temporada.'],
      ['El insecto teej', 'Un pequeño ácaro rojo aterciopelado que aparece con las lluvias y da nombre a la fiesta en Rajasthan.'],
      ['La mehndi', 'Se dice que cuanto más oscuro queda el dibujo de henna, más amor hay en el matrimonio.']
    ],
    rituales: [
      ['Sindhara', 'Los padres envían a sus hijas casadas regalos: ropa, pulseras, henna y dulces.'],
      ['Henna', 'La víspera, las mujeres se dibujan las manos con mehndi.'],
      ['Columpios y cantos', 'En grupo se columpian y cantan canciones de lluvia.'],
      ['Oración', 'Se reza a Shiva y Parvati, y muchas mujeres ayunan.']
    ],
    comida: [
      ['Ghevar', 'Disco crujiente de masa frita en forma de panal, bañado en almíbar y a veces cubierto de crema.'],
      ['Kheer y malpua', 'Postres de leche y panqueques dulces para compartir.']
    ],
    ropa: 'Las mujeres usan saris y lehengas verdes o con estampado leheriya, un teñido de Rajasthan en forma de olas, además de pulseras verdes de vidrio.'
  };

  A['nag-panchami'] = {
    leyenda: { titulo: 'Krishna y la serpiente Kaliya', texto: [
      'En el río Yamuna vivía Kaliya, una serpiente de muchas cabezas cuyo veneno había contaminado el agua. Las vacas y los pastores que bebían de ella enfermaban.',
      'Un día, jugando con sus amigos, Krishna, todavía niño, saltó al río. Kaliya lo atrapó entre sus anillos, pero Krishna se liberó, subió sobre sus cabezas y empezó a bailar sobre ellas hasta dejarla sin fuerzas.',
      'Las esposas de Kaliya suplicaron por su vida. Krishna lo perdonó, con una condición: debía irse al océano y dejar el río limpio para todos. Desde entonces se dice que las serpientes merecen respeto, pero también deben convivir en paz con los humanos.',
      'Una historia popular cuenta que un campesino mató sin querer a unas crías de serpiente al arar. La madre quiso vengarse, pero la hija del campesino le ofreció leche y le pidió perdón. Por eso este día no se ara la tierra.'
    ] },
    origen: [
      'Se celebra el quinto día de la luna creciente de Shravana, en la temporada de lluvias, cuando las serpientes salen de sus madrigueras inundadas. Al protegerlas se protege también la cosecha, porque cazan ratones.',
      'En Kerala hay bosques sagrados (sarpa kavu) dedicados a las serpientes que han conservado plantas y animales durante siglos. En Mannarasala hay más de 30,000 imágenes de serpientes.'
    ],
    simbolos: [
      ['La serpiente', 'Cambia de piel: representa la renovación y el ciclo de la vida.'],
      ['Shesha', 'La serpiente sobre la que descansa Vishnu, que sostiene el mundo.'],
      ['El hormiguero', 'Casa de las serpientes, donde se dejan las ofrendas.'],
      ['El dibujo en la pared', 'Se pintan serpientes con cúrcuma o sándalo para proteger la casa.']
    ],
    rituales: [
      ['Pintar serpientes', 'En las paredes o en la entrada se dibujan serpientes con pasta de colores.'],
      ['Ofrendas en piedra', 'Se ofrecen leche, flores y cúrcuma a imágenes de piedra o barro de las serpientes.'],
      ['No dañar la tierra', 'Ese día no se ara, no se cava y muchas familias no usan cuchillos.'],
      ['Cuidar a las serpientes reales', 'Hoy se pide no dar leche a las serpientes vivas, porque les hace daño, y se promueve protegerlas en su hábitat.']
    ],
    comida: [
      ['Patoli', 'En Maharashtra y Goa, masa de arroz rellena de coco y jaggery, cocida al vapor en hojas de cúrcuma.'],
      ['Kheer', 'Arroz con leche ofrecido en el altar.']
    ],
    ropa: 'Las mujeres estrenan pulseras verdes y saris de colores. En muchos pueblos las niñas se columpian y cantan canciones de la temporada.'
  };

  A['raksha-bandhan'] = {
    leyenda: { titulo: 'Draupadi y el dedo de Krishna', texto: [
      'En una ocasión, Krishna se cortó el dedo con su disco, el Sudarshana Chakra, y empezó a sangrar. Mientras los demás buscaban una venda, Draupadi rasgó sin dudar un trozo de su sari y le envolvió el dedo.',
      'Krishna, conmovido, le prometió: “Te protegeré siempre que me necesites”. Años después, en la corte de los Kaurava, intentaron humillar a Draupadi quitándole el sari frente a todos. Ella llamó a Krishna, y el sari se volvió infinito: por más que tiraban, nunca terminaba.',
      'Otra historia cuenta que la diosa Lakshmi ató un hilo en la muñeca del rey Bali y, a cambio, le pidió que dejara volver a su esposo Vishnu. Y una historia popular dice que la reina Karnavati envió un rakhi al emperador mogol Humayun para pedirle protección, aunque los historiadores dudan de que haya ocurrido.'
    ] },
    origen: [
      'Se celebra en la luna llena de Shravana. En la costa de Maharashtra se llama Narali Purnima: los pescadores ofrecen cocos al mar para pedir un buen inicio de temporada. En el sur, ese mismo día los brahmanes cambian su cordón sagrado (Avani Avittam).',
      'En 1905, cuando los británicos dividieron Bengala, el poeta Rabindranath Tagore animó a hindúes y musulmanes a atarse rakhis entre sí como señal de unidad.'
    ],
    simbolos: [
      ['El rakhi', 'Un hilo sencillo que vale como una promesa: protección y cariño.'],
      ['El tilak', 'La marca roja en la frente: bendición y respeto.'],
      ['El arroz entero', 'Representa lo que no se rompe.'],
      ['El dulce', 'Que la relación sea siempre dulce.']
    ],
    rituales: [
      ['Preparar el thali', 'En una bandeja se ponen el rakhi, polvo rojo, arroz, una lamparita y dulces.'],
      ['Aarti y tilak', 'La hermana mueve la lámpara frente a su hermano y le pone la marca en la frente.'],
      ['Atar el rakhi', 'Lo ata en la muñeca derecha mientras pide por su bienestar.'],
      ['La promesa y el regalo', 'El hermano promete cuidarla y le da un regalo. Hoy también se atan rakhis entre hermanas, a amigos, a soldados e incluso a los árboles.']
    ],
    comida: [
      ['Kaju katli', 'Rombos de pasta de anacardo con lámina de plata comestible.'],
      ['Ghevar y laddoos', 'Dulces tradicionales de la temporada de lluvias.'],
      ['Narali bhat', 'Arroz dulce de coco en la costa de Maharashtra.']
    ],
    ropa: 'Las familias se ponen ropa tradicional nueva: kurtas para los hombres y salwar kameez o lehengas para las mujeres.'
  };

  A['janmashtami'] = {
    leyenda: { titulo: 'El bebé que cruzó el río en la tormenta', texto: [
      'Kamsa, el tirano de Mathura, escuchó una profecía: el octavo hijo de su hermana Devaki lo vencería. Encerró a Devaki y a su esposo Vasudeva en un calabozo y fue eliminando a cada hijo que nacía.',
      'A medianoche, en plena tormenta, nació el octavo: Krishna. En ese momento los guardias cayeron dormidos, las cadenas se abrieron y las puertas también. Vasudeva puso al bebé en una canasta sobre su cabeza y salió hacia el río Yamuna.',
      'El río estaba desbordado, pero cuando el pie del bebé tocó el agua, ésta bajó para dejarlos pasar. La serpiente Shesha abrió sus cabezas como un paraguas para protegerlos de la lluvia. En la aldea de Gokul, Vasudeva cambió a Krishna por la hija recién nacida de Yashoda y Nanda.',
      'Así Krishna creció como pastor en Gokul y Vrindavan, famoso por robar mantequilla, tocar la flauta y jugar con las pastoras. Ya adulto, volvió a Mathura y liberó a su pueblo de Kamsa.'
    ] },
    origen: [
      'Se celebra el octavo día (ashtami) de la luna menguante de Bhadrapada, a medianoche. Es la gran fiesta de Mathura y Vrindavan, donde vivió Krishna, y allí dura varios días con representaciones teatrales (raslila).',
      'En Mumbai y Maharashtra, al día siguiente se juega Dahi Handi: equipos de jóvenes forman pirámides humanas de varios pisos para romper una olla de yogur colgada muy alto, como hacía Krishna para robar mantequilla.'
    ],
    simbolos: [
      ['La flauta', 'La música que atrae a todos los seres: el llamado del amor divino.'],
      ['La pluma de pavo real', 'La belleza y la alegría; Krishna siempre la lleva en la corona.'],
      ['La mantequilla', 'Lo más puro que hay dentro de cada uno, lo que Krishna “roba” del corazón.'],
      ['Las huellas pequeñas', 'Se dibujan pasitos de bebé desde la puerta hasta el altar: Krishna entra a la casa.']
    ],
    rituales: [
      ['Ayuno', 'Muchos ayunan hasta la medianoche.'],
      ['Decorar la cuna', 'Se adornan cunitas y escenas de la vida de Krishna (jhankis).'],
      ['La medianoche', 'Suenan caracolas y campanas; se baña al bebé Krishna con leche y miel, se le pone ropa nueva y se mece su cuna.'],
      ['Dahi Handi', 'Al día siguiente, los “govindas” forman pirámides humanas para romper la olla.']
    ],
    comida: [
      ['Makhan mishri', 'Mantequilla fresca con azúcar cristalizada, la favorita de Krishna.'],
      ['Panjiri', 'Polvo dulce de cilantro o trigo tostado con ghee.'],
      ['Chappan bhog', 'En los templos se ofrecen 56 platillos distintos.']
    ],
    ropa: 'A los niños se les viste de Krishna, con dhoti amarillo, corona con pluma de pavo real y una flauta, y a las niñas de Radha, con falda larga y velo.'
  };

  A['hartalika-teej'] = {
    leyenda: { titulo: 'La amiga que escondió a Parvati', texto: [
      'El rey de las montañas, Himavan, padre de Parvati, prometió casarla con el dios Vishnu. Pero Parvati solo amaba a Shiva y se puso muy triste.',
      'Su mejor amiga tuvo una idea: se la llevó a escondidas a lo más profundo del bosque. De ahí viene el nombre: “harat” (llevarse) y “aalika” (amiga).',
      'En el bosque, Parvati hizo un linga de arena junto a un río y ayunó sin comer ni beber, rezando día y noche. En el tercer día de la luna creciente de Bhadrapada, Shiva apareció y aceptó casarse con ella. Su padre, al saberlo, también aceptó la boda.'
    ] },
    origen: [
      'Se celebra en el norte y centro de la India y, con muchísima fuerza, en Nepal, donde es feriado nacional. En Katmandú, miles de mujeres vestidas de rojo bailan y cantan en el templo de Pashupatinath.',
      'Las canciones de Teej en Nepal hablan del amor, pero también de la vida de las mujeres, sus dificultades y sus sueños, y a veces critican las injusticias sociales.'
    ],
    simbolos: [
      ['La amiga', 'La amistad verdadera que ayuda a cumplir lo que uno elige.'],
      ['Las figuras de arena', 'Shiva y Parvati hechos con barro o arena, que luego vuelven al agua.'],
      ['El rojo', 'El amor, la energía y la buena fortuna.'],
      ['La vigilia', 'Quedarse despierta como Parvati en el bosque.']
    ],
    rituales: [
      ['Dar khane', 'En Nepal, la noche anterior las mujeres se reúnen a comer un gran banquete y a bailar.'],
      ['Ayuno sin agua', 'Al día siguiente muchas mujeres no comen ni beben.'],
      ['Figuras de barro', 'Se modelan Shiva, Parvati y Ganesha y se les reza.'],
      ['Toda la noche', 'Se escucha la historia de Hartalika, se canta y, a la mañana siguiente, se sumergen las figuras en el agua.']
    ],
    comida: [
      ['Dar', 'Banquete nepalí de la víspera, con dulces, kheer y panes fritos.'],
      ['Frutas', 'Para romper el ayuno al día siguiente.']
    ],
    ropa: 'El rojo domina: saris rojos, pulseras, sindoor, henna y, en Nepal, el pote, un collar de cuentas verdes.'
  };

  A['ganesh-chaturthi'] = {
    leyenda: { titulo: 'El niño guardián con cabeza de elefante', texto: [
      'Un día, mientras se bañaba, la diosa Parvati formó un niño con pasta de cúrcuma, le dio vida y le pidió que cuidara la puerta: nadie podía entrar.',
      'Llegó Shiva, el esposo de Parvati, que no conocía al niño. El pequeño le cerró el paso con valentía. Shiva, enfurecido, le cortó la cabeza. Cuando Parvati vio lo sucedido, su dolor y su enojo fueron tan grandes que el universo entero tembló.',
      'Para remediarlo, Shiva mandó traer la cabeza del primer ser que encontraran mirando al norte: era un elefante. Le puso esa cabeza al niño, le devolvió la vida y lo nombró jefe de sus seguidores (ganas): Ganapati. Además decretó que sería el primer dios en ser adorado antes de cualquier ceremonia.',
      'Esa noche, se dice, la Luna se burló de Ganesha cuando se cayó de su ratón. Él la maldijo, y por eso en Ganesh Chaturthi no se debe mirar a la Luna.'
    ] },
    origen: [
      'Ganesha se adoraba en las casas desde hace siglos. En 1893, el líder Lokmanya Tilak convirtió la fiesta en una celebración pública en las calles de Pune y Mumbai, para unir a la gente contra el dominio británico.',
      'Hoy hay estatuas gigantes en barrios enteros. Como las imágenes de yeso contaminan el agua, cada vez más familias eligen figuras de barro natural que se disuelven sin dañar ríos ni mares.'
    ],
    simbolos: [
      ['Las orejas grandes', 'Escuchar más y hablar menos.'],
      ['El colmillo roto', 'Lo usó como pluma para escribir el Mahabharata: sacrificar algo para lograr una meta.'],
      ['El ratón', 'Su vehículo: los deseos pequeños e inquietos, bajo control.'],
      ['El modak', 'El dulce favorito de Ganesha: la recompensa del esfuerzo.']
    ],
    rituales: [
      ['Traer a Ganesha a casa', 'Se lleva la figura entre tambores gritando “¡Ganpati Bappa Morya!”.'],
      ['Darle vida', 'Un sacerdote recita mantras para invitar a Ganesha a habitar la figura.'],
      ['Aarti diaria', 'Mañana y noche la familia canta y mueve lámparas ante él.'],
      ['Despedida', 'Después de 1.5, 3, 5, 7 o 10 días, se le lleva a sumergir en el agua.']
    ],
    comida: [
      ['Ukadiche modak', 'Bolitas de masa de arroz rellenas de coco y jaggery, cocidas al vapor. Se ofrecen 21.'],
      ['Karanji', 'Empanadillas dulces de coco.'],
      ['Laddoos', 'Bolitas de harina de garbanzo o coco.']
    ],
    ropa: 'En Maharashtra las mujeres visten el sari nauvari y los hombres kurta con turbante naranja. Los grupos de tambores (dhol-tasha) usan kurtas blancas a juego.'
  };

  A['onam'] = {
    leyenda: { titulo: 'El rey generoso y los tres pasos', texto: [
      'Hace mucho tiempo, Kerala era gobernada por Mahabali, un rey asura bueno y generoso. En su reino nadie mentía, nadie robaba y todos eran tratados como iguales. Su pueblo lo adoraba.',
      'Los dioses se preocuparon: Mahabali se estaba volviendo más querido que ellos. Vishnu bajó a la Tierra como Vamana, un sacerdote enano, y le pidió al rey un regalo: tanta tierra como pudiera cubrir con tres pasos.',
      'Mahabali aceptó, aunque su maestro le advirtió que era una trampa. Entonces Vamana creció hasta el cielo: con un paso cubrió la Tierra y con el segundo los cielos. Ya no quedaba espacio para el tercero. Mahabali, fiel a su palabra, inclinó la cabeza y le ofreció ponerlo ahí.',
      'Vamana lo envió al mundo subterráneo, pero, admirado por su honestidad, le concedió un deseo: visitar a su pueblo una vez al año. Onam es esa visita, y Kerala se arregla como nunca para recibirlo.'
    ] },
    origen: [
      'Onam es la fiesta de la cosecha y el mayor festival de Kerala, en el mes de Chingam (agosto-septiembre), el primero del calendario malayalam. Dura diez días, de Atham a Thiruvonam.',
      'Textos tamiles de hace unos 2,000 años ya mencionan una fiesta de Onam. Hoy la celebran personas de todas las religiones en Kerala.'
    ],
    simbolos: [
      ['El pookalam', 'Alfombra de flores frente a la casa que crece cada día durante los diez días.'],
      ['El paraguas de hoja de palma', 'Mahabali siempre se representa con él, una corona y una gran sonrisa.'],
      ['El Onathappan', 'Pirámides de barro que representan a Vamana y Mahabali.'],
      ['La lámpara nilavilakku', 'Lámpara alta de bronce que se enciende en todas las ceremonias.']
    ],
    rituales: [
      ['Pookalam', 'Desde Atham se arma la alfombra de flores con una nueva capa cada día.'],
      ['Regatas de barcos-serpiente', 'En los ríos compiten largas canoas (Vallam Kali) con más de cien remeros que reman al ritmo de canciones.'],
      ['Pulikali', 'En Thrissur, hombres pintados como tigres bailan por las calles.'],
      ['Thiruvonam', 'El día principal, toda la familia se reúne a comer el sadya.']
    ],
    comida: [
      ['Onam sadya', 'Banquete de más de 20 platillos servidos sobre una hoja de plátano y comidos con la mano.'],
      ['Avial y olan', 'Verduras con coco y yogur, y calabaza con leche de coco.'],
      ['Payasam', 'Postres de leche o jaggery, como el ada pradhaman.']
    ],
    ropa: 'Se usa el kasavu: sari color crema con borde dorado para las mujeres y mundu, una tela blanca con borde dorado a la cintura, para los hombres.'
  };

  A['anant-chaturdashi'] = {
    leyenda: { titulo: 'Sushila y el hilo de catorce nudos', texto: [
      'Sushila era una mujer devota que ataba a su brazo un hilo con catorce nudos dedicado a Vishnu como Ananta, “el infinito”. Desde entonces, su casa prosperó.',
      'Su esposo, el sabio Kaundinya, pensó que era un amuleto supersticioso y lo arrojó al fuego. Poco después perdieron todo. Arrepentido, Kaundinya salió a buscar a Ananta por los bosques, preguntando a árboles, vacas y ríos.',
      'Agotado, se desmayó. Un anciano lo ayudó y le reveló quién era: el mismo Vishnu. Le enseñó que su error había sido el orgullo, y Kaundinya guardó el voto durante catorce años con humildad.',
      'Este día también es la despedida de Ganesha, al final de los diez días de Ganesh Chaturthi.'
    ] },
    origen: [
      'Se celebra el día 14 (chaturdashi) de la luna creciente de Bhadrapada. En Mumbai, la gran estatua de Lalbaugcha Raja tarda más de 20 horas en recorrer las calles hasta el mar.',
      'Para los jainistas digambara es el último día de su fiesta de diez virtudes (Das Lakshana Parva), un momento de perdón y reflexión.'
    ],
    simbolos: [
      ['El hilo de catorce nudos', 'Los catorce mundos de la cosmología hindú, protegidos por Vishnu.'],
      ['El agua', 'La figura de barro vuelve al agua: todo lo que nace regresa a su origen.'],
      ['La serpiente Ananta', 'Lo infinito, sin principio ni fin.'],
      ['La procesión', 'La comunidad entera acompaña a Ganesha.']
    ],
    rituales: [
      ['Atar el Anant', 'Tras rezar a Vishnu, los hombres atan el hilo en el brazo derecho y las mujeres en el izquierdo.'],
      ['Última aarti', 'Las familias hacen la última oración ante Ganesha en casa.'],
      ['Procesión de despedida', 'Con tambores, polvos de colores y baile, se lleva a Ganesha al mar, a un río o a un estanque.'],
      ['Visarjan', 'Se sumerge la figura gritando que vuelva pronto el año próximo.']
    ],
    comida: [
      ['Modak', 'Los últimos modaks se ofrecen y se reparten.'],
      ['Puran poli', 'Pan dulce relleno de lenteja y jaggery.']
    ],
    ropa: 'Muchos visten kurtas blancas y turbantes naranjas, sobre todo los grupos de tambores. Al final del día, la ropa suele estar llena de polvo de colores.'
  };

})(window.Utsava = window.Utsava || {});
(function (U) {
  'use strict';
  var A = U.AMPLIADO = U.AMPLIADO || {};

  A['pitru-paksha'] = {
    leyenda: { titulo: 'Karna, el generoso que recibió oro', texto: [
      'Karna, uno de los grandes guerreros del Mahabharata, era famoso por su generosidad: nunca le negaba nada a nadie y regalaba oro, joyas y tierras a quien se lo pidiera.',
      'Cuando murió y llegó al cielo, le sirvieron de comer… oro y piedras preciosas. Confundido, preguntó por qué. Le respondieron: “En vida regalaste mucho oro, pero nunca ofreciste comida ni agua a tus antepasados”.',
      'Karna explicó que no sabía quiénes eran sus padres verdaderos, por lo que nunca había podido honrar a sus ancestros. El dios Indra le permitió volver a la Tierra durante quince días para ofrecerles agua y comida. Esos quince días son el Pitru Paksha.'
    ] },
    origen: [
      'Son los quince días de la luna menguante de Bhadrapada (o Ashvin, según la región), justo antes de Navratri. Pitru significa “antepasados” y paksha “quincena”.',
      'Gaya, en Bihar, es el lugar más importante para estos ritos: allí miles de familias ofrecen bolitas de arroz (pinda) a sus antepasados a orillas del río Phalgu. En muchas culturas del mundo hay días parecidos, como el Día de Muertos en México.'
    ],
    simbolos: [
      ['El pinda', 'Bolitas de arroz, sésamo y ghee que representan alimento para los antepasados.'],
      ['El agua con sésamo', 'Se ofrece con las manos para calmar la sed de las almas.'],
      ['El cuervo', 'Se cree que los antepasados pueden llegar como cuervos; si comen la ofrenda, están satisfechos.'],
      ['La hierba darbha', 'Una hierba sagrada que se usa como anillo durante el rito.']
    ],
    rituales: [
      ['Elegir el día', 'Cada antepasado se honra en el día lunar en que murió.'],
      ['Tarpan', 'De pie en el agua o junto a ella, se ofrece agua con sésamo diciendo el nombre de los antepasados.'],
      ['Shraddha y pinda daan', 'Se ofrecen bolitas de arroz con oraciones guiadas por un sacerdote.'],
      ['Alimentar a otros', 'Se da de comer a cuervos, vacas, perros y personas necesitadas.']
    ],
    comida: [
      ['Kheer', 'Arroz con leche, alimento preferido para la ofrenda.'],
      ['Comida sencilla', 'Platillos sin cebolla ni ajo, preparados con cuidado, a veces los favoritos del ser querido.']
    ],
    ropa: 'Se viste con ropa sencilla y discreta, sin estrenar ni celebrar: es un tiempo de recogimiento. No se compran cosas nuevas ni se celebran bodas.'
  };

  A['sharad-navratri'] = {
    leyenda: { titulo: 'Durga contra Mahishasura', texto: [
      'El demonio Mahishasura, que podía transformarse en búfalo, recibió un don: ningún hombre ni dios podría vencerlo. Seguro de sí mismo, invadió el cielo y expulsó a los dioses.',
      'Los dioses, furiosos, unieron toda su energía. De esa luz nació la diosa Durga, radiante, con diez brazos. Cada dios le entregó su arma: Shiva el tridente, Vishnu el disco, Indra el rayo y el Himalaya un león para montar.',
      'Durante nueve noches Durga luchó contra el ejército de Mahishasura. El demonio cambiaba de forma: búfalo, león, elefante, guerrero. Al décimo día, la diosa lo venció. Navratri celebra esas nueve noches, y el décimo día es Vijayadashami, “la décima de la victoria”.'
    ] },
    origen: [
      'Es el Navratri de otoño, al inicio del mes de Ashvin, y el más celebrado de los cuatro del año. Cada región lo vive distinto: en Gujarat se baila garba, en Bengala se celebra la Durga Puja, en el sur se arman exhibiciones de muñecas (golu) y en el norte se representan escenas del Ramayana.',
      'El garba de Gujarat fue reconocido por la UNESCO en 2023 como Patrimonio Cultural Inmaterial de la Humanidad.'
    ],
    simbolos: [
      ['El garbo', 'Vasija de barro perforada con una lámpara dentro: la luz divina en el cuerpo humano. Se baila alrededor de ella.'],
      ['El círculo del baile', 'El ciclo de la vida, que siempre vuelve a empezar, con la Diosa en el centro.'],
      ['Los nueve colores', 'Cada día tiene su color, y mucha gente se viste según él.'],
      ['El golu', 'Escalones con muñecas de dioses, personajes y escenas cotidianas en el sur de la India.']
    ],
    rituales: [
      ['Instalar el kalasha', 'El primer día se coloca la vasija sagrada y se siembran semillas.'],
      ['Garba y dandiya', 'Cada noche miles de personas bailan en círculo, a veces chocando palitos de colores (dandiya).'],
      ['Ayuno', 'Muchos solo comen frutas y harinas especiales durante los nueve días.'],
      ['Golu y visitas', 'En el sur, las mujeres se visitan para ver los golus y se regalan cúrcuma, kumkum y dulces.']
    ],
    comida: [
      ['Sabudana vada', 'Croquetas de tapioca, cacahuate y papa.'],
      ['Kuttu y singhara', 'Panes y pancakes de harinas permitidas en el ayuno.'],
      ['Sundal', 'En el sur, garbanzos o lentejas con coco que se reparten cada noche.']
    ],
    ropa: 'En Gujarat, las mujeres bailan con chaniya choli (falda amplia con espejitos bordados y blusa) y los hombres con kediyu, una chaqueta plisada. Las prendas brillan con bordados de colores.'
  };

  A['durga-ashtami'] = {
    leyenda: { titulo: 'Chamunda y la batalla del octavo día', texto: [
      'En la gran batalla del Devi Mahatmya, la diosa enfrentó a dos generales demonios: Chanda y Munda. Su ira fue tanta que de su frente surgió la diosa Kali, oscura y feroz, con un collar de calaveras.',
      'Kali venció a ambos generales, y Durga la llamó Chamunda. Después apareció el demonio Raktabija, que tenía un poder terrible: de cada gota de su sangre que tocaba el suelo nacía un nuevo demonio igual a él.',
      'Kali abrió su enorme boca y bebió cada gota antes de que tocara la tierra. Así lo venció. La historia enseña que algunos problemas, como el odio o los vicios, se multiplican si no se detienen desde la raíz.'
    ] },
    origen: [
      'Es el octavo día de Sharad Navratri y el corazón de la Durga Puja en Bengala, Assam, Odisha y Bihar. La Durga Puja de Calcuta fue reconocida por la UNESCO en 2021 como Patrimonio Cultural Inmaterial.',
      'En Calcuta se arman miles de pandals: templos temporales de bambú y tela, verdaderas obras de arte con temas cada vez más creativos. Las imágenes de Durga se modelan con barro del río, y por tradición se incluye un poco de tierra de muchos hogares distintos.'
    ],
    simbolos: [
      ['Los diez brazos', 'La diosa puede proteger en todas las direcciones.'],
      ['El león', 'El valor y la fuerza que la diosa domina.'],
      ['Las 108 flores de loto', 'Se ofrecen en el Sandhi Puja, como hizo Rama antes de su batalla con Ravana.'],
      ['El dhunuchi', 'Vasija con incienso de coco que se usa para bailar frente a la diosa.']
    ],
    rituales: [
      ['Pushpanjali', 'Por la mañana, miles de personas ofrecen flores a la diosa repitiendo un mantra.'],
      ['Sandhi Puja', 'En el momento exacto entre el octavo y el noveno día se encienden 108 lámparas.'],
      ['Kumari Puja', 'Se honra a una niña como encarnación viva de la diosa.'],
      ['Pandal hopping', 'Por la noche las familias recorren pandals hasta la madrugada.']
    ],
    comida: [
      ['Bhog', 'Khichuri, verduras fritas (labra), chutney de tomate y payesh servidos en los pandals.'],
      ['Comida callejera', 'Puestos de rolls, puchkas y dulces bengalíes como el rasgulla.']
    ],
    ropa: 'Las mujeres bengalíes visten saris blancos con borde rojo o saris nuevos para cada día de la puja, y los hombres usan panjabi y dhoti.'
  };

  A['dussehra'] = {
    leyenda: { titulo: 'Rama contra Ravana', texto: [
      'Ravana, el rey de Lanka, tenía diez cabezas y un enorme poder. Engañando a Rama, secuestró a su esposa Sita y se la llevó a su isla.',
      'Rama, su hermano Lakshmana y un ejército de vanaras encabezado por Hanuman construyeron un puente de piedras flotantes sobre el mar para llegar a Lanka. La batalla fue larga, y Ravana parecía invencible: cada vez que Rama le cortaba una cabeza, le crecía otra.',
      'Siguiendo un consejo, Rama apuntó una flecha divina a su ombligo, donde Ravana guardaba el néctar de la vida, y lo venció. Era el décimo día: Vijayadashami.',
      'Las diez cabezas de Ravana se interpretan como diez defectos que todos podemos tener: ira, orgullo, celos, egoísmo, avaricia, deseo excesivo, apego, injusticia, crueldad y ego.'
    ] },
    origen: [
      'Es el décimo día después de Navratri. En el norte se representa el Ramayana durante diez noches en el Ramlila, una tradición teatral que la UNESCO reconoció en 2008. Al final se queman figuras gigantes de Ravana y sus hermanos llenas de fuegos artificiales.',
      'En Mysore (Karnataka) se celebra el Dasara con un desfile de elefantes y el palacio iluminado con casi 100,000 focos. En Kullu (Himachal) la fiesta dura una semana más.'
    ],
    simbolos: [
      ['La efigie de Ravana', 'Al quemarla, se queman los defectos de cada persona.'],
      ['El arco y la flecha', 'Apuntar con precisión al origen del problema.'],
      ['Las hojas de shami', 'En Maharashtra se intercambian como si fueran oro, deseando prosperidad.'],
      ['Las armas y herramientas', 'Se veneran instrumentos de trabajo, libros y vehículos (Ayudha Puja).']
    ],
    rituales: [
      ['Ramlila', 'Durante diez noches se representa la historia de Rama en escenarios al aire libre.'],
      ['Ayudha Puja', 'Se limpian y decoran herramientas, coches, computadoras y libros para darles las gracias.'],
      ['Ravan Dahan', 'Al anochecer, un actor que interpreta a Rama lanza una flecha encendida y la figura gigante arde entre fuegos artificiales.'],
      ['Vidyarambham', 'En Kerala y otras regiones, los niños pequeños escriben sus primeras letras.']
    ],
    comida: [
      ['Jalebi y fafda', 'En Gujarat se desayunan espirales fritas en almíbar con galletas saladas de garbanzo.'],
      ['Dulces para intercambiar', 'Se regalan a familiares y vecinos al visitarse.']
    ],
    ropa: 'Se usa ropa tradicional nueva. En los Ramlila los actores visten coronas, joyas y trajes dorados de reyes y guerreros.'
  };

  A['sharad-purnima'] = {
    leyenda: { titulo: '¿Quién está despierto?', texto: [
      'Se dice que en la noche de Sharad Purnima la diosa Lakshmi baja a la Tierra y recorre las casas preguntando: “Ko jagarti?”, que significa “¿Quién está despierto?”. A quien encuentra despierto, rezando y con la casa iluminada, le concede prosperidad. Por eso en Bengala se llama Kojagari Purnima.',
      'También es la noche del Maha Raas: Krishna tocó su flauta en el bosque de Vrindavan bajo la luna llena de otoño, y las pastoras (gopis) dejaron todo para bailar con él. Krishna se multiplicó para que cada una sintiera que bailaba solo con ella.',
      'La danza significa que el amor divino está disponible para todos por igual.'
    ] },
    origen: [
      'Es la luna llena del mes de Ashvin, al final de las lluvias. Se dice que es la única noche del año en que la luna brilla con sus dieciséis cualidades (kalas) completas.',
      'También marca el fin de la temporada de lluvias y el comienzo de la cosecha de otoño, y en algunas regiones de Odisha las jóvenes rezan a Kumar, el dios de la guerra, para encontrar un buen compañero.'
    ],
    simbolos: [
      ['La luna llena', 'La plenitud: estar completo y en calma.'],
      ['El arroz con leche bajo la luna', 'Se cree que la luz de esa noche le da poderes sanadores.'],
      ['La lámpara encendida', 'Estar despierto y atento para recibir lo bueno.'],
      ['La flauta de Krishna', 'La llamada a una alegría compartida.']
    ],
    rituales: [
      ['Kheer a la luz de la luna', 'Se prepara arroz con leche y se deja toda la noche al aire libre bajo la luna.'],
      ['Lakshmi puja', 'En Bengala se dibujan con pasta de arroz huellas de los pies de Lakshmi entrando a la casa.'],
      ['Velar', 'Se juega, se canta y se cuentan historias para estar despiertos.'],
      ['Comer el kheer', 'Al amanecer, la familia come el kheer “bendecido” por la luna.']
    ],
    comida: [
      ['Kheer', 'Arroz con leche, azúcar, cardamomo, azafrán y frutos secos, la estrella de la noche.'],
      ['Narkel naru', 'En Bengala, bolitas de coco con jaggery.']
    ],
    ropa: 'Muchos visten de blanco o de colores claros, como la luz de la luna.'
  };

  A['karwa-chauth'] = {
    leyenda: { titulo: 'La reina Veeravati y el falso amanecer de la luna', texto: [
      'Veeravati era una joven reina, la única hermana de siete hermanos que la querían muchísimo. En su primer Karwa Chauth, ayunó todo el día sin comer ni beber, esperando la salida de la luna.',
      'Al caer la tarde estaba tan débil que sus hermanos no soportaron verla así. Encendieron un fuego detrás de un árbol y le pusieron un espejo para que pareciera que la luna había salido. Veeravati, creyéndolo, rompió su ayuno.',
      'En ese momento le llegó la noticia de que su esposo, el rey, estaba muy enfermo. Arrepentida, rezó con todo su corazón y guardó el ayuno con sinceridad durante un año entero. Su devoción hizo que su esposo sanara.',
      'Hoy muchas parejas lo viven de forma más igualitaria: hay esposos que también ayunan acompañando a sus esposas.'
    ] },
    origen: [
      'Se celebra el cuarto día (chauth) de la luna menguante de Kartika, sobre todo en Punjab, Haryana, Rajasthan y Uttar Pradesh. “Karwa” es la vasija de barro que se usa en el ritual.',
      'Algunos historiadores creen que nació como un día en que las mujeres de soldados, que se casaban jóvenes y lejos de su familia, se reunían para apoyarse entre ellas y rezar por sus esposos en la guerra.'
    ],
    simbolos: [
      ['El karwa', 'Vasija con agua que representa la vida y la abundancia.'],
      ['El colador', 'A través de él se mira la luna y luego el rostro del esposo.'],
      ['La luna', 'La espera, la paciencia y la luz en la noche.'],
      ['La sargi', 'El desayuno antes del amanecer que la suegra prepara a la nuera: cariño entre generaciones.']
    ],
    rituales: [
      ['Sargi', 'Antes del amanecer se come la sargi: frutas, dulces y frutos secos.'],
      ['Ayuno sin agua', 'Durante todo el día no se come ni se bebe.'],
      ['Reunión de la tarde', 'Las mujeres se sientan en círculo, se pasan las bandejas de la ofrenda y escuchan la historia de Veeravati.'],
      ['Ver la luna', 'Al salir la luna, se mira a través del colador y luego al esposo, que le ofrece el primer sorbo de agua.']
    ],
    comida: [
      ['Sargi', 'Mathri (galletas saladas), feni (fideos dulces), frutas y frutos secos.'],
      ['Cena festiva', 'Después de ver la luna se come una cena especial con dulces.']
    ],
    ropa: 'Las mujeres se arreglan como novias, con saris o lehengas rojos, pulseras, mehndi recién hecha, sindoor y joyas.'
  };

  A['dhanteras'] = {
    leyenda: { titulo: 'El príncipe que se salvó gracias a las lámparas', texto: [
      'Un astrólogo predijo que el hijo del rey Hima moriría por la mordedura de una serpiente al cuarto día de su boda. Su joven esposa decidió no dejar que eso ocurriera.',
      'Esa noche juntó todas sus joyas y monedas de oro y plata en la entrada de la habitación e iluminó todo con lámparas. Para que su esposo no se durmiera, le contó historias y le cantó canciones toda la noche.',
      'Cuando Yama, el dios de la muerte, llegó en forma de serpiente, quedó deslumbrado por el brillo del oro y las lámparas. No pudo entrar, se quedó escuchando las canciones y al amanecer se fue en silencio. Por eso este día se encienden lámparas para Yama y se compran metales preciosos.',
      'Además, en Dhanteras surgió del océano de leche Dhanvantari, el médico de los dioses, con el néctar de la vida. Por eso también es el Día Nacional del Ayurveda.'
    ] },
    origen: [
      'Es el día 13 (trayodashi) de la luna menguante de Kartika y el primero de los cinco días de Diwali. “Dhan” significa riqueza y “teras” trece.',
      'Desde 2016 el gobierno de la India lo celebra como Día Nacional del Ayurveda, la medicina tradicional india. Es el día de más ventas de oro, plata y utensilios del año.'
    ],
    simbolos: [
      ['Los utensilios nuevos', 'Una olla o cuchara nueva trae abundancia a la cocina.'],
      ['Las monedas', 'Se compran monedas de oro o plata con la imagen de Lakshmi.'],
      ['La lámpara de Yama', 'Una lámpara mirando al sur, la dirección de Yama, para proteger a la familia.'],
      ['Las huellas de Lakshmi', 'Se dibujan pasitos que entran a la casa.']
    ],
    rituales: [
      ['Limpiar y decorar', 'La casa se limpia a fondo y se pinta el primer rangoli.'],
      ['Comprar', 'Se compra algo de metal: oro, plata o un utensilio de cocina.'],
      ['Lakshmi y Kubera puja', 'Por la tarde se reza a Lakshmi y a Kubera, el tesorero de los dioses.'],
      ['Yama Deepam', 'Al anochecer se coloca una lámpara afuera, mirando al sur.']
    ],
    comida: [
      ['Dhaniya panjiri', 'Semillas de cilantro tostadas con azúcar: “dhaniya” suena como “dhan”, riqueza.'],
      ['Dulces de leche', 'Barfis y pedas para ofrecer a Lakshmi.']
    ],
    ropa: 'Mucha gente estrena ropa ese día o la compra para Diwali. Las mujeres lucen joyas nuevas.'
  };

  A['naraka-chaturdashi'] = {
    leyenda: { titulo: 'Krishna, Satyabhama y Narakasura', texto: [
      'Narakasura era un demonio poderoso que había invadido el cielo, robado los aretes de la madre de los dioses y encarcelado a 16,000 mujeres en su fortaleza.',
      'Tenía un don: solo podía morir a manos de su propia madre. Krishna fue a enfrentarlo acompañado de su esposa Satyabhama, que se cree era una reencarnación de la madre de Narakasura, la diosa Tierra.',
      'En la batalla, Krishna fingió caer herido. Satyabhama tomó el arco y venció al demonio. Antes de morir, Narakasura pidió que su muerte se celebrara con luces, para que el mundo recordara que la luz vence a la oscuridad.',
      'Krishna liberó a las 16,000 mujeres y, para que nadie las rechazara, les dio su protección y un lugar digno en la sociedad.'
    ] },
    origen: [
      'Es el día 14 de la luna menguante de Kartika, la víspera de Diwali, por eso también se le llama Chhoti Diwali, el “pequeño Diwali”.',
      'En Goa se construyen figuras gigantes de Narakasura que se queman antes del amanecer. En el sur de la India, este es el día principal de Diwali.'
    ],
    simbolos: [
      ['El baño de aceite', 'Limpiar el cuerpo y la mente antes de la gran fiesta.'],
      ['La fruta amarga', 'En Maharashtra se aplasta con el pie una fruta amarga (karit) que representa a Narakasura.'],
      ['Las catorce lámparas', 'Se encienden para guiar a los antepasados y proteger el hogar.'],
      ['Satyabhama', 'Una mujer que lucha y vence.']
    ],
    rituales: [
      ['Abhyanga snan', 'Antes del amanecer se toma un baño con aceite y una pasta perfumada de hierbas (ubtan).'],
      ['Quemar al demonio', 'En Goa, las figuras de Narakasura se queman en la madrugada.'],
      ['Primeras lámparas', 'Al anochecer se encienden las primeras lámparas de Diwali.'],
      ['Ropa nueva y fuegos', 'En el sur se estrena ropa y se encienden petardos desde temprano.']
    ],
    comida: [
      ['Faral', 'En Maharashtra se prepara una bandeja de bocadillos de Diwali: chakli, chivda, karanji y laddoos.'],
      ['Desayuno festivo', 'En Tamil Nadu se come un desayuno especial tras el baño de aceite.']
    ],
    ropa: 'Se estrena ropa después del baño de aceite. En el sur, es el día para ponerse la ropa nueva de Diwali.'
  };

  A['diwali'] = {
    leyenda: { titulo: 'El regreso de Rama a Ayodhya', texto: [
      'Después de catorce años de exilio en el bosque y de vencer a Ravana, el príncipe Rama regresó a su ciudad, Ayodhya, junto a su esposa Sita y su hermano Lakshmana.',
      'Era la noche más oscura del mes, la luna nueva. Para que encontraran el camino, los habitantes de Ayodhya encendieron miles de lámparas de barro (diyas) en cada casa, en cada calle y a orillas del río. La ciudad entera brilló.',
      'Por eso en Diwali se ilumina todo. Además, se cree que esa noche Lakshmi, diosa de la prosperidad, visita los hogares limpios e iluminados.',
      'Para los jainistas, Diwali recuerda el día en que Mahavira alcanzó la liberación; para los sijs, la liberación del Guru Hargobind. Es una fiesta compartida por varias religiones.'
    ] },
    origen: [
      'Diwali viene de “Deepavali”, “hilera de lámparas”. Es la fiesta más grande de la India y se celebra en la luna nueva de Kartika (en algunas regiones, de Ashvin), entre octubre y noviembre. Dura cinco días.',
      'Se celebra en todo el mundo, desde Leicester (Reino Unido) hasta Singapur y Trinidad y Tobago. En Ayodhya se encienden cada año más de dos millones de lámparas a orillas del río, una cifra que ha batido récords mundiales.'
    ],
    simbolos: [
      ['El diya', 'Lámpara de barro: el cuerpo es el barro y la llama es el alma.'],
      ['El rangoli', 'Dibujos de colores en la entrada para dar la bienvenida a Lakshmi.'],
      ['Las huellas de Lakshmi', 'Pasitos pintados que entran a la casa.'],
      ['La luna nueva', 'La noche más oscura, cuando más se nota la luz.']
    ],
    rituales: [
      ['Limpiar', 'Días antes, las casas se limpian y se pintan.'],
      ['Rangoli', 'Se dibujan diseños con polvo de colores, arroz o pétalos.'],
      ['Lakshmi puja', 'Al anochecer la familia reza a Lakshmi y a Ganesha.'],
      ['Luces y dulces', 'Se encienden diyas en toda la casa, se visitan familiares y se regalan dulces.']
    ],
    comida: [
      ['Mithai', 'Dulces como kaju katli, gulab jamun, rasgulla, barfi y laddoos.'],
      ['Bocadillos', 'Chakli, namak pare, mathri y chivda.'],
      ['Cajas de regalo', 'Se intercambian cajas de dulces y frutos secos entre familias, vecinos y colegas.']
    ],
    ropa: 'Todos estrenan ropa: las mujeres saris o lehengas de seda con bordados dorados y los hombres kurtas o sherwanis. Muchos llevan joyas y colores brillantes.'
  };

  A['govardhan-puja'] = {
    leyenda: { titulo: 'Krishna levanta la montaña', texto: [
      'Cada año, los pastores de Vrindavan hacían una gran ofrenda al dios Indra, señor de la lluvia. Pero un año, el pequeño Krishna les preguntó: “¿Por qué adoramos a Indra? Lo que nos da vida es la colina Govardhan, que alimenta a nuestras vacas”.',
      'Los pastores le hicieron caso y honraron la colina. Indra, ofendido, mandó tormentas y lluvias sin fin durante siete días para inundar la aldea.',
      'Entonces Krishna levantó la colina Govardhan con su dedo meñique, como si fuera un paraguas, y todos los habitantes y sus animales se refugiaron debajo. Durante siete días la sostuvo sin moverse.',
      'Indra comprendió su error, dejó de llover y le pidió perdón a Krishna. La historia enseña a cuidar y agradecer a la naturaleza que nos sostiene.'
    ] },
    origen: [
      'Se celebra el día siguiente a Diwali, el primero de la luna creciente de Kartika. En la región de Braj, miles de peregrinos rodean caminando la colina Govardhan, un recorrido de unos 21 kilómetros, algunos postrándose en el suelo a cada paso.',
      'En Gujarat y otras regiones este día es el Año Nuevo (Bestu Varas), y los comerciantes abren sus libros de cuentas.'
    ],
    simbolos: [
      ['La montaña', 'La naturaleza que nos protege y alimenta.'],
      ['El dedo meñique', 'Con lo poco que tenemos podemos proteger a muchos.'],
      ['El Annakut', 'Una “montaña de comida”: la abundancia compartida.'],
      ['Las vacas', 'Se les honra como seres que cuidan a la comunidad.']
    ],
    rituales: [
      ['Una colina de estiércol', 'En los patios se modela una pequeña colina Govardhan con estiércol de vaca y se decora con flores.'],
      ['Annakut', 'En los templos se ofrecen cientos de platillos acomodados en forma de montaña.'],
      ['Parikrama', 'Se camina alrededor de la colina o de su representación.'],
      ['Honrar a las vacas', 'Se bañan, se adornan y se les da de comer.']
    ],
    comida: [
      ['Annakut', 'Mezcla de muchas verduras y legumbres cocinadas juntas.'],
      ['Chappan bhog', 'Hasta 56 platillos distintos, dulces y salados.']
    ],
    ropa: 'Se usa ropa tradicional nueva de Diwali. En el Año Nuevo de Gujarat las familias se visten de gala para visitarse y saludarse con “Saal Mubarak”.'
  };

})(window.Utsava = window.Utsava || {});
(function (U) {
  'use strict';
  var A = U.AMPLIADO = U.AMPLIADO || {};

  A['bhai-dooj'] = {
    leyenda: { titulo: 'Yama visita a su hermana Yamuna', texto: [
      'Yama, el dios de la muerte, y Yamuna, la diosa del río, eran hermanos e hijos del Sol. Yamuna lo invitaba a menudo a su casa, pero Yama, siempre ocupado, nunca encontraba tiempo para ir.',
      'Por fin, dos días después de la luna nueva de Kartika, Yama llegó a visitarla. Yamuna se llenó de alegría: le hizo un baño perfumado, le puso una marca de bendición (tilak) en la frente, encendió una lámpara frente a él y le sirvió sus platillos favoritos.',
      'Yama, conmovido, le ofreció un deseo. Yamuna pidió: “Que cada año vengas a verme este día, y que todo hermano que reciba el tilak de su hermana no tenga miedo de una muerte temprana”. Yama se lo concedió.',
      'Otra historia cuenta que, después de vencer a Narakasura, Krishna visitó a su hermana Subhadra, quien lo recibió de la misma manera.'
    ] },
    origen: [
      'Es el quinto y último día de Diwali, el segundo de la luna creciente de Kartika. Se llama Bhai Dooj en el norte, Bhau Beej en Maharashtra, Bhai Phonta en Bengala y Bhai Tika en Nepal.',
      'En Mathura, hermanos y hermanas se bañan juntos en el río Yamuna, en el Vishram Ghat, siguiendo la leyenda.'
    ],
    simbolos: [
      ['El tilak', 'Bendición y protección que la hermana da al hermano.'],
      ['La tika de siete colores', 'En Nepal se pinta una marca larga de siete colores en la frente.'],
      ['Las flores de makhamali', 'En Nepal se hacen guirnaldas con esta flor, que tarda mucho en marchitarse: así de larga debe ser la vida del hermano.'],
      ['La comida compartida', 'Comer en casa de la hermana es honrar el lazo familiar.']
    ],
    rituales: [
      ['Visitar a la hermana', 'El hermano va a casa de su hermana, aunque viva lejos.'],
      ['Tilak y aarti', 'Ella le pone el tilak, le mueve una lámpara delante y reza por su larga vida.'],
      ['El banquete', 'La hermana le sirve una comida especial preparada por ella.'],
      ['Regalos', 'El hermano le da un regalo y su bendición. En Nepal, las hermanas también reciben tika de sus hermanos.']
    ],
    comida: [
      ['Comida casera', 'Platillos favoritos del hermano, con puris, verduras y dulces.'],
      ['Sel roti', 'En Nepal, roscas fritas de harina de arroz, típicas del Tihar.'],
      ['Dulces bengalíes', 'Sandesh y rasgulla para el Bhai Phonta.']
    ],
    ropa: 'Se usa ropa nueva de Diwali. En Nepal hermanos y hermanas llevan guirnaldas de flores de colores y la frente llena de tika.'
  };

  A['chhath-puja'] = {
    leyenda: { titulo: 'Karna, el hijo del Sol, en el agua', texto: [
      'Karna, el guerrero del Mahabharata, era hijo de Surya, el dios Sol. Cada día se metía en el río hasta la cintura y ofrecía agua a su padre, el Sol. Se dice que de esa devoción le venían su fuerza y su generosidad.',
      'Más tarde, cuando los Pandava perdieron su reino, el sabio Dhaumya le aconsejó a Draupadi guardar el ayuno de Chhath. Ella lo hizo con toda su fe, y los Pandava recuperaron lo que habían perdido.',
      'La tradición dice que Sita también guardó este ayuno al volver a Ayodhya. Y se honra a Chhathi Maiya, una diosa que cuida de los niños y les da salud.'
    ] },
    origen: [
      'Es la gran fiesta de Bihar, Jharkhand, el este de Uttar Pradesh y el sur de Nepal. Hoy se celebra también en Mumbai, Delhi y entre las comunidades de migrantes en el extranjero.',
      'Es una de las pocas fiestas que honra tanto al Sol que se pone como al Sol que sale. No hace falta un sacerdote: cada familia lo hace directamente, y los barrios limpian juntos los ríos y estanques.'
    ],
    simbolos: [
      ['El soop', 'Canasta plana de bambú con frutas y dulces que se ofrece al Sol.'],
      ['El Sol poniente', 'Agradecer también los finales, no solo los comienzos.'],
      ['El agua', 'Se ofrece de pie dentro del río, con humildad.'],
      ['La caña de azúcar', 'Se arman pequeños techos de caña sobre la ofrenda.']
    ],
    rituales: [
      ['Nahay Khay', 'Día 1: baño en el río y una comida pura de calabaza, lentejas y arroz.'],
      ['Kharna', 'Día 2: ayuno durante el día; al atardecer se come kheer de jaggery y empieza un ayuno de 36 horas sin agua.'],
      ['Sandhya Arghya', 'Día 3: al atardecer, de pie en el río, se ofrecen las canastas al Sol que se pone.'],
      ['Usha Arghya', 'Día 4: antes del amanecer se vuelve al agua para recibir el primer rayo de Sol y se rompe el ayuno.']
    ],
    comida: [
      ['Thekua', 'Galletas de trigo, jaggery y ghee con dibujos hechos con un molde de madera.'],
      ['Rasiaw kheer', 'Arroz con leche endulzado con jaggery, cocinado en fogón de barro.'],
      ['Frutas de temporada', 'Plátanos, coco, caña de azúcar, camote y grandes cítricos.']
    ],
    ropa: 'Las mujeres que ayunan visten saris amarillos o naranjas sin costuras y llevan un largo trazo de sindoor naranja desde la nariz hasta el nacimiento del pelo. Los hombres usan dhoti.'
  };

  A['prabodhini-ekadashi'] = {
    leyenda: { titulo: 'El despertar de Vishnu', texto: [
      'Cuando Vishnu, como Vamana, venció con sus tres pasos al rey Mahabali, quedó tan admirado por su generosidad que le prometió cuidarlo en el mundo subterráneo.',
      'Pero entonces Vishnu ya no estaba con Lakshmi ni con el resto del universo. Lakshmi, preocupada, encontró una solución: Vishnu pasaría cuatro meses al año con Bali, que en nuestro mundo se ven como un largo sueño, y el resto del año volvería a casa.',
      'Prabodhini Ekadashi es el día en que Vishnu despierta de esos cuatro meses (Chaturmas). Como si fuera un amanecer cósmico, vuelven las bodas, los nuevos proyectos y las celebraciones.'
    ] },
    origen: [
      'Se celebra el día 11 de la luna creciente de Kartika. También se llama Dev Uthani Ekadashi, “el Ekadashi en que se levanta Dios”.',
      'En Maharashtra se celebra la Kartiki Ekadashi, la segunda gran peregrinación del año a Pandharpur. Al día siguiente comienza la temporada de bodas.'
    ],
    simbolos: [
      ['La caracola', 'Su sonido despierta a Vishnu.'],
      ['Las huellas de Vishnu', 'Se dibujan con pasta de arroz para invitarlo a entrar.'],
      ['Los frutos de temporada', 'Caña de azúcar, castañas de agua y camotes: la nueva cosecha.'],
      ['El despertar', 'Volver a la actividad después de un tiempo de pausa.']
    ],
    rituales: [
      ['Ayuno', 'Como en todo Ekadashi, se evitan los granos.'],
      ['Despertar a Vishnu', 'Por la tarde se canta y se tocan caracolas y campanas para “despertarlo”.'],
      ['Dibujar y ofrecer', 'Se pintan sus huellas y se ofrecen frutas y verduras recién cosechadas bajo un techo de caña.'],
      ['Peregrinación', 'En Pandharpur, miles de warkaris visitan a Vitthal.']
    ],
    comida: [
      ['Frutos de la cosecha', 'Castañas de agua, camote, caña de azúcar, azufaifas y amla.'],
      ['Comida de ayuno', 'Sabudana, papas y frutas.']
    ],
    ropa: 'Se usa ropa limpia, a menudo amarilla. En Pandharpur, los warkaris visten de blanco con collares de tulsi.'
  };

  A['tulsi-vivah'] = {
    leyenda: { titulo: 'Vrinda, la que se convirtió en planta', texto: [
      'Vrinda era una mujer de enorme virtud, esposa del rey demonio Jalandhar. Gracias a la fuerza de su devoción, su esposo era invencible y nadie podía vencerlo en batalla.',
      'Para poder detenerlo, Vishnu tomó la apariencia de Jalandhar y engañó a Vrinda. Al romperse su protección, Shiva venció al demonio. Cuando Vrinda descubrió el engaño, maldijo a Vishnu a convertirse en piedra, y así nació el shaligram. Después ella dejó su cuerpo.',
      'De sus cenizas creció una planta: la tulsi, la albahaca sagrada. Vishnu, arrepentido, prometió casarse con ella cada año y declaró que ninguna ofrenda a él estaría completa sin una hoja de tulsi.',
      'La historia no es sencilla: muestra que incluso un dios puede cometer una injusticia, y que reconocerla y reparar el daño también es parte del dharma.'
    ] },
    origen: [
      'Se celebra entre el Ekadashi y la luna llena de Kartika, sobre todo en el oeste y norte de la India. Abre la temporada de bodas hindúes.',
      'La tulsi crece en el patio de casi todas las casas hindúes en una maceta especial llamada tulsi vrindavan. Además, es una planta medicinal muy usada en la medicina ayurvédica para resfriados y tos.'
    ],
    simbolos: [
      ['La tulsi', 'Planta sagrada que purifica el aire y cuida la salud.'],
      ['El shaligram', 'Piedras negras del río Gandaki, en Nepal, que en realidad son fósiles de amonitas de millones de años.'],
      ['El techo de caña', 'Se arma con tallos de caña de azúcar como el pabellón de una boda.'],
      ['El velo rojo', 'La tulsi se viste como novia.']
    ],
    rituales: [
      ['Vestir a la novia', 'La planta de tulsi se decora con un sari rojo, pulseras y sindoor.'],
      ['El novio', 'Un shaligram o una imagen de Krishna se viste de novio.'],
      ['La boda', 'Se recitan cantos de boda, se une a los dos con un hilo y los invitados lanzan arroz.'],
      ['El banquete', 'Se reparten dulces y frutas como en cualquier boda.']
    ],
    comida: [
      ['Caña y frutas', 'Caña de azúcar, amla, tamarindo y azufaifas, frutos de la temporada.'],
      ['Batasha y arroz inflado', 'En Maharashtra se reparten estos dulces sencillos.']
    ],
    ropa: 'Las familias se visten como para una boda real, con saris de seda, kurtas y joyas.'
  };

  A['kartik-purnima'] = {
    leyenda: { titulo: 'Shiva y las tres ciudades voladoras', texto: [
      'Tres hermanos demonios construyeron tres ciudades fabulosas, una de oro, otra de plata y otra de hierro, que volaban por el cielo, la tierra y el espacio. Desde ellas atacaban a los dioses y a los seres humanos.',
      'Las ciudades solo podían ser destruidas por una única flecha, en el momento exacto en que las tres se alinearan, algo que ocurría una vez cada mil años.',
      'Shiva esperó con paciencia. Cuando por fin se alinearon, disparó una sola flecha y las destruyó. Por eso se le llama Tripurari, “el enemigo de las tres ciudades”.',
      'Para celebrarlo, los dioses bajaron a Varanasi y encendieron lámparas en todas las orillas del Ganges. Así nació Dev Deepawali, el “Diwali de los dioses”.'
    ] },
    origen: [
      'Es la luna llena de Kartika, el mes más sagrado del año. En Varanasi se encienden más de un millón de lámparas en las más de 80 escalinatas (ghats) del Ganges.',
      'El mismo día los sijs celebran el nacimiento de Guru Nanak, en Pushkar (Rajasthan) termina una gran feria de camellos, y en Odisha se celebra Boita Bandana: se lanzan barquitos al agua para recordar a los marineros que viajaban a Bali y Java hace siglos.'
    ],
    simbolos: [
      ['Las lámparas en el río', 'La luz que se ofrece al agua y llega lejos.'],
      ['La flecha única', 'La paciencia y la precisión: esperar el momento justo.'],
      ['Los barquitos', 'El recuerdo de los viajes y el comercio de los antepasados.'],
      ['La luna llena', 'La culminación de todo el mes sagrado de Kartika.']
    ],
    rituales: [
      ['Baño sagrado', 'Antes del amanecer se toma un baño en el Ganges o en un río cercano.'],
      ['Deepdaan', 'Se ofrecen lámparas al río, solas o sobre barquitos de hojas.'],
      ['Ganga Aarti', 'En Varanasi, decenas de sacerdotes hacen el aarti en perfecta sincronía.'],
      ['Ghats iluminados', 'Al anochecer se encienden las lámparas en todas las escalinatas.']
    ],
    comida: [
      ['Kheer', 'Arroz con leche ofrecido a la luz de la luna.'],
      ['Comida vegetariana', 'Durante todo Kartika muchos devotos no comen carne ni cebolla.']
    ],
    ropa: 'Se usa ropa tradicional, muchas veces blanca o de colores claros. En Varanasi los sacerdotes del aarti visten túnicas de color azafrán.'
  };

  A['kalabhairav-jayanti'] = {
    leyenda: { titulo: 'Bhairava, el guardián de Kashi', texto: [
      'En una ocasión, el dios Brahma, orgulloso de ser el creador, se jactó de ser superior a todos, incluso a Shiva. En ese tiempo Brahma tenía cinco cabezas, y de la quinta salían palabras de arrogancia.',
      'De la ira de Shiva nació Kala Bhairava, una forma feroz y oscura del dios. Con una uña, Bhairava le arrancó a Brahma la quinta cabeza, la del orgullo.',
      'Pero la cabeza se le quedó pegada en la mano, como castigo por haber dañado a otro ser. Bhairava tuvo que vagar por el mundo como un mendigo, acompañado de un perro, hasta llegar a la ciudad sagrada de Kashi (Varanasi). Ahí, por fin, la calavera cayó de su mano.',
      'Desde entonces Bhairava es el kotwal, el guardián o “jefe de policía” de Kashi. Se dice que nadie puede vivir en la ciudad sin su permiso.'
    ] },
    origen: [
      'Se celebra el octavo día (ashtami) de la luna menguante de Margashirsha. Los templos de Kal Bhairav en Varanasi y Ujjain se llenan de devotos.',
      'En Ujjain, a Bhairava se le ofrece licor como parte del rito, algo muy poco común en el hinduismo. Al sabio Shankaracharya se le atribuye un himno de ocho versos en su honor.'
    ],
    simbolos: [
      ['El perro', 'El compañero de Bhairava: fidelidad y vigilancia.'],
      ['La calavera', 'El orgullo que se queda pegado a nosotros hasta que lo soltamos.'],
      ['El color oscuro', 'El tiempo (kala) que todo lo consume.'],
      ['El hilo negro', 'Se ata en la muñeca como protección.']
    ],
    rituales: [
      ['Visita al templo', 'Se hace fila para ver a Bhairava y recibir su protección.'],
      ['Alimentar a los perros', 'Se les da pan, leche y dulces, porque son el vehículo de Bhairava.'],
      ['Lámparas de aceite de mostaza', 'Se encienden al anochecer frente a su imagen.'],
      ['Vigilia', 'Se recita su himno y se pasa la noche cantando.']
    ],
    comida: [
      ['Imarti y jalebi', 'Dulces fritos en espiral que se ofrecen en los templos.'],
      ['Pan para los perros', 'Se preparan panes o rotis para dárselos a los perros de la calle.']
    ],
    ropa: 'Muchos devotos visten de negro o de colores oscuros, el color de Bhairava, y llevan un hilo negro en la muñeca.'
  };

  A['vivah-panchami'] = {
    leyenda: { titulo: 'El arco de Shiva', texto: [
      'El rey Janaka de Mithila estaba arando la tierra cuando encontró, en un surco, a una niña recién nacida. La llamó Sita (“surco”) y la crio como su hija.',
      'En el palacio se guardaba el arco de Shiva, tan pesado que se necesitaban cientos de hombres para moverlo. Un día Janaka vio a la pequeña Sita moverlo sin esfuerzo mientras jugaba. Entonces decidió: “Solo se casará con ella quien pueda tensar este arco”.',
      'Muchos reyes y príncipes lo intentaron y ni siquiera pudieron levantarlo. Llegó el joven Rama, lo levantó con calma y, al tensarlo, el arco se partió con un estruendo que se oyó en todo el reino. Sita le puso una guirnalda de flores, y la boda se celebró en el quinto día de la luna creciente de Margashirsha.'
    ] },
    origen: [
      'Es la gran fiesta de Janakpur, en Nepal, la antigua Mithila y ciudad natal de Sita. Su templo, el Janaki Mandir, se terminó en 1910. Cada año llega desde Ayodhya una procesión de boda que recrea la llegada de Rama.',
      'Curiosamente, muchas familias evitan casarse este día, porque la vida matrimonial de Sita estuvo llena de pruebas y separaciones.'
    ],
    simbolos: [
      ['El arco roto', 'La fuerza usada con humildad.'],
      ['La guirnalda', 'La elección de Sita.'],
      ['El surco', 'Sita nació de la tierra: la conexión entre la vida y la naturaleza.'],
      ['La pintura Madhubani', 'El arte tradicional de Mithila, que pinta la boda de Rama y Sita en las paredes.']
    ],
    rituales: [
      ['Lectura', 'Se lee la parte del Ramayana que narra la boda.'],
      ['La procesión de boda', 'Las imágenes de Rama viajan en un cortejo con música, como un novio de verdad.'],
      ['La ceremonia', 'Se recrea la boda completa en los templos, con cantos tradicionales de Mithila.'],
      ['Banquete', 'Se reparte comida a todos los asistentes.']
    ],
    comida: [
      ['Makhana kheer', 'Arroz con leche con semillas de loto infladas, típicas de Mithila.'],
      ['Dahi-chura', 'Arroz aplanado con yogur y jaggery.']
    ],
    ropa: 'Los hombres de Mithila usan el pag, un gorro tradicional rojo o amarillo, y las mujeres saris rojos con mucho sindoor, como en una boda.'
  };

  A['gita-jayanti'] = {
    leyenda: { titulo: 'Arjuna en medio del campo de batalla', texto: [
      'En Kurukshetra, dos ejércitos de la misma familia estaban listos para la guerra. Arjuna, el mejor arquero de los Pandava, pidió a su cochero, Krishna, que llevara su carro al centro del campo para ver a sus enemigos.',
      'Lo que vio lo destrozó: del otro lado estaban sus primos, sus maestros y su abuelo Bhishma. Dejó caer su arco y dijo: “No puedo pelear contra quienes amo”.',
      'Ahí, entre los dos ejércitos, Krishna le habló durante 700 versos: le explicó que el alma no muere, que hay que cumplir con el deber sin obsesionarse por el resultado, y que la acción, el conocimiento y la devoción son caminos hacia lo divino. Al final, le mostró su forma universal, con todo el cosmos dentro de él.',
      'Ese diálogo es la Bhagavad Gita, “el canto del Señor”. El narrador, Sanjaya, la contaba al rey ciego Dhritarashtra gracias a una visión divina, como una transmisión en vivo.'
    ] },
    origen: [
      'Se celebra el día 11 de la luna creciente de Margashirsha (Mokshada Ekadashi). La Gita es parte del Mahabharata y tiene 18 capítulos.',
      'En Kurukshetra (Haryana) se organiza un gran festival internacional junto al estanque Brahma Sarovar. La Gita se ha traducido a decenas de idiomas e influyó en pensadores como Mahatma Gandhi, que la llamaba su “diccionario espiritual”.'
    ],
    simbolos: [
      ['El carro', 'El cuerpo; los caballos, los sentidos; Krishna, la conciencia que guía.'],
      ['El campo de batalla', 'La vida, donde todos tenemos decisiones difíciles.'],
      ['La caracola', 'El sonido que anuncia el inicio de la acción.'],
      ['El libro', 'La Gita como guía práctica para la vida diaria.']
    ],
    rituales: [
      ['Lectura completa', 'Se recitan los 700 versos, a veces en grupo y de memoria.'],
      ['Ayuno', 'Por ser Ekadashi, se ayuna o se evitan los granos.'],
      ['Aarti en Kurukshetra', 'Al anochecer se encienden lámparas en el Brahma Sarovar.'],
      ['Compartir la Gita', 'Se regalan ejemplares y se organizan concursos y charlas para jóvenes.']
    ],
    comida: [
      ['Comida de ayuno', 'Frutas, leche y platillos sin granos.'],
      ['Panchamrit', 'Mezcla de leche, yogur, miel, azúcar y ghee que se reparte como bendición.']
    ],
    ropa: 'Se usa ropa sencilla, blanca o amarilla. En las lecturas en grupo muchos visten de forma tradicional.'
  };

  A['dattatreya-jayanti'] = {
    leyenda: { titulo: 'Anasuya y los tres bebés', texto: [
      'Anasuya, esposa del sabio Atri, era conocida en todo el universo por su bondad y su pureza. Las diosas Saraswati, Lakshmi y Parvati, un poco celosas, pidieron a sus esposos, Brahma, Vishnu y Shiva, que pusieran a prueba su virtud.',
      'Los tres dioses llegaron disfrazados de ascetas y le pidieron algo imposible: que les sirviera de comer sin ropa. Anasuya no se ofendió ni se negó: con el poder de su pureza los convirtió en bebés y los alimentó como una madre.',
      'Las diosas, preocupadas, fueron a pedirle que les devolviera a sus esposos. Anasuya lo hizo, y en agradecimiento los tres dioses aceptaron nacer como su hijo. Así nació Dattatreya, con tres cabezas: Brahma, Vishnu y Shiva en un solo ser.',
      'De adulto, Dattatreya contó que había aprendido de 24 maestros de la naturaleza: de la tierra, la paciencia; del agua, la pureza; de la abeja, tomar solo lo necesario; de la araña, cómo todo surge y vuelve a uno mismo.'
    ] },
    origen: [
      'Se celebra en la luna llena de Margashirsha, al atardecer, sobre todo en Maharashtra, Karnataka, Gujarat y Andhra Pradesh. Lugares como Ganagapur, Narsobawadi y el monte Girnar reciben miles de peregrinos.',
      'Dattatreya es venerado por muchas corrientes: por los seguidores de Shiva, de Vishnu y por tradiciones de yoga, por lo que se le considera un gran unificador.'
    ],
    simbolos: [
      ['Las tres cabezas', 'Crear, conservar y transformar: las tres fuerzas del universo en armonía.'],
      ['Los cuatro perros', 'Representan los cuatro Vedas, que lo siguen a todas partes.'],
      ['La vaca', 'La Tierra y la generosidad.'],
      ['El árbol audumbar', 'Una higuera bajo la que se dice que Dattatreya vive y medita.']
    ],
    rituales: [
      ['Lectura del Guru Charitra', 'Durante siete días se lee este libro sobre la vida de los maestros de la tradición de Datta.'],
      ['El nacimiento al atardecer', 'Se mece una cuna con su imagen mientras se canta.'],
      ['Bhajans', 'Cantos devocionales durante toda la noche en los templos.'],
      ['Alimentar a perros y vacas', 'En honor a los animales que lo acompañan.']
    ],
    comida: [
      ['Sunthavada', 'Mezcla de jengibre seco, coco, azúcar y frutos secos que se reparte como prasad.'],
      ['Kheer', 'Arroz con leche ofrecido en la noche de luna llena.']
    ],
    ropa: 'Muchos devotos visten de blanco o de color azafrán, el color de los ascetas, y llevan collares de cuentas de rudraksha o tulsi.'
  };

})(window.Utsava = window.Utsava || {});
(function (U) {
  'use strict';
  U.ampliadoDe = function (f) { return (f && (U.AMPLIADO[f.id] || U.AMPLIADO[f.base])) || null; };
})(window.Utsava = window.Utsava || {});
