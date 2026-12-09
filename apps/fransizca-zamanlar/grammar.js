const groups = { 1: "1. grup · -er", 2: "2. grup · -ir / -issons", 3: "3. grup ve yardımcı fiiller" };
const auxiliary = {
  avoir: { present: ["ai", "e"], imperfect: ["avais", "avɛ"], future: ["aurai", "oʁe"], conditional: ["aurais", "oʁɛ"], subj: ["aie", "ɛ"] },
  être: { present: ["suis", "sɥi"], imperfect: ["étais", "etɛ"], future: ["serai", "səʁe"], conditional: ["serais", "səʁɛ"], subj: ["sois", "swa"] }
};
const startsVowel = word => /^[aàâäeéèêëiîïoôöuùûüyœ]/iu.test(word);
const withSubject = ([word, ipa]) => startsVowel(word)
  ? ["j’" + word, "ʒ" + ipa]
  : ["je " + word, "ʒə " + ipa];
const suffix = ([word, ipa], written, spoken) => [word + written, ipa + spoken];
const combine = ([word, ipa], [tail, tailIpa]) => [word + " " + tail, ipa + " " + tailIpa];
const withQue = ([word, ipa]) => ["que " + word, "kə " + ipa];
const example = (form, translation) => ({ form, translation });
const imperfectEndings = "-ais, -ais, -ait, -ions, -iez, -aient";
const futureEndings = "-ai, -as, -a, -ons, -ez, -ont";

