// Privacy page. DRAFT until checked by SASHA: it describes what this website really does today.
// If the forms, email, analytics or hosting change, change this page too.

import type { Lang } from "./copy";

type Section = { t: string; p?: string; items?: string[] };
export type PrivacyCopy = { title: string; metaDescription: string; lead: string; updated: string; sections: Section[] };

/** Date shown on the page. Change it whenever the text changes. */
export const PRIVACY_UPDATED = "2027-01-01";

const en: PrivacyCopy = {
  title: "Privacy",
  metaDescription: "What SASHA General Contracting collects through sashagc.com, why, who can see it, and how to have it corrected or deleted.",
  lead: "This page explains what we collect when you use this website, what we do with it, and how to ask us to change or delete it.",
  updated: "Last updated",
  sections: [
    {
      t: "What you send us",
      items: [
        "Crew requests: your name, phone number, company, the crew you need, site location, dates and any notes. Email is optional.",
        "Job applications: your name, phone number, trade, experience, current location, visa status and any notes. Email is optional.",
        "Please do not send passport, Emirates ID or bank details through the forms.",
      ],
    },
    { t: "Why we use it", p: "We use these details to reply to you, prepare a crew or consider you for a role, and keep a record of the request. We do not sell them, and we do not use them for advertising." },
    {
      t: "Who can see it",
      items: [
        "SASHA staff who handle requests and applications in the UAE and India.",
        "The companies that run our website, database and email for us: Vercel, Prisma and Google. They may store data outside the UAE.",
        "WhatsApp, only if you choose to send us the prepared message or start a chat.",
        "A contractor or authority, only when it is needed for the work you asked about or when the law requires it.",
      ],
    },
    { t: "How long we keep it", p: "We keep requests and applications for as long as we need them to deal with your request or to meet our legal duties. You can ask us to delete yours sooner." },
    {
      t: "Cookies and visit statistics",
      items: [
        "Google Analytics, loaded through Google Tag Manager, counts visits and completed forms with cookies. It does not receive your name, phone number or message.",
        "One cookie remembers the language you chose. Your browser also remembers light or dark mode, and whether you closed the language suggestion.",
        "You can block or delete cookies in your browser. The website still works without them.",
      ],
    },
    { t: "Your choices", p: "You can ask to see, correct or delete the details we hold about you, or tell us to stop using them. Write or call using the contacts below. UAE Federal Decree-Law No. 45 of 2021 on the protection of personal data sets out your rights." },
    { t: "Contact", p: "SASHA General Contracting L.L.C – S.P.C, Abu Dhabi, United Arab Emirates." },
  ],
};

const ar: PrivacyCopy = {
  title: "الخصوصية",
  metaDescription: "ما الذي تجمعه ساشا للمقاولات العامة عبر sashagc.com، ولماذا، ومن يمكنه الاطلاع عليه، وكيف تطلب تصحيحه أو حذفه.",
  lead: "توضّح هذه الصفحة ما نجمعه عند استخدامك لهذا الموقع، وما نفعله به، وكيف تطلب منا تعديله أو حذفه.",
  updated: "آخر تحديث",
  sections: [
    {
      t: "ما الذي ترسله إلينا",
      items: [
        "طلبات فرق العمل: الاسم ورقم الهاتف والشركة والفريق المطلوب وموقع المشروع والتواريخ وأي ملاحظات. البريد الإلكتروني اختياري.",
        "طلبات التوظيف: الاسم ورقم الهاتف والتخصص والخبرة والموقع الحالي وحالة التأشيرة وأي ملاحظات. البريد الإلكتروني اختياري.",
        "نرجو عدم إرسال بيانات جواز السفر أو الهوية الإماراتية أو الحساب البنكي عبر النماذج.",
      ],
    },
    { t: "لماذا نستخدمها", p: "نستخدم هذه البيانات للرد عليك، أو لتجهيز فريق عمل، أو للنظر في طلبك لوظيفة، وللاحتفاظ بسجل للطلب. لا نبيعها ولا نستخدمها للإعلانات." },
    {
      t: "من يمكنه الاطلاع عليها",
      items: [
        "موظفو ساشا الذين يتابعون الطلبات في الإمارات والهند.",
        "الشركات التي تشغّل لنا الموقع وقاعدة البيانات والبريد الإلكتروني: Vercel وPrisma وGoogle. وقد تُخزَّن البيانات خارج الإمارات.",
        "واتساب، فقط إذا اخترت إرسال الرسالة الجاهزة إلينا أو بدء محادثة.",
        "مقاول أو جهة رسمية، فقط عندما يتطلب ذلك العمل الذي سألت عنه أو يفرضه القانون.",
      ],
    },
    { t: "مدة الاحتفاظ بها", p: "نحتفظ بالطلبات ما دمنا نحتاج إليها لمعالجة طلبك أو للوفاء بالتزاماتنا القانونية. ويمكنك أن تطلب حذف بياناتك قبل ذلك." },
    {
      t: "ملفات تعريف الارتباط وإحصاءات الزيارات",
      items: [
        "تحسب خدمة Google Analytics، المحمّلة عبر Google Tag Manager، الزيارات والنماذج المكتملة باستخدام ملفات تعريف الارتباط. ولا يصلها اسمك ولا رقم هاتفك ولا رسالتك.",
        "يتذكّر ملف واحد اللغة التي اخترتها. كما يتذكّر متصفحك الوضع الفاتح أو الداكن، وما إذا أغلقت اقتراح اللغة.",
        "يمكنك حظر هذه الملفات أو حذفها من متصفحك، ويظل الموقع يعمل بدونها.",
      ],
    },
    { t: "خياراتك", p: "يمكنك أن تطلب الاطلاع على بياناتك لدينا أو تصحيحها أو حذفها، أو أن تطلب التوقف عن استخدامها. راسلنا أو اتصل بنا عبر بيانات التواصل أدناه. ويحدد المرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن حماية البيانات الشخصية حقوقك." },
    { t: "التواصل", p: "SASHA General Contracting L.L.C – S.P.C، أبوظبي، الإمارات العربية المتحدة." },
  ],
};

