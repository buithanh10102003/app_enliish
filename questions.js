// Data Source: 20 Questions - Custom Syllabus
// Features: 3 Options, Scaled Score support, Multi-language Explanations (VI, ZH, TR, PT, FR)

const questions = [
  // --- 1. Tense ---
  {
    id: 1, text: "Listen! The baby ______ upstairs.",
    options: ["cries", "is crying", "has cried"], correct: 1,
    explanation: "Use Present Continuous ('is crying') for actions happening right now. The command 'Listen!' confirms the action is current.",
    reference: { topic: "Present Tenses" },
    translations: {
      vi: "Sử dụng thì Hiện tại Tiếp diễn ('is crying') cho những hành động đang diễn ra ngay lúc này. Lệnh 'Listen!' xác nhận hành động đang xảy ra.",
      zh: "使用现在进行时 ('is crying') 表示此时此刻正在发生的动作。命令词 'Listen!' 证实了动作正在进行。",
      tr: "Şu anda gerçekleşen eylemler için Şimdiki Zaman ('is crying') kullanın. 'Listen!' emri eylemin şu an olduğunu doğrular.",
      pt: "Use o Presente Contínuo ('is crying') para ações que acontecem agora. O comando 'Listen!' confirma que a ação é atual.",
      fr: "Utilisez le Présent Continu ('is crying') pour les actions qui se déroulent en ce moment. L'ordre 'Listen!' confirme que l'action est actuelle."
    }
  },
  {
    id: 2, text: "I ______ that movie three times.",
    options: ["see", "saw", "have seen"], correct: 2,
    explanation: "Use Present Perfect ('have seen') for repeated actions in an unfinished time period (your life so far).",
    reference: { topic: "Present Perfect" },
    translations: {
      vi: "Sử dụng thì Hiện tại Hoàn thành ('have seen') cho các hành động lặp lại trong một khoảng thời gian chưa kết thúc (cuộc đời bạn cho đến nay).",
      zh: "对于在未结束的时间段（至今为止的一生）内重复发生的动作，使用现在完成时 ('have seen')。",
      tr: "Bitmemiş bir zaman diliminde (şimdiye kadar hayatınız) tekrarlanan eylemler için Present Perfect ('have seen') kullanın.",
      pt: "Use o Presente Perfeito ('have seen') para ações repetidas em um período de tempo inacabado (sua vida até agora).",
      fr: "Utilisez le Present Perfect ('have seen') pour des actions répétées dans une période de temps inachevée (votre vie jusqu'à présent)."
    }
  },

  // --- 2. Countable/Uncountable ---
  {
    id: 3, text: "I need ______ information about the project.",
    options: ["an", "some", "many"], correct: 1,
    explanation: "'Information' is an uncountable noun, so we use 'some'. 'An' and 'many' are only for countable nouns.",
    reference: { topic: "Uncountable Nouns" },
    translations: {
      vi: "'Information' là danh từ không đếm được, nên chúng ta dùng 'some'. 'An' và 'many' chỉ dùng cho danh từ đếm được.",
      zh: "'Information' 是不可数名词，所以我们用 'some'。'An' 和 'many' 仅用于可数名词。",
      tr: "'Information' sayılamayan bir isimdir, bu yüzden 'some' kullanırız. 'An' ve 'many' sadece sayılabilen isimler içindir.",
      pt: "'Information' é um substantivo incontável, então usamos 'some'. 'An' e 'many' são apenas para substantivos contáveis.",
      fr: "'Information' est un nom indénombrable, donc nous utilisons 'some'. 'An' et 'many' sont uniquement pour les noms dénombrables."
    }
  },
  {
    id: 4, text: "How ______ heavy luggage do you have?",
    options: ["much", "many", "few"], correct: 0,
    explanation: "'Luggage' is uncountable. We use 'How much' for uncountable nouns.",
    reference: { topic: "Quantifiers" },
    translations: {
      vi: "'Luggage' không đếm được. Chúng ta dùng 'How much' cho danh từ không đếm được.",
      zh: "'Luggage' 是不可数名词。对于不可数名词我们使用 'How much'。",
      tr: "'Luggage' sayılamaz. Sayılamayan isimler için 'How much' kullanırız.",
      pt: "'Luggage' é incontável. Usamos 'How much' para substantivos incontáveis.",
      fr: "'Luggage' est indénombrable. Nous utilisons 'How much' pour les noms indénombrables."
    }
  },

  // --- 3. Articles ---
  {
    id: 5, text: "She wants to be ______ engineer.",
    options: ["a", "an", "the"], correct: 1,
    explanation: "Use 'an' before words starting with a vowel sound (e.g., 'engineer'). 'A' is for consonant sounds.",
    reference: { topic: "Articles" },
    translations: {
      vi: "Dùng 'an' trước các từ bắt đầu bằng nguyên âm (vd: 'engineer'). 'A' dùng cho phụ âm.",
      zh: "在以元音发音开头的单词前使用 'an'（例如 'engineer'）。'A' 用于辅音发音。",
      tr: "Sesli harfle başlayan kelimelerden önce 'an' kullanın (ör. 'engineer'). 'A' sessiz harfler içindir.",
      pt: "Use 'an' antes de palavras que começam com som de vogal (ex: 'engineer'). 'A' é para sons consonantais.",
      fr: "Utilisez 'an' devant les mots commençant par un son voyelle (ex: 'engineer'). 'A' est pour les sons consonnes."
    }
  },
  {
    id: 6, text: "______ Pacific Ocean is very deep.",
    options: ["The", "A", "-"], correct: 0,
    explanation: "Use 'The' with names of oceans, rivers, and seas (e.g., The Pacific).",
    reference: { topic: "Definite Article" },
    translations: {
      vi: "Sử dụng 'The' với tên các đại dương, sông và biển (ví dụ: The Pacific).",
      zh: "海洋、河流和海域名称前使用 'The'（例如 The Pacific）。",
      tr: "Okyanus, nehir ve deniz isimleriyle 'The' kullanın (ör. The Pacific).",
      pt: "Use 'The' com nomes de oceanos, rios e mares (ex: The Pacific).",
      fr: "Utilisez 'The' avec les noms d'océans, de rivières et de mers (ex: The Pacific)."
    }
  },

  // --- 4. Modals ---
  {
    id: 7, text: "You ______ wear a uniform at school. It's a rule.",
    options: ["can", "might", "must"], correct: 2,
    explanation: "Use 'must' to express strong obligation or rules. 'Can' suggests ability, not requirement.",
    reference: { topic: "Modals" },
    translations: {
      vi: "Dùng 'must' để diễn tả nghĩa vụ mạnh hoặc quy định. 'Can' chỉ khả năng, không phải yêu cầu.",
      zh: "使用 'must' 表示强烈的义务或规则。'Can' 暗示能力，而非要求。",
      tr: "Güçlü bir zorunluluk veya kural ifade etmek için 'must' kullanın. 'Can' gereklilik değil, yetenek belirtir.",
      pt: "Use 'must' para expressar forte obrigação ou regras. 'Can' sugere habilidade, não exigência.",
      fr: "Utilisez 'must' pour exprimer une obligation forte ou des règles. 'Can' suggère la capacité, pas l'exigence."
    }
  },
  {
    id: 8, text: "______ I help you with your bags?",
    options: ["Shall", "Will", "Must"], correct: 0,
    explanation: "Use 'Shall I...?' to politely offer to do something for someone.",
    reference: { topic: "Modals (Offers)" },
    translations: {
      vi: "Dùng 'Shall I...?' để đề nghị giúp đỡ ai đó một cách lịch sự.",
      zh: "使用 'Shall I...?' 礼貌地提议为某人做某事。",
      tr: "Birine kibarca bir şey yapmayı teklif ederken 'Shall I...?' kullanın.",
      pt: "Use 'Shall I...?' para oferecer educadamente fazer algo por alguém.",
      fr: "Utilisez 'Shall I...?' pour proposer poliment de faire quelque chose pour quelqu'un."
    }
  },

  // --- 5. Relative Pronouns ---
  {
    id: 9, text: "The man ______ called you is my uncle.",
    options: ["which", "who", "whose"], correct: 1,
    explanation: "Use 'who' as the subject for people. 'Which' is for things, and 'whose' shows possession.",
    reference: { topic: "Relative Pronouns" },
    translations: {
      vi: "Dùng 'who' làm chủ ngữ cho người. 'Which' dùng cho vật, và 'whose' chỉ sở hữu.",
      zh: "用 'who' 作为人的主语。'Which' 用于事物，'whose' 表示所有格。",
      tr: "İnsanlar için özne olarak 'who' kullanın. 'Which' nesneler içindir ve 'whose' sahiplik gösterir.",
      pt: "Use 'who' como sujeito para pessoas. 'Which' é para coisas e 'whose' indica posse.",
      fr: "Utilisez 'who' comme sujet pour les personnes. 'Which' est pour les choses, et 'whose' indique la possession."
    }
  },

  // --- 6. Conditionals ---
  {
    id: 10, text: "If I ______ you, I would study harder.",
    options: ["was", "were", "am"], correct: 1,
    explanation: "In the Second Conditional (unreal present), always use 'were' for all subjects after 'if'.",
    reference: { topic: "Conditionals" },
    translations: {
      vi: "Trong câu Điều kiện loại 2 (thực tại không thật), luôn dùng 'were' cho mọi chủ ngữ sau 'if'.",
      zh: "在第二类条件句（虚拟现在时）中，'if' 后的所有主语一律使用 'were'。",
      tr: "İkinci Tip Koşul Cümlesinde (gerçek olmayan şimdiki zaman), 'if'den sonra tüm özneler için her zaman 'were' kullanın.",
      pt: "No Segundo Condicional (presente irreal), use sempre 'were' para todos os sujeitos após 'if'.",
      fr: "Dans le Second Conditionnel (présent irréel), utilisez toujours 'were' pour tous les sujets après 'if'."
    }
  },
  {
    id: 11, text: "If it rains tomorrow, we ______ at home.",
    options: ["stay", "will stay", "would stay"], correct: 1,
    explanation: "First Conditional: 'If + Present Simple, Will + Verb'. It expresses a real possibility.",
    reference: { topic: "Conditionals" },
    translations: {
      vi: "Câu điều kiện loại 1: 'If + Hiện tại đơn, Will + Động từ'. Diễn tả khả năng có thật.",
      zh: "第一类条件句：'If + 一般现在时, Will + 动词'。它表达一种真实的可能性。",
      tr: "Birinci Tip Koşul: 'If + Geniş Zaman, Will + Fiil'. Gerçek bir olasılığı ifade eder.",
      pt: "Primeiro Condicional: 'If + Presente Simples, Will + Verbo'. Expressa uma possibilidade real.",
      fr: "Premier Conditionnel : 'If + Présent Simple, Will + Verbe'. Il exprime une possibilité réelle."
    }
  },

  // --- 7. Prepositions ---
  {
    id: 12, text: "We will meet ______ 5 o'clock.",
    options: ["in", "on", "at"], correct: 2,
    explanation: "Use 'at' for specific times (e.g., 5 o'clock). Use 'on' for days and 'in' for longer periods.",
    reference: { topic: "Prepositions" },
    translations: {
      vi: "Dùng 'at' cho giờ cụ thể (vd: 5 o'clock). Dùng 'on' cho ngày và 'in' cho khoảng thời gian dài hơn.",
      zh: "具体时间使用 'at'（例如 5 o'clock）。具体某天使用 'on'，较长时间段使用 'in'。",
      tr: "Belirli saatler için 'at' kullanın (ör. 5 o'clock). Günler için 'on' ve daha uzun süreler için 'in' kullanın.",
      pt: "Use 'at' para horários específicos (ex: 5 o'clock). Use 'on' para dias e 'in' para períodos mais longos.",
      fr: "Utilisez 'at' pour des heures précises (ex: 5 o'clock). Utilisez 'on' pour les jours et 'in' pour les périodes plus longues."
    }
  },
  {
    id: 13, text: "The cat is sleeping ______ the sofa.",
    options: ["in", "at", "on"], correct: 2,
    explanation: "Use 'on' for surfaces. The cat is on top of the surface of the sofa.",
    reference: { topic: "Prepositions" },
    translations: {
      vi: "Dùng 'on' cho bề mặt. Con mèo đang ở trên bề mặt của ghế sofa.",
      zh: "平面使用 'on'。猫在沙发的表面上。",
      tr: "Yüzeyler için 'on' kullanın. Kedi kanepenin yüzeyinin üzerindedir.",
      pt: "Use 'on' para superfícies. O gato está em cima da superfície do sofá.",
      fr: "Utilisez 'on' pour les surfaces. Le chat est sur la surface du canapé."
    }
  },

  // --- 8. Word Form ---
  {
    id: 14, text: "The ______ of the internet changed the world.",
    options: ["invent", "invention", "inventive"], correct: 1,
    explanation: "The structure 'The [noun] of' requires a noun. 'Invention' is the noun; 'invent' is a verb.",
    reference: { topic: "Word Form" },
    translations: {
      vi: "Cấu trúc 'The [danh từ] of' yêu cầu một danh từ. 'Invention' là danh từ; 'invent' là động từ.",
      zh: "结构 'The [noun] of' 需要一个名词。'Invention' 是名词；'invent' 是动词。",
      tr: "'The [isim] of' yapısı bir isim gerektirir. 'Invention' isimdir; 'invent' fiildir.",
      pt: "A estrutura 'The [substantivo] of' requer um substantivo. 'Invention' é o substantivo; 'invent' é um verbo.",
      fr: "La structure 'The [nom] of' nécessite un nom. 'Invention' est le nom ; 'invent' est un verbe."
    }
  },
  {
    id: 15, text: "He acts very ______.",
    options: ["child", "childish", "children"], correct: 1,
    explanation: "After the verb 'acts' and adverb 'very', we generally use an adjective. 'Childish' describes behavior.",
    reference: { topic: "Word Form" },
    translations: {
      vi: "Sau động từ 'acts' và phó từ 'very', chúng ta thường dùng tính từ. 'Childish' mô tả hành vi.",
      zh: "在动词 'acts' 和副词 'very' 之后，我们要使用形容词。'Childish' 描述行为。",
      tr: "'Acts' fiili ve 'very' zarfından sonra genellikle bir sıfat kullanırız. 'Childish' davranışı tanımlar.",
      pt: "Após o verbo 'acts' e o advérbio 'very', geralmente usamos um adjetivo. 'Childish' descreve comportamento.",
      fr: "Après le verbe 'acts' et l'adverbe 'very', nous utilisons généralement un adjectif. 'Childish' décrit le comportement."
    }
  },

  // --- 9. Linking Words ---
  {
    id: 16, text: "______ it was raining, we went for a walk.",
    options: ["Because", "Although", "Despite"], correct: 1,
    explanation: "Use 'although' to introduce a contrasting clause (subject + verb). 'Despite' needs a noun phrase.",
    reference: { topic: "Linking Words" },
    translations: {
      vi: "Dùng 'although' để giới thiệu mệnh đề tương phản (chủ ngữ + động từ). 'Despite' cần một cụm danh từ.",
      zh: "使用 'although' 引入对比从句（主语 + 动词）。'Despite' 需要名词短语。",
      tr: "Zıt bir cümle (özne + fiil) başlatmak için 'although' kullanın. 'Despite' bir isim tamlaması gerektirir.",
      pt: "Use 'although' para introduzir uma oração contrastante (sujeito + verbo). 'Despite' precisa de uma frase nominal.",
      fr: "Utilisez 'although' pour introduire une clause contrastée (sujet + verbe). 'Despite' nécessite un groupe nominal."
    }
  },
  {
    id: 17, text: "He is rich; ______, he is unhappy.",
    options: ["however", "but", "although"], correct: 0,
    explanation: "Use 'however' with punctuation (semicolon + comma) to introduce a contrast between two sentences.",
    reference: { topic: "Linking Words" },
    translations: {
      vi: "Dùng 'however' với dấu câu (chấm phẩy + phẩy) để giới thiệu sự tương phản giữa hai câu.",
      zh: "使用 'however' 配合标点（分号 + 逗号）来引入两个句子之间的对比。",
      tr: "İki cümle arasında zıtlık belirtmek için noktalama işaretleriyle (noktalı virgül + virgül) 'however' kullanın.",
      pt: "Use 'however' com pontuação (ponto e vírgula + vírgula) para introduzir um contraste entre duas frases.",
      fr: "Utilisez 'however' avec la ponctuation (point-virgule + virgule) pour introduire un contraste entre deux phrases."
    }
  },

  // --- 10. Meaning/Vocabulary ---
  {
    id: 18, text: "Please ______ attention to the teacher.",
    options: ["pay", "give", "keep"], correct: 0,
    explanation: "The correct collocation is 'pay attention'. We do not use 'give' or 'keep' in this context.",
    reference: { topic: "Collocation" },
    translations: {
      vi: "Cụm từ đúng là 'pay attention'. Chúng ta không dùng 'give' hay 'keep' trong ngữ cảnh này.",
      zh: "正确的搭配是 'pay attention'。在这种语境下我们不用 'give' 或 'keep'。",
      tr: "Doğru kalıp 'pay attention'dır. Bu bağlamda 'give' veya 'keep' kullanmayız.",
      pt: "A colocação correta é 'pay attention'. Não usamos 'give' ou 'keep' neste contexto.",
      fr: "La collocation correcte est 'pay attention'. Nous n'utilisons pas 'give' ou 'keep' dans ce contexte."
    }
  },
  {
    id: 19, text: "I need to ______ a reservation for dinner.",
    options: ["do", "make", "have"], correct: 1,
    explanation: "Collocation: We always 'make a reservation'. We do not 'do' a reservation.",
    reference: { topic: "Collocation" },
    translations: {
      vi: "Cụm từ: Chúng ta luôn nói 'make a reservation'. Chúng ta không nói 'do' a reservation.",
      zh: "搭配：我们总是说 'make a reservation'。不用 'do' permission。",
      tr: "Kalıp: Her zaman 'make a reservation' deriz. 'Do' reservation demeyiz.",
      pt: "Colocação: Sempre dizemos 'make a reservation'. Não 'do' a reservation.",
      fr: "Collocation : Nous disons toujours 'make a reservation'. Pas 'do' a reservation."
    }
  },
  {
    id: 20, text: "If you want to get fit, you should ______ regular exercise.",
    options: ["make", "take", "do"], correct: 2,
    explanation: "Collocation: We 'do exercise' or 'take exercise' (British), but 'do' is very common.",
    reference: { topic: "Collocation" },
    translations: {
      vi: "Cụm từ: Chúng ta 'do exercise' hoặc 'take exercise' (Anh-Anh), nhưng 'do' rất phổ biến.",
      zh: "搭配：我们 'do exercise' 或 'take exercise'（英式），但 'do' 很常见。",
      tr: "Kalıp: 'Do exercise' veya 'take exercise' (İngiliz) deriz, ancak 'do' çok yaygındır.",
      pt: "Colocação: Nós 'do exercise' ou 'take exercise' (britânico), mas 'do' é muito comum.",
      fr: "Collocation : Nous 'do exercise' ou 'take exercise' (britannique), mais 'do' est très courant."
    }
  }
];
