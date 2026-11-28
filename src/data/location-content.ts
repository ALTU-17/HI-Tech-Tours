import type { FaqItem } from '@/data/faq'

/**
 * Unique, per-district page content.
 *
 * Why this file exists: every location page used to render the same template
 * with only the district name swapped, which Google treats as near-duplicate
 * content and will not rank for a district query. Each entry here carries
 * genuinely different facts — collection points, the road route to the
 * airport, the landmark people actually navigate by, and the two questions
 * that district's pilgrims ask — so the page is the best answer for
 * "haj umrah services in <district>" rather than a synonym of its neighbour.
 *
 * Nothing here may be invented: pickup points are towns/landmarks that already
 * appear in the branch list or in published pilgrim reviews, and no price is
 * stated anywhere (rates are quoted per departure).
 */

export type Localized = { en: string; hi: string }

export type LocationContent = {
  /**
   * Name used in `<title>` and `<h1>`. Carries the name people actually search
   * for, including the former/alternate name where the city was renamed.
   */
  seoName: Localized
  formerName?: Localized
  /** 55–80 word unique opening paragraph. */
  intro: Localized
  /** Real collection points, district-specific. */
  pickupPoints: { en: string[]; hi: string[] }
  /** The landmark / neighbourhood paragraph. */
  landmarks: Localized
  /** How the journey to the airport actually works from here. */
  travelNote: Localized
  /** District-specific questions, rendered visibly and as FAQPage markup. */
  localFaq: FaqItem[]
}

