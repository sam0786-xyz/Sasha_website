// Copy for the client-facing home page and the /jobs page, in every site language.
// Shared strings (forms, roles, FAQ, company facts) stay in lib/copy.ts.

import type { Lang } from "./copy";

/** Values from OPTIONS.trades in lib/copy.ts, so stages and the crew builder speak the same language. */
export type TradeValue =
  | "Shuttering Carpenters"
  | "Structural Steel Fixers"
  | "Finishing & Block Masons"
  | "Certified Electricians"
  | "Plumbers & Pipe Fitters"
  | "Certified Scaffolders"
  | "General Site Helpers"
  | "Civil Site Foremen / Supervisors";

/** Trades supplied at each stage of the building, in the same order as `stages` below. */
export const STAGE_TRADES: TradeValue[][] = [
  ["Shuttering Carpenters", "Structural Steel Fixers", "General Site Helpers"],
  ["Shuttering Carpenters", "Structural Steel Fixers", "Certified Scaffolders"],
  ["Finishing & Block Masons", "General Site Helpers"],
  ["Certified Electricians", "Plumbers & Pipe Fitters"],
  ["Finishing & Block Masons", "Civil Site Foremen / Supervisors"],
];

const en = {
  nav: { request: "Request a crew", services: "Services", privacy: "Privacy", how: "How it works", company: "Company", faq: "FAQ", jobs: "Jobs" },
  hero: {
    title: "Skilled crews for Abu Dhabi building sites",
    lead: "Tell us the trades and the numbers. We confirm the crew, rates and start date in writing, then supervise the work on your site.",
    cta: "Request a crew",
    call: "Call us",
    licence: "Licensed in Abu Dhabi for All Kind Building Projects Contracting",
  },
  stages: {
    label: "Construction stages",
    of: (n: number, total: number) => `Stage ${n} of ${total}`,
    add: "Add this crew",
    items: [
      { title: "Foundations", desc: "Formwork and reinforcement for footings and ground slabs." },
      { title: "Frame", desc: "Columns and slabs, floor by floor, and the scaffolding to reach them." },
      { title: "Blockwork", desc: "Block walls on every floor, ready for services and plaster." },
      { title: "Services", desc: "Electrical and plumbing routes run through the building before the walls close." },
      { title: "Finishing", desc: "Plaster, tiling and finishing through to handover, checked by our foremen." },
    ],
  },
  request: {
    title: "Build your crew",
    lead: "Add the trades you need. We reply by phone or WhatsApp, and nothing is agreed until you have it in writing.",
    trades: "Trades",
    add: (trade: string) => `Add one: ${trade}`,
    remove: (trade: string) => `Remove one: ${trade}`,
    yourCrew: "Your crew",
    people: (n: number) => (n === 1 ? "1 person" : `${n} people`),
    empty: "Add a trade and your crew lines up here.",
    details: "Where and when",
    contact: "Who should we call?",
    more: "Add project details",
    submit: "Send crew request",
    needCrew: "Add at least one trade, or describe what you need in the notes.",
  },
  how: { title: "What happens after you send it" },
  work: { title: "Recent work", lead: "Projects our crews have worked on." },
  company: {
    title: "You deal with the people who run it",
    lead: "SASHA is run by its two directors. One leads the company in the UAE, the other prepares crews in India before they travel.",
    records: "Company details",
    licenceNo: "Licence number",
  },
  jobsTeaser: {
    title: "Looking for site work?",
    text: "Every role shows the salary first. We never charge workers a fee.",
    all: "See all jobs",
  },
  faq: { title: "Questions clients ask" },
  closing: { title: "Prefer to talk it through?", text: "Call or message the operations desk in English, Arabic or Hindi." },
  jobs: {
    metaTitle: "Construction Jobs in Abu Dhabi",
    metaDescription:
      "Construction jobs in Abu Dhabi with SASHA General Contracting. Salary shown on every role, written contract before you start, and no recruitment fees.",
    title: "Construction jobs in Abu Dhabi",
    lead: "Salary shown on every role. A written contract before you start. No recruitment fees, ever.",
    general: "Your trade is not listed?",
    generalLead: "Send your details once. We contact you when a suitable role opens.",
    faq: "Questions workers ask",
  },
};

export type HomeCopy = typeof en;

