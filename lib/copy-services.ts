// Copy for /services and one page per stage of the building, in English, Arabic and Hindi.
// DRAFT until checked by SASHA: it describes the trades in general terms and repeats only facts already
// published on the site. Do not add numbers, certificates, brands or project names that are not confirmed.

import type { Lang } from "./copy";
import type { TradeValue } from "./copy-home";

type Point = { t: string; d: string };
type Faq = { q: string; a: string };

export type ServiceCopy = {
  /** Short name for menus and links. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** Two sentences that answer "what is this?" on their own; AI assistants quote this part. */
  answer: string;
  does: Point[];
  send: string[];
  faq: Faq[];
};

export type Service = {
  slug: string;
  /** Stage of the building shown in the drawing (1 to 5). */
  stage: 1 | 2 | 3 | 4 | 5;
  trades: TradeValue[];
  copy: Record<Lang, ServiceCopy>;
};

/** Hinglish has no pages of its own: only the menu name is different from Hindi. */
const langs = (en: ServiceCopy, ar: ServiceCopy, hi: ServiceCopy, hinglishName: string): Record<Lang, ServiceCopy> => ({
  en,
  ar,
  hi,
  hinglish: { ...hi, name: hinglishName },
});

export const SERVICES: Service[] = [
  {
    slug: "formwork-carpenters",
    stage: 1,
    trades: ["Shuttering Carpenters", "General Site Helpers", "Structural Steel Fixers"],
    copy: langs(
      {
        name: "Formwork and shuttering",
        metaTitle: "Shuttering Carpenters and Formwork Crews in Abu Dhabi",
        metaDescription:
          "Shuttering carpenters for footings, columns and slabs on Abu Dhabi building projects. Supervised by our foremen, with crew, rates and start date confirmed in writing.",
        title: "Formwork and shuttering crews in Abu Dhabi",
        answer:
          "SASHA General Contracting supplies shuttering carpenters for building projects in Abu Dhabi, from footings and ground slabs to columns and upper floors. Our foremen supervise them on your site, and the crew, rates and start date are confirmed in writing first.",
        does: [
          { t: "Footings and ground slabs", d: "Fixing the side forms for footings, ground beams and the ground slab, then checking line and level before the concrete is booked." },
          { t: "Columns and walls", d: "Assembling and bracing column and wall forms, and keeping them plumb so they hold their position during the pour." },
          { t: "Beams and upper slabs", d: "Placing props, beams and decking, with the edge forms and openings shown on your drawings." },
          { t: "Striking and reuse", d: "Removing the forms once your engineer allows it, then cleaning and stacking them for the next floor." },
        ],
        send: [
          "How many carpenters and helpers you need",
          "Site location and start date",
          "The formwork system: timber and plywood, or panels",
          "Number of floors, and the time planned for each",
          "Whether you need labour only, or material as well",
        ],
        faq: [
          { q: "Who supervises the shuttering carpenters?", a: "Our foremen manage daily progress and safety on site and report back to you. Inspections and pour approvals stay with your engineer." },
          { q: "Can one crew include carpenters and steel fixers?", a: "Yes. Shuttering carpenters, steel fixers, scaffolders and helpers can be put together as one crew for a package." },
          { q: "Do the carpenters bring the formwork material?", a: "Tell us whether you need labour only or material as well. What is included is written into the agreement before anyone starts." },
        ],
      },
      {
        name: "القوالب والشدات",
        metaTitle: "نجارو قوالب وفرق شدات في أبوظبي",
        metaDescription:
          "نجارو قوالب للقواعد والأعمدة والأسقف في مشاريع البناء بأبوظبي، بإشراف رؤساء العمال لدينا، مع تأكيد الفريق والأسعار وتاريخ البدء كتابياً.",
        title: "فرق القوالب والشدات في أبوظبي",
        answer:
          "توفّر ساشا للمقاولات العامة نجاري القوالب لمشاريع البناء في أبوظبي، من القواعد والبلاطات الأرضية إلى الأعمدة والطوابق العليا. يشرف عليهم رؤساء العمال لدينا في موقعك، ونؤكّد الفريق والأسعار وتاريخ البدء كتابياً قبل أي شيء.",
        does: [
          { t: "القواعد والبلاطات الأرضية", d: "تثبيت القوالب الجانبية للقواعد والميدات والبلاطة الأرضية، ثم مراجعة الاستقامة والمنسوب قبل حجز الخرسانة." },
          { t: "الأعمدة والجدران", d: "تجميع قوالب الأعمدة والجدران وتدعيمها وضبط شاقوليتها حتى تثبت في مكانها أثناء الصب." },
          { t: "الجسور والأسقف", d: "تركيب الدعامات والجسور والتطبيق، مع قوالب الأطراف والفتحات المبيّنة في مخططاتك." },
          { t: "الفك وإعادة الاستخدام", d: "فك القوالب بعد موافقة مهندسك، ثم تنظيفها وترتيبها للطابق التالي." },
        ],
        send: [
          "عدد النجارين والعمال المساعدين المطلوبين",
          "موقع المشروع وتاريخ البدء",
          "نظام القوالب: خشب وبلايوود، أو ألواح جاهزة",
          "عدد الطوابق والمدة المخططة لكل طابق",
          "هل تحتاج إلى عمالة فقط، أم إلى المواد أيضاً",
        ],
        faq: [
          { q: "من يشرف على نجاري القوالب؟", a: "يدير رؤساء العمال لدينا تقدّم العمل اليومي والسلامة في الموقع ويرفعون التقارير إليك. أما المعاينات والموافقة على الصب فتبقى من مسؤولية مهندسك." },
          { q: "هل يمكن أن يضم الفريق نجارين وحدادين معاً؟", a: "نعم. يمكن جمع نجاري القوالب وحدادي التسليح وفنيي السقالات والعمال المساعدين في فريق واحد لحزمة عمل." },
          { q: "هل يوفّر النجارون مواد القوالب؟", a: "أخبرنا إن كنت تحتاج إلى عمالة فقط أم إلى المواد أيضاً. ونكتب ما يشمله الاتفاق قبل أن يبدأ أي شخص." },
        ],
      },
      {
        name: "शटरिंग और फॉर्मवर्क",
        metaTitle: "अबू धाबी में शटरिंग कारपेंटर और फॉर्मवर्क टीम",
        metaDescription:
          "अबू धाबी की बिल्डिंग साइटों पर फ़ुटिंग, कॉलम और स्लैब के लिए शटरिंग कारपेंटर। हमारे फोरमैन की निगरानी में; टीम, रेट और तारीख लिखित में पक्की।",
        title: "अबू धाबी में शटरिंग और फॉर्मवर्क की टीमें",
        answer:
          "SASHA General Contracting अबू धाबी के बिल्डिंग प्रोजेक्ट के लिए शटरिंग कारपेंटर देती है: फ़ुटिंग और ग्राउंड स्लैब से लेकर कॉलम और ऊपर की मंज़िलों तक। आपकी साइट पर हमारे फोरमैन इनकी निगरानी करते हैं, और टीम, रेट और शुरू होने की तारीख पहले लिखित में पक्की होती है।",
        does: [
          { t: "फ़ुटिंग और ग्राउंड स्लैब", d: "फ़ुटिंग, ग्राउंड बीम और ग्राउंड स्लैब की साइड शटरिंग लगाना, फिर कंक्रीट मँगवाने से पहले लाइन और लेवल जाँचना।" },
          { t: "कॉलम और दीवारें", d: "कॉलम और दीवार की शटरिंग जोड़ना, सपोर्ट देना और साहुल में रखना, ताकि ढलाई के समय वह अपनी जगह से न हिले।" },
          { t: "बीम और ऊपर के स्लैब", d: "प्रॉप, बीम और डेकिंग लगाना, साथ में किनारे की शटरिंग और ड्रॉइंग में दी गई ओपनिंग।" },
          { t: "शटरिंग खोलना और दोबारा इस्तेमाल", d: "आपके इंजीनियर की मंज़ूरी के बाद शटरिंग खोलना, फिर उसे साफ़ करके अगली मंज़िल के लिए रखना।" },
        ],
        send: [
          "कितने कारपेंटर और हेल्पर चाहिए",
          "साइट की जगह और शुरू होने की तारीख",
          "शटरिंग का सिस्टम: लकड़ी और प्लाईवुड, या पैनल",
          "कितनी मंज़िलें हैं, और हर मंज़िल के लिए कितना समय है",
          "सिर्फ़ लेबर चाहिए, या सामान भी",
        ],
        faq: [
          { q: "शटरिंग कारपेंटर की निगरानी कौन करता है?", a: "हमारे फोरमैन साइट पर रोज़ का काम और सुरक्षा सँभालते हैं और आपको रिपोर्ट देते हैं। इंस्पेक्शन और ढलाई की मंज़ूरी आपके इंजीनियर के पास रहती है।" },
          { q: "क्या एक ही टीम में कारपेंटर और स्टील फिक्सर हो सकते हैं?", a: "हाँ। शटरिंग कारपेंटर, स्टील फिक्सर, स्कैफोल्डर और हेल्पर को मिलाकर एक पैकेज के लिए एक टीम बनाई जा सकती है।" },
          { q: "क्या कारपेंटर शटरिंग का सामान भी लाते हैं?", a: "हमें बताएँ कि सिर्फ़ लेबर चाहिए या सामान भी। क्या-क्या शामिल है, यह काम शुरू होने से पहले एग्रीमेंट में लिखा जाता है।" },
        ],
      },
      "Shuttering aur formwork",
    ),
  },
  {
    slug: "steel-fixing",
    stage: 2,
    trades: ["Structural Steel Fixers", "General Site Helpers", "Shuttering Carpenters"],
    copy: langs(
      {
        name: "Steel fixing",
        metaTitle: "Steel Fixers and Rebar Crews in Abu Dhabi",
        metaDescription:
          "Steel fixers for footings, columns, beams and slabs on Abu Dhabi building projects. They work to your approved drawings, supervised by our foremen, on written terms.",
        title: "Steel fixing crews in Abu Dhabi",
        answer:
          "SASHA General Contracting supplies steel fixers for reinforced concrete work in Abu Dhabi: footings, columns, walls, beams and slabs. The crew works to your approved drawings and bar bending schedule, under our foremen, on terms agreed in writing.",
        does: [
          { t: "Sorting the steel", d: "Sorting delivered bars by mark and checking them against the bar bending schedule." },
          { t: "Footings and columns", d: "Placing and tying cages, starter bars and links at the spacing shown on the drawings." },
          { t: "Beams and slabs", d: "Fixing the bottom and top reinforcement, with laps where the drawings show them." },
          { t: "Cover and inspection", d: "Setting spacers and chairs for the concrete cover, then closing inspection comments before the pour." },
        ],
        send: [
          "How many steel fixers and helpers you need",
          "Approximate tonnage and the main bar sizes",
          "Whether the steel arrives cut and bent, or is bent on site",
          "Start date and the first planned pour",
          "Site location and shift timings",
        ],
        faq: [
          { q: "Is steel fixing priced by the day or by the tonne?", a: "Tell us which basis you prefer when you send the request. The rate, and what it covers, is confirmed in writing before the crew mobilises." },
          { q: "Who checks the reinforcement before concrete?", a: "Our foreman checks the work against the drawings first. Your engineer or consultant then inspects it and approves the pour." },
          { q: "Can you supply steel fixers outside Abu Dhabi city?", a: "Yes. We work across the Emirate of Abu Dhabi, including Mussafah, Al Ain and Al Dhafra. Requirements in Dubai, Sharjah and the Northern Emirates are also considered." },
        ],
      },
      {
        name: "حدادة التسليح",
        metaTitle: "حدادو تسليح وفرق حديد في أبوظبي",
        metaDescription:
          "حدادو تسليح للقواعد والأعمدة والجسور والأسقف في مشاريع البناء بأبوظبي. يعملون وفق مخططاتك المعتمدة وبإشراف رؤساء العمال لدينا وبشروط مكتوبة.",
        title: "فرق حدادة التسليح في أبوظبي",
        answer:
          "توفّر ساشا للمقاولات العامة حدادي التسليح لأعمال الخرسانة المسلحة في أبوظبي: القواعد والأعمدة والجدران والجسور والأسقف. يعمل الفريق وفق مخططاتك المعتمدة وجدول تفريد الحديد، بإشراف رؤساء العمال لدينا وبشروط متفق عليها كتابياً.",
        does: [
          { t: "فرز الحديد", d: "فرز الأسياخ الموردة حسب العلامات ومطابقتها مع جدول تفريد الحديد." },
          { t: "القواعد والأعمدة", d: "وضع الأقفاص وأشاير الأعمدة والكانات وربطها بالمسافات المبيّنة في المخططات." },
          { t: "الجسور والأسقف", d: "تثبيت التسليح السفلي والعلوي مع الوصلات في المواضع المحددة في المخططات." },
          { t: "الغطاء الخرساني والمعاينة", d: "وضع المباعدات والكراسي لضمان الغطاء الخرساني، ثم معالجة ملاحظات المعاينة قبل الصب." },
        ],
        send: [
          "عدد الحدادين والعمال المساعدين المطلوبين",
          "الكمية التقريبية بالطن وأقطار الحديد الرئيسية",
          "هل يصل الحديد مقصوصاً ومثنياً، أم يُثنى في الموقع",
          "تاريخ البدء وموعد أول صبة",
          "موقع المشروع وأوقات الدوام",
        ],
        faq: [
          { q: "هل يُحتسب السعر باليوم أم بالطن؟", a: "اذكر الطريقة التي تفضّلها عند إرسال الطلب. ونؤكّد السعر وما يشمله كتابياً قبل تحرّك الفريق." },
          { q: "من يفحص التسليح قبل الصب؟", a: "يراجع رئيس العمال لدينا العمل على المخططات أولاً، ثم يعاينه مهندسك أو الاستشاري ويوافق على الصب." },
          { q: "هل توفّرون حدادين خارج مدينة أبوظبي؟", a: "نعم. نعمل في أنحاء إمارة أبوظبي، ومنها مصفح والعين والظفرة. كما ندرس الطلبات في دبي والشارقة والإمارات الشمالية." },
        ],
      },
      {
        name: "स्टील फिक्सिंग (सरिया)",
        metaTitle: "अबू धाबी में स्टील फिक्सर और सरिया टीम",
        metaDescription:
          "अबू धाबी की बिल्डिंग साइटों पर फ़ुटिंग, कॉलम, बीम और स्लैब के लिए स्टील फिक्सर। आपकी मंज़ूर ड्रॉइंग के अनुसार, हमारे फोरमैन की निगरानी में, लिखित शर्तों पर।",
        title: "अबू धाबी में स्टील फिक्सिंग की टीमें",
        answer:
          "SASHA General Contracting अबू धाबी में RCC के काम के लिए स्टील फिक्सर देती है: फ़ुटिंग, कॉलम, दीवार, बीम और स्लैब। टीम आपकी मंज़ूर ड्रॉइंग और बार बेंडिंग शेड्यूल के अनुसार, हमारे फोरमैन की निगरानी में और लिखित में तय शर्तों पर काम करती है।",
        does: [
          { t: "सरिया छाँटना", d: "साइट पर आए सरिये को मार्क के हिसाब से छाँटना और बार बेंडिंग शेड्यूल से मिलाना।" },
          { t: "फ़ुटिंग और कॉलम", d: "ड्रॉइंग में दी गई दूरी पर केज, स्टार्टर बार और रिंग लगाना और बाँधना।" },
          { t: "बीम और स्लैब", d: "नीचे और ऊपर का सरिया लगाना, और ड्रॉइंग में बताई जगह पर लैप देना।" },
          { t: "कवर और इंस्पेक्शन", d: "कंक्रीट कवर के लिए स्पेसर और चेयर लगाना, फिर ढलाई से पहले इंस्पेक्शन में बताई कमियाँ ठीक करना।" },
        ],
        send: [
          "कितने स्टील फिक्सर और हेल्पर चाहिए",
          "लगभग कितने टन सरिया है और मुख्य साइज़ क्या हैं",
          "सरिया कटा-मुड़ा आएगा, या साइट पर मोड़ा जाएगा",
          "शुरू होने की तारीख और पहली ढलाई कब है",
          "साइट की जगह और शिफ़्ट का समय",
        ],
        faq: [
          { q: "रेट दिन के हिसाब से होता है या टन के?", a: "अनुरोध भेजते समय बताएँ कि आपको कौन सा तरीका ठीक लगता है। रेट और उसमें क्या शामिल है, यह टीम भेजने से पहले लिखित में पक्का होता है।" },
          { q: "ढलाई से पहले सरिया कौन जाँचता है?", a: "पहले हमारा फोरमैन काम को ड्रॉइंग से मिलाता है। उसके बाद आपका इंजीनियर या कंसल्टेंट इंस्पेक्शन करके ढलाई की मंज़ूरी देता है।" },
          { q: "क्या अबू धाबी शहर के बाहर भी स्टील फिक्सर मिलेंगे?", a: "हाँ। हम पूरे अबू धाबी अमीरात में काम करते हैं, जिसमें मुसफ्फह, अल ऐन और अल धफरा शामिल हैं। दुबई, शारजाह और उत्तरी अमीरात की ज़रूरतों पर भी विचार किया जाता है।" },
        ],
      },
      "Steel fixing (sariya)",
    ),
  },
  {
    slug: "blockwork",
    stage: 3,
    trades: ["Finishing & Block Masons", "General Site Helpers", "Certified Scaffolders"],
    copy: langs(
      {
        name: "Blockwork",
        metaTitle: "Block Masons and Blockwork Crews in Abu Dhabi",
        metaDescription:
          "Block masons and helpers for internal and external walls on Abu Dhabi building projects. Supervised by our foremen, with crew, rates and terms confirmed in writing.",
        title: "Blockwork crews in Abu Dhabi",
        answer:
          "SASHA General Contracting supplies block masons and helpers for internal and external walls on building projects in Abu Dhabi. Walls go up floor by floor, with openings left for doors, windows and services, and our own foremen supervise the work.",
        does: [
          { t: "Setting out", d: "Marking wall lines and door openings from the drawings, then laying the first course to level." },
          { t: "Building the walls", d: "Laying blocks course by course, and checking line, level and plumb as the wall rises." },
          { t: "Openings and lintels", d: "Leaving the openings for doors, windows and ducts, and placing the lintels above them." },
          { t: "Ready for the next trade", d: "Leaving walls clean and agreed routes open, so electricians, plumbers and plasterers can follow." },
        ],
        send: [
          "Wall area in square metres, or the number of floors",
          "Block type and thickness",
          "Who supplies the blocks, mortar and hoist",
          "Site location and start date",
          "How many masons you need, if you already know",
        ],
        faq: [
          { q: "How many block masons do I need?", a: "It depends on the wall area, the block type and your programme. Send those three and we propose a crew size for you to approve in writing." },
          { q: "Do you supply the blocks as well as the masons?", a: "Tell us whether you need labour only or material as well. What is included is written into the agreement before work starts." },
          { q: "Can plastering follow with the same company?", a: "Yes. SASHA also supplies finishing masons, so blockwork and plaster can be planned together as one package." },
        ],
      },
      {
        name: "أعمال الطابوق",
        metaTitle: "بناؤو طابوق وفرق مباني في أبوظبي",
        metaDescription:
          "بناؤو طابوق وعمال مساعدون للجدران الداخلية والخارجية في مشاريع البناء بأبوظبي، بإشراف رؤساء العمال لدينا، مع تأكيد الفريق والأسعار والشروط كتابياً.",
        title: "فرق أعمال الطابوق في أبوظبي",
        answer:
          "توفّر ساشا للمقاولات العامة بنائي الطابوق والعمال المساعدين للجدران الداخلية والخارجية في مشاريع البناء بأبوظبي. تُبنى الجدران طابقاً بعد طابق مع ترك فتحات الأبواب والنوافذ والتمديدات، ويشرف رؤساء العمال لدينا على العمل.",
        does: [
          { t: "التخطيط", d: "تحديد خطوط الجدران وفتحات الأبواب من المخططات، ثم بناء المدماك الأول على المنسوب." },
          { t: "بناء الجدران", d: "رص الطابوق مدماكاً بعد مدماك، مع مراجعة الاستقامة والمنسوب والشاقولية كلما ارتفع الجدار." },
          { t: "الفتحات والأعتاب", d: "ترك فتحات الأبواب والنوافذ ومجاري الهواء، ووضع الأعتاب فوقها." },
          { t: "التجهيز للمرحلة التالية", d: "ترك الجدران نظيفة والمسارات المتفق عليها مفتوحة، ليتابع الكهربائيون والسباكون وفنيو اللياسة العمل." },
        ],
        send: [
          "مساحة الجدران بالمتر المربع، أو عدد الطوابق",
          "نوع الطابوق وسماكته",
          "من يورّد الطابوق والمونة والرافعة",
          "موقع المشروع وتاريخ البدء",
          "عدد البنائين المطلوب، إن كان معروفاً",
        ],
        faq: [
          { q: "كم عدد البنائين الذي أحتاجه؟", a: "يعتمد ذلك على مساحة الجدران ونوع الطابوق والبرنامج الزمني. أرسل هذه المعلومات الثلاث ونقترح حجم الفريق لتوافق عليه كتابياً." },
          { q: "هل توفّرون الطابوق مع البنائين؟", a: "أخبرنا إن كنت تحتاج إلى عمالة فقط أم إلى المواد أيضاً. ونكتب ما يشمله الاتفاق قبل بدء العمل." },
          { q: "هل يمكن تنفيذ اللياسة مع الشركة نفسها؟", a: "نعم. توفّر ساشا بنائي التشطيبات أيضاً، فيمكن تخطيط الطابوق واللياسة معاً كحزمة واحدة." },
        ],
      },
      {
        name: "ब्लॉकवर्क",
        metaTitle: "अबू धाबी में ब्लॉक मिस्त्री और ब्लॉकवर्क टीम",
        metaDescription:
          "अबू धाबी की बिल्डिंग साइटों पर अंदर और बाहर की दीवारों के लिए ब्लॉक मिस्त्री और हेल्पर। हमारे फोरमैन की निगरानी में; टीम, रेट और शर्तें लिखित में पक्की।",
        title: "अबू धाबी में ब्लॉकवर्क की टीमें",
        answer:
          "SASHA General Contracting अबू धाबी के बिल्डिंग प्रोजेक्ट में अंदर और बाहर की दीवारों के लिए ब्लॉक मिस्त्री और हेल्पर देती है। दीवारें एक-एक मंज़िल पर बनती हैं, दरवाज़ों, खिड़कियों और लाइनों के लिए जगह छोड़ी जाती है, और काम की निगरानी हमारे फोरमैन करते हैं।",
        does: [
          { t: "लेआउट", d: "ड्रॉइंग से दीवारों की लाइन और दरवाज़ों की जगह मार्क करना, फिर पहला रद्दा लेवल में लगाना।" },
          { t: "दीवार बनाना", d: "एक-एक रद्दे में ब्लॉक लगाना, और दीवार के साथ-साथ लाइन, लेवल और साहुल जाँचते रहना।" },
          { t: "ओपनिंग और लिंटल", d: "दरवाज़ों, खिड़कियों और डक्ट की जगह छोड़ना, और उनके ऊपर लिंटल रखना।" },
          { t: "अगले ट्रेड के लिए तैयार", d: "दीवारें साफ़ और तय रास्ते खुले छोड़ना, ताकि इलेक्ट्रीशियन, प्लंबर और प्लास्टर वाले अपना काम कर सकें।" },
        ],
        send: [
          "दीवारों का एरिया वर्ग मीटर में, या कितनी मंज़िलें हैं",
          "ब्लॉक का प्रकार और मोटाई",
          "ब्लॉक, मसाला और होइस्ट कौन देगा",
          "साइट की जगह और शुरू होने की तारीख",
          "कितने मिस्त्री चाहिए, अगर पहले से पता हो",
        ],
        faq: [
          { q: "मुझे कितने ब्लॉक मिस्त्री चाहिए?", a: "यह दीवारों के एरिया, ब्लॉक के प्रकार और आपके शेड्यूल पर निर्भर करता है। ये तीनों बातें भेजें, हम टीम का साइज़ सुझाएँगे जिसे आप लिखित में मंज़ूर करेंगे।" },
          { q: "क्या मिस्त्री के साथ ब्लॉक भी मिलते हैं?", a: "हमें बताएँ कि सिर्फ़ लेबर चाहिए या सामान भी। क्या-क्या शामिल है, यह काम शुरू होने से पहले एग्रीमेंट में लिखा जाता है।" },
          { q: "क्या प्लास्टर का काम भी यही कंपनी कर सकती है?", a: "हाँ। SASHA फिनिशिंग मिस्त्री भी देती है, इसलिए ब्लॉकवर्क और प्लास्टर को एक ही पैकेज में साथ प्लान किया जा सकता है।" },
        ],
      },
      "Blockwork",
    ),
  },
  {
    slug: "electrical-plumbing",
    stage: 4,
    trades: ["Certified Electricians", "Plumbers & Pipe Fitters", "General Site Helpers"],
    copy: langs(
      {
        name: "Electrical and plumbing",
        metaTitle: "Electricians and Plumbers for Building Sites in Abu Dhabi",
        metaDescription:
          "Electricians, plumbers and pipe fitters for building projects in Abu Dhabi. They work to your approved drawings under our foremen, on terms confirmed in writing.",
        title: "Electrical and plumbing crews in Abu Dhabi",
        answer:
          "SASHA General Contracting supplies electricians, plumbers and pipe fitters for building projects in Abu Dhabi. They run the electrical and plumbing routes before walls and ceilings close, working to your approved drawings under our foremen.",
        does: [
          { t: "Electrical routes", d: "Fixing conduit, trays and back boxes in slabs and walls, then pulling the cables." },
          { t: "Water and drainage", d: "Running supply and drainage pipework to the points shown on the drawings." },
          { t: "Working in sequence", d: "Following the masons and finishing ahead of the plasterers, so finished walls are not opened again." },
          { t: "Tests and inspections", d: "Getting pipework and cabling ready for the tests and inspections your consultant asks for." },
        ],
        send: [
          "How many electricians, plumbers and pipe fitters you need",
          "Type of building and number of floors",
          "The stage you are at: in the slab, in the walls, or final fixing",
          "Certificates or site passes the project requires",
          "Site location and start date",
        ],
        faq: [
          { q: "Can you take on a package instead of supplying people?", a: "SASHA takes on subcontract packages with its own site supervision. Send the scope and drawings, and we confirm in writing what we can take on." },
          { q: "Do the electricians hold certificates?", a: "Tell us which certificates your project or consultant requires. The documents for each person are confirmed with you before mobilisation." },
          { q: "When should electricians and plumbers start?", a: "Conduit and sleeves inside slabs go in before the concrete, so tell us the date of your first pour. Most of the work in the walls follows the blockwork." },
        ],
      },
      {
        name: "الكهرباء والسباكة",
        metaTitle: "كهربائيون وسباكون لمواقع البناء في أبوظبي",
        metaDescription:
          "كهربائيون وسباكون وفنيو أنابيب لمشاريع البناء في أبوظبي. يعملون وفق مخططاتك المعتمدة بإشراف رؤساء العمال لدينا وبشروط مؤكدة كتابياً.",
        title: "فرق الكهرباء والسباكة في أبوظبي",
        answer:
          "توفّر ساشا للمقاولات العامة كهربائيين وسباكين وفنيي أنابيب لمشاريع البناء في أبوظبي. ينفّذون تمديدات الكهرباء والسباكة قبل إغلاق الجدران والأسقف، وفق مخططاتك المعتمدة وبإشراف رؤساء العمال لدينا.",
        does: [
          { t: "تمديدات الكهرباء", d: "تثبيت المواسير وحوامل الكابلات والعلب في الأسقف والجدران، ثم سحب الكابلات." },
          { t: "المياه والصرف", d: "تمديد أنابيب التغذية والصرف إلى النقاط المبيّنة في المخططات." },
          { t: "العمل بالتسلسل", d: "العمل بعد البنائين وقبل فنيي اللياسة، حتى لا تُفتح الجدران المنتهية مرة أخرى." },
          { t: "الاختبارات والمعاينات", d: "تجهيز الأنابيب والكابلات للاختبارات والمعاينات التي يطلبها الاستشاري." },
        ],
        send: [
          "عدد الكهربائيين والسباكين وفنيي الأنابيب المطلوبين",
          "نوع المبنى وعدد الطوابق",
          "المرحلة الحالية: داخل الأسقف، أو داخل الجدران، أو التركيب النهائي",
          "الشهادات أو تصاريح الدخول التي يتطلبها المشروع",
          "موقع المشروع وتاريخ البدء",
        ],
        faq: [
          { q: "هل يمكنكم تنفيذ حزمة عمل بدلاً من توفير العمالة؟", a: "تنفّذ ساشا حزم عمل من الباطن بإشرافها في الموقع. أرسل نطاق العمل والمخططات ونؤكّد كتابياً ما يمكننا تنفيذه." },
          { q: "هل يحمل الكهربائيون شهادات؟", a: "أخبرنا بالشهادات التي يطلبها المشروع أو الاستشاري. ونؤكّد معك مستندات كل شخص قبل التحرّك إلى الموقع." },
          { q: "متى يبدأ الكهربائيون والسباكون؟", a: "تُركّب المواسير والجلب داخل الأسقف قبل الصب، لذا أخبرنا بموعد أول صبة. أما معظم أعمال الجدران فتأتي بعد الطابوق." },
        ],
      },
      {
        name: "बिजली और प्लंबिंग",
        metaTitle: "अबू धाबी की बिल्डिंग साइटों के लिए इलेक्ट्रीशियन और प्लंबर",
        metaDescription:
          "अबू धाबी के बिल्डिंग प्रोजेक्ट के लिए इलेक्ट्रीशियन, प्लंबर और पाइप फिटर। आपकी मंज़ूर ड्रॉइंग के अनुसार, हमारे फोरमैन की निगरानी में, लिखित शर्तों पर।",
        title: "अबू धाबी में बिजली और प्लंबिंग की टीमें",
        answer:
          "SASHA General Contracting अबू धाबी के बिल्डिंग प्रोजेक्ट के लिए इलेक्ट्रीशियन, प्लंबर और पाइप फिटर देती है। वे दीवारें और सीलिंग बंद होने से पहले बिजली और पानी की लाइनें डालते हैं, आपकी मंज़ूर ड्रॉइंग के अनुसार और हमारे फोरमैन की निगरानी में।",
        does: [
          { t: "बिजली की लाइनें", d: "स्लैब और दीवारों में कंड्यूट, ट्रे और बॉक्स लगाना, फिर केबल खींचना।" },
          { t: "पानी और ड्रेनेज", d: "ड्रॉइंग में दिखाए पॉइंट तक सप्लाई और ड्रेनेज के पाइप डालना।" },
          { t: "सही क्रम में काम", d: "मिस्त्री के बाद और प्लास्टर से पहले काम पूरा करना, ताकि बनी हुई दीवारें दोबारा न तोड़नी पड़ें।" },
          { t: "टेस्ट और इंस्पेक्शन", d: "आपके कंसल्टेंट के बताए टेस्ट और इंस्पेक्शन के लिए पाइप और केबल तैयार रखना।" },
        ],
        send: [
          "कितने इलेक्ट्रीशियन, प्लंबर और पाइप फिटर चाहिए",
          "बिल्डिंग किस तरह की है और कितनी मंज़िलें हैं",
          "अभी काम किस चरण में है: स्लैब में, दीवारों में, या फ़ाइनल फिटिंग",
          "प्रोजेक्ट के लिए कौन से सर्टिफ़िकेट या साइट पास ज़रूरी हैं",
          "साइट की जगह और शुरू होने की तारीख",
        ],
        faq: [
          { q: "क्या आप लोग देने के बजाय पूरा पैकेज ले सकते हैं?", a: "SASHA अपनी साइट निगरानी के साथ सबकॉन्ट्रैक्ट पैकेज लेती है। काम का दायरा और ड्रॉइंग भेजें, हम लिखित में बताएँगे कि कौन सा काम ले सकते हैं।" },
          { q: "क्या इलेक्ट्रीशियन के पास सर्टिफ़िकेट होते हैं?", a: "हमें बताएँ कि आपके प्रोजेक्ट या कंसल्टेंट को कौन से सर्टिफ़िकेट चाहिए। टीम भेजने से पहले हर व्यक्ति के दस्तावेज़ आपके साथ पक्के किए जाते हैं।" },
          { q: "इलेक्ट्रीशियन और प्लंबर को कब बुलाना चाहिए?", a: "स्लैब के अंदर के कंड्यूट और स्लीव ढलाई से पहले लगते हैं, इसलिए पहली ढलाई की तारीख बताएँ। दीवारों का ज़्यादातर काम ब्लॉकवर्क के बाद होता है।" },
        ],
      },
      "Electrical aur plumbing",
    ),
  },
  {
    slug: "plaster-tiling-finishing",
    stage: 5,
    trades: ["Finishing & Block Masons", "Civil Site Foremen / Supervisors", "General Site Helpers"],
    copy: langs(
      {
        name: "Plaster, tiling and finishing",
        metaTitle: "Plaster, Tiling and Finishing Crews in Abu Dhabi",
        metaDescription:
          "Finishing masons for plaster, tiling and final finishing on Abu Dhabi building projects, through to handover. Checked by our foremen, on terms confirmed in writing.",
        title: "Plaster, tiling and finishing crews in Abu Dhabi",
        answer:
          "SASHA General Contracting supplies finishing masons and foremen for plaster, tiling and final finishing on building projects in Abu Dhabi. The crew works room by room through to handover, and our foremen check the work before your inspection.",
        does: [
          { t: "Plaster", d: "Preparing the surface, fixing beads and mesh, then plastering the walls to line and level." },
          { t: "Tiling", d: "Setting out floors and walls, laying the tiles to level, and grouting the joints." },
          { t: "Making good", d: "Repairing around frames, boxes and pipes once the other trades have finished." },
          { t: "Handover list", d: "Working through the list of remaining items with our foreman until each room is accepted." },
        ],
        send: [
          "Wall and floor areas, or the number of rooms",
          "Finishes needed: plaster, tiles or both",
          "Who supplies the tiles and other material",
          "Which areas are ready to start now",
          "Site location and your handover date",
        ],
        faq: [
          { q: "Can you finish a building another contractor started?", a: "Send photos, the remaining work and your handover date on WhatsApp. We look at what is left and confirm in writing what we can take on." },
          { q: "Who supplies the tiles and materials?", a: "Tell us whether you need labour only or material as well. What is included is written into the agreement before work starts." },
          { q: "Who checks the quality of the finishing?", a: "Our foreman checks each area first, then it is offered for your inspection. Foremen also manage daily progress and safety, and report back to you." },
        ],
      },
      {
        name: "اللياسة والبلاط والتشطيبات",
        metaTitle: "فرق لياسة وبلاط وتشطيبات في أبوظبي",
        metaDescription:
          "بناؤو تشطيبات لأعمال اللياسة والبلاط والتشطيب النهائي في مشاريع البناء بأبوظبي حتى التسليم، بمراجعة رؤساء العمال لدينا وبشروط مؤكدة كتابياً.",
        title: "فرق اللياسة والبلاط والتشطيبات في أبوظبي",
        answer:
          "توفّر ساشا للمقاولات العامة بنائي التشطيبات ورؤساء العمال لأعمال اللياسة والبلاط والتشطيب النهائي في مشاريع البناء بأبوظبي. يعمل الفريق غرفة بعد غرفة حتى التسليم، ويراجع رؤساء العمال لدينا العمل قبل معاينتك.",
        does: [
          { t: "اللياسة", d: "تجهيز السطح وتثبيت الزوايا والشبك، ثم لياسة الجدران على الاستقامة والمنسوب." },
          { t: "البلاط", d: "تخطيط الأرضيات والجدران، وتركيب البلاط على المنسوب، ثم ترويب الفواصل." },
          { t: "المعالجات", d: "إصلاح ما حول الإطارات والعلب والأنابيب بعد انتهاء التخصصات الأخرى." },
          { t: "قائمة التسليم", d: "إنهاء قائمة الملاحظات المتبقية مع رئيس العمال حتى استلام كل غرفة." },
        ],
        send: [
          "مساحات الجدران والأرضيات، أو عدد الغرف",
          "التشطيبات المطلوبة: لياسة أو بلاط أو كلاهما",
          "من يورّد البلاط والمواد الأخرى",
          "المناطق الجاهزة للبدء الآن",
          "موقع المشروع وموعد التسليم",
        ],
        faq: [
          { q: "هل يمكنكم إكمال مبنى بدأه مقاول آخر؟", a: "أرسل الصور والأعمال المتبقية وموعد التسليم عبر واتساب. نراجع ما تبقى ونؤكّد كتابياً ما يمكننا تنفيذه." },
          { q: "من يورّد البلاط والمواد؟", a: "أخبرنا إن كنت تحتاج إلى عمالة فقط أم إلى المواد أيضاً. ونكتب ما يشمله الاتفاق قبل بدء العمل." },
          { q: "من يراجع جودة التشطيبات؟", a: "يراجع رئيس العمال لدينا كل منطقة أولاً، ثم تُعرض عليك للمعاينة. كما يدير رؤساء العمال التقدّم اليومي والسلامة ويرفعون التقارير إليك." },
        ],
      },
      {
        name: "प्लास्टर, टाइल्स और फिनिशिंग",
        metaTitle: "अबू धाबी में प्लास्टर, टाइल्स और फिनिशिंग की टीम",
        metaDescription:
          "अबू धाबी की बिल्डिंग साइटों पर प्लास्टर, टाइल्स और हैंडओवर तक की फिनिशिंग के लिए मिस्त्री। हमारे फोरमैन की जाँच के साथ, लिखित शर्तों पर।",
        title: "अबू धाबी में प्लास्टर, टाइल्स और फिनिशिंग की टीमें",
        answer:
          "SASHA General Contracting अबू धाबी के बिल्डिंग प्रोजेक्ट में प्लास्टर, टाइल्स और आख़िरी फिनिशिंग के लिए मिस्त्री और फोरमैन देती है। टीम हैंडओवर तक एक-एक कमरे में काम पूरा करती है, और आपके इंस्पेक्शन से पहले हमारे फोरमैन काम जाँचते हैं।",
        does: [
          { t: "प्लास्टर", d: "सतह तैयार करना, बीड और जाली लगाना, फिर दीवारों पर लाइन और लेवल में प्लास्टर करना।" },
          { t: "टाइल्स", d: "फ़र्श और दीवारों का लेआउट करना, टाइल्स लेवल में लगाना और जोड़ों में ग्राउट भरना।" },
          { t: "मरम्मत और सफ़ाई", d: "बाकी ट्रेड का काम पूरा होने के बाद फ़्रेम, बॉक्स और पाइप के आसपास की मरम्मत करना।" },
          { t: "हैंडओवर की लिस्ट", d: "बचे हुए कामों की लिस्ट फोरमैन के साथ पूरी करना, जब तक हर कमरा स्वीकार न हो जाए।" },
        ],
        send: [
          "दीवारों और फ़र्श का एरिया, या कितने कमरे हैं",
          "क्या चाहिए: प्लास्टर, टाइल्स या दोनों",
          "टाइल्स और बाकी सामान कौन देगा",
          "कौन से हिस्से अभी काम के लिए तैयार हैं",
          "साइट की जगह और हैंडओवर की तारीख",
        ],
        faq: [
          { q: "क्या आप किसी और ठेकेदार की शुरू की हुई बिल्डिंग पूरी कर सकते हैं?", a: "व्हाट्सऐप पर फ़ोटो, बचा हुआ काम और हैंडओवर की तारीख भेजें। हम बचा काम देखकर लिखित में बताएँगे कि कौन सा काम ले सकते हैं।" },
          { q: "टाइल्स और सामान कौन देता है?", a: "हमें बताएँ कि सिर्फ़ लेबर चाहिए या सामान भी। क्या-क्या शामिल है, यह काम शुरू होने से पहले एग्रीमेंट में लिखा जाता है।" },
          { q: "फिनिशिंग की क्वालिटी कौन जाँचता है?", a: "पहले हमारा फोरमैन हर हिस्से को जाँचता है, फिर उसे आपके इंस्पेक्शन के लिए दिया जाता है। फोरमैन रोज़ का काम और सुरक्षा भी सँभालते हैं और आपको रिपोर्ट देते हैं।" },
        ],
      },
      "Plaster, tiles aur finishing",
    ),
  },
];