function lessonFor(verb, voice) {
  const { infinitive, nous, imperfect, future, present, participle, subj, imperative, presentParticiple, translation } = verb;
  const [trPresent, trImperfect, trFuture, trCondition, trPast, trPerfect, trVerbalNoun, trGerund, trImperative] = translation;
  const subjectNous = ["nous " + nous[0], (startsVowel(nous[0]) ? "nuz " : "nu ") + nous[1]];
  const compoundParticiple = verb.aux === "être" && voice === "f"
    ? suffix(participle, "e", "") : participle;
  const aux = auxiliary[verb.aux];
  const compound = tense => combine(withSubject(aux[tense]), compoundParticiple);
  const compoundFormula = tense => verb.aux + " (" + tense + ") + participe passé";
  const agreement = verb.aux === "être"
    ? "Participe passé özneyle uyum sağlar. Je için " + participle[0] + " veya " + participle[0] + "e yazılır. İkisi aynı okunur."
    : "";
  const futureSound = "Gösterilen telaffuzda -ai /e/, -ais /ɛ/. Bazı konuşurlar bu iki sesi birleştirir. /ə/ sesi de konuşma hızına göre düşebilir.";
  const subjPhrase = withSubject(subj);
  const subjCompound = compound("subj");
  const subjPastExample = ["Je suis content que tu " + (verb.aux === "être" ? "sois " : "aies ") + participle[0],
    "ʒə sɥi kɔ̃tɑ̃ kə ty " + (verb.aux === "être" ? "swa " : "ɛ ") + participle[1]];
  const trSecondPerfect = {
    "olmuş": "olmana", "sahip olmuş": "sahip olmana", "gitmiş": "gitmene", "yapmış": "yapmana",
    "gelmiş": "gelmene", "yapabilmiş": "yapabilmene", "istemiş": "istemene", "mecbur kalmış": "mecbur kalmana",
    "bilmiş": "bilmene", "almış": "almana", "söylemiş": "söylemene", "görmüş": "görmene", "koymuş": "koymana",
    "konuşmuş": "konuşmana", "sevmiş": "sevmene", "vermiş": "vermene", "çalışmış": "çalışmana",
    "aramış": "aramana", "yemiş": "yemene", "başlamış": "başlamana", "bitirmiş": "bitirmene",
    "seçmiş": "seçmene", "başarmış": "başarmana", "düşünmüş": "düşünmene", "büyümüş": "büyümene"
  }[trPerfect];

  return {
    nous: {
      title: "Nous biçimi", label: "Présent · nous", formula: "Fiilin présent çekiminde nous",
      use: "Imparfait gövdesini bulmak için önce bu çekimi yaz.",
      rule: verb.name === "être" ? "Nous sommes biçimi istisnadır. Imparfait için doğrudan ét- gövdesini kullan." : "Bu biçimdeki -ons sonunu kaldır. Kalan parça imparfait gövdesidir.",
      ...example(subjectNous, trPresent.replace(/([ui])m$/, "$1z"))
    },
    imStem: {
      title: "Imparfait gövdesi", formula: verb.name === "être" ? "être → ét-" : nous[0] + " − ons → " + imperfect[0] + "-",
      use: "Bu gövdeye kişi ekini getirerek imparfait kur.",
      rule: "Sırasıyla je, tu, il/elle, nous, vous, ils/elles için " + imperfectEndings + ".",
      ...example([imperfect[0] + "–", imperfect[1]], verb.meaning + " · imparfait gövdesi")
    },
    infinitive: {
      title: "Mastar", formula: "Fiilin sözlükteki biçimi",
      use: "Futur gövdesi aranırken mastardan başlanır.",
      rule: "Birçok fiilde mastar aynen kalır. -re ile biten düzenli örneklerde son e düşer. Düzensiz gövdeleri futur gövdesi kartında incele.",
      ...example(infinitive, verb.meaning)
    },
    futStem: {
      title: "Futur gövdesi", formula: infinitive[0] + " → " + future[0] + "-",
      use: "Futur simple ve conditionnel présent aynı gövdeyi paylaşır.",
      rule: "Futur simple için futur eklerini, conditionnel présent için imparfait eklerini getir.",
      ...example([future[0] + "–", future[1]], verb.meaning + " · futur gövdesi")
    },
    present: {
      title: "Présent", formula: verb.group === 1 ? "Kök + -e, -es, -e, -ons, -ez, -ent"
        : verb.group === 2 ? "Kök + -is, -is, -it, -issons, -issez, -issent" : "Fiile özgü présent çekimi",
      use: "Şu anki eylemler, alışkanlıklar ve genel durumlar.",
      rule: "Nous biçimi " + subjectNous[0] + ". Birleşik zamanda yardımcı fiili présent’da çekersen passé composé elde edersin.",
      ...example(withSubject(present), trPresent)
    },
    imperfect: {
      title: "Imparfait", formula: imperfect[0] + "- + -ais → " + withSubject(suffix(imperfect,"ais","ɛ"))[0],
      use: "Geçmiş alışkanlıkları, betimlemeleri ve sürmekte olan eylemleri anlatır.",
      rule: (verb.name === "être" ? "Être’nin gövdesi ét-. " : subjectNous[0] + " biçiminden -ons’u at. ") + "Kişi ekleri " + imperfectEndings + ".",
      ...example(withSubject(suffix(imperfect, "ais", "ɛ")), trImperfect)
    },
    future: {
      title: "Futur simple", formula: future[0] + "- + -ai → " + withSubject(suffix(future,"ai","e"))[0],
      use: "Gelecekteki olaylar, tahminler ve planlar.",
      rule: "Futur gövdesine şu kişi eklerini getir: " + futureEndings + ". " + futureSound,
      ...example(withSubject(suffix(future, "ai", "e")), trFuture)
    },
    conditional: {
      title: "Conditionnel présent", formula: future[0] + "- + -ais → " + withSubject(suffix(future,"ais","ɛ"))[0],
      use: "Varsayımlar, kibar istekler ve geçmişten bakıldığında gelecekte olan eylemler.",
      rule: "Futur simple’ın gövdesini ve imparfait’nin eklerini kullan: " + imperfectEndings + ". " + futureSound,
      ...example(withSubject(suffix(future, "ais", "ɛ")), trCondition)
    },
    pc: {
      title: "Passé composé", formula: compoundFormula("présent"),
      use: "Geçmişte gerçekleşen ve tamamlanmış bir eylemi anlatır.",
      rule: agreement || "Avoir’ı présent’da çek ve participe passé’yi ekle: " + participle[0] + ".",
      ...example(compound("present"), trPast)
    },
    pqp: {
      title: "Plus-que-parfait", formula: compoundFormula("imparfait"),
      use: "Geçmişteki bir referans noktasından önce olmuş bir eylemi anlatır.",
      rule: "Yardımcı fiilin imparfait biçimi " + withSubject(aux.imperfect)[0] + ". " + agreement,
      ...example(compound("imperfect"), trPerfect + (/[eöiü]/.test(trPerfect.at(-2)) ? "tim" : "tım"))
    },
    fa: {
      title: "Futur antérieur", formula: compoundFormula("futur simple"),
      use: "Gelecekteki bir referans noktasına kadar tamamlanmış olacak eylemi anlatır.",
      rule: "Yardımcı fiilin futur simple biçimi " + withSubject(aux.future)[0] + ". " + agreement,
      ...example(compound("future"), trPerfect + " olacağım")
    },
    cp: {
      title: "Conditionnel passé", formula: compoundFormula("conditionnel présent"),
      use: "Geçmişte belirli bir koşul gerçekleşseydi ne olacağını anlatabilir.",
      rule: "Yardımcı fiilin conditionnel présent biçimi " + withSubject(aux.conditional)[0] + ". " + agreement,
      ...example(compound("conditional"), trPerfect + " olurdum")
    },
    subj: {
      title: "Subjonctif présent", formula: "que + subjonctif",
      use: "Gereklilik, istek, kuşku veya duygu bildiren bazı yapılardan sonra kullanılır.",
      rule: "Çoğu fiilde je, tu, il/elle, ils/elles için ils biçiminin -ent’siz gövdesi kullanılır. Nous ve vous için genellikle nous gövdesi kullanılır. Ekler -e, -es, -e, -ions, -iez, -ent. Être, avoir, faire, pouvoir gibi fiillerin özel biçimleri vardır.",
      ...example(withQue(subjPhrase), trVerbalNoun + " · yan cümle"),
      contextual: example(["Il faut " + withQue(subjPhrase)[0], "il fo " + withQue(subjPhrase)[1]], trVerbalNoun + " gerekiyor.")
    },
    subjPast: {
      title: "Subjonctif passé", formula: compoundFormula("subjonctif présent"),
      use: "Subjonctif gerektiren bir yan cümlede tamamlanmış eylem.",
      rule: "Yardımcı fiil subjonctif présent’da çekilir. " + agreement,
      ...example(withQue(subjCompound), trPerfect + " olmam · yan cümle"),
      contextual: example(subjPastExample, trSecondPerfect + " sevindim.")
    },
    imperative: {
      title: "Impératif", formula: "Tu, nous veya vous biçimi · özne yazılmaz",
      use: "Emir, tavsiye ve talimat.",
      rule: "1. grup fiillerinde tu biçimi genellikle -s almaz. Aller için va, avoir için aie, être için sois, savoir için sache kullanılır. Pouvoir’nun güncel standart emir biçimi yoktur.",
      ...example(imperative[0] ? imperative : null, trImperative || (verb.name === "vouloir" ? "iste · resmî kullanım" : ""))
    },
    gerund: {
      title: "Gérondif", formula: "en + participe présent",
      use: "Genellikle aynı öznenin eşzamanlı eylemini, yöntemi ya da koşulu anlatır.",
      rule: "Participe présent genellikle nous biçiminde -ons yerine -ant getirilerek yapılır. İstisnalar arasında étant, ayant ve sachant var.",
      ...example(["en " + presentParticiple[0], "ɑ̃" + (startsVowel(presentParticiple[0]) ? "n " : " ") + presentParticiple[1]], trGerund)
    },
    near: {
      title: "Futur proche", formula: "aller (présent) + mastar",
      use: "Yakın gelecek veya yapılması planlanmış bir eylem.",
      rule: "Özneye göre aller çekilir. Seçtiğin fiil mastar olarak kalır.",
      ...example(combine(["je vais", "ʒə vɛ"], infinitive), "birazdan " + trFuture)
    },
    recent: {
      title: "Passé récent", formula: "venir (présent) + de + mastar",
      use: "Az önce gerçekleşmiş bir eylem.",
      rule: "Özneye göre venir çekilir. Mastar ünlüyle başlıyorsa de → d’.",
      ...example(startsVowel(infinitive[0])
        ? ["je viens d’" + infinitive[0], "ʒə vjɛ̃ d" + infinitive[1]]
        : combine(["je viens de", "ʒə vjɛ̃ də"], infinitive), "az önce " + trPast)
    }
  };
}