const ar: HomeCopy = {
  nav: { request: "اطلب فريق عمل", services: "الخدمات", privacy: "الخصوصية", how: "طريقة العمل", company: "الشركة", faq: "الأسئلة الشائعة", jobs: "الوظائف" },
  hero: {
    title: "فرق عمل ماهرة لمواقع البناء في أبوظبي",
    lead: "أخبرنا بالتخصصات والأعداد المطلوبة. نؤكّد الفريق والأسعار وتاريخ البدء كتابياً، ثم نشرف على العمل في موقعك.",
    cta: "اطلب فريق عمل",
    call: "اتصل بنا",
    licence: "مرخّصون في أبوظبي لمقاولات مشاريع المباني بجميع أنواعها",
  },
  stages: {
    label: "مراحل البناء",
    of: (n: number, total: number) => `المرحلة ${n} من ${total}`,
    add: "أضف هذا الفريق",
    items: [
      { title: "الأساسات", desc: "أعمال القوالب والتسليح للقواعد والبلاطات الأرضية." },
      { title: "الهيكل", desc: "الأعمدة والأسقف طابقاً بعد طابق، مع السقالات اللازمة للوصول إليها." },
      { title: "أعمال الطابوق", desc: "جدران الطابوق في كل طابق، جاهزة للتمديدات واللياسة." },
      { title: "التمديدات", desc: "تمديدات الكهرباء والسباكة في المبنى قبل إغلاق الجدران." },
      { title: "التشطيبات", desc: "اللياسة والبلاط والتشطيبات حتى التسليم، بمتابعة رؤساء العمال لدينا." },
    ],
  },
  request: {
    title: "كوّن فريقك",
    lead: "أضف التخصصات التي تحتاجها. نرد عليك هاتفياً أو عبر واتساب، ولا يُعتمد أي شيء قبل أن يصلك كتابياً.",
    trades: "التخصصات",
    add: (trade: string) => `إضافة واحد: ${trade}`,
    remove: (trade: string) => `إزالة واحد: ${trade}`,
    yourCrew: "فريقك",
    people: (n: number) => (n === 1 ? "شخص واحد" : n === 2 ? "شخصان" : n <= 10 ? `${n} أشخاص` : `${n} شخصاً`),
    empty: "أضف تخصصاً وسيظهر فريقك هنا.",
    details: "المكان والموعد",
    contact: "بمن نتصل؟",
    more: "أضف تفاصيل المشروع",
    submit: "أرسل طلب الفريق",
    needCrew: "أضف تخصصاً واحداً على الأقل، أو اكتب ما تحتاجه في الملاحظات.",
  },
  how: { title: "ماذا يحدث بعد الإرسال" },
  work: { title: "أعمال حديثة", lead: "مشاريع شاركت فيها فرقنا." },
  company: {
    title: "تتعامل مباشرة مع من يديرون الشركة",
    lead: "يدير ساشا مديراها: أحدهما يقود الشركة في الإمارات، والآخر يجهّز الفرق في الهند قبل سفرها.",
    records: "بيانات الشركة",
    licenceNo: "رقم الرخصة",
  },
  jobsTeaser: {
    title: "تبحث عن عمل في المواقع؟",
    text: "كل وظيفة تعرض الراتب أولاً. ولا نتقاضى أي رسوم من العمال.",
    all: "كل الوظائف",
  },
  faq: { title: "أسئلة يطرحها العملاء" },
  closing: { title: "تفضّل الحديث معنا؟", text: "اتصل بمكتب العمليات أو راسله بالعربية أو الإنجليزية أو الهندية." },
  jobs: {
    metaTitle: "وظائف بناء في أبوظبي",
    metaDescription: "وظائف بناء في أبوظبي مع ساشا للمقاولات العامة. الراتب معلن في كل وظيفة، وعقد مكتوب قبل البدء، وبدون رسوم توظيف.",
    title: "وظائف بناء في أبوظبي",
    lead: "الراتب معلن في كل وظيفة. عقد مكتوب قبل البدء. وبدون أي رسوم توظيف.",
    general: "تخصصك غير موجود؟",
    generalLead: "أرسل بياناتك مرة واحدة، ونتواصل معك عند توفّر وظيفة مناسبة.",
    faq: "أسئلة يطرحها العمال",
  },
};

