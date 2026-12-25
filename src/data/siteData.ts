export const siteConfig = {
  name: {
    hi: "आचार्य कपिल शर्मा",
    en: "Acharya Kapil Sharma",
  },
  temple: {
    hi: "बगलामुखी मंदिर, नलखेड़ा (आगर मालवा, मध्य प्रदेश)",
    en: "Baglamukhi Mandir, Nalkheda (Agar Malwa, MP)",
  },
  phone: "8319866672",
  whatsapp: "918319866672",
  email: "kapil1235666@gmail.com",
  experienceYears: {
    hi: "10 से 11 वर्षों का अनुभव",
    en: "10 to 11 Years Experience",
  },
  siteUrl: "https://acharyakapilsharma.in",
  socials: {
    youtube: "https://youtube.com",
    instagram: "https://instagram.com",
    website: "https://prisminfotechsolution.com/",
  },
};

export interface HavanPackage {
  id: string;
  price: string;
  duration: { hi: string; en: string };
  vidhi: { hi: string; en: string };
  title: { hi: string; en: string };
  desc: { hi: string; en: string };
  highlights: { hi: string[]; en: string[] };
}

export const havanPackages: HavanPackage[] = [
  {
    id: "samanya-havan",
    price: "₹2,850",
    duration: { hi: "45 मिनट", en: "45 Minutes" },
    vidhi: { hi: "वैदिक संकल्प एवं अग्निहोत्र", en: "Vedic Sankalp & Agnihotra" },
    title: { hi: "सामान्य हवन", en: "Samanya Havan" },
    desc: {
      hi: "गृह शांति, सुख-समृद्धि और सकारात्मक ऊर्जा के लिए शास्त्रोक्त हवन।",
      en: "Scriptural havan for home peace, prosperity, and positive energy.",
    },
    highlights: {
      hi: ["व्यक्तिगत गोत्र संकल्प", "शुद्ध घी व समिधा आहुति", "शांति पाठ व आशीर्वाद"],
      en: ["Personal gotra sankalp", "Pure ghee & samidha ahuti", "Shanti path & blessings"],
    },
  },
  {
    id: "vishesh-havan",
    price: "₹5,600",
    duration: { hi: "1 घंटा 30 मिनट", en: "1 Hour 30 Minutes" },
    vidhi: { hi: "नवग्रह शांति एवं विशेष आहुति", en: "Navagraha Shanti & Special Ahuti" },
    title: { hi: "विशेष हवन", en: "Vishesh Havan" },
    desc: {
      hi: "विवाह, संतान प्राप्ति, व्यापार वृद्धि और ग्रह शांति हेतु विशेष अनुष्ठान।",
      en: "Special ritual for marriage, childbirth, business growth, and planetary peace.",
    },
    highlights: {
      hi: ["विस्तृत मंत्रोच्चार", "विशेष औषधि आहुति", "संकल्प एवं प्रसाद"],
      en: ["Extended Vedic chanting", "Special herbal ahuti", "Sankalp & prasad"],
    },
  },
  {
    id: "mahavishesh-havan",
    price: "₹11,700",
    duration: { hi: "2 घंटे", en: "2 Hours" },
    vidhi: { hi: "ललिता त्रिपुरसुंदरी महाअनुष्ठान", en: "Lalita Tripurasundari Maha-Anushthan" },
    title: {
      hi: "महाविशेष हवन (ललिता त्रिपुरसुंदरी)",
      en: "Mahavishesh Havan (Lalita Tripurasundari)",
    },
    desc: {
      hi: "सर्व सिद्धि, सर्व मंगल एवं मनोकामना पूर्ति के लिए पूर्ण महाहवन।",
      en: "Complete grand havan for siddhi, auspiciousness, and wish fulfillment.",
    },
    highlights: {
      hi: ["पूर्ण षोडशोपचार विधि", "महामंत्र आहुतियां", "आचार्य मार्गदर्शन"],
      en: ["Full Shodashopachara vidhi", "Mahamantra ahutis", "Acharya guidance"],
    },
  },
  {
    id: "vishesh-lal-mirch-havan",
    price: "₹11,700",
    duration: { hi: "3 घंटे", en: "3 Hours" },
    vidhi: { hi: "108 जड़ी-बूटी व लाल मिर्च हवन", en: "108 Herbs & Lal Mirch Havan" },
    title: {
      hi: "विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित)",
      en: "Vishesh Lal Mirch Havan (With 108 Herbs)",
    },
    desc: {
      hi: "कष्ट निवारण, रोग शांति, शत्रु बाधा शांति और जीवन में सकारात्मकता हेतु।",
      en: "For removing obstacles, relief from ailments, protection, and positivity.",
    },
    highlights: {
      hi: ["108 दुर्लभ जड़ी-बूटियां", "बगलामुखी कवच पाठ", "पूर्ण रक्षा संकल्प"],
      en: ["108 sacred herbs", "Baglamukhi Kavach path", "Complete protection sankalp"],
    },
  },
];

