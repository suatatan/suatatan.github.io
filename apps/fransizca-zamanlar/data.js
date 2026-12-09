// Each entry records one common meaning. Turkish forms follow that meaning.
const regular = [
  ["parler","konuşmak","paʁl","konuşuyorum|konuşuyordum|konuşacağım|konuşurdum|konuştum|konuşmuş|konuşmam|konuşarak|konuş"],
  ["aimer","sevmek","ɛm","seviyorum|seviyordum|seveceğim|severdim|sevdim|sevmiş|sevmem|severek|sev"],
  ["donner","vermek","dɔn","veriyorum|veriyordum|vereceğim|verirdim|verdim|vermiş|vermem|vererek|ver"],
  ["travailler","çalışmak","tʁavaj","çalışıyorum|çalışıyordum|çalışacağım|çalışırdım|çalıştım|çalışmış|çalışmam|çalışarak|çalış"],
  ["chercher","aramak","ʃɛʁʃ","arıyorum|arıyordum|arayacağım|arardım|aradım|aramış|aramam|arayarak|ara"],
  ["manger","yemek","mɑ̃ʒ","yiyorum|yiyordum|yiyeceğim|yerdim|yedim|yemiş|yemem|yiyerek|ye"],
  ["commencer","başlamak","kɔmɑ̃s","başlıyorum|başlıyordum|başlayacağım|başlardım|başladım|başlamış|başlamam|başlayarak|başla"],
  ["finir","bitirmek","fini","bitiriyorum|bitiriyordum|bitireceğim|bitirirdim|bitirdim|bitirmiş|bitirmem|bitirerek|bitir"],
  ["choisir","seçmek","ʃwazi","seçiyorum|seçiyordum|seçeceğim|seçerdim|seçtim|seçmiş|seçmem|seçerek|seç"],
  ["réussir","başarmak","ʁeysi","başarıyorum|başarıyordum|başaracağım|başarırdım|başardım|başarmış|başarmam|başararak|başar"],
  ["réfléchir","düşünmek","ʁefleʃi","düşünüyorum|düşünüyordum|düşüneceğim|düşünürdüm|düşündüm|düşünmüş|düşünmem|düşünerek|düşün"],
  ["grandir","büyümek","ɡʁɑ̃di","büyüyorum|büyüyordum|büyüyeceğim|büyürdüm|büyüdüm|büyümüş|büyümem|büyüyerek|büyü"]
];

