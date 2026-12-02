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
  {
    id: 'digital_skills',
    title: 'المهارات الرقمية',
    questions: [
      {
        id: 1,
        elementary: {
          question: 'ما الجزء في الحاسب الذي يعرض لنا الصور والنصوص؟',
          correctAnswer: 'الشاشة',
          wrongAnswers: ['لوحة المفاتيح', 'الطابعة'],
        },
        middle: {
          question: 'ما الوحدة المسؤولة عن تنفيذ العمليات الحسابية والمنطقية وتُسمى عقل الحاسب؟',
          correctAnswer: 'وحدة المعالجة المركزية (CPU)',
          wrongAnswers: ['القرص الصلب', 'بطاقة الشبكة'],
        },
      },
      {
        id: 2,
        elementary: {
          question: 'ما الأداة التي نستخدمها لكتابة الحروف والأرقام في الحاسب؟',
          correctAnswer: 'لوحة المفاتيح',
          wrongAnswers: ['الفأرة', 'السماعات'],
        },
        middle: {
          question: 'ما الاختصار الشائع على لوحة المفاتيح لنسخ النص المحدد؟',
          correctAnswer: 'Ctrl + C',
          wrongAnswers: ['Ctrl + V', 'Ctrl + Z'],
        },
      },
      {
        id: 3,
        elementary: {
          question: 'ما الجهاز الصغير الذي نحركه باليد لاختيار الأيقونات على الشاشة؟',
          correctAnswer: 'الفأرة',
          wrongAnswers: ['الميكروفون', 'الطابعة'],
        },
        middle: {
          question: 'ما نوع الذاكرة التي تفقد بياناتها بمجرد إغلاق جهاز الحاسب؟',
          correctAnswer: 'الذاكرة العشوائية (RAM)',
          wrongAnswers: ['القرص الصلب (HDD)', 'ذاكرة الفلاش (USB)'],
        },
      },
      {
        id: 4,
        elementary: {
          question: 'أيٌّ من هذه الأجهزة نستخدمه لطباعة الصور والكلمات على الورق؟',
          correctAnswer: 'الطابعة',
          wrongAnswers: ['الشاشة', 'الكاميرا'],
        },
        middle: {
          question: 'ما اسم نظام العد الذي يعتمد عليه الحاسب في تمثيل جميع بياناته باستخدام الصفر والواحد؟',
          correctAnswer: 'النظام الثنائي',
          wrongAnswers: ['النظام العشري', 'النظام الستيني'],
        },
      },
      {
        id: 5,
        elementary: {
          question: 'ما المفتاح الكبير في لوحة المفاتيح الذي يترك مسافة بين الكلمات؟',
          correctAnswer: 'مفتاح المسافة (Space)',
          wrongAnswers: ['مفتاح الهروب (Esc)', 'مفتاح الحذف (Delete)'],
        },
        middle: {
          question: 'ما الاختصار المستخدم على لوحة المفاتيح للتراجع عن آخر خطوة قمت بها؟',
          correctAnswer: 'Ctrl + Z',
          wrongAnswers: ['Ctrl + S', 'Ctrl + P'],
        },
      },
      {
        id: 6,
        elementary: {
          question: 'ماذا تفعل إذا ظهرت لك رسالة غريبة أو مزعجة أثناء استخدام الإنترنت؟',
          correctAnswer: 'أغلقها وأخبر والديّ أو معلمي',
          wrongAnswers: ['أضغط عليها فوراً', 'أرسل لها اسمي وعنواني'],
        },
        middle: {
          question: 'ما المصطلح الذي يُطلق على محاولات خداع المستخدمين عبر رسائل مزيفة لسرقة بياناتهم وكلمات مرورهم؟',
          correctAnswer: 'التصيّد الإلكتروني (Phishing)',
          wrongAnswers: ['النسخ الاحتياطي', 'البرمجة المرئية'],
        },
      },
      {
        id: 7,
        elementary: {
          question: 'ما البرنامج المناسب لكتابة النصوص وتنسيق الواجبات المدرسية؟',
          correctAnswer: 'برنامج معالجة النصوص (Word)',
          wrongAnswers: ['برنامج الآلة الحاسبة', 'تطبيق الخرائط'],
        },
        middle: {
          question: 'أيٌّ من هذه البرامج يُستخدم لإنشاء الجداول الحسابية والرسوم البيانية وإجراء المعادلات؟',
          correctAnswer: 'برنامج الجداول الإلكترونية (Excel)',
          wrongAnswers: ['برنامج الرسام', 'متصفح الإنترنت'],
        },
      },
      {
        id: 8,
        elementary: {
          question: 'أي معلومة يجب عدم مشاركتها مع الغرباء على الإنترنت؟',
          correctAnswer: 'كلمة المرور وعنوان المنزل',
          wrongAnswers: ['لوني المفضل', 'اسم حيواناتي الأليفة الخيالية'],
        },
        middle: {
          question: 'ما أفضل مواصفات كلمة المرور القوية لحماية حساباتك الرقمية؟',
          correctAnswer: 'طويلة وتجمع بين حروف كبيرة وصغيرة وأرقام ورموز',
          wrongAnswers: ['اسمك الأول وتاريخ ميلادك', 'أرقام متسلسلة مثل 123456'],
        },
      },
      {
        id: 9,
        elementary: {
          question: 'ما المفتاح الذي نضغطه في لوحة المفاتيح للنزول إلى سطر جديد؟',
          correctAnswer: 'مفتاح الإدخال (Enter)',
          wrongAnswers: ['مفتاح Shift', 'مفتاح Tab'],
        },
        middle: {
          question: 'ما المقصود بـ «المصادقة الثنائية» (2FA) عند تسجيل الدخول إلى الحسابات؟',
          correctAnswer: 'إضافة خطوة تحقق ثانية مثل رمز عبر الجوال بجانب كلمة المرور',
          wrongAnswers: ['فتح الحساب من متصفحين في نفس الوقت', 'تكرار كلمة المرور مرتين عند كتابتها'],
        },
      },
      {
        id: 10,
        elementary: {
          question: 'ما الزر في الفأرة الذي نضغطه غالباً لفتح الملفات والأيقونات؟',
          correctAnswer: 'الزر الأيسر',
          wrongAnswers: ['عجلة التمرير فقط', 'السلك الخلفي'],
        },
        middle: {
          question: 'ما تعريف «الخوارزمية» في عالم البرمجة والحاسب؟',
          correctAnswer: 'مجموعة خطوات منطقية مرتبة لحل مشكلة أو تنفيذ مهمة',
          wrongAnswers: ['جهاز يُستخدم لتبريد المعالج', 'نوع من شاشات العرض عالية الدقة'],
        },
      },
      {
        id: 11,
        elementary: {
          question: 'ما البرنامج الذي نستخدمه لتصفح المواقع والبحث عن المعلومات المفيدة؟',
          correctAnswer: 'متصفح الإنترنت',
          wrongAnswers: ['برنامج الصوت', 'الآلة الحاسبة'],
        },
        middle: {
          question: 'ماذا يعني الحرف (S) في بداية عنوان الموقع الآمن «https://»؟',
          correctAnswer: 'أن الاتصال مشفّر وآمن (Secure)',
          wrongAnswers: ['أن الموقع يعمل بدون إنترنت', 'أن الموقع مخصص للألعاب فقط'],
        },
      },
      {
        id: 12,
        elementary: {
          question: 'ما الأداة التي نستخدمها لتسجيل الصوت وإدخاله إلى الحاسب؟',
          correctAnswer: 'الميكروفون',
          wrongAnswers: ['الشاشة', 'الفأرة'],
        },
        middle: {
          question: 'ما المقصود بـ «الذكاء الاصطناعي» (AI)؟',
          correctAnswer: 'قدرة الأنظمة الحاسوبية على محاكاة الذكاء البشري كالتعلم والتحليل',
          wrongAnswers: ['تنظيف شاشة الحاسب تلقائياً من الغبار', 'زيادة سرعة الكهرباء داخل الكابلات'],
        },
      },
      {
        id: 13,
        elementary: {
          question: 'ما اسم البرنامج الممتع الذي نصنع به قصصاً وألعاباً بتحريك اللبنات البرمجية؟',
          correctAnswer: 'سكراتش (Scratch)',
          wrongAnswers: ['المفكرة', 'الآلة الحاسبة'],
        },
        middle: {
          question: 'أيٌّ من هذه اللغات تُعد من أشهر لغات البرمجة النصية المستخدمة في الذكاء الاصطناعي وتطوير البرامج؟',
          correctAnswer: 'بايثون (Python)',
          wrongAnswers: ['إكسل (Excel)', 'باوربوينت (PowerPoint)'],
        },
      },
      {
        id: 14,
        elementary: {
          question: 'لماذا نستخدم برنامج مضاد الفيروسات على جهاز الحاسب؟',
          correctAnswer: 'لحماية الجهاز من البرامج الضارة',
          wrongAnswers: ['لتكبير حجم الشاشة', 'لتغيير لون الفأرة'],
        },
        middle: {
          question: 'ما الإجراء الأهم لحماية ملفاتك المهمة من الضياع في حال تعطل الجهاز أو تلف القرص؟',
          correctAnswer: 'عمل نسخ احتياطي (Backup) للبيانات بشكل دوري',
          wrongAnswers: ['زيادة إضاءة الشاشة إلى الحد الأقصى', 'إغلاق المتصفح دون حفظ الملفات'],
        },
      },
      {
        id: 15,
        elementary: {
          question: 'ما الطريقة الصحيحة للحفاظ على صحة العين والظهر عند استخدام الحاسب؟',
          correctAnswer: 'الجلوس باعتدال وأخذ فترات راحة منتظمة',
          wrongAnswers: ['الاقتراب الشديد من الشاشة لساعات طويلة', 'الجلوس في الظلام التام'],
        },
        middle: {
          question: 'ما الجملة البرمجية التي تُستخدم في البرمجة لاتخاذ قرار بناءً على تحقق شرط معين؟',
          correctAnswer: 'الجملة الشرطية (If)',
          wrongAnswers: ['التعليق البرمجي (Comment)', 'اسم المتغير (Variable)'],
        },
      },
    ],
  },
];
