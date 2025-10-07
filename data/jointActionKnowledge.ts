/**
 * Joint Action Analytics® Framework
 * Baseret på forskning og praksis fra Joint Action
 * Kilde: "Ledelse på tværs med sammenhængende velfærdsløsninger"
 */

export const jointActionFramework = {
  title: "Organisatorisk Sammenhængskraft",
  description: `Organisatorisk sammenhængskraft er en kombination af relationel kapacitet,
psykologisk tryghed og relationel ledelse. Dette framework hjælper organisationer med at
skabe bedre sammenhæng i komplekse tværgående opgaver.`,

  dimensions: {
    relationelKapacitet: {
      title: "Relationel Kapacitet",
      definition: `Evnen til at skabe effektive samarbejdsrelationer omkring komplekse og
dynamiske tværfaglige og tværorganisatoriske opgaver, når og hvor behovet opstår.`,
      baseTheory: "Relationel Koordinering (Jody Hoffer Gittell)",
      subDimensions: {
        faellesMaal: {
          title: "Fælles Mål",
          description: `I hvor høj grad medarbejdere har en fælles forståelse af
organisationens mål og kan se, hvordan deres arbejde bidrager til det fælles formål.`,
          keyQuestions: [
            "Har vi en fælles forståelse af, hvad vi skal opnå sammen?",
            "Kan alle se, hvordan deres arbejde bidrager til helheden?",
          ],
        },
        faellesViden: {
          title: "Fælles Viden",
          description: `I hvor høj grad medarbejdere har kendskab til hinandens arbejde,
kompetencer og udfordringer. Dette reducerer 'redundans' og skaber bedre koordination.`,
          keyQuestions: [
            "Kender vi hinandens arbejdsområder og kompetencer?",
            "Deler vi relevant viden på tværs af faggrupper?",
          ],
        },
        gensdigRespekt: {
          title: "Gensidig Respekt",
          description: `I hvor høj grad medarbejdere respekterer hinandens faglige bidrag,
perspektiver og værdien af forskellige tilgange.`,
          keyQuestions: [
            "Værdsætter vi forskellige faglige perspektiver?",
            "Anerkender vi hinandens kompetencer og bidrag?",
          ],
        },
        problemloesendeKommunikation: {
          title: "Problemløsende Kommunikation",
          description: `Evnen til at kommunikere om udfordringer på en måde, der
fokuserer på løsninger snarere end blame. Dialog frem for monolog.`,
          keyQuestions: [
            "Taler vi åbent om problemer uden at pege fingre?",
            "Fokuserer vi på løsninger frem for skyld?",
          ],
        },
        hyppigKommunikation: {
          title: "Hyppig Kommunikation",
          description: `Hvor ofte der sker kommunikation mellem relevante parter.
Hyppig kommunikation sikrer, at alle er opdaterede.`,
          keyQuestions: [
            "Kommunikerer vi ofte nok til at holde alle opdaterede?",
            "Har vi både formelle og uformelle kommunikationskanaler?",
          ],
        },
        rettidigKommunikation: {
          title: "Rettidig Kommunikation",
          description: `Kommunikation der sker på det rette tidspunkt - hverken for
sent eller for tidligt. Proaktiv frem for reaktiv kommunikation.`,
          keyQuestions: [
            "Når information frem når den er relevant?",
            "Er vi proaktive i vores kommunikation?",
          ],
        },
        praecisKommunikation: {
          title: "Præcis Kommunikation",
          description: `Hvor præcis og relevant kommunikationen er. Undgår misforståelser
og sikrer at budskabet forstås som tiltænkt.`,
          keyQuestions: [
            "Er vores kommunikation klar og forståelig?",
            "Minimerer vi risikoen for misforståelser?",
          ],
        },
      },
    },

    psykologiskTryghed: {
      title: "Psykologisk Tryghed",
      definition: `Psykologisk tryghed handler om, hvorvidt medarbejdere føler sig trygge
ved at tage interpersonelle risici - at stille spørgsmål, indrømme fejl, være uenige og
dele nye ideer uden frygt for negative konsekvenser.`,
      baseTheory: "Amy Edmondson's forskning om psykologisk tryghed",
      importance: `Psykologisk tryghed er fundamental for læring, innovation og effektivt
samarbejde, især i komplekse og dynamiske miljøer.`,
      subDimensions: {
        tryghedVedAtTaleAabent: {
          title: "Tryghed ved at tale åbent",
          description: "Medarbejdere føler sig trygge ved at dele deres ærlige tanker og bekymringer.",
        },
        tryghedVedAtStilleSpoergsmaal: {
          title: "Tryghed ved at stille spørgsmål",
          description: "Der findes ingen 'dumme spørgsmål' - nysgerrighed fejres.",
        },
        tryghedVedAtLaveFejl: {
          title: "Tryghed ved at lave fejl",
          description: "Fejl ses som læringsmuligheder, ikke noget der skal skjules eller straffes.",
        },
        tryghedVedAtVaereUenig: {
          title: "Tryghed ved at være uenig",
          description: "Konstruktiv uenighed værdsættes som en kilde til bedre beslutninger.",
        },
        tryghedVedAtDeleIdeer: {
          title: "Tryghed ved at dele ideer",
          description: "Nye og anderledes ideer modtages positivt, også de 'vilde'.",
        },
      },
    },

    relationelLedelse: {
      title: "Relationel Ledelse",
      definition: `Relationel ledelse handler om, hvordan ledere faciliterer samarbejde på
tværs, skaber sammenhængskraft og myndiggør medarbejdere til at træffe gode faglige
beslutninger i komplekse situationer.`,
      keyPrinciple: `Ledere skal facilitere delt viden og fælles dømmekraft - ikke kun styre
gennem mål og processer.`,
      subDimensions: {
        lederensStotte: {
          title: "Lederens Støtte",
          description: "Ledere giver konkret støtte til medarbejdere i deres faglige arbejde.",
        },
        lederensAabenhed: {
          title: "Lederens Åbenhed",
          description: "Ledere deler både succeser og udfordringer transparent.",
        },
        lederensFaciliteringAfSamarbejde: {
          title: "Facilitering af Samarbejde",
          description: "Ledere skaber aktivt forbindelser på tværs og fjerner barrierer.",
        },
        lederensTillid: {
          title: "Tillid til Lederen",
          description: "Ledere holder hvad de lover og er konsistente i deres handlinger.",
        },
        lederensEvneTilAtSkabeFaellesskab: {
          title: "Evne til at Skabe Fællesskab",
          description: "Ledere skaber ritualer, traditioner og fælles identitet.",
        },
      },
    },
  },

  effectsOfHighRelationalCapacity: {
    title: "Effekter af Høj Relationel Kapacitet",
    effects: [
      {
        category: "Effektivitet",
        description: "Mere effektiv kommunikation, kortere sagsbehandling og tidligere indsatser",
      },
      {
        category: "Faglig Kvalitet",
        description: "Bedre brug af den enkelte fagpersons og faggruppes viden",
      },
      {
        category: "Læring og Innovation",
        description: "Bedre læringsmiljø og udvikling af nye løsninger",
      },
      {
        category: "Arbejdsmiljø",
        description: "Lavere sygefravær og stress blandt medarbejdere",
      },
    ],
  },

  myndiggorende praksis: {
    title: "Myndiggørende Praksis",
    description: `Bevægelsen fra transaktionsmodel til samarbejdsmodel, hvor borgere ikke
ses som modtagere af ydelser, men som samarbejdspartnere i at finde løsninger.`,
    oldQuestions: [
      "Hvad har borgeren ret til?",
      "Hvem skal vi henvise borgeren til?",
      "Hvem skal betale?",
    ],
    newQuestions: [
      "Hvad er vigtigst for borgeren at få hjælp til?",
      "Hvem skal vi samarbejde med for at sætte det rette hold?",
      "Hvordan bruger vi ressourcerne bedst muligt?",
      "Hvordan sikrer vi, at borgeren er med til at træffe beslutninger?",
    ],
  },

  relationelSamskabelse: {
    title: "Relationel Samskabelse",
    definition: `Den vigtige dimension i relationel kapacitet, hvor fokus rettes mod
sammenhæng i løsningerne set fra borgerens perspektiv.`,
    keyPrinciple: `"Lyt til borgeren, hvis I vil lykkes med samarbejde på tværs" -
Annemette Digmann`,
    importance: [
      "Borgerens oplevelse af samspillet er i sig selv en vigtig indikator for succes",
      "Tidlig indikator for om sammenhængende indsatser virker",
      "Giver det tværfaglige team fælles kriterier og fokus",
      "Reducerer kompleksitet ved at fokusere på borgerens prioriteter",
    ],
    detFaellesTredje: `Når de professionelle mødes om et fælles tredje - dvs. borgerens
oplevede udfordringer og ønsker til hjælp - kan de sammen arbejde for at finde løsningerne
i et gensidigt samarbejde.`,
  },

  socialKapitalVsRelationelKapacitet: {
    title: "Social Kapital vs Relationel Kapacitet",
    description: `Forskning viser at høj social kapital internt i afdelinger IKKE automatisk
skaber bedre samarbejde på tværs. Der er behov for specifikt fokus på relationel kapacitet.`,
  },

  sammenhængeIMålinger: {
    title: "Sammenhænge mellem Dimensionerne",
    description: `De tre hoveddimensioner hænger tæt sammen i et system`,

    lederensBetydning: {
      title: "Lederens Centrale Rolle",
      keyFinding: `Lederens adfærd er den faktor der har STØRST betydning for om der
opbygges relationel kapacitet og psykologisk tryghed.`,
      evidens: [
        "Medarbejdere følger i deres lederes fodspor - de gør det deres ledere gør",
        "Lederes egen relationelle kapacitet påvirker signifikant medarbejdernes",
        "Relationel ledelse påvirker signifikant medarbejdernes kapacitet og tryghed",
      ],
      konklusion: `Hvis lederne ikke selv har opbygget relationel kapacitet og psykologisk
tryghed, oplever medarbejdere at lederne taler om vigtigheden af tværgående samarbejde,
men i hverdagen passer hver sit område.`,
    },

    trappeModel: {
      title: "Fra Orientering til Adfærd - Trappemodellen",
      description: `Der er en naturlig proces gennem fire trin:`,
      trin: [
        {
          niveau: 1,
          navn: "Orientering (Relationel Kapacitet)",
          beskrivelse: `Udadvendt orientering mod fælles opgaver. Kendskab til andre
faggruppers opgaver er fundamentet for godt samarbejde.`,
        },
        {
          niveau: 2,
          navn: "Tryghed (Psykologisk Tryghed)",
          beskrivelse: `Tryghed til at tale om problemer, løbe risici og lave fejl. Lettere
at opnå når der er gensidig opmærksomhed og respekt.`,
        },
        {
          niveau: 3,
          navn: "Synergi (Psykologisk Tryghed)",
          beskrivelse: `Kunne bede om hjælp, understøtte hinanden og udnytte alle faglige
kompetencer. Bygger på orientering og tryghed.`,
        },
        {
          niveau: 4,
          navn: "Adfærd (Relationel Kapacitet)",
          beskrivelse: `Aktiv videndeling, fælles problemløsning og nytænkning. Det synlige
resultat når fundamentet er på plads.`,
        },
      ],
    },

    bidragskultur: {
      title: "Bidragskultur vs Monokultur",
      beskrivelse: `Organisationer kan karakteriseres på et kontinuum:`,
      bidragskultur: {
        orientering: [
          "Høj kendskab til andre faggruppers roller",
          "Aktiv bidrag til tværfagligt samarbejde",
          "Høj gensidig respekt mellem faggrupper",
        ],
        adfærd: [
          "Aktiv gensidig information og videndeling",
          "Aktiv fælles problemløsning",
          "Aktiv udvikling af nye løsninger",
        ],
      },
      monokultur: {
        orientering: [
          "Manglende kendskab til andre faggrupper",
          "Manglende bidrag til tværgående arbejde",
          "Lav respekt mellem faggrupper",
        ],
        adfærd: [
          "Manglende videndeling",
          "Manglende fælles problemløsning",
          "Manglende innovation",
        ],
      },
    },
  },

  keyInsights: {
    vildeProblemer: `Vilde problemer kendetegnes ved stor usikkerhed om problemernes natur,
uenighed om løsninger mellem faggrupper, og manglende fælles opfattelse af hvad der
karakteriserer gode præstationer. De kan ikke løses med klassiske styringstiltag alene.`,

    kompleksitet: `Det er ikke borgerne der er komplekse - kompleksiteten opstår når
borgere med mange behov møder en meget opdelt offentlig organisation. Løsningen er at se
problemstillingen fra borgerens perspektiv.`,

    borgerPerspektiv: `Ved at tage udgangspunkt i borgerens oplevede udfordringer og ønsker
(det fælles tredje) kan professionelle reducere kompleksitet og finde meningsfulde løsninger.
I stedet for at tro vi ved hvad der er vigtigt for borgerne, skal vi spørge.`,

    dobbeltpositionering: `Professionelle må balancere mellem deres myndighedsrolle (følge
loven) og deres samarbejdsrolle (skabe løsninger sammen med borgeren).`,

    redundans: `Overlappende viden og ansvar er ikke spild, men nødvendigt for at skabe
den fælles forståelse der skal til for at løse komplekse opgaver.`,
  },
};

export const scoringGuide = {
  title: "Fortolkning af Scores",
  ranges: [
    { range: "8-10", level: "Høj", description: "Stærk præstation på denne dimension" },
    { range: "6-7.9", level: "Middel", description: "Acceptabel, men med plads til forbedring" },
    { range: "4-5.9", level: "Lav", description: "Væsentlige udfordringer - prioritér indsats her" },
    { range: "1-3.9", level: "Meget lav", description: "Kritisk område - kræver øjeblikkelig handling" },
  ],
  note: `Scores skal altid ses i sammenhæng. En lav score på én dimension kan påvirke andre
dimensioner negativt. Fokusér på de dimensioner der har størst betydning for jeres kerneopgaver.`,
};
