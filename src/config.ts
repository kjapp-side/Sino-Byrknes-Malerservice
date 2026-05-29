export type ServiceKey =
  | "renovation"
  | "pipe"
  | "hammer"
  | "brush"
  | "trowel"
  | "bath";

export type WhyKey = "badge" | "star" | "handshake" | "broom";

export type ServiceItem = {
  title: string;
  description: string;
  icon: ServiceKey;
};

export type WhyPoint = {
  title: string;
  description: string;
  icon: WhyKey;
};

export type HourRow = { day: string; time: string };

export type Review = {
  name: string;
  location: string;
  text: string;
  rating: number;
  source?: string;
};

export const CONFIG = {
  businessName: "Sino Byrknes Malerservice",
  shortName: "Sino Byrknes",
  tagline: "Profesjonell maler i Bergen og omegn",
  owner: "Ahmad",
  phone: "46 16 38 17",
  email: "kaspeyr50@gmail.com",
  address: "Røsvika 3, 5914 Isdalstø",
  town: "Isdalstø",
  region: "Nordhordland",
  serviceArea: "Bergen og omegn",
  foundedYear: 2020,

  ratings: {
    google: { score: 5.0, count: 11 },
  },

  seo: {
    title:
      "Sino Byrknes Malerservice | Profesjonell maler i {town} og Bergen",
    description:
      "Profesjonell malerservice i {town} og Bergen. Innvendig og utvendig maling, tapetsering og overflatebehandling. 5,0 stjerner på Google.",
    businessType: "Painter",
    postalCode: "5914",
    locale: "nb_NO",
    siteUrl: "",
    ogImage: "",
    keywords:
      "maler Isdalstø, maler Bergen, malerservice Nordhordland, innvendig maling Bergen, utvendig maling, tapetsering Bergen, maler Åsane",
  },

  hero: {
    eyebrow: "Profesjonell maler i {town} og Bergen",
    headline: "Malerarbeid du kan stole på",
    subtitle: "Rene linjer, varige resultater.",
    description:
      "Vi tar oss av alt fra innvendig oppussing til utvendig vedlikehold. Du får et pent og holdbart resultat, levert til avtalt tid.",
    primaryCtaLabel: "Få gratis pristilbud",
    secondaryCtaLabel: "Ring oss nå",
  },

  services: {
    eyebrow: "Tjenester",
    heading: "Alt innen malerarbeid",
    description:
      "Enten du skal pusse opp stua, male huset utvendig eller trenger hjelp med tapetsering, vi leverer kvalitet fra start til slutt.",
    items: [
      {
        title: "Innvendig maling",
        description:
          "Vegger, tak og listverk. Vi sørger for jevnt resultat med riktig forarbeid og kvalitetsmaling.",
        icon: "brush",
      },
      {
        title: "Utvendig maling",
        description:
          "Husfasader, garasjer og terrasser. Grundig forarbeid og værbestandig maling som varer.",
        icon: "renovation",
      },
      {
        title: "Tapetsering",
        description:
          "Profesjonell tapetsering med presist arbeid. Vi hjelper gjerne med valg av tapet og mønster.",
        icon: "trowel",
      },
      {
        title: "Våtromsmaling",
        description:
          "Spesialmaling for bad og våtrom. Fuktbestandige produkter og fagmessig utførelse.",
        icon: "bath",
      },
      {
        title: "Sparkling og underarbeid",
        description:
          "Grundig sparkling, sliping og grunnarbeid for et perfekt sluttresultat. Vi tar oss tid til detaljene.",
        icon: "hammer",
      },
      {
        title: "Beising og lakkering",
        description:
          "Treflater, panel og møbler. Vi beiser, lakkerer og oljer for et naturlig og holdbart resultat.",
        icon: "pipe",
      },
    ] as ServiceItem[],
  },

  whyUs: {
    eyebrow: "Hvorfor velge oss",
    heading: "Kvalitet, punktlighet og rene resultater",
    points: [
      {
        title: "5,0 på Google",
        description:
          "11 fornøyde kunder har gitt oss toppscore. Vi er stolte av tilliten og jobber hardt for å beholde den.",
        icon: "star",
      },
      {
        title: "Ryddig og punktlig",
        description:
          "Vi kommer når vi har avtalt, dekker til møbler og gulv, og rydder etter oss når jobben er ferdig.",
        icon: "broom",
      },
      {
        title: "Grundig forarbeid",
        description:
          "Et godt malerresultat starter med riktig underarbeid. Vi kutter ingen hjørner.",
        icon: "handshake",
      },
      {
        title: "Lokalkjent",
        description:
          "Vi kjenner forholdene i Bergen og omegn, og vet hva som trengs for å tåle vestlandsværet.",
        icon: "badge",
      },
    ] as WhyPoint[],
  },

  reviews: {
    eyebrow: "Omtaler",
    heading: "Hva kundene sier",
    description:
      "Vi er stolte av tilbakemeldingene vi får fra kundene våre.",
    items: [
      {
        name: "Njål Hansen",
        location: "2 år siden",
        text: "Jeg har brukt selskapet til utvendig maling av et hus og innvendig maling av noen rom. Jeg har vært godt fornøyd med resultatet, kommunikasjonen og prisen. Jeg anbefaler Sino på det varmeste.",
        rating: 5,
        source: "Google",
      },
      {
        name: "Tom Skaar",
        location: "8 måneder siden",
        text: "Punktlig, nøyaktig og veldig hyggelige folk. Anbefales 100%",
        rating: 5,
        source: "Google",
      },
      {
        name: "Heidi S S",
        location: "2 år siden",
        text: "Pålitelig, ryddig og nøye i utførelse av arbeidet sitt. Anbefales på det sterkeste!",
        rating: 5,
        source: "Google",
      },
    ] as Review[],
  },

  hours: [
    { day: "Mandag – Fredag", time: "07:00 – 17:00" },
    { day: "Lørdag", time: "Etter avtale" },
    { day: "Søndag", time: "Stengt" },
  ] as HourRow[],

  contact: {
    eyebrow: "Kontakt",
    heading: "Ta kontakt for et uforpliktende tilbud",
    description:
      "Ring eller send oss en melding. Vi gir deg gjerne et pristilbud basert på jobben som skal gjøres.",
  },

  nav: [
    { href: "#tjenester", label: "Tjenester" },
    { href: "#hvorfor-oss", label: "Hvorfor oss" },
    { href: "#omtaler", label: "Omtaler" },
    { href: "#kontakt", label: "Kontakt" },
  ],
} as const;

export type AppConfig = typeof CONFIG;

export function fillTemplate(s: string): string {
  const y = new Date().getFullYear();
  return s
    .replace(/\{businessName\}/g, CONFIG.businessName)
    .replace(/\{shortName\}/g, CONFIG.shortName)
    .replace(/\{tagline\}/g, CONFIG.tagline)
    .replace(/\{phone\}/g, CONFIG.phone)
    .replace(/\{email\}/g, CONFIG.email)
    .replace(/\{address\}/g, CONFIG.address)
    .replace(/\{town\}/g, CONFIG.town)
    .replace(/\{region\}/g, CONFIG.region)
    .replace(/\{serviceArea\}/g, CONFIG.serviceArea)
    .replace(/\{year\}/g, String(CONFIG.foundedYear))
    .replace(/\{currentYear\}/g, String(y))
    .replace(/\{years\}/g, String(y - CONFIG.foundedYear));
}