export interface PoojaService {
  id: string;
  image: string;
  title: { hi: string; en: string };
  benefit: { hi: string; en: string };
}

export const poojaServices: PoojaService[] = [
  {
    id: "baglamukhi-puja",
    image: "/images/baglamukhi3.jpg",
    title: { hi: "माँ बगलामुखी पूजा", en: "Maa Baglamukhi Puja" },
    benefit: {
      hi: "शत्रु बाधा शांति, कोर्ट-केस विजय और आत्मबल वृद्धि हेतु विशेष पूजा।",
      en: "Dedicated puja for obstacle relief, legal victory, and inner strength.",
    },
  },
  {
    id: "rudrabhishek-puja",
    image: "/images/rudrabhishek.jpg",
    title: { hi: "रुद्राभिषेक पूजा", en: "Rudrabhishek Puja" },
    benefit: {
      hi: "भगवान शिव की कृपा, आरोग्य, मानसिक शांति और ग्रह दोष निवारण हेतु।",
      en: "Sacred abhishek for health, mental peace, and planetary harmony.",
    },
  },
  {
    id: "navagraha-puja",
    image: "/images/navagraha-puja.jpg",
    title: { hi: "नवग्रह शांति पूजा", en: "Navagraha Shanti Puja" },
    benefit: {
      hi: "कुंडली के नौ ग्रहों को अनुकूल बनाने एवं कार्य बाधा दूर करने हेतु।",
      en: "Balances all nine planetary influences and clears career delays.",
    },
  },
  {
    id: "griha-pravesh-puja",
    image: "/images/griha-pravesh.jpg",
    title: { hi: "गृह प्रवेश पूजा", en: "Griha Pravesh Puja" },
    benefit: {
      hi: "नए घर में सुख, बरकत, शुद्ध वास्तु ऊर्जा और परिवार की समृद्धि हेतु।",
      en: "Brings blessings, harmony, and auspicious energy to a new home.",
    },
  },
  {
    id: "vastu-shanti-puja",
    image: "/images/vastu-shanti.jpg",
    title: { hi: "वास्तु शांति पूजा", en: "Vastu Shanti Puja" },
    benefit: {
      hi: "भवन या प्रतिष्ठान के वास्तु दोष संतुलन और सकारात्मक प्रवाह हेतु।",
      en: "Harmonizes residential or commercial spaces for steady growth.",
    },
  },
  {
    id: "mangal-dosh-puja",
    image: "/images/mangal-dosh.jpg",
    title: { hi: "मंगल दोष पूजा", en: "Mangal Dosh Puja" },
    benefit: {
      hi: "मांगलिक दोष शांति, दांपत्य सुख और शुभ कार्यों की सफलता हेतु।",
      en: "Pacifies Mangal dosha for marital harmony and timely milestones.",
    },
  },
];