export function findService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** Shared labels for the service pages, and the copy of the /services page itself. */
const en = {
  home: "Home",
  services: "Services",
  metaTitle: "Building Works and Site Crews in Abu Dhabi",
  metaDescription:
    "Supervised crews for formwork, steel fixing, blockwork, electrical, plumbing and finishing work on Abu Dhabi building projects, separately or as one package.",
  title: "Crews for every stage of a building",
  answer:
    "SASHA General Contracting is an Abu Dhabi building contractor licensed for All Kind Building Projects Contracting. It supplies supervised crews for formwork, steel fixing, blockwork, electrical and plumbing work, and finishing, separately or as one package.",
  list: "The work, in building order",
  request: "Request this crew",
  requestAny: "Request a crew",
  does: "What the crew does",
  send: "What to send us",
  sendLead: "These details let us answer with a crew and a rate instead of more questions.",
  back: "What you get in writing",
  backLead: "Nothing starts until you have agreed to these points.",
  backItems: [
    "The trades and number of people",
    "Rates, and what they cover",
    "Start date and duration",
    "Accommodation, transport and PPE, if you need them",
  ],
  faq: "Common questions",
  next: "Next stage",
  prev: "Stage before",
  more: "More about this work",
  rate: {
    q: "How are the rates set?",
    a: "Rates depend on the trade, the number of people, the duration, and whether accommodation, transport and PPE are included. They are confirmed in writing before anyone mobilises.",
  },
};

