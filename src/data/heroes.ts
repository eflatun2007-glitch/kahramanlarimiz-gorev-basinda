export type HeroId =
  | 'hasan-tahsin'
  | 'yoruk-ali-efe'
  | 'asker-saime'
  | 'serife-baci'
  | 'tayyar-rahmiye'
  | 'sutcu-imam'
  | 'sahin-bey'
  | 'ali-saip-bey';

export interface HeroData {
  id: HeroId;
  name: string;
  cityLabel: string;
  shortCity: string;
  region: 'Batı Cephesi' | 'İstiklâl Yolu' | 'Güney Cephesi';
  clue: string;
  fact: string;
  wrongHint: string;
  accentColor: string;
  tintBg: string;
  // Geographic anchor pin on viewBox 0 0 1000 470
  pinX: number;
  pinY: number;
  // Spacious non-overlapping drop target circle center
  targetX: number;
  targetY: number;
  // Label placement relative to drop circle
  labelPos: 'top' | 'bottom' | 'left' | 'right';
}

export const HEROES: HeroData[] = [
  {
    id: 'hasan-tahsin',
    name: 'Hasan Tahsin',
    cityLabel: 'İzmir',
    shortCity: 'İzmir',
    region: 'Batı Cephesi',
    clue: 'Mesleği gazeteciliktir. Yunanlılara karşı ilk kurşunu attı.',
    fact: "Tebrikler! Hasan Tahsin, İzmir'i işgal etmek isteyen Yunanlara karşı ilk kurşunu atarak direniş azmimizi güçlendirdi.",
    wrongHint: "Ben Yunanlılara karşı Batı'da, Ege kıyısında mücadele ettim! Batı'daki şehirlere tekrar bak.",
    accentColor: '#B91C1C',
    tintBg: '#FEF2F2',
    pinX: 130,
    pinY: 274,
    targetX: 74,
    targetY: 248,
    labelPos: 'top',
  },
  {
    id: 'yoruk-ali-efe',
    name: 'Yörük Ali Efe',
    cityLabel: 'Aydın',
    shortCity: 'Aydın',
    region: 'Batı Cephesi',
    clue: 'İlk Kuvayımilliye teşkilatını kurarak silahlı mücadeleyi başlattı.',
    fact: "Harika! Yörük Ali Efe, Aydın'da Yunanlılara ilk kurşunu attı ve kırmızı şeritli İstiklâl Madalyası ile ödüllendirildi.",
    wrongHint: "Ben Yunanlılara karşı Batı'da, İzmir'in hemen güneyindeki Ege ilimizde mücadele ettim!",
    accentColor: '#B45309',
    tintBg: '#FFFBEB',
    pinX: 162,
    pinY: 308,
    targetX: 108,
    targetY: 368,
    labelPos: 'bottom',
  },
  {
    id: 'asker-saime',
    name: 'Asker Saime',
    cityLabel: 'Batı Cephesi (Ege)',
    shortCity: 'Batı Cephesi',
    region: 'Batı Cephesi',
    clue: 'Cephe gerisinde ve haber alma işlerinde büyük hizmetlerde bulundu.',
    fact: "Doğru! Asker Saime, Ege'de Yunanlılara karşı Batı Cephesi'nde görev yaptı ve İstiklâl Madalyası kazandı.",
    wrongHint: "Ben Yunanlılara karşı Ege'nin iç kesiminde, cephe gerisi görevindeydim! Batı'daki iç noktaya bak.",
    accentColor: '#0F766E',
    tintBg: '#F0FDFA',
    pinX: 241,
    pinY: 246,
    targetX: 266,
    targetY: 218,
    labelPos: 'top',
  },
  {
    id: 'serife-baci',
    name: 'Şerife Bacı',
    cityLabel: 'Kastamonu - İnebolu',
    shortCity: 'Kastamonu - İnebolu',
    region: 'İstiklâl Yolu',
    clue: 'İstiklâl Yolu üzerinden 9 aylık bebeğiyle birlikte kağnısıyla cephane taşıdı.',
    fact: 'Çok güzel! Şerife Bacı, Kastamonu-İnebolu arasında zorlu kış şartlarında askerlerimize cephane taşıdı.',
    wrongHint: 'Ben Karadeniz kıyısından cephane taşıyordum! Kuzeydeki şehrimize tekrar bak.',
    accentColor: '#1D4ED8',
    tintBg: '#EFF6FF',
    pinX: 430,
    pinY: 68,
    targetX: 430,
    targetY: 112,
    labelPos: 'bottom',
  },
  {
    id: 'tayyar-rahmiye',
    name: 'Tayyar Rahmiye',
    cityLabel: 'Osmaniye',
    shortCity: 'Osmaniye',
    region: 'Güney Cephesi',
    clue: "Gönüllü katıldı; atılganlığından dolayı 'Tayyar (Uçan)' unvanını aldı.",
    fact: "Süper! Rahmiye Hanım, Osmaniye'de Fransızlara karşı kahramanca mücadele etti.",
    wrongHint: 'Ben Fransızlara karşı güney illerimizden Doğu Akdeniz tarafında savaştım! Güneye tekrar bak.',
    accentColor: '#9D174D',
    tintBg: '#FDF2F8',
    pinX: 542,
    pinY: 353,
    targetX: 492,
    targetY: 404,
    labelPos: 'bottom',
  },
  {
    id: 'sutcu-imam',
    name: 'Sütçü İmam',
    cityLabel: 'Maraş',
    shortCity: 'Maraş',
    region: 'Güney Cephesi',
    clue: 'Düşmana ilk kurşunu atıp köy köy dolaşarak direniş çağrısı yaptı.',
    fact: "Harikasın! Sütçü İmam, Maraş'ta Fransızlara karşı ilk kurşunu atarak kurtuluş mücadelesini başlattı.",
    wrongHint: "Ben Fransızlara karşı güneyde, Osmaniye'nin kuzeydoğusundaki şehrimizde savaştım!",
    accentColor: '#4338CA',
    tintBg: '#EEF2FF',
    pinX: 573,
    pinY: 323,
    targetX: 574,
    targetY: 256,
    labelPos: 'top',
  },
  {
    id: 'sahin-bey',
    name: 'Şahin Bey',
    cityLabel: 'Antep',
    shortCity: 'Antep',
    region: 'Güney Cephesi',
    clue: 'Kilis-Antep kara yoluna savunma hattı kurup düşman desteğini engelledi.',
    fact: "Bravo! Şahin Bey, Fransızların Antep'teki kuvvetlerine destek göndermesini engellemek için kahramanca savaştı.",
    wrongHint: "Ben Fransızlara karşı güney illerimizden birinde, Maraş'ın güneyinde savunma hattı kurdum!",
    accentColor: '#C2410C',
    tintBg: '#FFF7ED',
    pinX: 593,
    pinY: 353,
    targetX: 604,
    targetY: 406,
    labelPos: 'bottom',
  },
  {
    id: 'ali-saip-bey',
    name: 'Ali Saip Bey',
    cityLabel: 'Urfa',
    shortCity: 'Urfa',
    region: 'Güney Cephesi',
    clue: 'Bölge halkıyla birlikte şehrinin Fransız işgalinden kurtarılmasında direnişi yönetti.',
    fact: "Tebrikler! Ali Saip Bey, Urfalılarla birlikte Urfa'yı Fransız işgalinden kurtarmak için direnişi yönetti.",
    wrongHint: "Ben Fransızlara karşı güneydeki doğu illerimizden birinde direnişi yönettim! Antep'in doğusuna bak.",
    accentColor: '#15803D',
    tintBg: '#F0FDF4',
    pinX: 657,
    pinY: 348,
    targetX: 724,
    targetY: 382,
    labelPos: 'bottom',
  },
];

// Card deck order shuffled mildly so cards aren't in strict west-to-east reading order
export const CARD_DISPLAY_ORDER: HeroId[] = [
  'sutcu-imam',
  'hasan-tahsin',
  'serife-baci',
  'ali-saip-bey',
  'yoruk-ali-efe',
  'sahin-bey',
  'asker-saime',
  'tayyar-rahmiye',
];
