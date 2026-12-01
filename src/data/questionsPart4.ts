import { CategoryData } from '../types/quiz';

export const categoriesPart4: CategoryData[] = [
  {
    id: 'arabic_language',
    title: 'لغتي',
    questions: [
      {
        id: 1,
        elementary: {
          question: 'ما ضد كلمة «كبير»؟',
          correctAnswer: 'صغير',
          wrongAnswers: ['طويل', 'سريع'],
        },
        middle: {
          question: 'ما مرادف كلمة «العَزيمة» في اللغة العربية؟',
          correctAnswer: 'الإرادة القوية والثبات',
          wrongAnswers: ['الكسل والتراجع', 'التردد والشك'],
        },
      },
      {
        id: 2,
        elementary: {
          question: 'ما جمع كلمة «كتاب»؟',
          correctAnswer: 'كُتُب',
          wrongAnswers: ['كاتب', 'مكتبة'],
        },
        middle: {
          question: 'ما نوع الجمع في كلمة «مساجد»؟',
          correctAnswer: 'جمع تكسير',
          wrongAnswers: ['جمع مذكر سالم', 'جمع مؤنث سالم'],
        },
      },
      {
        id: 3,
        elementary: {
          question: 'ما مفرد كلمة «أقلام»؟',
          correctAnswer: 'قلم',
          wrongAnswers: ['قلمان', 'مقلمة'],
        },
        middle: {
          question: 'ما مفرد كلمة «صحارى» أو «صحاري»؟',
          correctAnswer: 'صحراء',
          wrongAnswers: ['صخرة', 'صرح'],
        },
      },
      {
        id: 4,
        elementary: {
          question: 'أي كلمة مما يأتي هي «فعل» يدل على حدث؟',
          correctAnswer: 'يكتب',
          wrongAnswers: ['باب', 'شمس'],
        },
        middle: {
          question: 'ما علامة رفع الفاعل المفرد في الجملة الفعلية؟',
          correctAnswer: 'الضمة',
          wrongAnswers: ['الفتحة', 'الكسرة'],
        },
      },
      {
        id: 5,
        elementary: {
          question: 'ما الحرف المشدد في كلمة «الشمس» عند نطقه مع «الـ» الشمسية؟',
          correctAnswer: 'الشين',
          wrongAnswers: ['الميم', 'السين'],
        },
        middle: {
          question: 'أي من الكلمات الآتية تبدأ بـ «الـ» القمرية وتُنطق لامها واضحة؟',
          correctAnswer: 'الكتاب',
          wrongAnswers: ['السماء', 'النجوم'],
        },
      },
      {
        id: 6,
        elementary: {
          question: 'ما ضد كلمة «الليل»؟',
          correctAnswer: 'النهار',
          wrongAnswers: ['الغروب', 'الظلام'],
        },
        middle: {
          question: 'ما المحسّن البديعي بين كلمتي «الليل» و«النهار» في جملة واحدة؟',
          correctAnswer: 'طباق',
          wrongAnswers: ['جناس', 'سجع'],
        },
      },
      {
        id: 7,
        elementary: {
          question: 'أي من الكلمات الآتية تدل على «مثنى» (اثنين)؟',
          correctAnswer: 'طالبان',
          wrongAnswers: ['طالب', 'طلاب'],
        },
        middle: {
          question: 'بماذا يُرفع المثنى في اللغة العربية مثل كلمة «المجتهدان»؟',
          correctAnswer: 'بالألف',
          wrongAnswers: ['بالواو', 'بالياء'],
        },
      },
      {
        id: 8,
        elementary: {
          question: 'ما علامة الترقيم التي نضعها في نهاية السؤال؟',
          correctAnswer: '؟',
          wrongAnswers: ['.', '،'],
        },
        middle: {
          question: 'أين توضع النقطتان الرأسيتان (:) في الكتابة الصحيحة؟',
          correctAnswer: 'بعد القول وقبل التعداد والتفصيل',
          wrongAnswers: ['في نهاية الجملة التعجبية فقط', 'بين الجملتين المتعارضتين بدلاً من الواو'],
        },
      },
      {
        id: 9,
        elementary: {
          question: 'ما نوع الجملة: «السماءُ صافيةٌ»؟',
          correctAnswer: 'جملة اسمية',
          wrongAnswers: ['جملة فعلية', 'جملة استفهامية'],
        },
        middle: {
          question: 'ما إعراب كلمة «صافيةٌ» في جملة: «السماءُ صافيةٌ»؟',
          correctAnswer: 'خبر مرفوع وعلامة رفعه الضمة',
          wrongAnswers: ['فاعل مرفوع وعلامة رفعه الضمة', 'مفعول به منصوب'],
        },
      },
      {
        id: 10,
        elementary: {
          question: 'أي أداة استفهام نستخدمها للسؤال عن المكان؟',
          correctAnswer: 'أين',
          wrongAnswers: ['متى', 'كم'],
        },
        middle: {
          question: 'ما الاسم الموصول المناسب لإكمال الجملة: «فاز الطلابُ ... اجتهدوا»؟',
          correctAnswer: 'الذين',
          wrongAnswers: ['الذي', 'اللواتي'],
        },
      },
      {
        id: 11,
        elementary: {
          question: 'ما اسم الإشارة المناسب لكلمة «حديقة» القريبة؟',
          correctAnswer: 'هذه',
          wrongAnswers: ['هذا', 'هؤلاء'],
        },
        middle: {
          question: 'ما نوع الهمزة في كلمة «استغفار»؟',
          correctAnswer: 'همزة وصل',
          wrongAnswers: ['همزة قطع', 'همزة متطرفة'],
        },
      },
      {
        id: 12,
        elementary: {
          question: 'أي كلمة مما يأتي تُختم بتاء مربوطة؟',
          correctAnswer: 'مدرسة',
          wrongAnswers: ['بيت', 'بنت'],
        },
        middle: {
          question: 'ما سبب رسم الهمزة المتوسطة على الألف في كلمة «سَأَل»؟',
          correctAnswer: 'لأنها مفتوحة وما قبلها مفتوح',
          wrongAnswers: ['لأنها مكسورة وما قبلها مضموم', 'لأنها ساكنة وما قبلها مكسور'],
        },
      },
      {
        id: 13,
        elementary: {
          question: 'أكمل المثل المشهور: «من جدّ ...»',
          correctAnswer: 'وجد',
          wrongAnswers: ['تعب', 'جلس'],
        },
        middle: {
          question: 'ما الفعل الناسخ من أخوات «كان» الذي يدل على التحويل؟',
          correctAnswer: 'صار',
          wrongAnswers: ['ليس', 'بات'],
        },
      },
      {
        id: 14,
        elementary: {
          question: 'أي حرف مما يأتي هو من حروف الجر؟',
          correctAnswer: 'في',
          wrongAnswers: ['هل', 'لن'],
        },
        middle: {
          question: 'ما علامة جر الاسم المفرد بعد حرف الجر مثل «في الفصلِ»؟',
          correctAnswer: 'الكسرة',
          wrongAnswers: ['الفتحة', 'السكون'],
        },
      },
      {
        id: 15,
        elementary: {
          question: 'كم عدد الحروف في كلمة «علم»؟',
          correctAnswer: 'ثلاثة حروف',
          wrongAnswers: ['حرفان', 'أربعة حروف'],
        },
        middle: {
          question: 'ما المفعول المطلق في جملة: «انطلق المتسابقُ انطلاقاً سريعاً»؟',
          correctAnswer: 'انطلاقاً',
          wrongAnswers: ['المتسابقُ', 'سريعاً'],
        },
      },
    ],
  },
  {
    id: 'english',
    title: 'English',
    questions: [
      {
        id: 1,
        elementary: {
          question: 'ما معنى كلمة «Book» باللغة العربية؟',
          correctAnswer: 'كتاب',
          wrongAnswers: ['قلم', 'حقيبة'],
        },
        middle: {
          question: 'Choose the correct plural of the word "Child":',
          correctAnswer: 'Children',
          wrongAnswers: ['Childs', 'Childes'],
        },
      },
      {
        id: 2,
        elementary: {
          question: 'ما اللون الذي تعنيه كلمة «Blue»؟',
          correctAnswer: 'أزرق',
          wrongAnswers: ['أحمر', 'أصفر'],
        },
        middle: {
          question: 'Which word is an antonym (opposite) of "Ancient"?',
          correctAnswer: 'Modern',
          wrongAnswers: ['Old', 'Historic'],
        },
      },
      {
        id: 3,
        elementary: {
          question: 'كم العدد الذي تمثله كلمة «Seven»؟',
          correctAnswer: '٧',
          wrongAnswers: ['٥', '٩'],
        },
        middle: {
          question: 'Complete the sentence: "She ___ to school every morning."',
          correctAnswer: 'goes',
          wrongAnswers: ['go', 'going'],
        },
      },
      {
        id: 4,
        elementary: {
          question: 'ماذا نقول باللغة الإنجليزية عند تحية شخص في الصباح؟',
          correctAnswer: 'Good morning',
          wrongAnswers: ['Good night', 'Goodbye'],
        },
        middle: {
          question: 'Choose the correct past tense of the verb "Write":',
          correctAnswer: 'Wrote',
          wrongAnswers: ['Writed', 'Written'],
        },
      },
      {
        id: 5,
        elementary: {
          question: 'ما اسم الحيوان الذي تعنيه كلمة «Cat»؟',
          correctAnswer: 'قطة',
          wrongAnswers: ['أسد', 'طائر'],
        },
        middle: {
          question: 'Which preposition completes the sentence: "The book is ___ the table."?',
          correctAnswer: 'on',
          wrongAnswers: ['at', 'to'],
        },
      },
      {
        id: 6,
        elementary: {
          question: 'ما الحرف الأول في الأبجدية الإنجليزية؟',
          correctAnswer: 'A',
          wrongAnswers: ['B', 'Z'],
        },
        middle: {
          question: 'Choose the correct article: "He ate ___ apple."',
          correctAnswer: 'an',
          wrongAnswers: ['a', 'two'],
        },
      },
      {
        id: 7,
        elementary: {
          question: 'ما معنى كلمة «School»؟',
          correctAnswer: 'مدرسة',
          wrongAnswers: ['مستشفى', 'حديقة'],
        },
        middle: {
          question: 'What is the synonym (same meaning) of "Happy"?',
          correctAnswer: 'Joyful',
          wrongAnswers: ['Angry', 'Tired'],
        },
      },
      {
        id: 8,
        elementary: {
          question: 'كيف نكتب كلمة «ماء» بالإنجليزية؟',
          correctAnswer: 'Water',
          wrongAnswers: ['Milk', 'Juice'],
        },
        middle: {
          question: 'Complete with the correct pronoun: "Ali and I are friends. ___ play together."',
          correctAnswer: 'We',
          wrongAnswers: ['They', 'He'],
        },
      },
      {
        id: 9,
        elementary: {
          question: 'ما معنى كلمة «Big»؟',
          correctAnswer: 'كبير',
          wrongAnswers: ['صغير', 'بطيء'],
        },
        middle: {
          question: 'Choose the correct comparative form: "A plane is ___ than a car."',
          correctAnswer: 'faster',
          wrongAnswers: ['fast', 'fastest'],
        },
      },
      {
        id: 10,
        elementary: {
          question: 'أي كلمة مما يأتي تعني «أمي»؟',
          correctAnswer: 'Mother',
          wrongAnswers: ['Father', 'Brother'],
        },
        middle: {
          question: 'Which sentence is grammatically correct?',
          correctAnswer: 'They are playing football now.',
          wrongAnswers: ['They is playing football now.', 'They playing football now.'],
        },
      },
      {
        id: 11,
        elementary: {
          question: 'ما اليوم الذي تعنيه كلمة «Friday»؟',
          correctAnswer: 'الجمعة',
          wrongAnswers: ['الأحد', 'الاثنين'],
        },
        middle: {
          question: 'Choose the correct question word: "___ do you live?" (asking about place)',
          correctAnswer: 'Where',
          wrongAnswers: ['When', 'Why'],
        },
      },
      {
        id: 12,
        elementary: {
          question: 'ما معنى كلمة «Sun»؟',
          correctAnswer: 'شمس',
          wrongAnswers: ['قمر', 'نجمة'],
        },
        middle: {
          question: 'What is the plural form of the noun "Tooth"?',
          correctAnswer: 'Teeth',
          wrongAnswers: ['Tooths', 'Teethes'],
        },
      },
      {
        id: 13,
        elementary: {
          question: 'ماذا تعني كلمة «Thank you»؟',
          correctAnswer: 'شكراً لك',
          wrongAnswers: ['من فضلك', 'عفواً'],
        },
        middle: {
          question: 'Complete the negative sentence: "I ___ like cold weather."',
          correctAnswer: "don't",
          wrongAnswers: ["doesn't", "isn't"],
        },
      },
      {
        id: 14,
        elementary: {
          question: 'ما الفاكهة التي اسمها «Banana»؟',
          correctAnswer: 'موز',
          wrongAnswers: ['تفاح', 'برتقال'],
        },
        middle: {
          question: 'Which word is a verb (action word)?',
          correctAnswer: 'Run',
          wrongAnswers: ['Green', 'Table'],
        },
      },
      {
        id: 15,
        elementary: {
          question: 'كم عدد حروف اللغة الإنجليزية؟',
          correctAnswer: '٢٦ حرفاً',
          wrongAnswers: ['٢٠ حرفاً', '٣٠ حرفاً'],
        },
        middle: {
          question: 'Choose the correct future form: "We ___ visit our grandparents tomorrow."',
          correctAnswer: 'will',
          wrongAnswers: ['did', 'were'],
        },
      },
    ],
  },
];