export type ServicesUi = typeof en;

const ar: ServicesUi = {
  home: "الرئيسية",
  services: "الخدمات",
  metaTitle: "أعمال البناء وفرق المواقع في أبوظبي",
  metaDescription:
    "فرق عمل بإشرافنا لأعمال القوالب والتسليح والطابوق والكهرباء والسباكة والتشطيبات في مشاريع البناء بأبوظبي، كل منها على حدة أو كحزمة واحدة.",
  title: "فرق عمل لكل مرحلة من مراحل المبنى",
  answer:
    "ساشا للمقاولات العامة شركة مقاولات مبانٍ في أبوظبي، مرخّصة لمقاولات مشاريع المباني بجميع أنواعها. توفّر فرق عمل بإشرافها لأعمال القوالب والتسليح والطابوق والكهرباء والسباكة والتشطيبات، كل منها على حدة أو كحزمة واحدة.",
  list: "الأعمال حسب ترتيب البناء",
  request: "اطلب هذا الفريق",
  requestAny: "اطلب فريق عمل",
  does: "ما الذي ينفّذه الفريق",
  send: "ما الذي ترسله إلينا",
  sendLead: "بهذه التفاصيل نرد عليك بفريق وسعر بدلاً من أسئلة إضافية.",
  back: "ما الذي يصلك كتابياً",
  backLead: "لا يبدأ أي عمل قبل موافقتك على هذه النقاط.",
  backItems: ["التخصصات وعدد الأشخاص", "الأسعار وما تشمله", "تاريخ البدء والمدة", "السكن والنقل ومعدات الوقاية، إن احتجت إليها"],
  faq: "أسئلة شائعة",
  next: "المرحلة التالية",
  prev: "المرحلة السابقة",
  more: "المزيد عن هذا العمل",
  rate: {
    q: "كيف تُحدَّد الأسعار؟",
    a: "تعتمد الأسعار على التخصص وعدد الأشخاص والمدة، وعلى ما إذا كانت تشمل السكن والنقل ومعدات الوقاية. ونؤكّدها كتابياً قبل تحرّك أي شخص إلى الموقع.",
  },
};

