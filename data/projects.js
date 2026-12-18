/* Portfolio projects. Order in this list = order on the page. */

window.PROJECTS = [

  {
    id: "cyberpunk",
    visible: true,

    title:    { en: "Neon District", es: "Distrito Neón", ja: "ネオン地区" },
    category: { en: "Environment · Cyberpunk", es: "Escenario · Cyberpunk", ja: "背景 · サイバーパンク" },
    year: "20XX",

    cover: "projects/cyberpunk/cover.jpg",

    description: {
      en: "[PLACEHOLDER] A rain-soaked street corner in a neon-lit megacity. Describe the idea behind the scene, your references and what you wanted the viewer to feel.\n\nSecond paragraph: what you focused on — modular kits, trim sheets, lighting, storytelling props, etc.",
      es: "[PLACEHOLDER] Una esquina mojada por la lluvia en una megaciudad de neón. Describe la idea detrás del escenario, tus referencias y lo que querías que sintiera quien lo ve.\n\nSegundo párrafo: en qué te enfocaste — kits modulares, trim sheets, iluminación, props que cuentan historia, etc.",
      ja: "【仮テキスト】ネオンに照らされた巨大都市の、雨に濡れた街角。シーンのコンセプト、参考資料、見る人に感じてほしいことを書いてください。\n\n二段落目：モジュラーキット、トリムシート、ライティング、ストーリー性のある小物など、重点を置いた点。"
    },

    specs: {
      software: ["Maya", "Substance Painter", "Unreal Engine 5"],
      role:     { en: "Solo project", es: "Proyecto individual", ja: "個人制作" },
      time:     { en: "[X] weeks", es: "[X] semanas", ja: "[X]週間" },
      polycount: "[000k] tris",
      render:   "Unreal Engine 5"
    },

    stages: [
      {
        id: "greybox",
        images: ["projects/cyberpunk/greybox-01.jpg", "projects/cyberpunk/greybox-02.jpg"],
        text: {
          en: "[PLACEHOLDER] Blocking out the space with simple shapes to test scale, camera and composition before any detail.",
          es: "[PLACEHOLDER] Bloqueo del espacio con formas simples para probar escala, cámara y composición antes de cualquier detalle.",
          ja: "【仮テキスト】ディテールの前に、単純な形で空間をブロックアウトし、スケール・カメラ・構図を確認。"
        }
      },
      { id: "untextured", images: ["projects/cyberpunk/untextured-01.jpg", "projects/cyberpunk/untextured-02.jpg"] },
      { id: "textured",   images: ["projects/cyberpunk/textured-01.jpg", "projects/cyberpunk/textured-02.jpg"] },
      { id: "final",      images: ["projects/cyberpunk/final-01.jpg", "projects/cyberpunk/final-02.jpg", "projects/cyberpunk/final-03.jpg"] }
    ],

    compare: {
      before: "projects/cyberpunk/compare-before.jpg",
      after:  "projects/cyberpunk/compare-after.jpg"

    },

    gallery: [
      "projects/cyberpunk/final-01.jpg",
      "projects/cyberpunk/final-02.jpg",
      "projects/cyberpunk/final-03.jpg"
    ],

    youtube: "",
    sketchfab: ""
  },

  {
    id: "medieval",
    visible: true,
    title:    { en: "Ironvale Keep", es: "Fortaleza de Ironvale", ja: "アイアンヴェイル城" },
    category: { en: "Environment · Medieval", es: "Escenario · Medieval", ja: "背景 · 中世" },
    year: "20XX",
    cover: "projects/medieval/cover.jpg",
    description: {
      en: "[PLACEHOLDER] The courtyard of a weathered stone keep at dawn. Describe the story of the place and the references you used.\n\nTalk about materials (stone, wood, iron), tileable textures and how you built the mood.",
      es: "[PLACEHOLDER] El patio de una fortaleza de piedra desgastada al amanecer. Describe la historia del lugar y las referencias que usaste.\n\nHabla de los materiales (piedra, madera, hierro), texturas repetibles y cómo construiste el ambiente.",
      ja: "【仮テキスト】夜明けの、風化した石造りの城の中庭。場所の物語と参考資料を書いてください。\n\n素材（石・木・鉄）、タイリングテクスチャ、雰囲気づくりについて。"
    },
    specs: {
      software: ["Maya", "Substance Painter", "Unreal Engine 5"],
      role:     { en: "Solo project", es: "Proyecto individual", ja: "個人制作" },
      time:     { en: "[X] weeks", es: "[X] semanas", ja: "[X]週間" },
      polycount: "[000k] tris",
      render:   "Unreal Engine 5"
    },
    stages: [
      { id: "greybox",    images: ["projects/medieval/greybox-01.jpg"] },
      { id: "untextured", images: ["projects/medieval/untextured-01.jpg", "projects/medieval/untextured-02.jpg"] },
      { id: "textured",   images: ["projects/medieval/textured-01.jpg", "projects/medieval/textured-02.jpg"] },
      { id: "final",      images: ["projects/medieval/final-01.jpg", "projects/medieval/final-02.jpg", "projects/medieval/final-03.jpg"] }
    ],
    compare: { before: "projects/medieval/compare-before.jpg", after: "projects/medieval/compare-after.jpg" },
    gallery: ["projects/medieval/final-01.jpg", "projects/medieval/final-02.jpg", "projects/medieval/final-03.jpg"],
    youtube: "",
    sketchfab: ""
  },

  {
    id: "modern-house",
    visible: true,
    title:    { en: "Casa Horizonte", es: "Casa Horizonte", ja: "カサ・オリソンテ" },
    category: { en: "Environment · Architectural", es: "Escenario · Arquitectónico", ja: "背景 · 建築" },
    year: "20XX",
    cover: "projects/modern-house/cover.jpg",
    description: {
      en: "[PLACEHOLDER] A minimalist house open to the landscape. Describe the architectural idea and the references behind it.\n\nTalk about clean topology, real-world scale, materials (concrete, oak, glass) and natural light.",
      es: "[PLACEHOLDER] Una casa minimalista abierta al paisaje. Describe la idea arquitectónica y sus referencias.\n\nHabla de topología limpia, escala real, materiales (concreto, roble, vidrio) y luz natural.",
      ja: "【仮テキスト】風景に開かれたミニマルな住宅。建築的なコンセプトと参考資料を書いてください。\n\nきれいなトポロジー、実寸スケール、素材（コンクリート・オーク・ガラス）、自然光について。"
    },
    specs: {
      software: ["Maya", "Substance Painter", "Unreal Engine 5"],
      role:     { en: "Solo project", es: "Proyecto individual", ja: "個人制作" },
      time:     { en: "[X] weeks", es: "[X] semanas", ja: "[X]週間" },
      polycount: "[000k] tris",
      render:   "Unreal Engine 5"
    },
    stages: [
      { id: "greybox",    images: ["projects/modern-house/greybox-01.jpg"] },
      { id: "untextured", images: ["projects/modern-house/untextured-01.jpg"] },
      { id: "textured",   images: ["projects/modern-house/textured-01.jpg", "projects/modern-house/textured-02.jpg"] },
      { id: "lighting",   images: ["projects/modern-house/lighting-01.jpg"] },
      { id: "final",      images: ["projects/modern-house/final-01.jpg", "projects/modern-house/final-02.jpg", "projects/modern-house/final-03.jpg"] }
    ],
    compare: { before: "projects/modern-house/compare-before.jpg", after: "projects/modern-house/compare-after.jpg" },
    gallery: ["projects/modern-house/final-01.jpg", "projects/modern-house/final-02.jpg", "projects/modern-house/final-03.jpg"],
    youtube: "",
    sketchfab: ""
  },

  {
    id: "project-04",
    visible: true,
    title:    { en: "Untitled Scene 04", es: "Escenario sin título 04", ja: "無題のシーン 04" },
    category: { en: "Environment · [Theme]", es: "Escenario · [Temática]", ja: "背景 · [テーマ]" },
    year: "20XX",
    cover: "projects/project-04/cover.jpg",
    description: {
      en: "[PLACEHOLDER] Short description of the scene.\n\nWhat you focused on and what you learned.",
      es: "[PLACEHOLDER] Descripción corta del escenario.\n\nEn qué te enfocaste y qué aprendiste.",
      ja: "【仮テキスト】シーンの短い説明。\n\n重点を置いた点と学んだこと。"
    },
    specs: {
      software: ["Maya", "Substance Painter"],
      role: { en: "Solo project", es: "Proyecto individual", ja: "個人制作" },
      time: { en: "[X] weeks", es: "[X] semanas", ja: "[X]週間" }
    },
    stages: [
      { id: "greybox",  images: ["projects/project-04/greybox-01.jpg"] },
      { id: "textured", images: ["projects/project-04/textured-01.jpg"] },
      { id: "final",    images: ["projects/project-04/final-01.jpg", "projects/project-04/final-02.jpg"] }
    ],
    gallery: ["projects/project-04/final-01.jpg", "projects/project-04/final-02.jpg"],
    youtube: "",
    sketchfab: ""
  },

  {
    id: "project-05",
    visible: true,
    title:    { en: "Untitled Scene 05", es: "Escenario sin título 05", ja: "無題のシーン 05" },
    category: { en: "Environment · [Theme]", es: "Escenario · [Temática]", ja: "背景 · [テーマ]" },
    year: "20XX",
    cover: "projects/project-05/cover.jpg",
    description: {
      en: "[PLACEHOLDER] Short description of the scene.\n\nWhat you focused on and what you learned.",
      es: "[PLACEHOLDER] Descripción corta del escenario.\n\nEn qué te enfocaste y qué aprendiste.",
      ja: "【仮テキスト】シーンの短い説明。\n\n重点を置いた点と学んだこと。"
    },
    specs: {
      software: ["Maya", "Substance Painter"],
      role: { en: "Solo project", es: "Proyecto individual", ja: "個人制作" },
      time: { en: "[X] weeks", es: "[X] semanas", ja: "[X]週間" }
    },
    stages: [
      { id: "greybox",  images: ["projects/project-05/greybox-01.jpg"] },
      { id: "textured", images: ["projects/project-05/textured-01.jpg"] },
      { id: "final",    images: ["projects/project-05/final-01.jpg", "projects/project-05/final-02.jpg"] }
    ],
    gallery: ["projects/project-05/final-01.jpg", "projects/project-05/final-02.jpg"],
    youtube: "",
    sketchfab: ""
  },

  {
    id: "project-06",
    visible: true,
    title:    { en: "Untitled Scene 06", es: "Escenario sin título 06", ja: "無題のシーン 06" },
    category: { en: "Environment · [Theme]", es: "Escenario · [Temática]", ja: "背景 · [テーマ]" },
    year: "20XX",
    cover: "projects/project-06/cover.jpg",
    description: {
      en: "[PLACEHOLDER] Short description of the scene.\n\nWhat you focused on and what you learned.",
      es: "[PLACEHOLDER] Descripción corta del escenario.\n\nEn qué te enfocaste y qué aprendiste.",
      ja: "【仮テキスト】シーンの短い説明。\n\n重点を置いた点と学んだこと。"
    },
    specs: {
      software: ["Maya", "Substance Painter"],
      role: { en: "Solo project", es: "Proyecto individual", ja: "個人制作" },
      time: { en: "[X] weeks", es: "[X] semanas", ja: "[X]週間" }
    },
    stages: [
      { id: "greybox",  images: ["projects/project-06/greybox-01.jpg"] },
      { id: "textured", images: ["projects/project-06/textured-01.jpg"] },
      { id: "final",    images: ["projects/project-06/final-01.jpg", "projects/project-06/final-02.jpg"] }
    ],
    gallery: ["projects/project-06/final-01.jpg", "projects/project-06/final-02.jpg"],
    youtube: "",
    sketchfab: ""
  }

];