const hi: HomeCopy = {
  nav: { request: "टीम मँगवाएँ", services: "सेवाएँ", privacy: "प्राइवेसी", how: "काम का तरीका", company: "कंपनी", faq: "सवाल-जवाब", jobs: "नौकरियाँ" },
  hero: {
    title: "अबू धाबी की साइटों के लिए कुशल टीमें",
    lead: "हमें ट्रेड और संख्या बताएँ। हम टीम, रेट और शुरू होने की तारीख लिखित में पक्की करते हैं, फिर आपकी साइट पर काम की निगरानी करते हैं।",
    cta: "टीम मँगवाएँ",
    call: "कॉल करें",
    licence: "अबू धाबी में All Kind Building Projects Contracting के लिए लाइसेंस प्राप्त",
  },
  stages: {
    label: "निर्माण के चरण",
    of: (n: number, total: number) => `चरण ${n} / ${total}`,
    add: "यह टीम जोड़ें",
    items: [
      { title: "नींव", desc: "फ़ुटिंग और ग्राउंड स्लैब के लिए शटरिंग और सरिया का काम।" },
      { title: "ढाँचा", desc: "एक-एक मंज़िल पर कॉलम और स्लैब, और उन तक पहुँचने के लिए स्कैफोल्डिंग।" },
      { title: "ब्लॉकवर्क", desc: "हर मंज़िल पर ब्लॉक की दीवारें, बिजली-पानी की लाइनों और प्लास्टर के लिए तैयार।" },
      { title: "बिजली और प्लंबिंग", desc: "दीवारें बंद होने से पहले पूरी इमारत में बिजली और पानी की लाइनें।" },
      { title: "फिनिशिंग", desc: "प्लास्टर, टाइल्स और हैंडओवर तक की फिनिशिंग, हमारे फोरमैन की जाँच के साथ।" },
    ],
  },
  request: {
    title: "अपनी टीम बनाएँ",
    lead: "जो ट्रेड चाहिए, जोड़ें। हम फ़ोन या व्हाट्सऐप पर जवाब देते हैं, और लिखित में मिलने तक कुछ भी तय नहीं माना जाता।",
    trades: "ट्रेड",
    add: (trade: string) => `एक जोड़ें: ${trade}`,
    remove: (trade: string) => `एक हटाएँ: ${trade}`,
    yourCrew: "आपकी टीम",
    people: (n: number) => (n === 1 ? "1 व्यक्ति" : `${n} लोग`),
    empty: "कोई ट्रेड जोड़ें, आपकी टीम यहाँ दिखेगी।",
    details: "कहाँ और कब",
    contact: "हम किससे बात करें?",
    more: "प्रोजेक्ट का विवरण जोड़ें",
    submit: "टीम के लिए अनुरोध भेजें",
    needCrew: "कम से कम एक ट्रेड जोड़ें, या नोट्स में लिखें कि आपको क्या चाहिए।",
  },
  how: { title: "भेजने के बाद क्या होता है" },
  work: { title: "हाल के काम", lead: "वे प्रोजेक्ट जिन पर हमारी टीमों ने काम किया है।" },
  company: {
    title: "आप सीधे कंपनी चलाने वालों से बात करते हैं",
    lead: "SASHA को इसके दो डायरेक्टर चलाते हैं। एक UAE में कंपनी सँभालते हैं, और दूसरे भारत में टीमों को जाने से पहले तैयार करते हैं।",
    records: "कंपनी का विवरण",
    licenceNo: "लाइसेंस नंबर",
  },
  jobsTeaser: {
    title: "साइट पर काम ढूँढ रहे हैं?",
    text: "हर नौकरी में सैलरी पहले दिखाई जाती है। हम कामगारों से कोई फ़ीस नहीं लेते।",
    all: "सभी नौकरियाँ देखें",
  },
  faq: { title: "क्लाइंट ये सवाल पूछते हैं" },
  closing: { title: "बात करके तय करना चाहेंगे?", text: "ऑपरेशंस डेस्क को हिन्दी, अंग्रेज़ी या अरबी में कॉल या मैसेज करें।" },
  jobs: {
    metaTitle: "अबू धाबी में निर्माण की नौकरियाँ",
    metaDescription: "SASHA General Contracting के साथ अबू धाबी में निर्माण की नौकरियाँ। हर नौकरी में सैलरी लिखी है, काम से पहले लिखित कॉन्ट्रैक्ट, और कोई भर्ती फ़ीस नहीं।",
    title: "अबू धाबी में निर्माण की नौकरियाँ",
    lead: "हर नौकरी में सैलरी लिखी है। काम शुरू होने से पहले लिखित कॉन्ट्रैक्ट। कोई भर्ती फ़ीस नहीं।",
    general: "आपका ट्रेड यहाँ नहीं है?",
    generalLead: "एक बार अपना विवरण भेजें। सही नौकरी आते ही हम आपसे संपर्क करेंगे।",
    faq: "कामगार ये सवाल पूछते हैं",
  },
};

