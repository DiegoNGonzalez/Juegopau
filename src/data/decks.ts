import type { Card, DeckId, DeckMeta, LevelId, LevelMeta } from '../types/game';

export const DECKS: DeckMeta[] = [
  {
    "id": "original",
    "title": "Che, Contame",
    "subtitle": "75 preguntas en tres niveles para charlar sin filtro, más el Cierre.",
    "accentColor": "#fb6668",
    "isDarkAtmosphere": false,
    "levelIds": [
      "original-n1",
      "original-n2",
      "original-n3",
      "original-cierre"
    ],
    "rules": [
      {
        "number": "01",
        "title": "Arranquen por Nivel 1, siempre.",
        "body": "Es el que menos fricción tiene, sin importar cuánto se conozcan ya."
      },
      {
        "number": "02",
        "title": "Se van turnando para leer.",
        "body": "Uno lee la carta en voz alta y la responden los dos, uno después del otro. Todos hablan de todo."
      },
      {
        "number": "03",
        "title": "No hay respuestas correctas, solo honestas.",
        "body": "La idea es escucharse de verdad, sin apuro y sin ponerse a prueba."
      },
      {
        "number": "04",
        "title": "Si algo no te pasó, contestá algo parecido.",
        "body": "La anécdota la ponés vos. La que no quieras contestar, pasala: que fluya, no que se sienta examen."
      }
    ]
  },
  {
    "id": "picante",
    "title": "Che, Picante",
    "subtitle": "60 cartas que suben de a poco en cuatro tramos, de Rompehielo a Retos Picantes.",
    "accentColor": "#c3213f",
    "isDarkAtmosphere": true,
    "levelIds": [
      "picante-n1",
      "picante-n2",
      "picante-n3",
      "picante-bonus"
    ],
    "rules": [
      {
        "number": "01",
        "title": "Es para dos personas.",
        "body": "Pensado para jugar de a dos, sin apuro y con total confianza."
      },
      {
        "number": "02",
        "title": "Se juega solo si los dos quieren jugar.",
        "body": "Cualquiera puede bajar el ritmo o pasar una carta sin dar explicaciones."
      },
      {
        "number": "03",
        "title": "Sube de a poco en cuatro tramos.",
        "body": "Arranca en Rompehielo, pasa por Subiendo la temperatura e Intimidad, y cierra con Bonus · Retos Picantes."
      }
    ]
  },
  {
    "id": "retos",
    "title": "Retos",
    "subtitle": "30 desafíos sin orden para jugar solos o intercalar en cualquier momento.",
    "accentColor": "#238779",
    "isDarkAtmosphere": false,
    "levelIds": [
      "retos-all"
    ],
    "rules": [
      {
        "number": "01",
        "title": "No hace falta seguir ningún orden.",
        "body": "Se juega en cualquier momento, solo o mezclado con el mazo principal: antes, después o al mismo tiempo."
      },
      {
        "number": "02",
        "title": "Son más de acción que de palabra.",
        "body": "Algunos piden actuar, otros inventar, otros animarse un poco más de lo normal."
      },
      {
        "number": "03",
        "title": "Si alguno no va, se pasa sin drama, como siempre.",
        "body": "La regla de oro se mantiene: divertirse sin incomodarse."
      }
    ]
  }
];

export const LEVELS: LevelMeta[] = [
  {
    "id": "original-n1",
    "deckId": "original",
    "title": "Nivel 1 · Rompehielo",
    "shortTitle": "Rompehielo",
    "subtitle": "25 cartas para arrancar liviano y reírse.",
    "bgColor": "#f2a83b",
    "textColor": "#1a1817",
    "order": 1
  },
  {
    "id": "original-n2",
    "deckId": "original",
    "title": "Nivel 2 · Conociéndose",
    "shortTitle": "Conociéndose",
    "subtitle": "25 preguntas de recuerdos, valores e historias.",
    "bgColor": "#d94d29",
    "textColor": "#ffffff",
    "order": 2
  },
  {
    "id": "original-n3",
    "deckId": "original",
    "title": "Nivel 3 · Profundizando",
    "shortTitle": "Profundizando",
    "subtitle": "25 cartas honestas para mirar más adentro.",
    "bgColor": "#8c3a62",
    "textColor": "#ffffff",
    "order": 4
  },
  {
    "id": "original-cierre",
    "deckId": "original",
    "title": "Cierre",
    "shortTitle": "Cierre",
    "subtitle": "Un minuto en silencio mirándose a los ojos.",
    "bgColor": "#e8b33d",
    "textColor": "#1a1817",
    "order": 9,
    "isBonusOrClosing": true
  },
  {
    "id": "retos-all",
    "deckId": "retos",
    "title": "Retos",
    "shortTitle": "Retos",
    "subtitle": "30 desafíos cortos de acción y humor.",
    "bgColor": "#238779",
    "textColor": "#ffffff",
    "order": 3
  },
  {
    "id": "picante-n1",
    "deckId": "picante",
    "title": "Nivel 1 · Rompehielo",
    "shortTitle": "Picante 1",
    "subtitle": "15 cartas para encender la charla.",
    "bgColor": "#8f485c",
    "textColor": "#ffffff",
    "order": 5,
    "isPicante": true
  },
  {
    "id": "picante-n2",
    "deckId": "picante",
    "title": "Nivel 2 · Subiendo la temperatura",
    "shortTitle": "Temperatura",
    "subtitle": "15 cartas más directas y cercanas.",
    "bgColor": "#c3213f",
    "textColor": "#ffffff",
    "order": 6,
    "isPicante": true
  },
  {
    "id": "picante-n3",
    "deckId": "picante",
    "title": "Nivel 3 · Intimidad",
    "shortTitle": "Intimidad",
    "subtitle": "15 cartas sin rodeos sobre deseo y fantasías.",
    "bgColor": "#5b2142",
    "textColor": "#ffffff",
    "order": 7,
    "isPicante": true
  },
  {
    "id": "picante-bonus",
    "deckId": "picante",
    "title": "Bonus · Retos Picantes",
    "shortTitle": "Bonus Picante",
    "subtitle": "15 desafíos físicos y de contacto suave.",
    "bgColor": "#49111f",
    "textColor": "#ffffff",
    "order": 8,
    "isBonusOrClosing": true,
    "isPicante": true
  }
];

export const DECK_BY_ID: Record<DeckId, DeckMeta> = Object.fromEntries(
  DECKS.map((d) => [d.id, d]),
) as Record<DeckId, DeckMeta>;

export const LEVEL_BY_ID: Record<LevelId, LevelMeta> = Object.fromEntries(
  LEVELS.map((l) => [l.id, l]),
) as Record<LevelId, LevelMeta>;