const hi: PrivacyCopy = {
  title: "प्राइवेसी",
  metaDescription: "SASHA General Contracting sashagc.com पर कौन सी जानकारी लेती है, क्यों, उसे कौन देख सकता है, और उसे कैसे सुधरवाएँ या हटवाएँ।",
  lead: "इस पेज पर बताया गया है कि वेबसाइट इस्तेमाल करते समय हम कौन सी जानकारी लेते हैं, उसका क्या करते हैं, और आप उसे कैसे बदलवा या हटवा सकते हैं।",
  updated: "आख़िरी अपडेट",
  sections: [
    {
      t: "आप हमें क्या भेजते हैं",
      items: [
        "टीम के अनुरोध में: नाम, फ़ोन नंबर, कंपनी, कौन सी टीम चाहिए, साइट की जगह, तारीखें और नोट्स। ईमेल देना ज़रूरी नहीं है।",
        "नौकरी के आवेदन में: नाम, फ़ोन नंबर, ट्रेड, अनुभव, आप अभी कहाँ हैं, वीज़ा की स्थिति और नोट्स। ईमेल देना ज़रूरी नहीं है।",
        "कृपया फ़ॉर्म में पासपोर्ट, एमिरेट्स ID या बैंक की जानकारी न भेजें।",
      ],
    },
    { t: "हम इसका क्या करते हैं", p: "हम यह जानकारी आपको जवाब देने, टीम तैयार करने या नौकरी के लिए आप पर विचार करने, और अनुरोध का रिकॉर्ड रखने के लिए इस्तेमाल करते हैं। हम इसे बेचते नहीं हैं और विज्ञापन के लिए इस्तेमाल नहीं करते।" },
    {
      t: "इसे कौन देख सकता है",
      items: [
        "UAE और भारत में SASHA के वे कर्मचारी जो अनुरोध और आवेदन सँभालते हैं।",
        "हमारी वेबसाइट, डेटाबेस और ईमेल चलाने वाली कंपनियाँ: Vercel, Prisma और Google। ये डेटा UAE के बाहर भी रख सकती हैं।",
        "WhatsApp, सिर्फ़ तब जब आप तैयार मैसेज हमें भेजें या चैट शुरू करें।",
        "कोई ठेकेदार या सरकारी विभाग, सिर्फ़ तब जब आपके पूछे हुए काम के लिए ज़रूरी हो या क़ानून कहे।",
      ],
    },
    { t: "हम इसे कब तक रखते हैं", p: "अनुरोध और आवेदन हम तब तक रखते हैं जब तक आपके काम के लिए या क़ानूनी ज़िम्मेदारी के लिए ज़रूरी हों। आप अपनी जानकारी पहले हटाने के लिए कह सकते हैं।" },
    {
      t: "कुकी और विज़िट के आँकड़े",
      items: [
        "Google Tag Manager से चलने वाला Google Analytics कुकी की मदद से विज़िट और भरे गए फ़ॉर्म गिनता है। उसे आपका नाम, फ़ोन नंबर या मैसेज नहीं मिलता।",
        "एक कुकी आपकी चुनी हुई भाषा याद रखती है। आपका ब्राउज़र लाइट या डार्क मोड भी याद रखता है, और यह भी कि आपने भाषा का सुझाव बंद किया था या नहीं।",
        "आप अपने ब्राउज़र में कुकी रोक या हटा सकते हैं। वेबसाइट इनके बिना भी चलती है।",
      ],
    },
    { t: "आपके विकल्प", p: "आप हमारे पास रखी अपनी जानकारी देखने, सुधारने या हटाने के लिए कह सकते हैं, या उसका इस्तेमाल रोकने के लिए कह सकते हैं। नीचे दिए संपर्क पर लिखें या कॉल करें। आपके अधिकार UAE के Federal Decree-Law No. 45 of 2021 (निजी डेटा की सुरक्षा) में दिए गए हैं।" },
    { t: "संपर्क", p: "SASHA General Contracting L.L.C – S.P.C, अबू धाबी, संयुक्त अरब अमीरात।" },
  ],
};

export const PRIVACY: Record<Lang, PrivacyCopy> = { en, ar, hi, hinglish: hi };
