const LANGUAGES = {
  spanish: {
    name: "Spanish",
    flag: "🇪🇸",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        words: [
          { word: "Hola", translation: "Hello", pronunciation: "OH-lah", example: "¡Hola! ¿Cómo estás?" },
          { word: "Buenos días", translation: "Good morning", pronunciation: "BWEH-nos DEE-as", example: "Buenos días, señor." },
          { word: "Buenas noches", translation: "Good night", pronunciation: "BWEH-nas NOH-ches", example: "Buenas noches, hasta mañana." },
          { word: "Adiós", translation: "Goodbye", pronunciation: "ah-DYOS", example: "Adiós, amigo." },
          { word: "Por favor", translation: "Please", pronunciation: "por fa-VOR", example: "Un café, por favor." },
          { word: "Gracias", translation: "Thank you", pronunciation: "GRAH-syahs", example: "Muchas gracias por tu ayuda." },
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        words: [
          { word: "Uno", translation: "One", pronunciation: "OO-noh", example: "Tengo uno." },
          { word: "Dos", translation: "Two", pronunciation: "dohs", example: "Son las dos." },
          { word: "Tres", translation: "Three", pronunciation: "trehs", example: "Tres amigos." },
          { word: "Cuatro", translation: "Four", pronunciation: "KWAH-troh", example: "Cuatro estaciones." },
          { word: "Cinco", translation: "Five", pronunciation: "SEEN-koh", example: "Cinco minutos más." },
          { word: "Diez", translation: "Ten", pronunciation: "dyehs", example: "Diez años." },
        ]
      },
      {
        id: 3,
        title: "Colors",
        icon: "🎨",
        words: [
          { word: "Rojo", translation: "Red", pronunciation: "ROH-hoh", example: "La rosa es roja." },
          { word: "Azul", translation: "Blue", pronunciation: "ah-SOOL", example: "El cielo es azul." },
          { word: "Verde", translation: "Green", pronunciation: "BEHR-deh", example: "El árbol es verde." },
          { word: "Amarillo", translation: "Yellow", pronunciation: "ah-mah-REE-yoh", example: "El sol es amarillo." },
          { word: "Blanco", translation: "White", pronunciation: "BLAHN-koh", example: "La nieve es blanca." },
          { word: "Negro", translation: "Black", pronunciation: "NEH-groh", example: "El gato es negro." },
        ]
      }
    ]
  },
  french: {
    name: "French",
    flag: "🇫🇷",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        words: [
          { word: "Bonjour", translation: "Hello / Good day", pronunciation: "bon-ZHOOR", example: "Bonjour, comment allez-vous?" },
          { word: "Bonsoir", translation: "Good evening", pronunciation: "bon-SWAHR", example: "Bonsoir, madame." },
          { word: "Au revoir", translation: "Goodbye", pronunciation: "oh ruh-VWAHR", example: "Au revoir, à bientôt!" },
          { word: "Merci", translation: "Thank you", pronunciation: "mehr-SEE", example: "Merci beaucoup!" },
          { word: "S'il vous plaît", translation: "Please", pronunciation: "seel voo PLEH", example: "Un café, s'il vous plaît." },
          { word: "Excusez-moi", translation: "Excuse me", pronunciation: "ex-KYOO-zay MWAH", example: "Excusez-moi, où est la gare?" },
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        words: [
          { word: "Un", translation: "One", pronunciation: "uhn", example: "J'ai un frère." },
          { word: "Deux", translation: "Two", pronunciation: "duh", example: "Deux enfants." },
          { word: "Trois", translation: "Three", pronunciation: "twah", example: "Trois couleurs." },
          { word: "Quatre", translation: "Four", pronunciation: "KAH-truh", example: "Quatre saisons." },
          { word: "Cinq", translation: "Five", pronunciation: "sank", example: "Cinq minutes." },
          { word: "Dix", translation: "Ten", pronunciation: "dees", example: "Dix ans." },
        ]
      },
      {
        id: 3,
        title: "Colors",
        icon: "🎨",
        words: [
          { word: "Rouge", translation: "Red", pronunciation: "roozh", example: "Une pomme rouge." },
          { word: "Bleu", translation: "Blue", pronunciation: "bluh", example: "Le ciel est bleu." },
          { word: "Vert", translation: "Green", pronunciation: "vehr", example: "L'herbe est verte." },
          { word: "Jaune", translation: "Yellow", pronunciation: "zhohn", example: "Le soleil est jaune." },
          { word: "Blanc", translation: "White", pronunciation: "blahn", example: "La neige est blanche." },
          { word: "Noir", translation: "Black", pronunciation: "nwahr", example: "Le chat est noir." },
        ]
      }
    ]
  },
  japanese: {
    name: "Japanese",
    flag: "🇯🇵",
    lessons: [
      {
        id: 1,
        title: "Greetings",
        icon: "👋",
        words: [
          { word: "こんにちは", translation: "Hello", pronunciation: "kon-ni-chi-WA", example: "こんにちは、田中さん。" },
          { word: "おはよう", translation: "Good morning", pronunciation: "o-ha-YO", example: "おはようございます。" },
          { word: "ありがとう", translation: "Thank you", pronunciation: "a-ri-GA-to", example: "ありがとうございます。" },
          { word: "さようなら", translation: "Goodbye", pronunciation: "sa-yo-NA-ra", example: "さようなら、またね。" },
          { word: "はい", translation: "Yes", pronunciation: "hi", example: "はい、そうです。" },
          { word: "いいえ", translation: "No", pronunciation: "i-i-e", example: "いいえ、違います。" },
        ]
      },
      {
        id: 2,
        title: "Numbers",
        icon: "🔢",
        words: [
          { word: "一 (いち)", translation: "One", pronunciation: "i-chi", example: "一つください。" },
          { word: "二 (に)", translation: "Two", pronunciation: "ni", example: "二人です。" },
          { word: "三 (さん)", translation: "Three", pronunciation: "san", example: "三時に会いましょう。" },
          { word: "四 (し)", translation: "Four", pronunciation: "shi / yon", example: "四月です。" },
          { word: "五 (ご)", translation: "Five", pronunciation: "go", example: "五分待ってください。" },
          { word: "十 (じゅう)", translation: "Ten", pronunciation: "juu", example: "十年前。" },
        ]
      },
      {
        id: 3,
        title: "Colors",
        icon: "🎨",
        words: [
          { word: "赤 (あか)", translation: "Red", pronunciation: "a-ka", example: "赤いりんご。" },
          { word: "青 (あお)", translation: "Blue", pronunciation: "a-o", example: "青い空。" },
          { word: "緑 (みどり)", translation: "Green", pronunciation: "mi-do-ri", example: "緑の木。" },
          { word: "黄色 (きいろ)", translation: "Yellow", pronunciation: "ki-i-ro", example: "黄色い花。" },
          { word: "白 (しろ)", translation: "White", pronunciation: "shi-ro", example: "白い雪。" },
          { word: "黒 (くろ)", translation: "Black", pronunciation: "ku-ro", example: "黒い猫。" },
        ]
      }
    ]
  }
};

function getQuizQuestions(language, lessonId) {
  const lesson = LANGUAGES[language].lessons.find(l => l.id === lessonId);
  if (!lesson) return [];
  const words = [...lesson.words];
  const questions = [];
  words.forEach(w => {
    // Pick 3 wrong answers
    const others = words.filter(o => o.word !== w.word);
    const wrong = others.sort(() => Math.random() - 0.5).slice(0, 3).map(o => o.translation);
    const options = [...wrong, w.translation].sort(() => Math.random() - 0.5);
    questions.push({ question: w.word, correct: w.translation, options, pronunciation: w.pronunciation });
  });
  return questions.sort(() => Math.random() - 0.5);
}