export const BASE_CARDS: Card[] = [
  {
    "id": "original-n1-01",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 1,
    "text": "¿Cuál fue la mentira más ridícula que le dijiste a un profesor para no rendir un examen?",
    "originalText": "¿Cuál fue la mentira más ridícula que le dijiste a un profesor para no rendir un examen?"
  },
  {
    "id": "original-n1-02",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 2,
    "text": "Contame la última vez que te reíste tan fuerte que te dolió la panza.",
    "originalText": "Contame la última vez que te reíste tan fuerte que te dolió la panza."
  },
  {
    "id": "original-n1-03",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 3,
    "text": "Contame qué es lo último que compraste sin necesitarlo para nada, y no te arrepentís ni un poco.",
    "originalText": "Contame qué es lo último que compraste sin necesitarlo para nada, y no te arrepentís ni un poco."
  },
  {
    "id": "original-n1-04",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 4,
    "text": "¿Qué canción no podés escuchar sin cantarla entera, aunque estés en el medio de la calle?",
    "originalText": "¿Qué canción no podés escuchar sin cantarla entera, aunque estés en el medio de la calle?"
  },
  {
    "id": "original-n1-05",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 5,
    "text": "Tenés 30 segundos para convencerme de ir a tu barrio antes que al mío. Arrancá.",
    "originalText": "Tenés 30 segundos para convencerme de ir a tu barrio antes que al mío. Arrancá.",
    "timerSeconds": 30
  },
  {
    "id": "original-n1-06",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 6,
    "text": "Contame el regalo más raro que recibiste.",
    "originalText": "Contame el regalo más raro que recibiste."
  },
  {
    "id": "original-n1-07",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 7,
    "text": "Contame de qué te disfrazaste la mejor vez de tu vida, o la peor.",
    "originalText": "Contame de qué te disfrazaste la mejor vez de tu vida, o la peor."
  },
  {
    "id": "original-n1-08",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 8,
    "text": "Si tu día de hoy fuera una película, ¿qué género sería y por qué?",
    "originalText": "Si tu día de hoy fuera una película, ¿qué género sería y por qué?"
  },
  {
    "id": "original-n1-09",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 9,
    "text": "Si tuvieras que inventar un deporte nuevo ahora mismo, ¿cómo se jugaría?",
    "originalText": "Si tuvieras que inventar un deporte nuevo ahora mismo, ¿cómo se jugaría?"
  },
  {
    "id": "original-n1-10",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 10,
    "text": "¿Con qué famoso te gustaría encontrarte, y qué le preguntarías?",
    "originalText": "¿Con qué famoso te gustaría encontrarte, y qué le preguntarías?"
  },
  {
    "id": "original-n1-11",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 11,
    "text": "¿Cuál es la palabra o frase que decís todo el tiempo y ni te das cuenta?",
    "originalText": "¿Cuál es la palabra o frase que decís todo el tiempo y ni te das cuenta?"
  },
  {
    "id": "original-n1-12",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 12,
    "text": "¿Cuál es la serie, película o banda que vas a defender pase lo que digan los demás?",
    "originalText": "¿Cuál es la serie, película o banda que vas a defender pase lo que digan los demás?"
  },
  {
    "id": "original-n1-13",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 13,
    "text": "Si tuvieras que elegir un trabajo completamente distinto al tuyo por un año, ¿cuál sería?",
    "originalText": "Si tuvieras que elegir un trabajo completamente distinto al tuyo por un año, ¿cuál sería?"
  },
  {
    "id": "original-n1-14",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 14,
    "text": "Si tuvieras que describir a tu mejor amigo/a con una sola anécdota, ¿cuál elegís?",
    "originalText": "Si tuvieras que describir a tu mejor amigo/a con una sola anécdota, ¿cuál elegís?"
  },
  {
    "id": "original-n1-15",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 15,
    "text": "¿Cuál es la mejor decisión random que tomaste este año, sin pensarla mucho?",
    "originalText": "¿Cuál es la mejor decisión random que tomaste este año, sin pensarla mucho?"
  },
  {
    "id": "original-n1-16",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 16,
    "text": "¿Qué es algo que te costó mucho aprender a hacer y ahora te parece obvio?",
    "originalText": "¿Qué es algo que te costó mucho aprender a hacer y ahora te parece obvio?"
  },
  {
    "id": "original-n1-17",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 17,
    "text": "Si tuvieras que mudarte mañana a otra ciudad del país, ¿cuál elegís y qué es lo primero que harías ahí?",
    "originalText": "Si tuvieras que mudarte mañana a otra ciudad del país, ¿cuál elegís y qué es lo primero que harías ahí?"
  },
  {
    "id": "original-n1-18",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 18,
    "text": "¿Qué es lo primero que harías si te ganaras la lotería mañana?",
    "originalText": "¿Qué es lo primero que harías si te ganaras la lotería mañana?"
  },
  {
    "id": "original-n1-19",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 19,
    "text": "Nombren, entre los dos, tres cosas que descubrieron que tienen en común desde que están juntos.",
    "originalText": "Nombren, entre los dos, tres cosas que parecen tener en común."
  },
  {
    "id": "original-n1-20",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 20,
    "text": "¿Te gustaría ser famoso/a? ¿De qué forma?",
    "originalText": "¿Te gustaría ser famoso/a? ¿De qué forma?"
  },
  {
    "id": "original-n1-21",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 21,
    "text": "Contame la vez que te perdiste en un lugar y terminaste en algo completamente inesperado.",
    "originalText": "Contame la vez que te perdiste en un lugar y terminaste en algo completamente inesperado."
  },
  {
    "id": "original-n1-22",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 22,
    "text": "¿Cómo sería para vos un día \"perfecto\"?",
    "originalText": "¿Cómo sería para vos un día \"perfecto\"?"
  },
  {
    "id": "original-n1-23",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 23,
    "text": "Contame algo chiquito que hiciste esta semana y que te dejó con buena onda todo el día.",
    "originalText": "Contame algo chiquito que hiciste esta semana y que te dejó con buena onda todo el día."
  },
  {
    "id": "original-n1-24",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 24,
    "text": "Contame algo gracioso que hiciste una sola vez en tu vida y juraste no repetir.",
    "originalText": "Contame algo gracioso que hiciste una sola vez en tu vida y juraste no repetir."
  },
  {
    "id": "original-n1-25",
    "deckId": "original",
    "levelId": "original-n1",
    "indexInLevel": 25,
    "text": "Si pudieras despertarte mañana con una cualidad o habilidad nueva, ¿cuál elegirías?",
    "originalText": "Si pudieras despertarte mañana con una cualidad o habilidad nueva, ¿cuál elegirías?"
  },
  {
    "id": "original-n2-01",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 1,
    "text": "Contame la última vez que te reíste solo/a, sin que nadie más supiera por qué.",
    "originalText": "Contame la última vez que te reíste solo/a, sin que nadie más supiera por qué."
  },
  {
    "id": "original-n2-02",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 2,
    "text": "¿Por qué cosa de tu vida te sentís más agradecido/a?",
    "originalText": "¿Por qué cosa de tu vida te sentís más agradecido/a?"
  },
  {
    "id": "original-n2-03",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 3,
    "text": "Contame cómo era tu grupo de amigos en el secundario y quién eras vos ahí.",
    "originalText": "Contame cómo era tu grupo de amigos en el secundario y quién eras vos ahí."
  },
  {
    "id": "original-n2-04",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 4,
    "text": "Contame la vez que te metiste en un lío por defender a alguien.",
    "originalText": "Contame la vez que te metiste en un lío por defender a alguien."
  },
  {
    "id": "original-n2-05",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 5,
    "text": "¿Cuál es el mayor logro de tu vida hasta ahora?",
    "originalText": "¿Cuál es el mayor logro de tu vida hasta ahora?"
  },
  {
    "id": "original-n2-06",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 6,
    "text": "Si tuvieras que elegir entre vivir un año entero viajando solo/a o quedarte en tu ciudad rodeado/a de tu gente, pero no las dos, ¿qué elegís y por qué?",
    "originalText": "Si tuvieras que elegir entre vivir un año entero viajando solo/a o quedarte en tu ciudad rodeado/a de tu gente, pero no las dos, ¿qué elegís y por qué?"
  },
  {
    "id": "original-n2-07",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 7,
    "text": "¿Cuál es tu recuerdo más preciado?",
    "originalText": "¿Cuál es tu recuerdo más preciado?"
  },
  {
    "id": "original-n2-08",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 8,
    "text": "¿Qué significa la amistad para vos?",
    "originalText": "¿Qué significa la amistad para vos?"
  },
  {
    "id": "original-n2-09",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 9,
    "text": "¿Qué tipo de persona te gustaría ser para la gente que más te importa, de acá a unos años?",
    "originalText": "¿Qué tipo de persona te gustaría ser para la gente que más te importa, de acá a unos años?"
  },
  {
    "id": "original-n2-10",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 10,
    "text": "¿Qué es algo que todavía no sabés hacer pero te gustaría aprender antes de los próximos cinco años?",
    "originalText": "¿Qué es algo que todavía no sabés hacer pero te gustaría aprender antes de los próximos cinco años?"
  },
  {
    "id": "original-n2-11",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 11,
    "text": "¿Qué es algo que sabés que vas a priorizar en tu vida de acá en más, pase lo que pase?",
    "originalText": "¿Qué es algo que sabés que vas a priorizar en tu vida de acá en más, pase lo que pase?"
  },
  {
    "id": "original-n2-12",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 12,
    "text": "Contame algo en lo que estabas segurísimo/a y después resultó que no tenías ni idea.",
    "originalText": "Contame algo en lo que estabas segurísimo/a y después resultó que no tenías ni idea."
  },
  {
    "id": "original-n2-13",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 13,
    "text": "Si una bola de cristal te pudiera decir la verdad sobre vos, tu vida, tu futuro o lo que sea, ¿qué querrías saber?",
    "originalText": "Si una bola de cristal te pudiera decir la verdad sobre vos, tu vida, tu futuro o lo que sea, ¿qué querrías saber?"
  },
  {
    "id": "original-n2-14",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 14,
    "text": "¿Qué es lo primero que hacés cuando tenés un día horrible — a quién llamás, qué comés, qué mirás?",
    "originalText": "¿Qué es lo primero que hacés cuando tenés un día horrible — a quién llamás, qué comés, qué mirás?"
  },
  {
    "id": "original-n2-15",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 15,
    "text": "Contame algo que aprendiste solo/a, a los ponchazos, porque nadie te lo enseñó.",
    "originalText": "Contame algo que aprendiste solo/a, a los ponchazos, porque nadie te lo enseñó."
  },
  {
    "id": "original-n2-16",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 16,
    "text": "Si pudieras volver a vivir un año bueno completo de tu vida, uno que te gustaría repetir tal cual fue, ¿cuál elegís?",
    "originalText": "Si pudieras volver a vivir un año bueno completo de tu vida, uno que te gustaría repetir tal cual fue, ¿cuál elegís?"
  },
  {
    "id": "original-n2-17",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 17,
    "text": "¿Qué es lo que más extrañás de cómo eran las cosas antes de crecer?",
    "originalText": "¿Qué es lo que más extrañás de cómo eran las cosas antes de crecer?"
  },
  {
    "id": "original-n2-18",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 18,
    "text": "Si tuvieras que elegir entre tener mucho tiempo libre o mucha plata, pero no las dos, ¿qué elegís y por qué?",
    "originalText": "Si tuvieras que elegir entre tener mucho tiempo libre o mucha plata, pero no las dos, ¿qué elegís y por qué?"
  },
  {
    "id": "original-n2-19",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 19,
    "text": "¿Cuál es la excusa más patética que usaste alguna vez para cancelar un plan con amigos?",
    "originalText": "¿Cuál es la excusa más patética que usaste alguna vez para cancelar un plan con amigos?"
  },
  {
    "id": "original-n2-20",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 20,
    "text": "Contame cuál fue el apodo más raro que te pusieron, y de dónde salió.",
    "originalText": "Contame cuál fue el apodo más raro que te pusieron, y de dónde salió."
  },
  {
    "id": "original-n2-21",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 21,
    "text": "¿Cuál es la teoría conspirativa más ridícula que en el fondo un poco creés?",
    "originalText": "¿Cuál es la teoría conspirativa más ridícula que en el fondo un poco creés?"
  },
  {
    "id": "original-n2-22",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 22,
    "text": "Contame algo que hacés distinto a como lo hace todo el mundo, y estás convencido/a de que tenés razón.",
    "originalText": "Contame algo que hacés distinto a como lo hace todo el mundo, y estás convencido/a de que tenés razón."
  },
  {
    "id": "original-n2-23",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 23,
    "text": "Contame el mejor consejo que te dio alguien mayor y que todavía usás.",
    "originalText": "Contame el mejor consejo que te dio alguien mayor y que todavía usás."
  },
  {
    "id": "original-n2-24",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 24,
    "text": "Turnándose, compartan algo que consideren una característica positiva del otro. Cinco en total, cada uno.",
    "originalText": "Turnándose, compartan algo que consideren una característica positiva del otro. Cinco en total, cada uno."
  },
  {
    "id": "original-n2-25",
    "deckId": "original",
    "levelId": "original-n2",
    "indexInLevel": 25,
    "text": "Si en cinco años pudieras mirar atrás y sentir orgullo de una sola decisión que tomaste a propósito este año, ¿cuál te gustaría que fuera?",
    "originalText": "Si en cinco años pudieras mirar atrás y sentir orgullo de una sola decisión que tomaste a propósito este año, ¿cuál te gustaría que fuera?"
  },
  {
    "id": "original-n3-01",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 1,
    "text": "¿Qué tipo de compañero/a te gustaría ser vos en la etapa que viene de nuestra relación?",
    "originalText": "¿Qué tipo de compañero/a te gustaría ser vos en el próximo vínculo importante que construyas?"
  },
  {
    "id": "original-n3-02",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 2,
    "text": "¿Cuál es la creencia sobre el amor que tenías de más chico/a y ya no sostenés?",
    "originalText": "¿Cuál es la creencia sobre el amor que tenías de más chico/a y ya no sostenés?"
  },
  {
    "id": "original-n3-03",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 3,
    "text": "¿Qué es algo que te da un poco de miedo pero te gustaría animarte a hacer en el próximo tiempo?",
    "originalText": "¿Qué es algo que te da un poco de miedo pero te gustaría animarte a hacer en el próximo tiempo?"
  },
  {
    "id": "original-n3-04",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 4,
    "text": "¿Qué necesitás sentir en un vínculo para saber que vale la pena construir algo a largo plazo?",
    "originalText": "¿Qué necesitás sentir en un vínculo para saber que vale la pena construir algo a largo plazo?"
  },
  {
    "id": "original-n3-05",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 5,
    "text": "¿Qué te hace sentir que pertenecés de verdad a un lugar o a un grupo?",
    "originalText": "¿Qué te hace sentir que pertenecés de verdad a un lugar o a un grupo?"
  },
  {
    "id": "original-n3-06",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 6,
    "text": "Contame una vez que elegiste ser honesto/a aunque te costara caro.",
    "originalText": "Contame una vez que elegiste ser honesto/a aunque te costara caro."
  },
  {
    "id": "original-n3-07",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 7,
    "text": "Contame un momento en el que te sorprendiste a vos mismo/a siendo más fuerte de lo que pensabas.",
    "originalText": "Contame un momento en el que te sorprendiste a vos mismo/a siendo más fuerte de lo que pensabas."
  },
  {
    "id": "original-n3-08",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 8,
    "text": "¿Qué es algo que la gente piensa de vos apenas te conoce, y que no tiene nada que ver con cómo sos en realidad?",
    "originalText": "¿Qué es algo que la gente piensa de vos apenas te conoce, y que no tiene nada que ver con cómo sos en realidad?"
  },
  {
    "id": "original-n3-09",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 9,
    "text": "Contame algo de tu infancia que todavía te da un poco de vergüenza admitir.",
    "originalText": "Contame algo de tu infancia que todavía te da un poco de vergüenza admitir."
  },
  {
    "id": "original-n3-10",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 10,
    "text": "Contame una expectativa que tu familia tenía sobre vos que decidiste no cumplir.",
    "originalText": "Contame una expectativa que tu familia tenía sobre vos que decidiste no cumplir."
  },
  {
    "id": "original-n3-11",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 11,
    "text": "¿Qué tan cercana y cálida es tu familia? ¿Sentís que tu infancia fue más feliz que la de la mayoría?",
    "originalText": "¿Qué tan cercana y cálida es tu familia? ¿Sentís que tu infancia fue más feliz que la de la mayoría?"
  },
  {
    "id": "original-n3-12",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 12,
    "text": "Si pudieras cambiar algo de cómo te criaron, ¿qué sería?",
    "originalText": "Si pudieras cambiar algo de cómo te criaron, ¿qué sería?"
  },
  {
    "id": "original-n3-13",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 13,
    "text": "Pensá en la persona que más te sostuvo en un momento difícil — ¿qué hizo exactamente que te hizo sentir así?",
    "originalText": "Pensá en la persona que más te sostuvo en un momento difícil — ¿qué hizo exactamente que te hizo sentir así?"
  },
  {
    "id": "original-n3-14",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 14,
    "text": "Decile a tu pareja, con total honestidad, qué te gusta de él/ella: algo que nunca te cansás de notar o que hace mucho no le decís.",
    "originalText": "Decile a tu cita, con total honestidad, qué te gusta de él/ella — algo que no le dirías a alguien recién conocido."
  },
  {
    "id": "original-n3-15",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 15,
    "text": "Compartan, cada uno, un momento vergonzoso de sus vidas.",
    "originalText": "Compartan, cada uno, un momento vergonzoso de sus vidas."
  },
  {
    "id": "original-n3-16",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 16,
    "text": "¿Qué necesitás de alguien para sentir que podés confiar del todo?",
    "originalText": "¿Qué necesitás de alguien para sentir que podés confiar del todo?"
  },
  {
    "id": "original-n3-17",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 17,
    "text": "Contame algo que te da un poco de miedo decir en voz alta, aunque sea chico.",
    "originalText": "Contame algo que te da un poco de miedo decir en voz alta, aunque sea chico."
  },
  {
    "id": "original-n3-18",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 18,
    "text": "¿Qué necesitás escuchar de alguien para sentir que de verdad te está viendo?",
    "originalText": "¿Qué necesitás escuchar de alguien para sentir que de verdad te está viendo?"
  },
  {
    "id": "original-n3-19",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 19,
    "text": "¿Cuál es el patrón que te das cuenta que repetís en tus vínculos, para bien o para mal?",
    "originalText": "¿Cuál es el patrón que te das cuenta que repetís en tus vínculos, para bien o para mal?"
  },
  {
    "id": "original-n3-20",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 20,
    "text": "¿Qué parte de vos te costó más aceptar, y qué te ayudó a hacerlo?",
    "originalText": "¿Qué parte de vos te costó más aceptar, y qué te ayudó a hacerlo?"
  },
  {
    "id": "original-n3-21",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 21,
    "text": "¿Cuál es el miedo que tenés para el futuro que casi nunca decís en voz alta?",
    "originalText": "¿Cuál es el miedo que tenés para el futuro que casi nunca decís en voz alta?"
  },
  {
    "id": "original-n3-22",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 22,
    "text": "¿Qué es lo que más te gustaría que alguien entendiera de vos sin tener que explicarlo?",
    "originalText": "¿Qué es lo que más te gustaría que alguien entendiera de vos sin tener que explicarlo?"
  },
  {
    "id": "original-n3-23",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 23,
    "text": "¿Cuándo fue la última vez que lloraste frente a otra persona? ¿Y solo/a?",
    "originalText": "¿Cuándo fue la última vez que lloraste frente a otra persona? ¿Y solo/a?"
  },
  {
    "id": "original-n3-24",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 24,
    "text": "Contale a tu pareja tu historia de vida (o una etapa que todavía no le contaste a fondo) con el mayor detalle posible, en cuatro minutos.",
    "originalText": "Contale a tu cita tu historia de vida con el mayor detalle posible, en cuatro minutos.",
    "timerSeconds": 240
  },
  {
    "id": "original-n3-25",
    "deckId": "original",
    "levelId": "original-n3",
    "indexInLevel": 25,
    "text": "Compartí un problema personal real y pedile a tu pareja un consejo sobre cómo manejarlo. Después, pedile que te diga cómo parece que te sentís respecto a ese problema, sin que se lo hayas dicho vos.",
    "originalText": "Compartí un problema personal real y pedile a tu cita un consejo sobre cómo manejarlo. Después, pedile que te diga cómo parece que te sentís respecto a ese problema, sin que se lo hayas dicho vos."
  },
  {
    "id": "original-cierre-01",
    "deckId": "original",
    "levelId": "original-cierre",
    "indexInLevel": 1,
    "text": "Sin hablar. Un minuto entero mirándose a los ojos, nada más. Cuando termine, el mazo termina con ustedes.",
    "originalText": "Sin hablar. Un minuto entero mirándose a los ojos, nada más. Cuando termine, el mazo termina con ustedes.",
    "timerSeconds": 60
  },
  {
    "id": "retos-all-01",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 1,
    "text": "Sacate ahora mismo una selfie con tu pareja, y mostrásela así como salió.",
    "originalText": "Sacate ahora mismo una selfie con tu cita, y mostrásela así como salió."
  },
  {
    "id": "retos-all-02",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 2,
    "text": "Pulseada de dedos (solo el índice, sentados) al mejor de 3 — el que pierde le debe un chocolate al ganador.",
    "originalText": "Pulseada de dedos (solo el índice, sentados) al mejor de 3 — el que pierde le debe un chocolate al ganador."
  },
  {
    "id": "retos-all-03",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 3,
    "text": "Contale a tu pareja, actuado, cómo reaccionó tu mejor amigo/a cuando le contaste que estaban saliendo.",
    "originalText": "Contale a tu cita, actuado, cómo reaccionó tu mejor amigo/a cuando le dijiste que tenías esta cita."
  },
  {
    "id": "retos-all-04",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 4,
    "text": "Describí a tu pareja usando solo emojis, en voz alta, sin explicar ninguno.",
    "originalText": "Describí a tu cita usando solo emojis, en voz alta, sin explicar ninguno."
  },
  {
    "id": "retos-all-05",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 5,
    "text": "Digan los dos a la vez, en una sola palabra, cómo viene la noche hasta ahora.",
    "originalText": "Digan los dos a la vez, en una sola palabra, cómo va la cita hasta ahora."
  },
  {
    "id": "retos-all-06",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 6,
    "text": "Contale a tu pareja la mentira más ridícula que le dijiste a tus papás de chico, en 20 segundos.",
    "originalText": "Contale a tu cita la mentira más ridícula que le dijiste a tus papás de chico, en 20 segundos.",
    "timerSeconds": 20
  },
  {
    "id": "retos-all-07",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 7,
    "text": "Mostrale a tu pareja algo random que tenés a mano, en la mochila o en la cartera, y contale por qué lo llevás.",
    "originalText": "Mostrale a tu cita algo random que tenés en la mochila o la cartera, y contale por qué lo llevás."
  },
  {
    "id": "retos-all-08",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 8,
    "text": "Sentados, midan quién aguanta más tiempo sin parpadear mirándose — el que pierde hace lo que el ganador quiera.",
    "originalText": "Sentados, midan quién aguanta más tiempo sin parpadear mirándose — el que pierde hace lo que el ganador quiera."
  },
  {
    "id": "retos-all-09",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 9,
    "text": "Inventen ahora mismo un apodo para cada uno, y a partir de hoy así se llaman.",
    "originalText": "Inventen ahora mismo un apodo para cada uno, y a partir de hoy así se llaman."
  },
  {
    "id": "retos-all-10",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 10,
    "text": "Abran el celular, busquen la primera palabra rara que aparezca en las noticias, y armen una historia inventada con ella.",
    "originalText": "Abran el celular, busquen la primera palabra rara que aparezca en las noticias, y armen una historia inventada con ella."
  },
  {
    "id": "retos-all-11",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 11,
    "text": "Al mismo tiempo, digan qué palabra usarían para describir al otro hoy.",
    "originalText": "Al mismo tiempo, digan qué palabra usarían para describir al otro hasta ahora."
  },
  {
    "id": "retos-all-12",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 12,
    "text": "Hacé una imitación de 10 segundos de alguien público (un famoso, un personaje), y que tu pareja adivine quién es.",
    "originalText": "Hacé una imitación de 10 segundos de alguien público (un famoso, un personaje), y que tu cita adivine quién es.",
    "timerSeconds": 10
  },
  {
    "id": "retos-all-13",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 13,
    "text": "Elegí un objeto de la mesa y armale una historia inventada de por qué es mágico.",
    "originalText": "Elegí un objeto de la mesa y armale una historia inventada de por qué es mágico."
  },
  {
    "id": "retos-all-14",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 14,
    "text": "Mostrale a tu pareja la última foto que sacaste hoy en el celular, sin explicar antes qué es.",
    "originalText": "Mostrale a tu cita la última foto que sacaste antes de venir, sin explicar antes qué es."
  },
  {
    "id": "retos-all-15",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 15,
    "text": "Contale a tu pareja qué fue lo primero que notaste de ella/él hoy.",
    "originalText": "Contale a tu cita qué fue lo primero que notaste de ella/él cuando llegó hoy."
  },
  {
    "id": "retos-all-16",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 16,
    "text": "Hacé de guía turístico/a por 30 segundos y contale a tu pareja un dato real o inventado del lugar donde están.",
    "originalText": "Hacé de guía turístico/a por 30 segundos y contale a tu cita un dato real o inventado del lugar donde están.",
    "timerSeconds": 30
  },
  {
    "id": "retos-all-17",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 17,
    "text": "Actuá, sin palabras, cómo te sentís en este momento, y que tu pareja adivine la emoción.",
    "originalText": "Actuá, sin palabras, cómo te sentís en este momento de la cita — que tu cita adivine la emoción."
  },
  {
    "id": "retos-all-18",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 18,
    "text": "Inventen ahora mismo una regla nueva y absurda que van a seguir el resto de la noche, por ejemplo no decir una palabra en particular o brindar antes de cada frase importante.",
    "originalText": "Inventen ahora mismo una regla nueva y absurda que van a seguir el resto de la cita — por ejemplo, no decir una palabra en particular, o brindar antes de cada frase importante."
  },
  {
    "id": "retos-all-19",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 19,
    "text": "Elijan entre los dos una palabra prohibida para el resto de la noche: si a alguno se le escapa, le debe un trago o un mimo al otro.",
    "originalText": "Elijan entre los dos una palabra prohibida para el resto de la cita — si a alguno se le escapa, le debe un trago al otro."
  },
  {
    "id": "retos-all-20",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 20,
    "text": "Hagan un brindis improvisado por algo random que pasó hoy.",
    "originalText": "Hagan un brindis improvisado por algo random que pasó hoy antes de la cita."
  },
  {
    "id": "retos-all-21",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 21,
    "text": "Elegí una canción ahora mismo y cantale el estribillo a tu pareja, aunque desafines.",
    "originalText": "Elegí una canción ahora mismo y cantale el estribillo a tu cita, aunque desafines."
  },
  {
    "id": "retos-all-22",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 22,
    "text": "Palmas juntas, sostengan la mirada 5 segundos sin reírse — el que se ríe primero cuenta un dato random de sí mismo.",
    "originalText": "Palmas juntas, sostengan la mirada 5 segundos sin reírse — el que se ríe primero cuenta un dato random de sí mismo.",
    "timerSeconds": 5
  },
  {
    "id": "retos-all-23",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 23,
    "text": "Contale a tu pareja un talento inútil que tenés, y demostráselo ahí mismo si se puede.",
    "originalText": "Contale a tu cita un talento inútil que tenés, y demostráselo ahí mismo si se puede."
  },
  {
    "id": "retos-all-24",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 24,
    "text": "Al mismo tiempo, digan si hoy están más relajados o más cómplices que cuando arrancó la noche.",
    "originalText": "Al mismo tiempo, digan si están más nerviosos o más cómodos que al principio de la cita."
  },
  {
    "id": "retos-all-25",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 25,
    "text": "Elijan juntos un superpoder random para hoy, y digan qué harían con él ahora mismo.",
    "originalText": "Elijan juntos un superpoder random para hoy, y digan qué harían con él ahora mismo."
  },
  {
    "id": "retos-all-26",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 26,
    "text": "Contale a tu pareja el consejo más inútil que te dieron alguna vez, actuando la voz de quien te lo dio.",
    "originalText": "Contale a tu cita el consejo más inútil que te dieron alguna vez, actuando la voz de quien te lo dio."
  },
  {
    "id": "retos-all-27",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 27,
    "text": "Hacé mímica de una profesión random durante 10 segundos y que tu pareja adivine cuál es.",
    "originalText": "Hacé mímica de una profesión random durante 10 segundos y que tu cita adivine cuál es.",
    "timerSeconds": 10
  },
  {
    "id": "retos-all-28",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 28,
    "text": "Contale a tu pareja el último meme o video que te hizo reír de verdad, actuando tu reacción al verlo.",
    "originalText": "Contale a tu cita el último meme o video que te hizo reír de verdad, actuando tu reacción al verlo."
  },
  {
    "id": "retos-all-29",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 29,
    "text": "Definan el emoji que resume esta noche y mándenselo por mensaje ahí mismo, en simultáneo.",
    "originalText": "Definan el emoji que resume esta cita y mándenselo por mensaje ahí mismo, en simultáneo."
  },
  {
    "id": "retos-all-30",
    "deckId": "retos",
    "levelId": "retos-all",
    "indexInLevel": 30,
    "text": "Prometan ahora mismo algo simple para la próxima salida que hagan juntos.",
    "originalText": "Prometan ahora mismo algo simple para la próxima vez que se vean, haya o no haya próxima vez."
  },
  {
    "id": "picante-n1-01",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 1,
    "text": "¿Qué fue lo primero que te atrajo de mí hoy, antes de que dijera una palabra?",
    "originalText": "¿Qué fue lo primero que te atrajo de mí hoy, antes de que dijera una palabra?"
  },
  {
    "id": "picante-n1-02",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 2,
    "text": "Contá la frase más careta que se te ocurrió usar hoy para impresionarme, la hayas dicho o no.",
    "originalText": "Contá la frase más careta que se te ocurrió usar hoy para impresionarme, la hayas dicho o no."
  },
  {
    "id": "picante-n1-03",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 3,
    "text": "Confesá qué fue lo último que pensaste, en silencio, mientras yo hablaba de otra cosa.",
    "originalText": "Confesá qué fue lo último que pensaste, en silencio, mientras yo hablaba de otra cosa."
  },
  {
    "id": "picante-n1-04",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 4,
    "text": "Confesá el momento exacto de hoy en el que se te cruzó la idea de que esta noche podría terminar distinto a como empezó.",
    "originalText": "Confesá el momento exacto de hoy en el que se te cruzó la idea de que esta noche podría terminar distinto a como empezó."
  },
  {
    "id": "picante-n1-05",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 5,
    "text": "Admití algo que hiciste esta noche para gustarme, aunque no funcionó como esperabas.",
    "originalText": "Admití algo que hiciste esta noche para gustarme, aunque no funcionó como esperabas."
  },
  {
    "id": "picante-n1-06",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 6,
    "text": "¿Un cumplido a mis ojos o a mi boca? Elegís vos — pero me lo decís ahora, en voz alta, mirándome.",
    "originalText": "¿Un cumplido a mis ojos o a mi boca? Elegís vos — pero me lo decís ahora, en voz alta, mirándome."
  },
  {
    "id": "picante-n1-07",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 7,
    "text": "Hay una palabra que, dicha en el momento justo, te desarma. ¿Cuál es?",
    "originalText": "Hay una palabra que, dicha en el momento justo, te desarma. ¿Cuál es?"
  },
  {
    "id": "picante-n1-08",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 8,
    "text": "Tenés dos caminos: diez segundos de mirada fija sin hablar, o soltar un secreto que nunca contaste. Elegís uno.",
    "originalText": "Tenés dos caminos: diez segundos de mirada fija sin hablar, o soltar un secreto que nunca contaste. Elegís uno.",
    "timerSeconds": 10
  },
  {
    "id": "picante-n1-09",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 9,
    "text": "Decime qué gesto mío te generó más ganas de acercarte, sin que yo me diera cuenta.",
    "originalText": "Decime qué gesto mío te generó más ganas de acercarte, sin que yo me diera cuenta."
  },
  {
    "id": "picante-n1-10",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 10,
    "text": "Elegí un piropo que jamás dirías en voz alta a cualquiera, y decímelo a mí.",
    "originalText": "Elegí un piropo que jamás dirías en voz alta a cualquiera, y decímelo a mí."
  },
  {
    "id": "picante-n1-11",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 11,
    "text": "Susurrame —sin tocarme— qué apodo se te ocurrió ponerme y todavía no usaste.",
    "originalText": "Susurrame —sin tocarme— qué apodo se te ocurrió ponerme y todavía no usaste."
  },
  {
    "id": "picante-n1-12",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 12,
    "text": "Elegí: ¿te gusta más cuando te miro fijo o cuando finjo que no te miro?",
    "originalText": "Elegí: ¿te gusta más cuando te miro fijo o cuando finjo que no te miro?"
  },
  {
    "id": "picante-n1-13",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 13,
    "text": "Un lugar de acá sería perfecto para darnos un beso inolvidable esta noche. ¿Cuál, y por qué ahí?",
    "originalText": "Un lugar de acá sería perfecto para nuestro primer beso, si pasara esta noche. ¿Cuál, y por qué ahí?"
  },
  {
    "id": "picante-n1-14",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 14,
    "text": "Si te preguntara ahora mismo qué querés que pase después de este juego, ¿qué me dirías sin pensarlo?",
    "originalText": "Si te preguntara ahora mismo qué querés que pase después de este juego, ¿qué me dirías sin pensarlo?"
  },
  {
    "id": "picante-n1-15",
    "deckId": "picante",
    "levelId": "picante-n1",
    "indexInLevel": 15,
    "text": "Una excusa creíble para acercarte más a mí ahora mismo — tenés que usarla ya.",
    "originalText": "Una excusa creíble para acercarte más a mí ahora mismo — tenés que usarla ya."
  },
  {
    "id": "picante-n2-01",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 1,
    "text": "Sin tocarme: describí dónde te gustaría besarme primero esta noche.",
    "originalText": "Sin tocarme: describí dónde te gustaría besarme primero esta noche."
  },
  {
    "id": "picante-n2-02",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 2,
    "text": "Una sola prenda mía se va esta noche — vos elegís cuál.",
    "originalText": "Una sola prenda mía se va esta noche — vos elegís cuál."
  },
  {
    "id": "picante-n2-03",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 3,
    "text": "Tenés veinte segundos para convencerme de que esta noche no termine todavía. Arrancá.",
    "originalText": "Tenés veinte segundos para convencerme de que esta noche no termine todavía. Arrancá.",
    "timerSeconds": 20
  },
  {
    "id": "picante-n2-04",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 4,
    "text": "¿Hubo un momento, aunque sea hoy, en el que pensaste en mí de forma que no deberías admitir en voz alta? ¿Cuál fue?",
    "originalText": "¿Hubo un momento, aunque sea hoy, en el que pensaste en mí de forma que no deberías admitir en voz alta? ¿Cuál fue?"
  },
  {
    "id": "picante-n2-05",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 5,
    "text": "¿Te resulta más sexy que te digan lo que van a hacerte, o que te sorprendan sin avisar?",
    "originalText": "¿Te resulta más sexy que te digan lo que van a hacerte, o que te sorprendan sin avisar?"
  },
  {
    "id": "picante-n2-06",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 6,
    "text": "Nos vamos ahora mismo, sin decir nada. ¿A dónde me llevás?",
    "originalText": "Nos vamos ahora mismo, sin decir nada. ¿A dónde me llevás?"
  },
  {
    "id": "picante-n2-07",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 7,
    "text": "Dulce, salado o amargo: elegí un gusto y decime con cuál asociás las ganas de besarme.",
    "originalText": "Dulce, salado o amargo: elegí un gusto y decime con cuál asociás las ganas de besarme."
  },
  {
    "id": "picante-n2-08",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 8,
    "text": "Describí, con lujo de detalle, el primer segundo de un beso mío que te deje sin aire.",
    "originalText": "Describí, con lujo de detalle, el primer segundo de un beso mío que te deje sin aire."
  },
  {
    "id": "picante-n2-09",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 9,
    "text": "Susurrame al oído —con palabras nomás— qué te gustaría que pase si se apagara la luz ahora.",
    "originalText": "Susurrame al oído —con palabras nomás— qué te gustaría que pase si se apagara la luz ahora."
  },
  {
    "id": "picante-n2-10",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 10,
    "text": "Confesá qué parte de mi cuerpo se te fue la vista más de una vez hoy.",
    "originalText": "Confesá qué parte de mi cuerpo se te fue la vista más de una vez hoy."
  },
  {
    "id": "picante-n2-11",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 11,
    "text": "Contame qué es lo primero que te gustaría escuchar salir de mi boca en voz baja.",
    "originalText": "Contame qué es lo primero que te gustaría escuchar salir de mi boca en voz baja."
  },
  {
    "id": "picante-n2-12",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 12,
    "text": "Describí la sensación que te gustaría que te deje mi mano si te tocara ahora.",
    "originalText": "Describí la sensación que te gustaría que te deje mi mano si te tocara ahora."
  },
  {
    "id": "picante-n2-13",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 13,
    "text": "¿Qué sonido mío te gustaría provocar esta noche, un suspiro o una risa baja?",
    "originalText": "¿Qué sonido mío te gustaría provocar esta noche, un suspiro o una risa baja?"
  },
  {
    "id": "picante-n2-14",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 14,
    "text": "¿Cuánto aguantarías sin besarme si te dijera que todavía no es momento?",
    "originalText": "¿Cuánto aguantarías sin besarme si te dijera que todavía no es momento?"
  },
  {
    "id": "picante-n2-15",
    "deckId": "picante",
    "levelId": "picante-n2",
    "indexInLevel": 15,
    "text": "Contame qué parte de esta charla ya te calentó más de lo que ibas a admitir.",
    "originalText": "Contame qué parte de esta charla ya te calentó más de lo que ibas a admitir."
  },
  {
    "id": "picante-n3-01",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 1,
    "text": "Hay una parte de vos que mostrás poco — ¿qué hace que hoy te den ganas de mostrarla?",
    "originalText": "Hay una parte de vos que mostrás poco — ¿qué hace que hoy te den ganas de mostrarla?"
  },
  {
    "id": "picante-n3-02",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 2,
    "text": "Elegí un solo detalle —nada más— de la fantasía que más se te repite, y contámelo.",
    "originalText": "Elegí un solo detalle —nada más— de la fantasía que más se te repite, y contámelo."
  },
  {
    "id": "picante-n3-03",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 3,
    "text": "Te frena que suene raro pedirlo, pero esta noche hay algo que querés pedirme. Pedilo.",
    "originalText": "Te frena que suene raro pedirlo, pero esta noche hay algo que querés pedirme. Pedilo."
  },
  {
    "id": "picante-n3-04",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 4,
    "text": "Decime, sin filtro, algo que te gustaría escuchar de mi boca esta noche.",
    "originalText": "Decime, sin filtro, algo que te gustaría escuchar de mi boca esta noche."
  },
  {
    "id": "picante-n3-05",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 5,
    "text": "Lo más honesto que podés decir sobre cuánto me deseás en este momento — decímelo.",
    "originalText": "Lo más honesto que podés decir sobre cuánto me deseás en este momento — decímelo."
  },
  {
    "id": "picante-n3-06",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 6,
    "text": "Elegí una zona de mi cuerpo que te genere más deseo que curiosidad, y explicame por qué justo esa.",
    "originalText": "Elegí una zona de mi cuerpo que te genere más deseo que curiosidad, y explicame por qué justo esa."
  },
  {
    "id": "picante-n3-07",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 7,
    "text": "Antes de que termine la noche, ¿qué es lo que más te urge que pase entre nosotros?",
    "originalText": "Antes de que termine la noche, ¿qué es lo que más te urge que pase entre nosotros?"
  },
  {
    "id": "picante-n3-08",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 8,
    "text": "Hay algo que te gustaría que haga sin que lo pidas — decímelo mirándome a los ojos.",
    "originalText": "Hay algo que te gustaría que haga sin que lo pidas — decímelo mirándome a los ojos."
  },
  {
    "id": "picante-n3-09",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 9,
    "text": "Describí, sin vueltas, qué harías si te dijera que esta noche mandás vos.",
    "originalText": "Describí, sin vueltas, qué harías si te dijera que esta noche mandás vos."
  },
  {
    "id": "picante-n3-10",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 10,
    "text": "Admití qué parte de vos se despierta cuando te hago esperar.",
    "originalText": "Admití qué parte de vos se despierta cuando te hago esperar."
  },
  {
    "id": "picante-n3-11",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 11,
    "text": "Entre ir despacio toda la noche o ir directo a lo que más te urge, ¿qué elegís y por qué?",
    "originalText": "Entre ir despacio toda la noche o ir directo a lo que más te urge, ¿qué elegís y por qué?"
  },
  {
    "id": "picante-n3-12",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 12,
    "text": "Tenés ganas de tener una parte mía más cerca ahora mismo — ¿cuál?",
    "originalText": "Tenés ganas de tener una parte mía más cerca ahora mismo — ¿cuál?"
  },
  {
    "id": "picante-n3-13",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 13,
    "text": "Admití hasta dónde te gustaría llegar esta noche si nadie te preguntara nada mañana.",
    "originalText": "Admití hasta dónde te gustaría llegar esta noche si nadie te preguntara nada mañana."
  },
  {
    "id": "picante-n3-14",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 14,
    "text": "Describí qué se te ocurre que podría pasar si te acercás un paso más ahora.",
    "originalText": "Describí qué se te ocurre que podría pasar si te acercás un paso más ahora."
  },
  {
    "id": "picante-n3-15",
    "deckId": "picante",
    "levelId": "picante-n3",
    "indexInLevel": 15,
    "text": "¿Qué necesitarías escuchar de mí, ahora mismo, para animarte a dar el próximo paso?",
    "originalText": "¿Qué necesitarías escuchar de mí, ahora mismo, para animarte a dar el próximo paso?"
  },
  {
    "id": "picante-bonus-01",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 1,
    "text": "Sirvan un trago, agarrados de la mano por debajo de la mesa, mirándose fijo a los ojos sin hablar hasta terminar.",
    "originalText": "Sirvan un trago, agarrados de la mano por debajo de la mesa, mirándose fijo a los ojos sin hablar hasta terminar."
  },
  {
    "id": "picante-bonus-02",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 2,
    "text": "Frente con frente, en silencio, cada uno cuenta un secreto que nunca le dijo a nadie más.",
    "originalText": "Frente con frente, en silencio, cada uno cuenta un secreto que nunca le dijo a nadie más."
  },
  {
    "id": "picante-bonus-03",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 3,
    "text": "Dale un beso a tu pareja en la palma de la mano y cerrale los dedos alrededor, despacio.",
    "originalText": "Dale un beso a tu compañer@ en la palma de la mano y cerrale los dedos alrededor, despacio."
  },
  {
    "id": "picante-bonus-04",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 4,
    "text": "Acercate y susurrale al oído, con tu mano apoyada en su nuca, algo que te gustaría hacerle esta noche.",
    "originalText": "Acercate y susurrale al oído, con tu mano apoyada en su nuca, algo que te gustaría hacerle esta noche."
  },
  {
    "id": "picante-bonus-05",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 5,
    "text": "Con un dedo, recorré despacio el brazo de tu pareja mientras le contás la fantasía más simple que tengas ganas de cumplir hoy.",
    "originalText": "Con un dedo, recorré despacio el brazo de tu compañer@ mientras le contás la fantasía más simple que tengas ganas de cumplir hoy."
  },
  {
    "id": "picante-bonus-06",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 6,
    "text": "Elijan una canción y bailen pegados treinta segundos, sin celular de por medio.",
    "originalText": "Elijan una canción y bailen pegados treinta segundos, sin celular de por medio.",
    "timerSeconds": 30
  },
  {
    "id": "picante-bonus-07",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 7,
    "text": "Acariciá la espalda de tu pareja por encima de la ropa mientras le decís al oído qué te gusta de esta noche.",
    "originalText": "Acariciá la espalda de tu compañer@ por encima de la ropa mientras le decís al oído qué te gusta de esta noche."
  },
  {
    "id": "picante-bonus-08",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 8,
    "text": "Acercate y dejá un beso lento en el hombro de tu pareja, por encima de la ropa si hace falta.",
    "originalText": "Acercate y dejá un beso lento en el hombro de tu compañer@, por encima de la ropa si hace falta."
  },
  {
    "id": "picante-bonus-09",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 9,
    "text": "Dale un beso a tu pareja cerca de la clavícula, donde la ropa te lo permita. Despacio, sin apuro.",
    "originalText": "Dale un beso a tu compañer@ cerca de la clavícula, donde la ropa te lo permita. Despacio, sin apuro."
  },
  {
    "id": "picante-bonus-10",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 10,
    "text": "Besá el cuello de tu pareja donde vos elijas. Sin apuro.",
    "originalText": "Besá el cuello de tu compañer@ donde vos elijas. Sin apuro."
  },
  {
    "id": "picante-bonus-11",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 11,
    "text": "Tomá la mano de tu pareja y guiala despacio hasta apoyarla en tu pecho, contando hasta diez.",
    "originalText": "Tomá la mano de tu compañer@ y guiala despacio hasta apoyarla en tu pecho, contando hasta diez.",
    "timerSeconds": 10
  },
  {
    "id": "picante-bonus-12",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 12,
    "text": "Apoyá tu mano sobre la pierna de tu pareja y dejala ahí, quieta, hasta que a alguno de los dos se le escape una sonrisa.",
    "originalText": "Apoyá tu mano sobre la pierna de tu compañer@ y dejala ahí, quieta, hasta que a alguno de los dos se le escape una sonrisa."
  },
  {
    "id": "picante-bonus-13",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 13,
    "text": "Si están sentados, sentate en la falda de tu pareja durante el resto de esta ronda, sin bajarte.",
    "originalText": "Si están sentados, sentate en la falda de tu compañer@ durante el resto de esta ronda, sin bajarte."
  },
  {
    "id": "picante-bonus-14",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 14,
    "text": "Vos le desabrochás el primer botón a tu pareja — y ahí se queda, nada más.",
    "originalText": "Vos le desabrochás el primer botón a tu compañer@ — y ahí se queda, nada más."
  },
  {
    "id": "picante-bonus-15",
    "deckId": "picante",
    "levelId": "picante-bonus",
    "indexInLevel": 15,
    "text": "Acercá tu cara a la de tu pareja, muy despacio, hasta donde los dos aguanten.",
    "originalText": "Acercá tu cara a la de tu compañer@, muy despacio, hasta donde los dos aguanten."
  }
];
