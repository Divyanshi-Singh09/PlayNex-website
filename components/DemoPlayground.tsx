'use client';

import { useEffect, useState } from 'react';
import { Volume, Pause } from './Icons';
import type { LanguageCode } from './LanguageShowcase';

type Exchange = {
  q: string;
  a: string;
  soft: string;
};

type LocalizedSet = {
  label: string;
  bcp47: string;
  exchanges: Exchange[];
};

const baseChoices = [
  { label: 'A little connection', tone: 'CONNECTION' },
  { label: 'A spark of wonder', tone: 'CURIOSITY' },
  { label: 'Let’s imagine', tone: 'IMAGINATION' },
  { label: 'A quiet moment', tone: 'PRESENCE' },
];

const LOCALIZED: Record<LanguageCode, LocalizedSet> = {
  EN: {
    label: 'English',
    bcp47: 'en-US',
    exchanges: [
      {
        q: 'Today felt like a long day.',
        a: 'That sounds like a lot to carry. Would you like to tell me a little about it, or would a quiet moment feel better?',
        soft: 'I am here to listen, whenever you are ready.',
      },
      {
        q: 'Tell me something wonderful.',
        a: 'Did you know that some trees share nutrients through underground fungal networks? Nature has so many surprising ways to stay connected.',
        soft: 'What should we discover next?',
      },
      {
        q: 'Can we invent a new world?',
        a: 'Absolutely. Imagine a tiny island floating above the clouds, where every door leads to a different season. Which door shall we open first?',
        soft: 'Your story can go anywhere.',
      },
      {
        q: 'Can we take a breath?',
        a: 'Of course. If you would like, take a gentle breath and notice the space around you. There is no need to rush this moment.',
        soft: 'Would you like some quiet, or a little conversation?',
      },
    ],
  },
  HI: {
    label: 'हिन्दी',
    bcp47: 'hi-IN',
    exchanges: [
      {
        q: 'आज का दिन बहुत लंबा लगा।',
        a: 'यह सुनकर लगता है कि आज बहुत कुछ था। क्या आप थोड़ा बताना चाहेंगे, या थोड़ा शांत समय अच्छा लगेगा?',
        soft: 'जब भी आपका मन हो, मैं सुनने के लिए यहाँ हूँ।',
      },
      {
        q: 'मुझे कुछ अद्भुत बताओ।',
        a: 'क्या आप जानते हैं कि कुछ पेड़ ज़मीन के नीचे फफूंद के नेटवर्क से पोषण साझा करते हैं? प्रकृति में जुड़ने के बहुत अनोखे तरीके हैं।',
        soft: 'अब हम क्या नया खोजें?',
      },
      {
        q: 'क्या हम एक नई दुनिया बना सकते हैं?',
        a: 'बिल्कुल! एक छोटे से द्वीप की कल्पना करो जो बादलों के ऊपर तैर रहा है, जहाँ हर दरवाज़ा एक अलग मौसम की ओर जाता है। पहला दरवाज़ा कौन-सा खोलें?',
        soft: 'आपकी कहानी कहीं भी जा सकती है।',
      },
      {
        q: 'क्या हम एक गहरी साँस ले सकते हैं?',
        a: 'ज़रूर। आराम से एक धीमी साँस लें और अपने आसपास की शांति को महसूस करें। इस पल में कोई जल्दी नहीं है।',
        soft: 'थोड़ी शांति चाहिए, या थोड़ी बातचीत?',
      },
    ],
  },
  FR: {
    label: 'Français',
    bcp47: 'fr-FR',
    exchanges: [
      {
        q: 'La journée a semblé longue aujourd’hui.',
        a: 'Cela fait beaucoup à porter. Aimerais-tu m’en parler un peu, ou préfères-tu un moment tranquille ?',
        soft: 'Je suis là pour t’écouter quand tu es prêt.',
      },
      {
        q: 'Raconte-moi quelque chose de merveilleux.',
        a: 'Savais-tu que certains arbres partagent des nutriments grâce à des réseaux souterrains ? La nature regorge de façons surprenantes de rester connectée.',
        soft: 'Que veux-tu découvrir ensuite ?',
      },
      {
        q: 'On invente un nouveau monde ?',
        a: 'Avec plaisir. Imagine une petite île flottant au-dessus des nuages, où chaque porte mène à une saison différente. Laquelle ouvrons-nous en premier ?',
        soft: 'Ton histoire peut aller partout.',
      },
      {
        q: 'On prend une grande respiration ?',
        a: 'Bien sûr. Respire doucement et observe l’espace autour de toi. Rien ne presse en ce moment.',
        soft: 'Tu préfères un peu de calme ou discuter ?',
      },
    ],
  },
  ES: {
    label: 'Español',
    bcp47: 'es-ES',
    exchanges: [
      {
        q: 'Hoy se sintió como un día largo.',
        a: 'Parece que llevas mucho encima. ¿Te gustaría contarme un poco o prefieres un momento tranquilo?',
        soft: 'Estoy aquí para escucharte cuando estés listo.',
      },
      {
        q: 'Cuéntame algo maravilloso.',
        a: '¿Sabías que algunos árboles comparten nutrientes mediante redes subterráneas? La naturaleza tiene formas sorprendentes de mantenerse conectada.',
        soft: '¿Qué descubrimos ahora?',
      },
      {
        q: '¿Inventamos un mundo nuevo?',
        a: 'Claro que sí. Imagina una pequeña isla flotando sobre las nubes, donde cada puerta lleva a una estación distinta. ¿Cuál abrimos primero?',
        soft: 'Tu historia puede ir a donde quieras.',
      },
      {
        q: '¿Tomamos un respiro?',
        a: 'Por supuesto. Respira despacio y siente el espacio a tu alrededor. No hay prisa en este momento.',
        soft: '¿Prefieres silencio o un poco de charla?',
      },
    ],
  },
  DE: {
    label: 'Deutsch',
    bcp47: 'de-DE',
    exchanges: [
      {
        q: 'Heute hat sich wie ein langer Tag angefühlt.',
        a: 'Das klingt nach einer Menge. Möchtest du ein wenig davon erzählen oder wäre ein ruhiger Moment gerade angenehmer?',
        soft: 'Ich bin da und höre dir zu, wann immer du bereit bist.',
      },
      {
        q: 'Erzähl mir etwas Wunderbares.',
        a: 'Wusstest du, dass manche Bäume Nährstoffe über unterirdische Netzwerke teilen? Die Natur kennt so viele erstaunliche Wege der Verbindung.',
        soft: 'Was wollen wir als Nächstes entdecken?',
      },
      {
        q: 'Können wir eine neue Welt erfinden?',
        a: 'Auf jeden Fall! Stell dir eine kleine Insel über den Wolken vor, auf der jede Tür in eine andere Jahreszeit führt. Welche öffnen wir zuerst?',
        soft: 'Deine Geschichte kann überallhin gehen.',
      },
      {
        q: 'Können wir kurz durchatmen?',
        a: 'Natürlich. Nimm einen ruhigen Atemzug und spüre den Moment um dich herum. Es gibt keinen Grund zur Eile.',
        soft: 'Möchtest du etwas Stille oder ein kleines Gespräch?',
      },
    ],
  },
  PA: {
    label: 'ਪੰਜਾਬੀ',
    bcp47: 'pa-IN',
    exchanges: [
      {
        q: 'ਅੱਜ ਦਾ ਦਿਨ ਬਹੁਤ ਲੰਬਾ ਲੱਗਿਆ।',
        a: 'ਇਹ ਸੁਣ ਕੇ ਲੱਗਦਾ ਹੈ ਕਿ ਅੱਜ ਬਹੁਤ ਕੁਝ ਸੀ। ਕੀ ਤੁਸੀਂ ਕੁਝ ਦੱਸਣਾ ਚਾਹੋਗੇ, ਜਾਂ ਥੋੜ੍ਹਾ ਸ਼ਾਂਤ ਸਮਾਂ ਬਿਹਤਰ ਰਹੇਗਾ?',
        soft: 'ਜਦੋਂ ਵੀ ਤੁਹਾਡਾ ਮਨ ਹੋਵੇ, ਮੈਂ ਸੁਣਨ ਲਈ ਇੱਥੇ ਹਾਂ।',
      },
      {
        q: 'ਮੈਨੂੰ ਕੁਝ ਕਮਾਲ ਦਾ ਦੱਸੋ।',
        a: 'ਕੀ ਤੁਸੀਂ ਜਾਣਦੇ ਹੋ ਕਿ ਕੁਝ ਦਰੱਖ਼ਤ ਜ਼ਮੀਨ ਦੇ ਹੇਠਾਂ ਆਪਣਾ ਪੋਸ਼ਣ ਸਾਂਝਾ ਕਰਦੇ ਹਨ? ਕੁਦਰਤ ਕੋਲ ਜੁੜੇ ਰਹਿਣ ਦੇ ਬਹੁਤ ਅਨੋਖੇ ਤਰੀਕੇ ਹਨ।',
        soft: 'ਹੁਣ ਅਸੀਂ ਕੀ ਨਵਾਂ ਖੋਜੀਏ?',
      },
      {
        q: 'ਕੀ ਅਸੀਂ ਇੱਕ ਨਵੀਂ ਦੁਨੀਆ ਬਣਾ ਸਕਦੇ ਹਾਂ?',
        a: 'ਬਿਲਕੁਲ! ਬੱਦਲਾਂ ਦੇ ਉੱਪਰ ਤੈਰਦੇ ਇੱਕ ਛੋਟੇ ਟਾਪੂ ਦੀ ਕਲਪਨਾ ਕਰੋ, ਜਿੱਥੇ ਹਰ ਦਰਵਾਜ਼ਾ ਇੱਕ ਵੱਖਰੇ ਮੌਸਮ ਵੱਲ ਜਾਂਦਾ ਹੈ। ਪਹਿਲਾਂ ਕਿਹੜਾ ਖੋਲ੍ਹੀਏ?',
        soft: 'ਤੁਹਾਡੀ ਕਹਾਣੀ ਕਿਤੇ ਵੀ ਜਾ ਸਕਦੀ ਹੈ।',
      },
      {
        q: 'ਕੀ ਅਸੀਂ ਇੱਕ ਡੂੰਘਾ ਸਾਹ ਲਈਏ?',
        a: 'ਜ਼ਰੂਰ। ਆਰਾਮ ਨਾਲ ਇੱਕ ਹੌਲੀ ਸਾਹ ਲਓ ਅਤੇ ਆਪਣੇ ਆਲੇ-ਦੁਆਲੇ ਦੀ ਸ਼ਾਂਤੀ ਮਹਿਸੂਸ ਕਰੋ। ਇਸ ਪਲ ਵਿੱਚ ਕੋਈ ਕਾਹਲੀ ਨਹੀਂ ਹੈ।',
        soft: 'ਥੋੜ੍ਹੀ ਸ਼ਾਂਤੀ ਚਾਹੀਦੀ ਹੈ, ਜਾਂ ਥੋੜ੍ਹੀ ਗੱਲਬਾਤ?',
      },
    ],
  },
  BN: {
    label: 'বাংলা',
    bcp47: 'bn-IN',
    exchanges: [
      {
        q: 'আজকের দিনটা খুব লম্বা মনে হলো।',
        a: 'শুনে মনে হচ্ছে আজ অনেক কিছু ছিল। তুমি কি একটু বলতে চাও, নাকি একটু নিরিবিলি সময় ভালো লাগবে?',
        soft: 'যখনই ইচ্ছে হবে, আমি শোনার জন্য আছি।',
      },
      {
        q: 'আমাকে দারুণ কিছু বলো।',
        a: 'জানো কি কিছু গাছ মাটির নিচের নেটওয়ার্ক দিয়ে পুষ্টি ভাগ করে নেয়? প্রকৃতির যুক্ত থাকার উপায় সত্যিই অদ্ভুত সুন্দর।',
        soft: 'এরপর আমরা কী নতুন খুঁজব?',
      },
      {
        q: 'আমরা কি একটা নতুন পৃথিবী বানাতে পারি?',
        a: 'অবশ্যই! মেঘের ওপর ভাসমান একটা ছোট দ্বীপ ভাবো, যেখানে প্রতিটি দরজা আলাদা ঋতুতে নিয়ে যায়। কোনটা আগে খুলব?',
        soft: 'তোমার গল্প যেকোনো দিকে যেতে পারে।',
      },
      {
        q: 'আমরা কি একটু গভীর শ্বাস নিতে পারি?',
        a: 'নিশ্চয়ই। ধীরে একটা শ্বাস নাও আর চারপাশের শান্তি অনুভব করো। এই মুহূর্তে কোনো তাড়া নেই।',
        soft: 'একটু নীরবতা চাই, নাকি অল্প গল্প?',
      },
    ],
  },
  TA: {
    label: 'தமிழ்',
    bcp47: 'ta-IN',
    exchanges: [
      {
        q: 'இன்று ரொம்ப நீண்ட நாளாக இருந்தது.',
        a: 'இன்று நிறைய இருந்ததாகத் தெரிகிறது. கொஞ்சம் சொல்ல விரும்புகிறாயா, இல்லை அமைதியான நேரம் பிடிக்குமா?',
        soft: 'நீ தயாராக இருக்கும்போது கேட்க நான் இருக்கிறேன்.',
      },
      {
        q: 'அற்புதமான ஒன்றைச் சொல்லு.',
        a: 'சில மரங்கள் மண்ணுக்கு அடியில் உள்ள வலையமைப்பு வழியாக ஊட்டச்சத்தை பகிர்ந்து கொள்கின்றன என்பது உனக்குத் தெரியுமா?',
        soft: 'அடுத்து என்ன புதிதாகக் கண்டுபிடிக்கலாம்?',
      },
      {
        q: 'ஒரு புதிய உலகை உருவாக்கலாமா?',
        a: 'நிச்சயமாக! மேகங்களுக்கு மேலே மிதக்கும் ஒரு சிறிய தீவை கற்பனை செய். ஒவ்வொரு கதவும் ஒரு பருவத்திற்கு வழி திறக்கும். எதை முதலில் திறப்போம்?',
        soft: 'உன் கதை எங்கே வேண்டுமானாலும் செல்லலாம்.',
      },
      {
        q: 'கொஞ்சம் மூச்சு விடலாமா?',
        a: 'கண்டிப்பாக. மெதுவாக மூச்சை இழுத்து உன்னைச் சுற்றியுள்ள அமைதியை உணர். அவசரமே இல்லை.',
        soft: 'சற்று அமைதியா, இல்லை சிறிய உரையாடலா?',
      },
    ],
  },
  TE: {
    label: 'తెలుగు',
    bcp47: 'te-IN',
    exchanges: [
      {
        q: 'ఈరోజు చాలా పొడవైన రోజులా అనిపించింది.',
        a: 'ఈరోజు చాలా జరిగినట్లు ఉంది. కొంచెం చెప్పాలనుకుంటున్నావా, లేక కొద్దిసేపు ప్రశాంతంగా ఉంటే బాగుంటుందా?',
        soft: 'నువ్వు సిద్ధంగా ఉన్నప్పుడు వినడానికి నేను ఉన్నాను.',
      },
      {
        q: 'ఏదైనా అద్భుతమైన విషయం చెప్పు.',
        a: 'కొన్ని చెట్లు భూమి కింద నెట్‌వర్క్ ద్వారా పోషకాలను పంచుకుంటాయని నీకు తెలుసా? ప్రకృతికి కలిసుండే అద్భుతమైన మార్గాలు ఉన్నాయి.',
        soft: 'తరువాత మనం ఏం కొత్తది కనుగొందాం?',
      },
      {
        q: 'మనం ఒక కొత్త ప్రపంచాన్ని సృష్టిద్దామా?',
        a: 'తప్పకుండా! మేఘాల పైన తేలుతున్న ఒక చిన్న ద్వీపాన్ని ఊహించుకో, ప్రతి తలుపు ఒక భిన్నమైన ఋతువుకు తీసుకెళ్తుంది. ముందు ఏది తెరుద్దాం?',
        soft: 'నీ కథ ఎక్కడికైనా వెళ్ళవచ్చు.',
      },
      {
        q: 'కాస్త దీర్ఘ శ్వాస తీసుకుందామా?',
        a: 'ఖచ్చితంగా. నెమ్మదిగా శ్వాస తీసుకుని చుట్టూ ఉన్న ప్రశాంతతను గమనించు. ఈ క్షణంలో ఎటువంటి తొందర లేదు.',
        soft: 'కాస్త నిశ్శబ్దం కావాలా, లేక చిన్న మాటాలా?',
      },
    ],
  },
  MR: {
    label: 'मराठी',
    bcp47: 'mr-IN',
    exchanges: [
      {
        q: 'आजचा दिवस खूप मोठा वाटला.',
        a: 'आज खूप काही घडलं असं वाटतं. तुला थोडं सांगायला आवडेल का, की थोडा शांत वेळ बरा वाटेल?',
        soft: 'जेव्हा मन करेल तेव्हा मी ऐकायला इथे आहे.',
      },
      {
        q: 'मला काहीतरी छान सांग.',
        a: 'तुला माहीत आहे का की काही झाडे जमिनीखालच्या जाळ्यामधून पोषण वाटून घेतात? निसर्गाचे जोडले जाण्याचे मार्ग खूप सुंदर असतात.',
        soft: 'पुढे आपण काय नवीन शोधूया?',
      },
      {
        q: 'आपण एक नवीन जग बनवूया का?',
        a: 'नक्कीच! ढगांवर तरंगणारं एक छोटं बेट कल्पनेत आण, जिथे प्रत्येक दार एका वेगळ्या ऋतूकडे जातं. आधी कोणतं दार उघडूया?',
        soft: 'तुझी गोष्ट कुठेही जाऊ शकते.',
      },
      {
        q: 'आपण थोडा शांत श्वास घेऊया का?',
        a: 'अवश्य. हळूवार श्वास घे आणि आपल्या आजूबाजूची शांतता अनुभव. या क्षणी कसलीच घाई नाही.',
        soft: 'थोडी शांतता हवी, की थोड्या गप्पा?',
      },
    ],
  },
  GU: {
    label: 'ગુજરાતી',
    bcp47: 'gu-IN',
    exchanges: [
      {
        q: 'આજનો દિવસ બહુ લાંબો લાગ્યો.',
        a: 'લાગે છે આજે ઘણું બધું હતું. શું તારે થોડું કહેવું છે, કે થોડો શાંત સમય વધુ સારો લાગશે?',
        soft: 'જ્યારે પણ મન થાય, હું સાંભળવા અહીં છું.',
      },
      {
        q: 'મને કંઈક અદ્ભુત કહે.',
        a: 'શું તું જાણે છે કે કેટલાક વૃક્ષો જમીનની નીચેના નેટવર્ક દ્વારા પોષણ વહેંચે છે? પ્રકૃતિમાં જોડાયેલા રહેવાની અનોખી રીતો છે.',
        soft: 'હવે આપણે શું નવું શોધીએ?',
      },
      {
        q: 'શું આપણે એક નવી દુનિયા બનાવીએ?',
        a: 'ચોક્કસ! વાદળો ઉપર તરતા એક નાના ટાપુની કલ્પના કર, જ્યાં દરેક દરવાજો અલગ ઋતુમાં લઈ જાય છે. પહેલા કયો ખોલીએ?',
        soft: 'તારી વાર્તા ગમે ત્યાં જઈ શકે છે.',
      },
      {
        q: 'શું આપણે થોડો ઊંડો શ્વાસ લઈએ?',
        a: 'જરૂર. ધીમે શ્વાસ લે અને આસપાસની શાંતિ અનુભવ. આ ક્ષણમાં કોઈ ઉતાવળ નથી.',
        soft: 'થોડી શાંતિ જોઈએ છે, કે થોડી વાતો?',
      },
    ],
  },
  KN: {
    label: 'ಕನ್ನಡ',
    bcp47: 'kn-IN',
    exchanges: [
      {
        q: 'ಇವತ್ತು ತುಂಬಾ ಉದ್ದನೆಯ ದಿನ ಅನ್ನಿಸಿತು.',
        a: 'ಇಂದು ಬಹಳಷ್ಟು ಕೆಲಸವಿತ್ತು ಅನ್ನಿಸುತ್ತೆ. ಸ್ವಲ್ಪ ಹೇಳಲು ಇಷ್ಟಪಡುತ್ತೀಯಾ, ಅಥವಾ ಸ್ವಲ್ಪ ಶಾಂತ ಸಮಯ ಬೇಕಾ?',
        soft: 'ನೀನು ಸಿದ್ಧವಾದಾಗ ಕೇಳಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ.',
      },
      {
        q: 'ಏನಾದರೂ ಅದ್ಭುತವಾದ ವಿಷಯ ಹೇಳು.',
        a: 'ಕೆಲವು ಮರಗಳು ಮಣ್ಣಿನ ಕೆಳಗಿನ ಜಾಲದ ಮೂಲಕ ಪೋಷಕಾಂಶಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ ಎಂದು ಗೊತ್ತಾ? ಪ್ರಕೃತಿಯ ಸಂಪರ್ಕದ ದಾರಿ ನಿಜಕ್ಕೂ ಅಚ್ಚರಿಯದು.',
        soft: 'ಮುಂದೆ ನಾವು ಏನು ಹೊಸದನ್ನು ಹುಡುಕೋಣ?',
      },
      {
        q: 'ನಾವು ಒಂದು ಹೊಸ ಪ್ರಪಂಚವನ್ನು ಕಟ್ಟೋಣವೇ?',
        a: 'ಖಂಡಿತ! ಮೋಡಗಳ ಮೇಲೆ ತೇಲುವ ಪುಟ್ಟ ದ್ವೀಪವನ್ನು ಕಲ್ಪಿಸಿಕೋ, ಅಲ್ಲಿ ಪ್ರತಿ ಬಾಗಿಲೂ ಬೇರೆ ಋತುವಿಗೆ ದಾರಿ ತೋರಿಸುತ್ತದೆ. ಮೊದಲು ಯಾವುದನ್ನು ತೆರೆಯೋಣ?',
        soft: 'ನಿನ್ನ ಕಥೆ ಎಲ್ಲಿಗೆ ಬೇಕಾದರೂ ಸಾಗಬಹುದು.',
      },
      {
        q: 'ಸ್ವಲ್ಪ ಆಳವಾಗಿ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳೋಣವೇ?',
        a: 'ಖಂಡಿತ. ನಿಧಾನವಾಗಿ ಉಸಿರು ತೆಗೆದುಕೊಂಡು ಸುತ್ತಲಿನ ಶಾಂತಿಯನ್ನು ಅನುಭವಿಸು. ಈ ಕ್ಷಣದಲ್ಲಿ ಯಾವುದೇ ಅವಸರವಿಲ್ಲ.',
        soft: 'ಸ್ವಲ್ಪ ಮೌನ ಬೇಕಾ, ಅಥವಾ ಚಿಕ್ಕ ಮಾತುಕತೆಯಾ?',
      },
    ],
  },
};