export const galleryItems = [
  {
    id: 1,
    category: "mandir",
    image: "/images/baglamukhi3.jpg",
    title: { hi: "माँ बगलामुखी के दर्शन", en: "Maa Baglamukhi Darshan" },
    location: { hi: "नलखेड़ा, मध्य प्रदेश", en: "Nalkheda, Madhya Pradesh" },
    detail: {
      hi: "माँ बगलामुखी की कृपा से शत्रु बाधा शांति, कोर्ट-कचहरी के मामलों में विजय और जीवन में सुख-समृद्धि प्राप्त होती है।",
      en: "With the blessings of Maa Baglamukhi, devotees attain peace, victory over obstacles, and prosperity.",
    },
  },
  {
    id: 2,
    category: "mandir",
    image: "/images/mata-darshan1.jpg",
    title: { hi: "माँ पीताम्बरा दिव्य श्रृंगार", en: "Maa Pitambara Divine Shringar" },
    location: { hi: "नलखेड़ा, मध्य प्रदेश", en: "Nalkheda, Madhya Pradesh" },
    detail: {
      hi: "नलखेड़ा शक्तिपीठ में माँ बगलामुखी का पावन श्रृंगार एवं आरती दर्शन।",
      en: "Sacred shringar and aarti darshan of Maa Baglamukhi at Nalkheda Shaktipeeth.",
    },
  },
  {
    id: 3,
    category: "mandir",
    image: "/images/mandir-nalkheda.jpg",
    title: { hi: "माँ बगलामुखी मंदिर, नलखेड़ा", en: "Maa Baglamukhi Mandir, Nalkheda" },
    location: { hi: "नलखेड़ा, मध्य प्रदेश", en: "Nalkheda, Madhya Pradesh" },
    detail: {
      hi: "आगर मालवा जिले के नलखेड़ा में लखुंदर नदी के किनारे स्थित यह प्राचीन शक्तिपीठ विशेष हवन और अनुष्ठानों के लिए प्रसिद्ध है।",
      en: "Located in Nalkheda, Agar Malwa, this ancient Shaktipeeth is renowned for Vedic havans and rituals.",
    },
  },
  {
    id: 4,
    category: "havan",
    image: "/images/havan-1.jpg",
    title: { hi: "महाविशेष हवन", en: "Mahavishesh Havan" },
    location: { hi: "वैदिक अनुष्ठान", en: "Vedic Anushthan" },
    detail: {
      hi: "आचार्य कपिल शर्मा जी द्वारा शुद्ध वैदिक मंत्रों और 108 जड़ी-बूटियों के साथ संपन्न कराया गया विशेष हवन।",
      en: "Special havan performed by Acharya Kapil Sharma Ji with authentic Vedic chants and 108 herbs.",
    },
  },
  {
    id: 5,
    category: "havan",
    image: "/images/havan-2.jpg",
    title: { hi: "वैदिक हवन अनुष्ठान", en: "Vedic Havan Anushthan" },
    location: { hi: "नलखेड़ा, मध्य प्रदेश", en: "Nalkheda, Madhya Pradesh" },
    detail: {
      hi: "अग्नि कुंड में शुद्ध घी, समिधा और शास्त्रोक्त मंत्रों के साथ पूर्ण आहुति।",
      en: "Sacred fire ritual performed with pure ghee, samidha, and scriptural Vedic chants.",
    },
  },
  {
    id: 6,
    category: "special",
    image: "/images/pandit-ritual.jpg",
    title: { hi: "आचार्य कपिल शर्मा जी अनुष्ठान", en: "Acharya Kapil Sharma Ji Ritual" },
    location: { hi: "बगलामुखी मंदिर, नलखेड़ा", en: "Baglamukhi Mandir, Nalkheda" },
    detail: {
      hi: "पूर्ण संकल्प और विधि-विधान के साथ श्रद्धालुओं के लिए विशेष पूजा-पाठ।",
      en: "Special puja and path conducted for devotees with personal sankalp and vidhi.",
    },
  },
];

export const testimonialsData = [
  {
    name: { hi: "नरेश शर्मा", en: "Naresh Sharma" },
    city: { hi: "नलखेड़ा", en: "Nalkheda" },
    text: {
      hi: "आचार्य कपिल शर्मा जी की पूजा से हमारे घर में सुख-शांति और सकारात्मकता आई है।",
      en: "With Acharya Kapil Sharma Ji's puja, peace and positivity came into our home.",
    },
  },
  {
    name: { hi: "महेश गुप्ता", en: "Mahesh Gupta" },
    city: { hi: "आगर मालवा", en: "Agar Malwa" },
    text: {
      hi: "इनके द्वारा कराए गए हवन से मेरे व्यापार में अद्भुत वृद्धि हुई है।",
      en: "The havan performed by him brought remarkable growth to my business.",
    },
  },
  {
    name: { hi: "पूजा जैन", en: "Pooja Jain" },
    city: { hi: "उज्जैन", en: "Ujjain" },
    text: {
      hi: "बहुत ही सरल और भक्तिभाव से पूजा करवाते हैं, धन्यवाद आचार्य जी।",
      en: "He performs the puja with great simplicity and devotion. Thank you Acharya Ji.",
    },
  },
];