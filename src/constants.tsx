import type { Unit } from './types';
import { Music, Castle, BookOpen, Mic, PenTool, Video, Layers, ListTodo } from 'lucide-react';

export const COURSE_DATA: Unit[] = [
  {
    id: 'ud1',
    title: 'UDII 1: Nuestro Villancico',
    subtitle: 'Creación y Producción Musical',
    description: 'Aprende a planificar, componer y grabar tu propio villancico usando tecnología.',
    icon: 'christmas',
    colorTheme: {
      primary: 'bg-red-500',
      secondary: 'bg-green-500',
      text: 'text-red-600',
      accent: 'border-red-500',
    },
    metacognition: true,
    lessons: [
      {
        id: '1.1',
        title: 'Planificación Kanban',
        ideaKey: {
          title: 'Organización Visual',
          content: 'Un tablero Kanban nos ayuda a visualizar el trabajo. Se divide en tres columnas: "Por hacer", "En progreso" y "Hecho". Es vital para trabajar en equipo sin perderse.',
        },
        tool: {
          name: 'Canva / Keynote',
          description: 'Usaremos plantillas de tableros Kanban para asignar roles y tareas a cada miembro del equipo.',
          iconType: 'planning',
        },
        activity: {
          title: 'Crea tu Tablero',
          instructions: [
            'Abre Canva o Keynote.',
            'Crea 3 columnas: Pendiente, En Curso, Terminado.',
            'Escribe 3 tareas iniciales para vuestro villancico (ej: Escribir letra, elegir acordes).',
          ],
        },
        quiz: {
          question: '¿Para qué sirve principalmente un tablero Kanban?',
          options: ['Para escribir partituras', 'Para visualizar y organizar el flujo de trabajo', 'Para editar audio', 'Para afinar la flauta'],
          correctIndex: 1,
        },
      },
      {
        id: '1.2',
        title: 'Composición de Letra',
        ideaKey: {
          title: 'Ritmo y Rima',
          content: 'La letra debe encajar con el ritmo natural de la música. Contamos sílabas y buscamos rimas (consonantes o asonantes) para que sea pegadiza.',
        },
        tool: {
          name: 'Editor de Texto Colaborativo',
          description: 'Usad Google Docs o Notas para escribir todos a la vez.',
          iconType: 'design',
        },
        activity: {
          title: 'Ajuste Silábico',
          instructions: [
            'Escucha la melodía base.',
            'Escribe un estribillo de 4 versos.',
            'Asegúrate de que la acentuación de las palabras coincida con los golpes fuertes de la música.',
          ],
        },
        quiz: {
          question: 'Si la música tiene un acento fuerte, ¿qué debe tener la letra en ese momento?',
          options: ['Un silencio', 'Una sílaba tónica (acentuada)', 'Una sílaba átona', 'Una respiración'],
          correctIndex: 1,
        },
      },
      {
        id: '1.3',
        title: 'Grabación Vocal',
        ideaKey: {
          title: 'La Toma Perfecta',
          content: 'Grabar requiere silencio y proyección de voz. No grites, canta con energía. Usa auriculares para escuchar la base sin que se cuele en el micrófono.',
        },
        tool: {
          name: 'GarageBand',
          description: 'Usaremos la herramienta "Grabadora de audio" con el filtro "Voz de estudio".',
          iconType: 'audio',
        },
        activity: {
          title: 'Captura de Voz',
          instructions: [
            'Conecta los auriculares al iPad.',
            'Abre GarageBand y crea una pista de Audio.',
            'Graba el estribillo sobre la base instrumental.',
          ],
        },
        quiz: {
          question: '¿Por qué usamos auriculares al grabar?',
          options: ['Para escuchar mejor la letra', 'Para que la base musical no se grabe en la pista de voz', 'Para no molestar al profesor', 'Es obligatorio por ley'],
          correctIndex: 1,
        },
      },
      {
        id: '1.4',
        title: 'Producción Instrumental',
        ideaKey: {
          title: 'Capas de Sonido',
          content: 'Un acompañamiento rico tiene: Ritmo (Batería), Armonía (Piano/Guitarra) y Melodía (Bajo/Sinte).',
        },
        tool: {
          name: 'GarageBand Loops',
          description: 'Usa los "Apple Loops" para crear una base rápida que suene profesional.',
          iconType: 'audio',
        },
        activity: {
          title: 'Base Rítmica',
          instructions: [
            'Selecciona un Loop de batería navideña o pop.',
            'Añade un Loop de bajo que encaje.',
            'Asegúrate de que dura 8 compases exactos.',
          ],
        },
        quiz: {
          question: '¿Qué es un "Loop" en GarageBand?',
          options: ['Un error del sistema', 'Un bucle de audio pregrabado que se repite', 'Un tipo de micrófono', 'Una nota musical larga'],
          correctIndex: 1,
        },
      },
      {
        id: '1.5',
        title: 'Interpretación Flauta',
        ideaKey: {
          title: 'Mano Izquierda',
          content: 'Para las notas SI, LA, SOL y DO agudo, solo usamos la mano izquierda. El pulgar tapa el agujero trasero (portavoz) excepto para el DO agudo (o parcialmente).',
        },
        tool: {
          name: 'Flauta Dulce',
          description: 'Tu instrumento físico.',
          iconType: 'design',
        },
        activity: {
          title: 'Práctica SI-LA-SOL',
          instructions: [
            'Toca SI (dedo 1 + pulgar).',
            'Toca LA (dedos 1, 2 + pulgar).',
            'Toca SOL (dedos 1, 2, 3 + pulgar).',
            'Haz la secuencia SI-LA-SOL con ritmo de negras.',
          ],
        },
        quiz: {
          question: '¿Qué mano se utiliza para las notas superiores (agujeros de arriba)?',
          options: ['Derecha', 'Izquierda', 'Cualquiera', 'Ambas'],
          correctIndex: 1,
        },
      },
    ],
  },
  {
    id: 'ud2',
    title: 'UDII 2: Nuestra Música Festera',
    subtitle: 'Tradición y Escena',
    description: 'Descubre los Moros y Cristianos. Analiza marchas, crea coreografías y forma un ensamble digital.',
    icon: 'party',
    colorTheme: {
      primary: 'bg-yellow-500',
      secondary: 'bg-red-600',
      text: 'text-yellow-700',
      accent: 'border-yellow-500',
    },
    metacognition: true,
    lessons: [
      {
        id: '2.1',
        title: 'Análisis Musical',
        ideaKey: {
          title: 'Géneros Festeros',
          content: 'Diferenciamos tres grandes géneros: El Pasodoble (alegre, ligero), la Marcha Mora (lenta, majestuosa, percusión pesada) y la Marcha Cristiana (épica, bélica).',
        },
        tool: {
          name: 'YouTube / Spotify',
          description: 'Escucha activa para identificar ritmos.',
          iconType: 'audio',
        },
        activity: {
          title: 'Clasificación Auditiva',
          instructions: [
            'Escucha "Chimo" (Marcha Mora).',
            'Escucha "Paquito el Chocolatero" (Pasodoble).',
            'Anota en tu cuaderno: ¿Cuál va más rápido? ¿Cuál suena más "oscuro"?',
          ],
        },
        quiz: {
          question: '¿Qué caracteriza a la Marcha Mora?',
          options: ['Ritmo muy rápido y alegre', 'Ritmo lento, majestuoso y percusión marcada', 'Solo se toca con piano', 'No tiene ritmo'],
          correctIndex: 1,
        },
      },
      {
        id: '2.2',
        title: 'La Entraeta',
        ideaKey: {
          title: 'Ritmo y Movimiento',
          content: 'La música se siente con el cuerpo. En la entraeta, el paso debe estar sincronizado con el pulso fuerte de la música.',
        },
        tool: {
          name: 'Cámara iPad',
          description: 'Grábate para corregir la postura.',
          iconType: 'video',
        },
        activity: {
          title: 'Práctica de Desfile',
          instructions: [
            'Formad una escuadra de 4 personas.',
            'Marcar el paso izquierdo al tiempo fuerte.',
            'Mantener la alineación (hombro con hombro).',
          ],
        },
        quiz: {
          question: 'En un desfile, ¿qué es esencial para que quede bien estéticamente?',
          options: ['Correr mucho', 'La coordinación y sincronización del grupo', 'Gritar fuerte', 'Llevar ropa de colores'],
          correctIndex: 1,
        },
      },
      {
        id: '2.3',
        title: 'Interpretación Vocal',
        ideaKey: {
          title: 'El Himno',
          content: 'Los himnos unen a la gente. Requieren cantar con una postura erguida y articulando bien las vocales para que se entienda el mensaje.',
        },
        tool: {
          name: 'Grabadora de Voz',
          description: 'Autoevaluación de afinación.',
          iconType: 'audio',
        },
        activity: {
          title: 'Ensayo del Himno',
          instructions: [
            'Lee la letra del Himno de Fiestas en voz alta.',
            'Canta la primera estrofa suavemente (piano).',
            'Canta el estribillo con fuerza (forte).',
          ],
        },
        quiz: {
          question: '¿Qué significa cantar "Forte"?',
          options: ['Rápido', 'Lento', 'Fuerte/Intenso', 'Suave'],
          correctIndex: 2,
        },
      },
      {
        id: '2.4',
        title: 'Ensamble Digital',
        ideaKey: {
          title: 'Orquesta Virtual',
          content: 'No necesitamos 50 músicos reales. Con instrumentos virtuales podemos simular timbales, trompetas y platillos.',
        },
        tool: {
          name: 'GarageBand Smart Instruments',
          description: 'Usa "Smart Strings" o "Smart Drums" para tocar acordes fácilmente.',
          iconType: 'audio',
        },
        activity: {
          title: 'Banda Sonora Festera',
          instructions: [
            'Alumno 1: Toca Timbales (Percusión).',
            'Alumno 2: Toca cuerdas (Smart Strings) en modo automático.',
            'Grabad juntos 8 compases.',
          ],
        },
        quiz: {
          question: '¿Qué ventaja tienen los "Smart Instruments"?',
          options: ['Tocan solos sin hacer nada', 'Ayudan a tocar acordes y ritmos complejos fácilmente', 'Suenan mal', 'Son muy caros'],
          correctIndex: 1,
        },
      },
      {
        id: '2.5',
        title: 'Flauta Festera',
        ideaKey: {
          title: 'Articulación',
          content: 'En la música festera, la lengua es clave. Usamos "Tu" o "Du" para separar las notas y darles carácter marcial o ligado.',
        },
        tool: {
          name: 'Flauta Dulce',
          description: 'Práctica instrumental.',
          iconType: 'design',
        },
        activity: {
          title: 'Repaso SI-LA-SOL-DO',
          instructions: [
            'Toca la melodía de "Paquito" (simplificada).',
            'Asegúrate de picar las notas (staccato) cuando la partitura tenga un punto.',
          ],
        },
        quiz: {
          question: '¿Cómo se llama cuando tocamos las notas cortas y separadas?',
          options: ['Legato', 'Staccato', 'Vibrato', 'Glissando'],
          correctIndex: 1,
        },
      },
    ],
  },
  {
    id: 'ud3',
    title: 'UDII 3: Nuestro Cuento Musical',
    subtitle: 'Narrativa y Creatividad',
    description: 'Crea un libro digital donde la música cuenta la historia. Combina texto, imagen y sonido.',
    icon: 'book',
    colorTheme: {
      primary: 'bg-blue-500',
      secondary: 'bg-orange-400',
      text: 'text-blue-700',
      accent: 'border-blue-500',
    },
    metacognition: true,
    lessons: [
      {
        id: '3.1',
        title: 'Audiciones Activas',
        ideaKey: {
          title: 'Música Programática',
          content: 'La música puede describir paisajes, personajes o acciones sin usar palabras. Esto se llama música programática.',
        },
        tool: {
          name: 'Music Map',
          description: 'Mapa mental de sonidos.',
          iconType: 'audio',
        },
        activity: {
          title: 'Caza de Sonidos',
          instructions: [
            'Escucha "La Mañana" de Grieg.',
            '¿Qué imaginas? (Amanecer, pájaros, bosque).',
            'Selecciona 3 fragmentos musicales para tu cuento.',
          ],
        },
        quiz: {
          question: '¿Qué es la música programática?',
          options: ['Música hecha por ordenador', 'Música que intenta narrar o describir algo extra-musical', 'Música para programas de TV', 'Música aleatoria'],
          correctIndex: 1,
        },
      },
      {
        id: '3.2',
        title: 'Narrativa y Música',
        ideaKey: {
          title: 'El Arco Narrativo',
          content: 'Toda historia tiene: Introducción, Nudo (Problema) y Desenlace (Solución). La música debe cambiar según la tensión de la historia.',
        },
        tool: {
          name: 'Guion Gráfico (Storyboard)',
          description: 'Boceto en papel de la historia.',
          iconType: 'planning',
        },
        activity: {
          title: 'Escribir el Cuento',
          instructions: [
            'Escribe la historia en 3 párrafos.',
            'Asigna una emoción a cada párrafo (Alegría, Miedo, Calma).',
            'Elige qué instrumento representará al protagonista.',
          ],
        },
        quiz: {
          question: 'En el "Nudo" de la historia, ¿cómo suele ser la música?',
          options: ['Muy tranquila y silenciosa', 'Tensa, rápida o disonante', 'Siempre alegre', 'No hay música'],
          correctIndex: 1,
        },
      },
      {
        id: '3.3',
        title: 'Arte Visual',
        ideaKey: {
          title: 'Ilustración Digital',
          content: 'Las imágenes ayudan al oyente a situarse. El estilo visual debe coincidir con el estilo musical (ej. dibujos suaves para música suave).',
        },
        tool: {
          name: 'Dibujo / Fotos',
          description: 'Usa la cámara o lápices de colores.',
          iconType: 'design',
        },
        activity: {
          title: 'Crear Personajes',
          instructions: [
            'Dibuja al protagonista.',
            'Dibuja el escenario principal.',
            'Haz una foto de tu dibujo con buena luz.',
          ],
        },
        quiz: {
          question: '¿Qué es importante al fotografiar tu dibujo?',
          options: ['Que esté oscuro', 'Que haya buena luz y no salga borroso', 'Que salga tu pie', 'Usar muchos filtros'],
          correctIndex: 1,
        },
      },
      {
        id: '3.4',
        title: 'Montaje Final',
        ideaKey: {
          title: 'Edición Multimedía',
          content: 'Es hora de juntarlo todo. Sincronizar es la clave: la música debe cambiar justo cuando cambia la escena.',
        },
        tool: {
          name: 'Canva Video',
          description: 'Editor de arrastrar y soltar.',
          iconType: 'video',
        },
        activity: {
          title: 'Producción',
          instructions: [
            'Sube tus dibujos a Canva.',
            'Añade los textos.',
            'Sube los audios seleccionados.',
            'Ajusta la duración de las diapositivas al audio.',
          ],
        },
        quiz: {
          question: 'En la edición, ¿qué significa "sincronizar"?',
          options: ['Borrar todo', 'Hacer que coincidan en el tiempo imagen y sonido', 'Subir el volumen al máximo', 'Poner efectos aleatorios'],
          correctIndex: 1,
        },
      },
      {
        id: '3.5',
        title: 'Repaso Final',
        ideaKey: {
          title: 'Saberes Básicos',
          content: 'Antes de presentar, revisamos los conceptos técnicos: Altura, Duración, Intensidad y Timbre, aplicados a nuestro cuento.',
        },
        tool: {
          name: 'Checklist',
          description: 'Lista de comprobación.',
          iconType: 'planning',
        },
        activity: {
          title: 'Ensayo de Presentación',
          instructions: [
            'Proyecta tu video.',
            'Explica a un compañero qué instrumentos suenan.',
            'Comprueba que el volumen está equilibrado.',
          ],
        },
        quiz: {
          question: '¿Cuál de estos NO es una cualidad del sonido?',
          options: ['Altura', 'Duración', 'Timbre', 'Precio'],
          correctIndex: 3,
        },
      },
    ],
  },
];

export const getIcon = (type: string, props: any) => {
  switch (type) {
    case 'audio': return <Mic {...props} />;
    case 'video': return <Video {...props} />;
    case 'design': return <PenTool {...props} />;
    case 'planning': return <ListTodo {...props} />;
    case 'christmas': return <Music {...props} />;
    case 'party': return <Castle {...props} />;
    case 'book': return <BookOpen {...props} />;
    default: return <Layers {...props} />;
  }
};