const hi: ServicesUi = {
  home: "होम",
  services: "सेवाएँ",
  metaTitle: "अबू धाबी में बिल्डिंग का काम और साइट टीमें",
  metaDescription:
    "अबू धाबी के बिल्डिंग प्रोजेक्ट में शटरिंग, सरिया, ब्लॉकवर्क, बिजली, प्लंबिंग और फिनिशिंग के लिए हमारी निगरानी में काम करने वाली टीमें, अलग-अलग या एक पैकेज में।",
  title: "बिल्डिंग के हर चरण के लिए टीमें",
  answer:
    "SASHA General Contracting अबू धाबी की बिल्डिंग कॉन्ट्रैक्टर कंपनी है, जिसके पास All Kind Building Projects Contracting का लाइसेंस है। यह शटरिंग, सरिया, ब्लॉकवर्क, बिजली, प्लंबिंग और फिनिशिंग के लिए अपनी निगरानी में टीमें देती है, अलग-अलग या एक पैकेज में।",
  list: "निर्माण के क्रम में काम",
  request: "यह टीम मँगवाएँ",
  requestAny: "टीम मँगवाएँ",
  does: "टीम क्या काम करती है",
  send: "हमें क्या भेजें",
  sendLead: "इन जानकारियों से हम और सवाल पूछने के बजाय सीधे टीम और रेट बता सकते हैं।",
  back: "आपको लिखित में क्या मिलता है",
  backLead: "जब तक आप इन बातों पर सहमत नहीं होते, काम शुरू नहीं होता।",
  backItems: ["ट्रेड और लोगों की संख्या", "रेट, और उनमें क्या शामिल है", "शुरू होने की तारीख और अवधि", "रहने की जगह, ट्रांसपोर्ट और PPE, अगर आपको चाहिए"],
  faq: "आम सवाल",
  next: "अगला चरण",
  prev: "पिछला चरण",
  more: "इस काम के बारे में",
  rate: {
    q: "रेट कैसे तय होते हैं?",
    a: "रेट ट्रेड, लोगों की संख्या और अवधि पर निर्भर करते हैं, और इस पर भी कि रहने की जगह, ट्रांसपोर्ट और PPE शामिल हैं या नहीं। किसी को भी साइट पर भेजने से पहले ये लिखित में पक्के किए जाते हैं।",
  },
};

export const SERVICES_UI: Record<Lang, ServicesUi> = { en, ar, hi, hinglish: hi };