export const locationContent: Record<string, LocationContent> = {
  jalna: {
    seoName: { en: 'Jalna', hi: 'जालना' },
    intro: {
      en: 'Hi-Tech Haj Umrah Services runs Umrah and Hajj groups for pilgrims across Jalna district from its branch at Mahavir Chowk, Ambad. Families from Jalna city, Ambad, Partur, Ghansavangi, Badnapur and Jafrabad are collected from their own address and sent to the airport as one group, so nobody has to arrange the airport run alone. The branch handles passport checks, photographs, visa filing and the group briefing before departure.',
      hi: 'हज उमरा सर्विस जालना जिले के जायरीनों के लिए उमरा और हज समूह चलाता है — शाखा महावीर चौक, अंबड में है। जालना शहर, अंबड, परतूर, घनसावंगी, बदनापुर और जाफराबाद के परिवारों को उनके ही पते से लेकर एक समूह के रूप में हवाई अड्डे भेजा जाता है, ताकि किसी को अकेले हवाई अड्डे का इंतज़ाम न करना पड़े। शाखा पासपोर्ट जाँच, फ़ोटो, वीज़ा फाइलिंग और रवानगी से पहले समूह ब्रीफिंग देखती है।',
    },
    pickupPoints: {
      en: [
        'Mahavir Chowk, Ambad — branch office',
        'Jalna city — Old Jalna and Shivaji Nagar',
        'Partur',
        'Ghansavangi',
        'Badnapur',
        'Jafrabad',
      ],
      hi: [
        'महावीर चौक, अंबड — शाखा कार्यालय',
        'जालना शहर — पुराना जालना और शिवाजी नगर',
        'परतूर',
        'घनसावंगी',
        'बदनापुर',
        'जाफराबाद',
      ],
    },
    landmarks: {
      en: 'The Jalna branch is at Mahavir Chowk in Ambad, the same office pilgrims call for passport and visa paperwork. Shaikh Ashfaq answers the main branch line and leads departures himself; Mobin Pathan handles group bookings from Jalna city and the surrounding talukas. The office is open all seven days, 11:00 am to 10:00 pm, and most families walk in without an appointment.',
      hi: 'जालना शाखा अंबड के महावीर चौक पर है — वही कार्यालय जहाँ जायरीन पासपोर्ट और वीज़ा के कागज़ात के लिए कॉल करते हैं। मुख्य शाखा फ़ोन शेख अशफ़ाक उठाते हैं और रवानगी स्वयं लीड करते हैं; जालना शहर और आसपास के तालुकाओं की समूह बुकिंग मोबीन पठाण देखते हैं। कार्यालय सातों दिन, सुबह ११:०० से रात १०:०० तक खुला रहता है, और अधिकांश परिवार बिना समय लिए सीधे आ जाते हैं।',
    },
    travelNote: {
      en: 'Jalna to CSN (Aurangabad) airport (IXU) is about 65 km — roughly 1 hour 30 minutes on the Aurangabad–Jalna highway. Most groups leave after Isha the night before the flight, or early morning for an afternoon departure, so the airline reporting time is never tight. Mumbai (BOM) departures are also used when the fare or date makes it the better route; the office tells you which airport your group is on before you pay.',
      hi: 'जालना से छत्रपति संभाजीनगर हवाई अड्डा (IXU) लगभग ६५ किमी है — औरंगाबाद–जालना हाईवे से करीब १ घंटा ३० मिनट। अधिकांश समूह उड़ान से पिछली रात ईशा के बाद या दोपहर की उड़ान के लिए सुबह जल्दी निकलते हैं, ताकि एयरलाइन का रिपोर्टिंग समय कभी तंग न पड़े। जब किराया या तारीख़ बेहतर हो तो मुंबई (BOM) से भी रवानगी होती है; पैसे देने से पहले कार्यालय बता देता है कि आपका समूह किस हवाई अड्डे से है।',
    },
    localFaq: [
      {
        q: {
          en: 'Which airport do pilgrims from Jalna use for Umrah?',
          hi: 'जालना के जायरीन उमरा के लिए कौन सा हवाई अड्डा उपयोग करते हैं?',
        },
        a: {
          en: 'Most Jalna groups fly from CSN (Aurangabad) (IXU), about 65 km from Jalna city; some departures use Mumbai (BOM) instead. The office confirms your airport, terminal and reporting time when the group is formed, and the pickup is timed backwards from that report time.',
          hi: 'अधिकांश जालना समूह छत्रपति संभाजीनगर (IXU) से उड़ान भरते हैं, जो जालना शहर से लगभग ६५ किमी है; कुछ रवानगियाँ मुंबई (BOM) से होती हैं। समूह बनने पर कार्यालय आपका हवाई अड्डा, टर्मिनल और रिपोर्टिंग समय बता देता है, और पिकअप उसी समय से पीछे गिनकर तय होती है।',
        },
      },
      {
        q: {
          en: 'Is there a Hi-Tech office in Jalna itself?',
          hi: 'क्या जालना में ही हज उमरा सर्विस का कार्यालय है?',
        },
        a: {
          en: 'Yes. The Jalna branch is at Mahavir Chowk, Ambad, open all seven days from 11:00 am to 10:00 pm. Call 9175107214 before visiting so the person who handles your area is present with your file.',
          hi: 'हाँ। जालना शाखा महावीर चौक, अंबड में है, जो सातों दिन सुबह ११:०० से रात १०:०० तक खुली रहती है। आने से पहले 9175107214 पर कॉल करें, ताकि आपके इलाके का संपर्क आपकी फाइल के साथ मौजूद हो।',
        },
      },
    ],
  },

  'chhatrapati-sambhajinagar': {
    seoName: {
      en: 'Aurangabad (Chhatrapati Sambhajinagar)',
      hi: 'औरंगाबाद (छत्रपति संभाजीनगर)',
    },
    formerName: { en: 'formerly Aurangabad', hi: 'पूर्व में औरंगाबाद' },
    intro: {
      en: 'Chhatrapati Sambhajinagar — still searched and spoken as Aurangabad — is where Hi-Tech Haj Umrah Services is headquartered. The head office at Jinsi Chowk and five branch contacts across the city handle Umrah packages, Hajj guidance, visa filing, air tickets and airport transfers. Because IXU airport is only 12 km from the office, this is the city most Marathwada groups actually depart from.',
      hi: 'छत्रपति संभाजीनगर — जिसे लोग अब भी औरंगाबाद के नाम से खोजते और बोलते हैं — हज उमरा सर्विस का मुख्यालय है। जिन्सी चौक स्थित मुख्य कार्यालय और शहर भर के पाँच शाखा संपर्क उमरा पैकेज, हज मार्गदर्शन, वीज़ा फाइलिंग, एयर टिकट और हवाई अड्डा ट्रांसफर देखते हैं। IXU हवाई अड्डा कार्यालय से केवल १२ किमी है, इसीलिए मराठवाड़ा के अधिकांश समूह यहीं से रवाना होते हैं।',
    },
    pickupPoints: {
      en: [
        'Jinsi Chowk — head office, Jinsi Police Station Road',
        'Railway Chowk — in front of Kalareshwar Holisell',
        'Kamgar Chowk, Pandarpur',
        'Devgaon Rangari, Kannad',
        'Gangapur and Vaijapur',
        'Paithan and Sillod',
      ],
      hi: [
        'जिन्सी चौक — मुख्य कार्यालय, जिन्सी पुलिस स्टेशन रोड',
        'रेलवे चौक — केलारेश्वर होलसेल के सामने',
        'कामगार चौक, पंडारपुर',
        'देवगाँव रंगारी, कन्नड़',
        'गंगापुर और वैजापुर',
        'पैठण और सिल्लोड',
      ],
    },
    landmarks: {
      en: 'The head office is at Jinsi Chowk, in front of Kelgaonkar Hospital on Jinsi Police Station Road — a short walk from the Jinsi bus stand, which is why pilgrims arriving by bus can finish their paperwork the same morning. Shaikh Usman and Yaseer Pathan sit here, and the branch numbers at Railway Chowk, Pandarpur and Kannad each have their own contact so nobody travels across the city for a document check.',
      hi: 'मुख्य कार्यालय जिन्सी चौक पर, केलगावकर हॉस्पिटल के सामने, जिन्सी पुलिस स्टेशन रोड पर है — जिन्सी बस स्टैंड से पैदल दूरी, इसीलिए बस से आने वाले जायरीन उसी सुबह अपने कागज़ात पूरे कर लेते हैं। यहाँ शेख उसमान और यासीर पठाण बैठते हैं, और रेलवे चौक, पंडारपुर व कन्नड़ के शाखा नंबरों का अपना संपर्क है, ताकि किसी को कागज़ जाँचने के लिए पूरा शहर पार न करना पड़े।',
    },
    travelNote: {
      en: 'IXU (Chikkalthana) is about 12 km from the head office — a 30-minute drive outside peak hours. Groups assemble at the office or at a fixed city point, the office hands over the bag tags and Zamzam slips, and the bus leaves together. Mumbai (BOM) is used when a departure is routed through a direct international flight instead.',
      hi: 'IXU (चिक्कलठाणा) मुख्य कार्यालय से लगभग १२ किमी है — व्यस्त समय को छोड़कर ३० मिनट का रास्ता। समूह कार्यालय या शहर के तय बिंदु पर इकट्ठा होता है, कार्यालय बैग टैग और ज़मज़म पर्चियाँ देता है, और बस साथ निकलती है। जब रवानगी सीधी अंतरराष्ट्रीय उड़ान से हो तो मुंबई (BOM) का उपयोग होता है।',
    },
    localFaq: [
      {
        q: {
          en: 'Is Hi-Tech Haj Umrah Services the same as the Haj Committee?',
          hi: 'क्या हज उमरा सर्विस हज कमेटी ही है?',
        },
        a: {
          en: 'No. Hi-Tech is a private travel agency based in Aurangabad. Hajj quota in India is allocated only by the Haj Committee of India, and no agency can allocate, reserve or sell it. For Umrah we file the visa through an authorised agent channel, which Indian passport holders must use.',
          hi: 'नहीं। हज उमरा सर्विस औरंगाबाद की एक निजी ट्रैवल एजेंसी है। भारत में हज कोटा केवल हज कमेटी ऑफ इंडिया देती है, और कोई एजेंसी उसे दे, रोक या बेच नहीं सकती। उमरा के लिए हम अधिकृत एजेंट चैनल से वीज़ा फाइल करते हैं, जिसका उपयोग भारतीय पासपोर्टधारकों को करना ही होता है।',
        },
      },
      {
        q: {
          en: 'Can I walk into the Aurangabad head office without an appointment?',
          hi: 'क्या मैं औरंगाबाद मुख्य कार्यालय में बिना समय लिए आ सकता/सकती हूँ?',
        },
        a: {
          en: 'Yes. The head office at Jinsi Chowk is open all seven days, 11:00 am to 10:00 pm. Bring your passport and any previous Hajj application papers — most questions are answered in one visit.',
          hi: 'हाँ। जिन्सी चौक का मुख्य कार्यालय सातों दिन सुबह ११:०० से रात १०:०० तक खुला है। पासपोर्ट और हज के पुराने आवेदन के कागज़ात साथ लाएँ — अधिकांश सवाल एक ही बैठक में तय हो जाते हैं।',
        },
      },
    ],
  },

  nanded: {
    seoName: { en: 'Nanded', hi: 'नांदेड़' },
    intro: {
      en: 'Nanded is the eastern edge of our service area, and pilgrims here travel as a district group rather than finding their own way to an airport. Hyderabad (HYD) is about 200 km away and is the route most Nanded families use; Washim-side departures occasionally connect through Nagpur (NAG). Hi-Tech collects passengers from Nanded, Degloor, Biloli, Bhokar, Hadgaon and Kinwat and keeps the group together from pickup to return.',
      hi: 'नांदेड़ हमारे सेवा क्षेत्र का पूर्वी छोर है, और यहाँ के जायरीन अकेले हवाई अड्डा नहीं खोजते — वे जिले के समूह के रूप में यात्रा करते हैं। हैदराबाद (HYD) लगभग २०० किमी दूर है और नांदेड़ के अधिकांश परिवार यही मार्ग लेते हैं; कुछ रवानगियाँ नागपुर (NAG) से जुड़ती हैं। हज उमरा सर्विस नांदेड़, डेगलूर, बिलोली, भोकर, हदगाँव और किनवट से यात्रियों को लेकर पिकअप से वापसी तक समूह साथ रखता है।',
    },
    pickupPoints: {
      en: [
        'Nanded city — office collection point',
        'Degloor',
        'Biloli',
        'Bhokar',
        'Hadgaon',
        'Kinwat',
        'Dharmabad and Mudkhed',
      ],
      hi: [
        'नांदेड़ शहर — कार्यालय संग्रह बिंदु',
        'डेगलूर',
        'बिलोली',
        'भोकर',
        'हदगाँव',
        'किनवट',
        'धर्माबाद और मुदखेड़',
      ],
    },
    landmarks: {
      en: 'Nanded bookings are handled through the Aurangabad head office, with the group assembled near the city bus stand before the road transfer. Because the Hyderabad run is long, the office fixes a single departure time for the whole district instead of several small pickups — that is also why Nanded seats close earlier than Latur or Beed.',
      hi: 'नांदेड़ की बुकिंग औरंगाबाद मुख्य कार्यालय से होती है, और सड़क यात्रा से पहले समूह शहर के बस स्टैंड के पास इकट्ठा होता है। हैदराबाद का रास्ता लंबा है, इसलिए कार्यालय पूरे जिले के लिए एक ही रवानगी समय तय करता है, कई छोटी पिकअप की जगह — इसी कारण नांदेड़ की सीटें लातूर या बीड से पहले भर जाती हैं।',
    },
    travelNote: {
      en: 'Nanded to Hyderabad (HYD) is roughly 200 km, about 4 hours by road; Nagpur (NAG) is about 270 km. Groups leave the night before an early flight and stay together at the airport, and the return drop is to the same collection point in Nanded.',
      hi: 'नांदेड़ से हैदराबाद (HYD) लगभग २०० किमी है, सड़क से करीब ४ घंटे; नागपुर (NAG) लगभग २७० किमी। सुबह की उड़ान के लिए समूह पिछली रात निकलता है और हवाई अड्डे पर साथ रहता है, तथा वापसी पर उसी नांदेड़ संग्रह बिंदु तक छोड़ा जाता है।',
    },
    localFaq: [
      {
        q: {
          en: 'Which airport is used for Umrah from Nanded?',
          hi: 'नांदेड़ से उमरा के लिए कौन सा हवाई अड्डा उपयोग होता है?',
        },
        a: {
          en: 'Hyderabad (HYD) is the usual choice from Nanded, about 200 km by road. Some departures connect through Nagpur (NAG), roughly 270 km. The office names your airport and reporting time when the group is formed.',
          hi: 'नांदेड़ से आमतौर पर हैदराबाद (HYD) चुना जाता है, जो सड़क से लगभग २०० किमी है। कुछ रवानगियाँ नागपुर (NAG) से जुड़ती हैं, करीब २७० किमी। समूह बनने पर कार्यालय आपका हवाई अड्डा और रिपोर्टिंग समय बता देता है।',
        },
      },
      {
        q: {
          en: 'Does someone travel with the Nanded group?',
          hi: 'क्या नांदेड़ समूह के साथ कोई जाता है?',
        },
        a: {
          en: 'Yes. A Hi-Tech representative travels with the group from the Nanded pickup through the airport formalities, and the founder leads the departures himself. Pilgrims are never left to work out a terminal or a transfer alone.',
          hi: 'हाँ। नांदेड़ पिकअप से हवाई अड्डे की औपचारिकताओं तक एक प्रतिनिधि समूह के साथ रहता है, और रवानगी स्वयं संस्थापक लीड करते हैं। जायरीन को टर्मिनल या ट्रांसफर अकेले नहीं सुलझाना पड़ता।',
        },
      },
    ],
  },

  latur: {
    seoName: { en: 'Latur', hi: 'लातूर' },
    intro: {
      en: 'For Latur district the practical airport is Hyderabad (HYD), about 180 km away, and Hi-Tech plans every Latur departure around that road run. Pilgrims from Latur city, Udgir, Ausa, Nilanga, Ahmedpur, Renapur and Chakur are picked up from their address, driven to Hyderabad as one group, and brought back to the same point after Umrah.',
      hi: 'लातूर जिले के लिए व्यावहारिक हवाई अड्डा हैदराबाद (HYD) है, जो लगभग १८० किमी दूर है, और हज उमरा सर्विस की हर लातूर रवानगी इसी सड़क यात्रा के हिसाब से तय होती है। लातूर शहर, उदगीर, औसा, निलंगा, अहमदपुर, रेणापुर और चाकूर के जायरीनों को उनके पते से लिया जाता है, एक समूह के रूप में हैदराबाद ले जाया जाता है, और उमरा के बाद उसी बिंदु पर वापस छोड़ा जाता है।',
    },
    pickupPoints: {
      en: ['Latur city', 'Udgir', 'Ausa', 'Nilanga', 'Ahmedpur', 'Renapur', 'Chakur'],
      hi: ['लातूर शहर', 'उदगीर', 'औसा', 'निलंगा', 'अहमदपुर', 'रेणापुर', 'चाकूर'],
    },
    landmarks: {
      en: 'Latur has no branch office of its own; bookings are handled by the Aurangabad head office and the group meets at a fixed point in Latur city before the Hyderabad transfer. Documents are collected in advance so the meeting is a departure, not a paperwork session.',
      hi: 'लातूर की अपनी शाखा नहीं है; बुकिंग औरंगाबाद मुख्य कार्यालय से होती है और हैदराबाद जाने से पहले समूह लातूर शहर के तय बिंदु पर मिलता है। कागज़ात पहले ही जमा कर लिए जाते हैं, ताकि वह मुलाक़ात रवानगी हो, कागज़ी कार्रवाई नहीं।',
    },
    travelNote: {
      en: 'Latur to Hyderabad (HYD) is about 180 km — 3 hours 30 minutes on the Latur–Hyderabad road. Most Latur groups leave after Isha so the airport report time is comfortable. Mumbai (BOM) is a long 620 km alternative and is only used when the fare makes it worthwhile.',
      hi: 'लातूर से हैदराबाद (HYD) लगभग १८० किमी है — लातूर–हैदराबाद मार्ग से ३ घंटे ३० मिनट। अधिकांश लातूर समूह ईशा के बाद निकलते हैं ताकि हवाई अड्डे का समय आराम से निकल जाए। मुंबई (BOM) ६२० किमी का लंबा विकल्प है और तभी लिया जाता है जब किराया फ़ायदेमंद हो।',
    },
    localFaq: [
      {
        q: {
          en: 'How do Latur pilgrims reach the airport?',
          hi: 'लातूर के जायरीन हवाई अड्डे कैसे पहुँचते हैं?',
        },
        a: {
          en: 'Hi-Tech arranges a group vehicle from Latur city to Hyderabad (HYD), about 180 km, and the same vehicle brings the group back after the return flight. Individual families do not book their own transport.',
          hi: 'हज उमरा सर्विस लातूर शहर से हैदराबाद (HYD) तक समूह वाहन की व्यवस्था करता है, लगभग १८० किमी, और वापसी उड़ान के बाद वही वाहन समूह को लौटाता है। परिवारों को अपना अलग ट्रांसपोर्ट नहीं करना पड़ता।',
        },
      },
      {
        q: {
          en: 'Is there a Hi-Tech contact in Latur district?',
          hi: 'क्या लातूर जिले में हज उमरा सर्विस का संपर्क है?',
        },
        a: {
          en: 'Latur has no separate branch. The Aurangabad head office handles these bookings on the main number, and the meeting point in Latur is confirmed by call or WhatsApp a few days before departure.',
          hi: 'लातूर की अलग शाखा नहीं है। औरंगाबाद मुख्य कार्यालय मुख्य नंबर पर ये बुकिंग देखता है, और रवानगी से कुछ दिन पहले लातूर का मिलने का बिंदु कॉल या व्हाट्सएप से तय हो जाता है।',
        },
      },
    ],
  },

  beed: {
    seoName: { en: 'Beed', hi: 'बीड' },
    intro: {
      en: 'Beed district has its own Hi-Tech branch at Deorai, and pilgrims from Gevrai, Majalgaon, Ambajogai, Kaij and Ashti are routed through it rather than through Aurangabad. Hyderabad (HYD) is about 160 km away and is the airport most Beed families use. Documents, photographs and the visa file are handled at the branch, and the group is picked up from Beed and returned to Beed on landing.',
      hi: 'बीड जिले की अपनी हज उमरा सर्विस शाखा देवराई में है, और गेवराई, माजलगाँव, अंबाजोगाई, कैज तथा आष्टी के जायरीन औरंगाबाद के बजाय इसी शाखा से जुड़ते हैं। हैदराबाद (HYD) लगभग १६० किमी दूर है और बीड के अधिकांश परिवार यही हवाई अड्डा उपयोग करते हैं। कागज़ात, फ़ोटो और वीज़ा फाइल शाखा में तैयार होती है, और समूह को बीड से लेकर उतरने पर बीड तक वापस छोड़ा जाता है।',
    },
    pickupPoints: {
      en: ['Deorai — Beed branch', 'Beed city', 'Gevrai', 'Majalgaon', 'Ambajogai', 'Kaij', 'Ashti'],
      hi: ['देवराई — बीड शाखा', 'बीड शहर', 'गेवराई', 'माजलगाँव', 'अंबाजोगाई', 'कैज', 'आष्टी'],
    },
    landmarks: {
      en: 'The Deorai Beed branch is run by Mufti Umar, who handles the district’s bookings and the group file. Because the branch sits inside the district, a family from Gevrai or Majalgaon can finish the passport check without a trip to Aurangabad — a detail that matters most to first-time pilgrims travelling with children or elderly parents.',
      hi: 'देवराई बीड शाखा मुफ़्ती उमर देखते हैं, जो जिले की बुकिंग और समूह फाइल संभालते हैं। शाखा जिले के भीतर होने से गेवराई या माजलगाँव का परिवार औरंगाबाद जाए बिना पासपोर्ट जाँच पूरी कर लेता है — बच्चों या बुज़ुर्ग माता-पिता के साथ पहली बार जाने वालों के लिए यही सबसे बड़ी राहत है।',
    },
    travelNote: {
      en: 'Beed to Hyderabad (HYD) is about 160 km, roughly 3 hours 15 minutes. The group leaves early morning for an evening flight, or the previous evening for a morning departure, and stays together at the airport.',
      hi: 'बीड से हैदराबाद (HYD) लगभग १६० किमी है, करीब ३ घंटे १५ मिनट। शाम की उड़ान के लिए समूह सुबह जल्दी निकलता है, और सुबह की उड़ान के लिए पिछली शाम, तथा हवाई अड्डे पर साथ रहता है।',
    },
    localFaq: [
      {
        q: {
          en: 'Is the Beed branch a real office or only a contact number?',
          hi: 'क्या बीड शाखा असली कार्यालय है या केवल एक नंबर?',
        },
        a: {
          en: 'It is a staffed branch at Deorai, Beed, run by Mufti Umar on 9627751111. Call before visiting so the branch has your file out and the person who handles your taluka is present.',
          hi: 'यह देवराई, बीड में एक चालू शाखा है, जिसे मुफ़्ती उमर 9627751111 पर देखते हैं। आने से पहले कॉल करें ताकि आपकी फाइल तैयार हो और आपके तालुका का संपर्क मौजूद हो।',
        },
      },
      {
        q: {
          en: 'Which airport do Beed pilgrims fly from?',
          hi: 'बीड के जायरीन किस हवाई अड्डे से उड़ान भरते हैं?',
        },
        a: {
          en: 'Hyderabad (HYD), about 160 km from Beed, is the standard route. The office confirms the airport and reporting time for your specific departure, since dates and fares can shift a group to a different route.',
          hi: 'बीड से लगभग १६० किमी दूर हैदराबाद (HYD) सामान्य मार्ग है। आपकी तारीख़ की रवानगी के लिए कार्यालय हवाई अड्डा और रिपोर्टिंग समय बता देता है, क्योंकि तारीख़ और किराए के हिसाब से समूह दूसरे मार्ग पर भी जा सकता है।',
        },
      },
    ],
  },

  parbhani: {
    seoName: { en: 'Parbhani', hi: 'परभणी' },
    intro: {
      en: 'Parbhani pilgrims usually fly from Hyderabad (HYD), about 180 km from the city, and Hi-Tech builds the district group around that run. Families from Parbhani city, Gangakhed, Jintur, Manwath, Pathri, Sailu and Purna are collected from their address, travel to the airport together, and are dropped back home on return.',
      hi: 'परभणी के जायरीन आमतौर पर हैदराबाद (HYD) से उड़ान भरते हैं, जो शहर से लगभग १८० किमी दूर है, और हज उमरा सर्विस जिले का समूह इसी यात्रा के इर्द-गिर्द बनाता है। परभणी शहर, गंगाखेड़, जिंतूर, मनवत, पाथरी, सेलू और पूर्णा के परिवारों को उनके पते से लिया जाता है, साथ में हवाई अड्डे तक ले जाया जाता है, और वापसी पर घर तक छोड़ा जाता है।',
    },
    pickupPoints: {
      en: [
        'Parbhani city',
        'Gangakhed',
        'Jintur',
        'Manwath',
        'Pathri',
        'Sailu',
        'Purna',
        'Sonpeth',
      ],
      hi: [
        'परभणी शहर',
        'गंगाखेड़',
        'जिंतूर',
        'मनवत',
        'पाथरी',
        'सेलू',
        'पूर्णा',
        'सोनपेठ',
      ],
    },
    landmarks: {
      en: 'Parbhani bookings run through the Aurangabad head office. The group is formed well ahead of the departure date because the taluka pickups are combined — Gangakhed and Jintur passengers join the same vehicle on the highway instead of each family arranging a separate car to Parbhani city.',
      hi: 'परभणी की बुकिंग औरंगाबाद मुख्य कार्यालय से चलती है। समूह रवानगी से काफी पहले बनता है क्योंकि तालुकाओं की पिकअप मिलाई जाती है — गंगाखेड़ और जिंतूर के यात्री हाईवे पर उसी वाहन में जुड़ते हैं, हर परिवार को परभणी शहर तक अलग गाड़ी का इंतज़ाम नहीं करना पड़ता।',
    },
    travelNote: {
      en: 'Parbhani to Hyderabad (HYD) is about 180 km — 3 hours 30 minutes. Nagpur (NAG) is roughly 300 km and is used only for specific northern departures. Groups travel overnight for morning flights and are kept together at the airport.',
      hi: 'परभणी से हैदराबाद (HYD) लगभग १८० किमी है — ३ घंटे ३० मिनट। नागपुर (NAG) करीब ३०० किमी है और केवल कुछ उत्तरी रवानगियों के लिए उपयोग होता है। सुबह की उड़ानों के लिए समूह रात में यात्रा करता है और हवाई अड्डे पर साथ रहता है।',
    },
    localFaq: [
      {
        q: {
          en: 'Do you pick up pilgrims from Parbhani district villages?',
          hi: 'क्या परभणी जिले के गाँवों से पिकअप होती है?',
        },
        a: {
          en: 'Yes. Village and taluka pickups are combined with the nearest town pickup, so a pilgrim from Jintur or Gangakhed joins the group on the highway rather than travelling alone to Parbhani city first. The exact point is confirmed by the office before departure.',
          hi: 'हाँ। गाँव और तालुका की पिकअप निकटतम शहर की पिकअप के साथ मिलाई जाती है, इसलिए जिंतूर या गंगाखेड़ का जायरीन पहले अकेले परभणी शहर आने के बजाय हाईवे पर समूह से जुड़ता है। ठीक बिंदु की पुष्टि कार्यालय रवानगी से पहले कर देता है।',
        },
      },
      {
        q: {
          en: 'How long is the Parbhani to airport journey?',
          hi: 'परभणी से हवाई अड्डे तक यात्रा कितनी लंबी है?',
        },
        a: {
          en: 'Parbhani to Hyderabad (HYD) is about 180 km, roughly 3 hours 30 minutes by road. Groups leave the previous night for a morning flight so the report time is not rushed.',
          hi: 'परभणी से हैदराबाद (HYD) लगभग १८० किमी है, सड़क से करीब ३ घंटे ३० मिनट। सुबह की उड़ान के लिए समूह पिछली रात निकलता है ताकि रिपोर्टिंग समय में जल्दबाज़ी न हो।',
        },
      },
    ],
  },

  hingoli: {
    seoName: { en: 'Hingoli', hi: 'हिंगोली' },
    intro: {
      en: 'Hingoli departures go north through Nagpur (NAG), about 200 km from the district. Hi-Tech collects pilgrims from Hingoli city, Basmath, Kalamnuri, Sengaon and Aundha Nagnath, combines the village pickups into one convoy, and keeps the group together from the pickup to the return drop.',
      hi: 'हिंगोली की रवानगियाँ उत्तर की ओर नागपुर (NAG) से होती हैं, जो जिले से लगभग २०० किमी दूर है। हज उमरा सर्विस हिंगोली शहर, बसमत, कलमनूरी, सेनगाँव और औंढा नागनाथ से जायरीन लेता है, गाँवों की पिकअप एक काफिले में मिलाता है, और पिकअप से वापसी तक समूह साथ रखता है।',
    },
    pickupPoints: {
      en: ['Hingoli city', 'Basmath', 'Kalamnuri', 'Sengaon', 'Aundha Nagnath'],
      hi: ['हिंगोली शहर', 'बसमत', 'कलमनूरी', 'सेनगाँव', 'औंढा नागनाथ'],
    },
    landmarks: {
      en: 'There is no separate Hingoli office; the Aurangabad head office handles these bookings and a local coordinator confirms each collection point by phone a week before departure. Families from Aundha Nagnath and Kalamnuri are usually the first pickup of the night.',
      hi: 'हिंगोली का अलग कार्यालय नहीं है; बुकिंग औरंगाबाद मुख्य कार्यालय देखता है और एक स्थानीय समन्वयक रवानगी से एक सप्ताह पहले हर संग्रह बिंदु की पुष्टि फ़ोन पर करता है। औंढा नागनाथ और कलमनूरी के परिवार आमतौर पर रात की पहली पिकअप होते हैं।',
    },
    travelNote: {
      en: 'Hingoli to Nagpur (NAG) is about 200 km, roughly 3 hours 30 minutes by road. Groups leave after Isha for the next morning’s flight; the return drop follows the same route in reverse.',
      hi: 'हिंगोली से नागपुर (NAG) लगभग २०० किमी है, सड़क से करीब ३ घंटे ३० मिनट। अगली सुबह की उड़ान के लिए समूह ईशा के बाद निकलता है; वापसी उसी मार्ग से उलटी दिशा में होती है।',
    },
    localFaq: [
      {
        q: {
          en: 'Which airport serves Hingoli for Umrah?',
          hi: 'हिंगोली से उमरा के लिए कौन सा हवाई अड्डा है?',
        },
        a: {
          en: 'Nagpur (NAG) is the airport used for Hingoli, about 200 km by road. Hyderabad is occasionally used when a particular date is cheaper from there, and the office tells you which one your group is booked on.',
          hi: 'हिंगोली के लिए नागपुर (NAG) हवाई अड्डा उपयोग होता है, जो सड़क से लगभग २०० किमी है। कभी-कभी किसी खास तारीख़ पर हैदराबाद सस्ता पड़ता है, और कार्यालय बता देता है कि आपका समूह किस से बुक है।',
        },
      },
      {
        q: {
          en: 'Can a family from a Hingoli village be picked up from home?',
          hi: 'क्या हिंगोली के गाँव का परिवार घर से पिकअप करा सकता है?',
        },
        a: {
          en: 'Village pickups are combined with the nearest town pickup, so a family may be asked to reach the taluka point rather than their exact doorstep. The collection point is fixed when the group is formed and confirmed in writing on WhatsApp.',
          hi: 'गाँव की पिकअप निकटतम कस्बे की पिकअप के साथ मिलाई जाती है, इसलिए परिवार को ठीक घर के बजाय तालुका बिंदु तक आना पड़ सकता है। संग्रह बिंदु समूह बनते समय तय होता है और व्हाट्सएप पर लिखित रूप में पुष्टि होती है।',
        },
      },
    ],
  },

  washim: {
    seoName: { en: 'Washim', hi: 'वाशिम' },
    intro: {
      en: 'Washim is served from our Aurangabad head office even though the district sits in Amravati division rather than Marathwada. Pilgrims from Washim city, Mangrulpir, Karanja, Risod, Malegaon and Manora depart through Nagpur (NAG), about 170 km away, and the group is collected from Washim and returned to Washim.',
      hi: 'वाशिम को हमारा औरंगाबाद मुख्य कार्यालय सेवा देता है, हालाँकि यह जिला मराठवाड़ा के बजाय अमरावती विभाग में आता है। वाशिम शहर, मंगरूलपीर, करंजा, रिसोड, मालेगाँव और मनोरा के जायरीन नागपुर (NAG) से रवाना होते हैं, जो लगभग १७० किमी दूर है, और समूह को वाशिम से लेकर वाशिम तक वापस छोड़ा जाता है।',
    },
    pickupPoints: {
      en: ['Washim city', 'Mangrulpir', 'Karanja', 'Risod', 'Malegaon', 'Manora'],
      hi: ['वाशिम शहर', 'मंगरूलपीर', 'करंजा', 'रिसोड', 'मालेगाँव', 'मनोरा'],
    },
    landmarks: {
      en: 'Washim has no branch of its own. The head office in Aurangabad keeps the file, and a local coordinator handles the collection points. Because the district is outside Marathwada, groups here are smaller and are usually merged with a Hingoli or Nagpur-side departure.',
      hi: 'वाशिम की अपनी शाखा नहीं है। औरंगाबाद का मुख्य कार्यालय फाइल रखता है और एक स्थानीय समन्वयक संग्रह बिंदु देखता है। जिला मराठवाड़ा से बाहर होने के कारण यहाँ समूह छोटे होते हैं और अक्सर हिंगोली या नागपुर की रवानगी में मिला दिए जाते हैं।',
    },
    travelNote: {
      en: 'Washim to Nagpur (NAG) is about 170 km, roughly 3 hours by road. Since groups here are smaller, departure dates are confirmed a little later than the main Marathwada districts — call before booking leave from work.',
      hi: 'वाशिम से नागपुर (NAG) लगभग १७० किमी है, सड़क से करीब ३ घंटे। यहाँ समूह छोटे होने से रवानगी की तारीख़ मुख्य मराठवाड़ा जिलों की तुलना में थोड़ी देर से तय होती है — काम से छुट्टी लेने से पहले कॉल कर लें।',
    },
    localFaq: [
      {
        q: {
          en: 'Is Washim part of the Marathwada eight districts?',
          hi: 'क्या वाशिम मराठवाड़ा के आठ जिलों में है?',
        },
        a: {
          en: 'No. Washim belongs to Amravati division. Hi-Tech serves Washim pilgrims, but the “eight districts of Marathwada” referred to across this site are Aurangabad (Chhatrapati Sambhajinagar), Jalna, Beed, Latur, Dharashiv, Nanded, Parbhani and Hingoli.',
          hi: 'नहीं। वाशिम अमरावती विभाग में आता है। हज उमरा सर्विस वाशिम के जायरीनों को सेवा देता है, लेकिन इस साइट पर जिन “मराठवाड़ा के आठ जिलों” का ज़िक्र है वे हैं औरंगाबाद (छत्रपति संभाजीनगर), जालना, बीड, लातूर, धाराशिव, नांदेड़, परभणी और हिंगोली।',
        },
      },
      {
        q: {
          en: 'Which airport is used from Washim?',
          hi: 'वाशिम से कौन सा हवाई अड्डा उपयोग होता है?',
        },
        a: {
          en: 'Nagpur (NAG), about 170 km from Washim, is the airport used for this district. The office confirms the collection point and reporting time once the group is formed.',
          hi: 'वाशिम से नागपुर (NAG) हवाई अड्डा उपयोग होता है, जो लगभग १७० किमी दूर है। समूह बनने पर कार्यालय संग्रह बिंदु और रिपोर्टिंग समय बता देता है।',
        },
      },
    ],
  },

  dharashiv: {
    seoName: { en: 'Dharashiv (Osmanabad)', hi: 'धाराशिव (उस्मानाबाद)' },
    formerName: { en: 'formerly Osmanabad', hi: 'पूर्व में उस्मानाबाद' },
    intro: {
      en: 'Dharashiv — still searched as Osmanabad by many families — travels through Hyderabad (HYD), about 180 km away. Hi-Tech arranges pickup from Dharashiv city, Tuljapur, Umarga, Kalamb, Bhoom, Paranda and Washi, and confirms the collection point in writing before the group leaves.',
      hi: 'धाराशिव — जिसे कई परिवार अब भी उस्मानाबाद के नाम से खोजते हैं — हैदराबाद (HYD) मार्ग से जाता है, जो लगभग १८० किमी दूर है। हज उमरा सर्विस धाराशिव शहर, तुळजापुर, उमरगा, कलंब, भूम, परांडा और वाशी से पिकअप की व्यवस्था करता है, और समूह निकलने से पहले संग्रह बिंदु लिखित रूप में पुष्टि करता है।',
    },
    pickupPoints: {
      en: [
        'Dharashiv city (formerly Osmanabad)',
        'Tuljapur',
        'Umarga',
        'Kalamb',
        'Bhoom',
        'Paranda',
        'Washi',
      ],
      hi: [
        'धाराशिव शहर (पूर्व में उस्मानाबाद)',
        'तुळजापुर',
        'उमरगा',
        'कलंब',
        'भूम',
        'परांडा',
        'वाशी',
      ],
    },
    landmarks: {
      en: 'Bookings are handled by the Aurangabad head office; Dharashiv has no separate branch. Tuljapur and Umarga families are usually collected on the highway so the vehicle does not enter the city twice, and the return drop follows the same points.',
      hi: 'बुकिंग औरंगाबाद मुख्य कार्यालय से होती है; धाराशिव की अलग शाखा नहीं है। तुळजापुर और उमरगा के परिवार आमतौर पर हाईवे पर ही जोड़े जाते हैं ताकि वाहन शहर में दो बार न घुसे, और वापसी पर भी वही बिंदु रहते हैं।',
    },
    travelNote: {
      en: 'Dharashiv to Hyderabad (HYD) is about 180 km, roughly 3 hours 30 minutes. Groups leave the night before a morning flight so the airport process is unhurried, especially for first-time pilgrims.',
      hi: 'धाराशिव से हैदराबाद (HYD) लगभग १८० किमी है, करीब ३ घंटे ३० मिनट। सुबह की उड़ान के लिए समूह पिछली रात निकलता है ताकि हवाई अड्डे की प्रक्रिया आराम से हो, खासकर पहली बार जाने वालों के लिए।',
    },
    localFaq: [
      {
        q: {
          en: 'Is Dharashiv the same as Osmanabad?',
          hi: 'क्या धाराशिव और उस्मानाबाद एक ही हैं?',
        },
        a: {
          en: 'Yes. The district was renamed Dharashiv and the old name Osmanabad is still used on documents and maps. Both names refer to the same place, and our pickup points cover the city and its talukas.',
          hi: 'हाँ। जिले का नाम धाराशिव रखा गया है और पुराना नाम उस्मानाबाद अब भी कागज़ात व नक्शों पर मिलता है। दोनों नाम एक ही जगह के हैं, और हमारी पिकअप शहर तथा तालुकाओं को कवर करती है।',
        },
      },
      {
        q: {
          en: 'How do pilgrims from Dharashiv get to the airport?',
          hi: 'धाराशिव के जायरीन हवाई अड्डे कैसे पहुँचते हैं?',
        },
        a: {
          en: 'By a group vehicle arranged by Hi-Tech from Dharashiv to Hyderabad (HYD), about 180 km, with the same vehicle bringing the group back after the return flight.',
          hi: 'हज उमरा सर्विस के समूह वाहन से धाराशिव से हैदराबाद (HYD) तक, लगभग १८० किमी, और वापसी उड़ान के बाद वही वाहन समूह को लौटाता है।',
        },
      },
    ],
  },
}

