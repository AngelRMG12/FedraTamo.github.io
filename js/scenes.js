// Escenas y configuración de BGM por escena
window.storyScenes = [
  {
    id: "intro",
    background: "img/scene_couple_cafe.png",
    portraitMode: false,
    bgm: "cafe",
    lines: [
      { who: "Narrador", text: "Una tarde templada en la ciudad. El aroma de café y lluvia afuera." },
      { who: "Ángel", text: "(Te acerco una taza) Fedra... estuve pensando en ti todo el día." },
      { who: "Fedra", text: "¿En serio? ¿Qué se escondía en esa cabeza tuya?" }
    ]
  },
  {
    id: "cafe_chat",
    background: "img/scene_couple_cafe.png",
    portraitMode: false,
    bgm: "cafe",
    lines: [
      { who: "Ángel", text: "Quería invitarte a algo especial. ¿Te animas a una sorpresa esta noche?" },
      { who: "Fedra", text: "¿Sorpresa? Me intrigas..." }
    ],
    choices: [
      {
        text: "Claro, me encanta la idea 💖",
        effect: 2,
        result: [
          { who: "Fedra", text: "¡Sí! Confío en tu magia. ¿Cuándo salimos?" },
          { who: "Narrador", text: "Su entusiasmo ilumina la cafetería." }
        ]
      },
      {
        text: "Te prometo que te va a gustar",
        effect: 1,
        result: [
          { who: "Fedra", text: "Está bien... pero espero detalles." },
          { who: "Ángel", text: "Te los cuento camino a casa." }
        ]
      },
      {
        text: "Mmm, quizá mejor otro día",
        effect: -1,
        result: [
          { who: "Fedra", text: "Oh... me dejas con curiosidad. Está bien." },
          { who: "Narrador", text: "Quizá necesitas recuperar el ritmo." }
        ]
      }
    ]
  },
  {
    id: "night_walk",
    background: "img/scene_couple_walk.png",
    portraitMode: false,
    bgm: "walk",
    lines: [
      { who: "Narrador", text: "Caminaron entre luces cálidas, sintiendo cómo la ciudad respiraba con ellos." },
      { who: "Fedra", text: "No puedo creer que sugirieras esto. Está precioso." }
    ],
    choices: [
      {
        text: "Quiero que cada noche se sienta así",
        effect: 2,
        result: [
          { who: "Fedra", text: "(Se acerca) Eso suena a promesa." },
          { who: "Ángel", text: "La clase de promesa que me encanta cumplir." }
        ]
      },
      {
        text: "Solo me importa verte sonreír",
        effect: 4,
        result: [
          { who: "Fedra", text: "(Ríe) Entonces mírame bien, porque no pienso parar." },
          { who: "Narrador", text: "La noche se vuelve más luminosa." }
        ]
      },
      {
        text: "Vamos despacio, que la magia dure",
        effect: 0,
        result: [
          { who: "Fedra", text: "Me gusta cómo lo dices. Paso a paso." }
        ]
      }
    ]
  },
  {
    id: "confession",
    background: "img/scene_couple_night.png",
    portraitMode: false,
    bgm: "night",
    lines: [
      { who: "Narrador", text: "Más tarde, la ciudad parecía suspenderse en silencio." },
      { who: "Ángel", text: "Hay algo que quiero confesarte... y necesito que lo escuches con el corazón." }
    ],
    choices: [
      {
        text: "Le susurras cuánto la amas",
        effect: 3,
        result: [
          { who: "Fedra", text: "(Se sonroja) Dilo de nuevo... quiero guardarlo para siempre." },
          { who: "Narrador", text: "El mundo se permite detenerse un instante." }
        ]
      },
      {
        text: "Le propones una aventura juntos",
        effect: 2,
        result: [
          { who: "Fedra", text: "¿Nos fugamos del mapa? Estoy dentro." }
        ]
      },
      {
        text: "Prefieres abrazarla fuerte",
        effect: 1,
        result: [
          { who: "Fedra", text: "No hace falta que digas más. Ya lo siento aquí." }
        ]
      }
    ]
  },
  {
    id: "final_panel",
    background: "img/scene_final.png",
    portraitMode: false,
    bgm: "ending",
    lines: [
      { who: "Narrador", text: "Y así, entre risas y miradas, la noche se volvió recuerdo." }
    ],
    after: null
  }
];