export default function DemoPlayground({ compact = false }: { compact?: boolean }) {
  const [idx, setIdx] = useState(0);
  const [lang, setLang] = useState<LanguageCode>('EN');
  const [speaking, setSpeaking] = useState(false);
  const [audioSupported, setAudioSupported] = useState(false);

  const activeSet = LOCALIZED[lang] ?? LOCALIZED.EN;
  const choice = baseChoices[idx];
  const exchange = activeSet.exchanges[idx];

  useEffect(() => {
    setAudioSupported('speechSynthesis' in window);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    const onSetLanguage = (e: Event) => {
      const code = (e as CustomEvent<{ code?: LanguageCode }>).detail?.code;
      if (!code || !(code in LOCALIZED)) return;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setSpeaking(false);
      setLang(code);
    };
    window.addEventListener('playnex:set-language', onSetLanguage);
    return () => window.removeEventListener('playnex:set-language', onSetLanguage);
  }, []);

  const choose = (i: number) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setIdx(i);
  };

  const talk = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(exchange.a);
    u.lang = activeSet.bcp47;
    u.rate = 0.92;
    u.pitch = 1.03;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };

  return (
    <div className={`playground ${compact ? 'playground-compact' : ''}`}>
      <div className="playground-picker">
        <div className="playground-topline">
          <span className="signal-dot" /> A MOMENT WITH PLAYNEX <span>{activeSet.label.toUpperCase()}</span>
        </div>
        <h3>
          What would you
          <br />
          like to talk about?
        </h3>
        <p>Choose a moment. See how a thoughtful exchange could feel.</p>
        <div className="demo-options">
          {baseChoices.map((c, i) => (
            <button
              type="button"
              key={c.tone}
              className={idx === i ? 'selected' : ''}
              onClick={() => choose(i)}
              aria-pressed={idx === i}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              {c.label}
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>
      <div className="playground-response">
        <div className="conversation-heading">
          <div className="demo-avatar">✳</div>
          <div>
            <strong>PlayNex conversation</strong>
            <span>{activeSet.label} · ILLUSTRATIVE EXCHANGE</span>
          </div>
          <div className={`waveform ${speaking ? 'waveform-active' : ''}`}>
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <div className="message-mock you">
          <small>YOU</small>
          <p>{exchange.q}</p>
        </div>
        <div className="message-mock playnex" key={`${lang}-${idx}`}>
          <small>PLAYNEX / EXAMPLE RESPONSE</small>
          <p>{exchange.a}</p>
          <em>{exchange.soft}</em>
        </div>
        <div className="playground-bottom">
          <span>
            {choice.tone} / 0{idx + 1}
          </span>
          <button
            type="button"
            onClick={talk}
            disabled={!audioSupported}
            title={!audioSupported ? 'Audio examples are not supported by this browser' : undefined}
            aria-label={speaking ? 'Stop sample computer-generated voice' : 'Read sample response aloud'}
          >
            {speaking ? <Pause size={15} /> : <Volume size={17} />}{' '}
            {speaking ? 'Stop example' : 'Listen to example'}
          </button>
        </div>
      </div>
    </div>
  );
}