/** English area names used in structured data (`areaServed`). */
export const areaServedNames = [
  'Aurangabad (Chhatrapati Sambhajinagar)',
  'Jalna',
  'Beed',
  'Latur',
  'Dharashiv (Osmanabad)',
  'Nanded',
  'Parbhani',
  'Hingoli',
  'Washim',
]

/**
 * Content for a location. Feeder cities fall back to a generated entry so the
 * page never renders without its unique blocks.
 */
export function getLocationContent(slug: string, name: string, nameHi: string): LocationContent {
  const found = locationContent[slug]
  if (found) return found

  return {
    seoName: { en: name, hi: nameHi },
    intro: {
      en: `${name} is one of our departure hubs rather than a district we collect from. Pilgrims based in ${name} can be added to a group flying on a matching date, and the office confirms the airport, hotel and reporting time for that departure before you pay.`,
      hi: `${name} हमारा रवाना केंद्र है, ऐसा जिला नहीं जहाँ से हम पिकअप करते हैं। ${name} में रहने वाले जायरीन को उसी तारीख़ की उड़ान वाले समूह में जोड़ा जा सकता है, और पैसे देने से पहले कार्यालय उस रवानगी का हवाई अड्डा, होटल और रिपोर्टिंग समय बता देता है।`,
    },
    pickupPoints: {
      en: ['Group meeting point in the city, confirmed per departure'],
      hi: ['शहर में समूह का मिलने का बिंदु, हर रवानगी के लिए अलग तय'],
    },
    landmarks: {
      en: `${name} departures are coordinated from the Aurangabad head office. Because these groups form only when the date and fare work for the whole family, the office confirms the date by phone or WhatsApp before any document work begins.`,
      hi: `${name} की रवानगियाँ औरंगाबाद मुख्य कार्यालय से तय होती हैं। ये समूह तभी बनते हैं जब तारीख़ और किराया पूरे परिवार के लिए ठीक बैठे, इसलिए कोई कागज़ी काम शुरू होने से पहले कार्यालय फ़ोन या व्हाट्सएप पर तारीख़ पक्की करता है।`,
    },
    travelNote: {
      en: `Travel to the departure airport is arranged on request from ${name}. The office tells you the meeting point and reporting time once the group is formed.`,
      hi: `${name} से रवाना हवाई अड्डे तक यात्रा अनुरोध पर तय होती है। समूह बनने पर कार्यालय मिलने का बिंदु और रिपोर्टिंग समय बता देता है।`,
    },
    localFaq: [
      {
        q: {
          en: `Can pilgrims outside Marathwada join a group from ${name}?`,
          hi: `क्या मराठवाड़े के बाहर के जायरीन ${name} के समूह में शामिल हो सकते हैं?`,
        },
        a: {
          en: `Yes. ${name} is a departure point, not a pickup district. Call the office with your travel month and group size and we will match you to the next group flying from ${name}.`,
          hi: `हाँ। ${name} रवाना बिंदु है, पिकअप जिला नहीं। अपनी यात्रा का महीना और समूह का आकार लेकर कार्यालय को कॉल करें, हम आपको ${name} से जाने वाले अगले समूह से जोड़ देंगे।`,
        },
      },
    ],
  }
}