const hinglish: HomeCopy = {
  nav: { request: "Crew mangwayein", services: "Services", privacy: "Privacy", how: "Kaam ka tareeka", company: "Company", faq: "Sawaal-Jawab", jobs: "Jobs" },
  hero: {
    title: "Abu Dhabi ki building sites ke liye skilled crew",
    lead: "Hamein trade aur number batayein. Hum crew, rate aur start date likhit mein confirm karte hain, phir aapki site par kaam supervise karte hain.",
    cta: "Crew mangwayein",
    call: "Call karein",
    licence: "Abu Dhabi mein All Kind Building Projects Contracting ke liye licensed",
  },
  stages: {
    label: "Construction ke stages",
    of: (n: number, total: number) => `Stage ${n} / ${total}`,
    add: "Ye crew jodein",
    items: [
      { title: "Foundation", desc: "Footing aur ground slab ke liye shuttering aur sariya ka kaam." },
      { title: "Frame", desc: "Ek ek floor par column aur slab, aur wahan tak pahunchne ke liye scaffolding." },
      { title: "Blockwork", desc: "Har floor par block ki deewarein, services aur plaster ke liye ready." },
      { title: "Electrical aur plumbing", desc: "Deewar band hone se pehle poori building mein bijli aur paani ki lines." },
      { title: "Finishing", desc: "Plaster, tiles aur handover tak ki finishing, hamare foreman ki checking ke saath." },
    ],
  },
  request: {
    title: "Apni crew banayein",
    lead: "Jo trade chahiye, jodein. Hum phone ya WhatsApp par jawab dete hain, aur likhit mein milne tak kuch bhi final nahi hota.",
    trades: "Trades",
    add: (trade: string) => `Ek jodein: ${trade}`,
    remove: (trade: string) => `Ek hatayein: ${trade}`,
    yourCrew: "Aapki crew",
    people: (n: number) => (n === 1 ? "1 aadmi" : `${n} log`),
    empty: "Koi trade jodein, aapki crew yahan dikhegi.",
    details: "Kahan aur kab",
    contact: "Hum kisse baat karein?",
    more: "Project ki details jodein",
    submit: "Crew request bhejein",
    needCrew: "Kam se kam ek trade jodein, ya notes mein likhein ki kya chahiye.",
  },
  how: { title: "Bhejne ke baad kya hota hai" },
  work: { title: "Haal ke kaam", lead: "Projects jin par hamari crew ne kaam kiya hai." },
  company: {
    title: "Aap seedha company chalane walon se baat karte hain",
    lead: "SASHA ko iske do directors chalate hain. Ek UAE mein company sambhalte hain, doosre India mein crew ko jaane se pehle taiyaar karte hain.",
    records: "Company details",
    licenceNo: "Licence number",
  },
  jobsTeaser: {
    title: "Site par kaam dhoondh rahe hain?",
    text: "Har job mein salary pehle dikhti hai. Hum workers se koi fees nahi lete.",
    all: "Saari jobs dekhein",
  },
  faq: { title: "Clients ye sawaal poochte hain" },
  closing: { title: "Baat karke tay karna chahenge?", text: "Operations desk ko Hindi, English ya Arabic mein call ya message karein." },
  jobs: {
    metaTitle: "Abu Dhabi mein Construction Jobs",
    metaDescription: "SASHA General Contracting ke saath Abu Dhabi mein construction jobs. Har job mein salary likhi hai, pehle written contract, aur koi recruitment fees nahi.",
    title: "Abu Dhabi mein construction jobs",
    lead: "Har job mein salary likhi hai. Kaam se pehle written contract. Koi recruitment fees nahi.",
    general: "Aapka trade yahan nahi hai?",
    generalLead: "Ek baar apni details bhejein. Sahi job aate hi hum contact karenge.",
    faq: "Workers ye sawaal poochte hain",
  },
};

export const HOME: Record<Lang, HomeCopy> = { en, ar, hi, hinglish };