const irregular = [
  // Infinitive, meaning, infinitive IPA, Turkish forms, eight French forms with IPA, note.
  ["être","olmak","ɛtʁ","oluyorum|oluyordum|olacağım|olurdum|oldum|olmuş|olmam|olarak|ol",
    "suis/sɥi|sommes/sɔm|ét/et|ser/səʁ|été/ete|sois/swa|étant/etɑ̃|sois/swa",
    "Imparfait gövdesi ét-, nous sommes biçiminden gelmez. Futur gövdesi ser-, subjonctif biçimi que je sois."],
  ["avoir","sahip olmak","avwaʁ","sahibim|sahiptim|sahip olacağım|sahip olurdum|sahip oldum|sahip olmuş|sahip olmam|sahip olarak|sahip ol",
    "ai/e|avons/avɔ̃|av/av|aur/oʁ|eu/y|aie/ɛ|ayant/ɛjɑ̃|aie/ɛ",
    "Futur gövdesi aur-. Subjonctif que j’aie, participe passé eu /y/."],
  ["aller","gitmek","ale","gidiyorum|gidiyordum|gideceğim|giderdim|gittim|gitmiş|gitmem|giderek|git",
    "vais/vɛ|allons/alɔ̃|all/al|ir/iʁ|allé/ale|aille/aj|allant/alɑ̃|va/va",
    "-er ile biter ve 3. gruptadır. Futur gövdesi ir-. Birleşik zamanlarda être kullanılır.",true],
  ["faire","yapmak","fɛʁ","yapıyorum|yapıyordum|yapacağım|yapardım|yaptım|yapmış|yapmam|yaparak|yap",
    "fais/fɛ|faisons/fəzɔ̃|fais/fəz|fer/fəʁ|fait/fɛ|fasse/fas|faisant/fəzɑ̃|fais/fɛ",
    "Je faisais /ʒə fəzɛ/ ve je ferais /ʒə fəʁɛ/ arasındaki fark /z/ ile /ʁ/."],
  ["venir","gelmek","vəniʁ","geliyorum|geliyordum|geleceğim|gelirdim|geldim|gelmiş|gelmem|gelerek|gel",
    "viens/vjɛ̃|venons/vənɔ̃|ven/vən|viendr/vjɛ̃dʁ|venu/vəny|vienne/vjɛn|venant/vənɑ̃|viens/vjɛ̃",
    "Futur gövdesi viendr-. Nous venons biçimi, -ir sonuna rağmen 2. gruptaki -issons kalıbını izlemez.",true],
  ["pouvoir","yapabilmek","puvwaʁ","yapabiliyorum|yapabiliyordum|yapabileceğim|yapabilirdim|yapabildim|yapabilmiş|yapabilmem|yapabilerek|",
    "peux/pø|pouvons/puvɔ̃|pouv/puv|pourr/puʁ|pu/py|puisse/pɥis|pouvant/puvɑ̃|/",
    "Futur gövdesi pourr-, subjonctif biçimi que je puisse. Güncel standart kullanımda impératif biçimi yok."],
  ["vouloir","istemek","vulwaʁ","istiyorum|istiyordum|isteyeceğim|isterdim|istedim|istemiş|istemem|isteyerek|",
    "veux/vø|voulons/vulɔ̃|voul/vul|voudr/vudʁ|voulu/vuly|veuille/vœj|voulant/vulɑ̃|veuille/vœj",
    "Futur gövdesi voudr-. Veuille resmî bir biçimdir. Kibar rica için veuillez daha yaygındır."],
  ["devoir","mecbur olmak","dəvwaʁ","mecburum|mecburdum|mecbur olacağım|mecbur kalırdım|mecbur kaldım|mecbur kalmış|mecbur olmam|mecbur kalarak|mecbur ol",
    "dois/dwa|devons/dəvɔ̃|dev/dəv|devr/dəvʁ|dû/dy|doive/dwav|devant/dəvɑ̃|dois/dwa",
    "Futur gövdesi devr-. Dû biçiminde şapka vardır. Emir biçimi dois çok seyrek kullanılır."],
  ["savoir","bilmek","savwaʁ","biliyorum|biliyordum|bileceğim|bilirdim|bildim|bilmiş|bilmem|bilerek|bil",
    "sais/sɛ|savons/savɔ̃|sav/sav|saur/soʁ|su/sy|sache/saʃ|sachant/saʃɑ̃|sache/saʃ",
    "Futur gövdesi saur-. Subjonctif que je sache, impératif sache, participe présent sachant."],
  ["prendre","almak","pʁɑ̃dʁ","alıyorum|alıyordum|alacağım|alırdım|aldım|almış|almam|alarak|al",
    "prends/pʁɑ̃|prenons/pʁənɔ̃|pren/pʁən|prendr/pʁɑ̃dʁ|pris/pʁi|prenne/pʁɛn|prenant/pʁənɑ̃|prends/pʁɑ̃",
    "Futur gövdesi prendr- ve participe passé pris. Subjonctif que je prenne."],
  ["dire","söylemek","diʁ","söylüyorum|söylüyordum|söyleyeceğim|söylerdim|söyledim|söylemiş|söylemem|söyleyerek|söyle",
    "dis/di|disons/dizɔ̃|dis/diz|dir/diʁ|dit/di|dise/diz|disant/dizɑ̃|dis/di",
    "Présent’ta vous dites, nous disons. Participe passé dit. Vous için impératif biçimi dites."],
  ["voir","görmek","vwaʁ","görüyorum|görüyordum|göreceğim|görürdüm|gördüm|görmüş|görmem|görerek|gör",
    "vois/vwa|voyons/vwajɔ̃|voy/vwaj|verr/vɛʁ|vu/vy|voie/vwa|voyant/vwajɑ̃|vois/vwa",
    "Futur gövdesi verr-. Imparfait je voyais, participe passé vu."],
  ["mettre","koymak","mɛtʁ","koyuyorum|koyuyordum|koyacağım|koyardım|koydum|koymuş|koymam|koyarak|koy",
    "mets/mɛ|mettons/mɛtɔ̃|mett/mɛt|mettr/mɛtʁ|mis/mi|mette/mɛt|mettant/mɛtɑ̃|mets/mɛ",
    "Mastarın son e’si düşer: mettr-. Participe passé mis."]
];

function regularVerb([name, meaning, sound, translation]) {
  const firstGroup = name.endsWith("er");
  const base = name.slice(0, -2);
  const nousStem = { manger: "mange", commencer: "commenç" }[name] || base;
  const subj = firstGroup ? [base + "e", sound] : [base + "isse", sound + "s"];
  return {
    name, meaning, translation: translation.split("|"),
    group: firstGroup ? 1 : 2, aux: "avoir",
    infinitive: [name, firstGroup ? sound + "e" : sound + "ʁ"],
    present: firstGroup ? subj : [base + "is", sound],
    nous: firstGroup ? [nousStem + "ons", sound + "ɔ̃"] : [base + "issons", sound + "sɔ̃"],
    imperfect: firstGroup ? [nousStem, sound] : [base + "iss", sound + "s"],
    future: [name, firstGroup ? sound + "əʁ" : sound + "ʁ"],
    participle: firstGroup ? [base + "é", sound + "e"] : [base + "i", sound],
    subj,
    presentParticiple: firstGroup ? [nousStem + "ant", sound + "ɑ̃"] : [base + "issant", sound + "sɑ̃"],
    imperative: firstGroup ? subj : [base + "is", sound],
    note: {
      manger: "Nous mangeons ve je mangeais biçimlerinde e, g’nin /ʒ/ sesini korur. Nous mangions yazılır.",
      commencer: "Nous commençons ve je commençais biçimlerinde ç, /s/ sesini korur. Nous commencions yazılır."
    }[name] || (firstGroup
      ? "1. grup. Mastar -er ile biter. Participe passé genellikle -é ile biter."
      : "2. grup. Mastar -ir, présent’ta nous biçimi -issons, participe présent ise -issant ile biter.")
  };
}

const verbs = [
  ...regular.map(regularVerb),
  ...irregular.map(([name, meaning, ipa, translation, forms, note, usesEtre]) => {
    const [present, nous, imperfect, future, participle, subj, presentParticiple, imperative] =
      forms.split("|").map(form => form.split("/"));
    return {
      name, meaning, infinitive: [name, ipa], translation: translation.split("|"), group: 3,
      present, nous, imperfect, future, participle, subj, presentParticiple, imperative,
      note, aux: usesEtre ? "être" : "avoir"
    };
  })
];
