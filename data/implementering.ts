/**
 * Praktisk Implementering af Joint Action Analytics®
 * Baseret på kapitel 6 og 7 fra "Ledelse på tværs med sammenhængende velfærdsløsninger"
 */

export const implementeringsGuide = {
  title: "Praktisk Implementering - Trin for Trin",
  varighed: "9-12 måneder for første runde (træningsrunde)",

  aktionslaering: {
    title: "Aktionslæringsproces",
    beskrivelse: `Fire enkle trin der skaber fremdrift og systematisk læring`,
    trin: [
      "1. Afklaring og information af deltagere",
      "2. Analyser og planlægning",
      "3. Interventioner og handling",
      "4. Evaluering og læring",
    ],
    princip: `Processen gennemføres FØRST af lederne selv som træning, derefter rulles
den ud til medarbejdere.`,
  },

  trin1: {
    titel: "Trin 1: Afklaring og Information",
    startpunkt: "Processen STARTER med den samlede ledelse",
    hvorfor: `Lederne er rollemodeller. De huller der er i ledelsesmæssige samspil,
findes som regel også i resten af organisationen.`,

    aktiviteter: [
      {
        opgave: "Skab fælles forståelse",
        detaljer: "Afstem formål og mål i strategisk ledelsesgruppe",
      },
      {
        opgave: "Vælg konkret fokus",
        detaljer: "Identificer specifik opgave eller borgergruppe (fx børn i udsatte positioner)",
      },
      {
        opgave: "Identificer faggrupper",
        detaljer: "Hvilke faggrupper er centrale for denne opgave?",
      },
      {
        opgave: "Vælg samarbejdsflader",
        detaljer: "Mellem hvilke faggrupper er samarbejdet vigtigst?",
      },
    ],

    vigtigt: `Det er overraskende almindeligt at ledere opdager de IKKE havde det overblik
de troede, når de tegner netværket af samarbejdsflader.`,
  },

  trin2: {
    titel: "Trin 2: Analyser og Planlægning",
    metode: "Spørgeskemaundersøgelse med validerede udsagn",

    fokusomraader: [
      "Relationel samskabelse",
      "Relationel kapacitet",
      "Psykologisk tryghed",
      "Relationel ledelse",
    ],

    rækkefølge: [
      "1. Lederne gennemfører analysen FØRST",
      "2. Lederne lærer processerne ved selv at afprøve dem",
      "3. Lederne bliver klædt på til at facilitere processen",
      "4. Processen rulles ud til medarbejdere",
    ],

    hvorforValidering: `Validerede spørgsmål sikrer at de er forståelige, passer til skalaen,
og måler det vi ønsker. Mange organisationer bruger ikke-validerede spørgsmål der ikke
giver kvalificerede data.`,
  },

  trin3: {
    titel: "Trin 3: Interventionsprocessen",
    varighed: "6-9 måneder (ledere som træning)",

    kerneIdé: `Ledere går sammen PARVIS for at forbedre samspillet og de fælles processer
omkring en konkret fælles opgave.`,

    hvorfor: [
      "Parvis samarbejde skaber konkret forandring i praksis",
      "Fokus på BÅDE relationer OG opgaveløsning",
      "Læring gennem handling frem for kurser",
      "Rollemodellering for resten af organisationen",
    ],

    proces: [
      "1. Ledere vælger konkrete fælles opgaver",
      "2. De mødes 1-2 timer hver måned",
      "3. De laver forbedringer i samspil OG processer",
      "4. Ekstern facilitator støtter i starten",
      "5. Løbende opfølgning og justeringer",
    ],

    beredskab: {
      titel: "Beredskab til Håndtering af Kompleksitet",
      beskrivelse: `Evnen til at vide hvad man gør når man IKKE ved hvad man skal gøre.
I komplekse situationer kan vi ikke altid følge standardprocedurer - vi må reagere på
det uventede.`,

      treNiveauer: [
        {
          niveau: "Individ",
          beskrivelse: "Hver enkelt har personlige kompetencer til at navigere i usikkerhed",
        },
        {
          niveau: "Par/team",
          beskrivelse: "Samarbejdsrelationer giver fælles ressourcer til at håndtere det uventede",
        },
        {
          niveau: "Organisation",
          beskrivelse: "Systematiske processer og kultur understøtter håndtering af kompleksitet",
        },
      ],

      vigtigt: `Relationel kapacitet ER organisatorisk beredskab. Når relationer er i orden,
kan vi improvisere, hjælpe hinanden og finde løsninger selv i kaotiske situationer.`,
    },

    ledersomRollemodel: `Ledere fungerer som EKSEMPEL for organisationen. Medarbejdere
observerer hvordan ledere samarbejder på tværs. Hvis ledere ikke selv formår at arbejde
relationelt sammen, vil medarbejdere ikke gøre det.`,
  },

  trin4: {
    titel: "Trin 4: Opsamling af Erfaringer",
    timing: "Efter 6-9 måneders interventionsproces",

    formål: [
      "Evaluere hvad der er lykkes og hvad der var svært",
      "Dele erfaringer på tværs af par",
      "Identificere mønstre og læringspunkter",
      "Beslutte næste skridt",
    ],

    fokus: {
      succeser: "Hvad har fungeret godt? Hvilke fremskridt ser vi?",
      udfordringer: "Hvor har vi haft svært? Hvad skal vi gøre anderledes?",
      læring: "Hvad har vi lært om at arbejde på tværs?",
      næsteSkridt: "Er vi klar til at rulle processen ud til medarbejdere?",
    },

    udbredelse: {
      titel: "Fra Ledere til Medarbejdere",
      beskrivelse: `Når lederne har gennemført processen og lært ved at gøre,
kan de facilitere samme proces for deres medarbejdere.`,

      proces: [
        "1. Ledere deler egen læring og erfaringer",
        "2. Medarbejdere gennemfører samme fire trin",
        "3. Ledere faciliterer og støtter processen",
        "4. Løbende opfølgning og justering",
      ],

      tidshorisont: "12-18 måneder for første fuldstændige runde inkl. medarbejdere",
    },

    løbendeArbejde: {
      titel: "Relationel Kapacitet som Løbende Arbejde",
      princip: `Dette er IKKE et projekt med en start og en slutdato. Det er en
systematisk måde at arbejde på - præcis som budgetlægning, strategiudvikling
eller kvalitetssikring.`,

      rytme: [
        "Årlige målinger af relationel kapacitet",
        "Løbende interventioner i kritiske samarbejdsflader",
        "Systematisk opfølgning på forbedringer",
        "Integration i eksisterende ledelsesrytme",
      ],
    },
  },

  asymmetriProblemer: {
    title: "Tre Former for Asymmetri i Samarbejdsbehov",

    type1: {
      navn: "Arbejdsgangs-asymmetri",
      problem: `Faggruppe A sender opgave videre til faggruppe B. A har mindre behov
for samarbejde end B. B føler sig mere afhængig.`,
      eksempel: "Myndighed visiterer til støtte → støttepersonale modtager sag",
    },

    type2: {
      navn: "Specialiserings-asymmetri",
      problem: `Generalist-faggrupper (fx pædagoger, lærere) har stort behov for input
fra specialister (fx psykologer, logopæder). Specialister har mindre behov omvendt.`,
      konsekvens: "Generalister oplever de skal gøre ekstra indsats for at få samarbejde",
    },

    type3: {
      navn: "'Egne opgaver først' kultur",
      problem: `Faggrupper prioriterer egne monofaglige opgaver før fælles opgaver.`,
      rodårsag: `Ofte skabt af lederne selv gennem:
- Måling primært på egne opgaver
- Belønning for individuel frem for kollektiv præstation
- Budgettering der ikke understøtter tværgående arbejde`,
    },

    løsning: {
      titel: "Insisterende Ledelse",
      beskrivelse: [
        "Ledere må sikre ALLE faggrupper bidrager aktivt",
        "Ledere må 'blande sig' på andre lederes domæner",
        "Koordineret insisteren på tværs af ledelsesniveauer",
        "Kombination af ros for deltagelse og håndtering af manglende bidrag",
      ],
    },
  },

  strukturelleVsRelationelle: {
    title: "Balance mellem Strukturelle og Relationelle Løsninger",

    paradoks: {
      beskrivelse: `80% af kommunale chefer siger bedre samarbejde er vigtigst for
at løse komplekse opgaver. Men 80% vælger primært strukturelle løsninger
(Hornstrup et al., 2021).`,
    },

    evidens: {
      lavKompleksitet: {
        niveau: "Lav kompleksitet",
        løsning: "Strukturelle + relationelle løsninger virker godt sammen",
        eksempler: "Standardiserede processer, fælles IT-systemer",
      },
      middelKompleksitet: {
        niveau: "Middel kompleksitet",
        løsning: "Relationer begynder at være vigtigere end strukturer",
        eksempler: "Tværfaglige teams, fælles mødestrukturer",
      },
      højKompleksitet: {
        niveau: "Høj kompleksitet",
        løsning: "Relationer er LANGT vigtigere end strukturer",
        eksempler: "Vilde problemer, familier med mange samtidlige udfordringer",
      },
    },

    konklusion: `Strukturelle løsninger har aftagende effekt ved stigende kompleksitet.
Gode rammer har INGEN større effekt hvis ikke de involverede har godt samspil.`,
  },

  engageretLedelse: {
    title: "Engageret Ledelse i Praksis",

    håndtereModsætninger: {
      opgave: "Håndtere modsætninger og konflikter",
      hvorfor: `Forskellige faglige perspektiver, organisatoriske mål, lovgivninger
og budgetter skaber naturligt modsætninger.`,
      hvordan: [
        "Vær tæt på processerne",
        "Hjælp med at fastholde fokus på fælles løsninger",
        "Brug relationel kapacitet som fælles sprog",
      ],
    },

    insisterendeInvolvering: {
      opgave: "Sikre alle relevante aktører bidrager",
      hvorfor: "Asymmetri i samarbejdsbehov kræver aktiv ledelse",
      hvordan: [
        "Synliggør asymmetri gennem analyser",
        "Koordiner forventninger på tværs af ledere",
        "Insister på deltagelse fra alle relevante parter",
      ],
    },

    kollektivRos: {
      opgave: "Kollektiv ros og anerkendelse",
      hvorfor: "Fremhæv og forstærk ønsket adfærd",
      hvordan: [
        "Ros den FÆLLES indsats - ikke kun individuel præstation",
        "Brug gode eksempler til at illustrere visionen",
        "Kombiner ros med at tage fat i udfordringer",
      ],
      vigtigt: `At rose uden at håndtere udfordringer sender modsatrettede signaler.
De der gør sig umage oplever manglende håndtering som dis-anerkendelse.`,
    },
  },

  involverendeLedelse: {
    title: "Involverende Ledelse",

    hvorfor: "Skaber ejerskab, engagement og mindsker 'modstand'",

    treGangeFemten: {
      problem: "3x15-processer",
      beskrivelse: [
        "Topledelsen bruger 15 DAGE på at udtænke strategien",
        "Mellemlederne deltager i 15 TIMER",
        "Medarbejderne lytter i 15 MINUTTER",
      ],
      konsekvens: `Meningstab - ikke modstand. Medarbejdere mangler indsigt i
baggrund for beslutninger og oplever manglende respekt for deres erfaring.`,
    },

    løsning: {
      princip: "Involver bredt og tidligt",
      aktiviteter: [
        "Mellemledere skal deltage i strategiudvikling",
        "Transparent kommunikation om både tilvalg OG fravalg",
        "Dialog om lokale tilpasninger",
        "Respekt for medarbejdernes viden og erfaring",
      ],
    },

    effekt: `Deltagelse og involvering giver:
- Bedre forståelse af strategisk retning
- Større motivation
- Bedre internt samarbejde
- Mere innovation og hurtigere reaktion`,
  },

  samletModel: {
    title: "Samlet Model for Relationel Ledelse",
    dimensioner: [
      "Rammesættende ledelse - Fælles formål, mål og forventninger",
      "Engageret ledelse - Håndtere konflikter, insistere, rose",
      "Involverende ledelse - Skabe ejerskab gennem deltagelse",
    ],
    resultat: `Når alle tre kombineres skabes signifikant højere relationel kapacitet
og psykologisk tryghed (evidens fra forskning i 50+ organisationer).`,
  },

  vigtigeIndsigter: {
    helhedssynVsTunnelsyn: `Om vi har helhedssyn (ser egne opgaver i helhedsperspektiv)
eller tunnelsyn (kun egne opgaver) har konkrete effekter på relationel kapacitet
og psykologisk tryghed.`,

    rollemodeller: `Ledere er rollemodeller. Medarbejdere gør det lederne gør.
Hvis ledere ikke selv har relationel kapacitet, oplever medarbejdere dobbeltbudskaber.`,

    systematiskRytme: `Arbejdet med relationel kapacitet skal indbygges i systematisk
rytme - som andre vigtige ledelsesopgaver - ikke være engangsprojekt.`,
  },

  validereteSpoergsmaal: {
    titel: "Validerede Spørgsmål til Måling",
    beskrivelse: `Spørgsmålene er valideret gennem forskning og har høj reliabilitet
(Cronbach's Alpha > 0.70 indikerer god intern konsistens).`,

    relationelSamskabelse: {
      cronbachAlpha: 0.938,
      spoergsmaal: [
        {
          nr: 1,
          tekst: "I hvilken udstrækning har du og de andre fagpersoner en fælles forståelse af borgerens ønsker og behov?",
          skala: "1 (Slet ikke) til 10 (I meget høj grad)",
        },
        {
          nr: 2,
          tekst: "I hvilken udstrækning lykkes I med at levere sammenhængende løsninger set fra borgerens perspektiv?",
          skala: "1 (Slet ikke) til 10 (I meget høj grad)",
        },
        {
          nr: 3,
          tekst: "I hvilken udstrækning oplever du, at I tager udgangspunkt i borgerens ønsker og behov i jeres samarbejde?",
          skala: "1 (Slet ikke) til 10 (I meget høj grad)",
        },
      ],
    },

    relationelKapacitet: {
      cronbachAlpha: 0.936,
      dimensioner: [
        {
          dimension: "Fælles mål",
          cronbachAlpha: 0.895,
          spoergsmaal: [
            "I hvilken udstrækning har I fælles mål for jeres samarbejde?",
            "I hvilken udstrækning er I enige om hvad der skal til for at løse opgaven?",
          ],
        },
        {
          dimension: "Fælles viden",
          cronbachAlpha: 0.869,
          spoergsmaal: [
            "I hvilken udstrækning har du viden om de andres opgaver og udfordringer?",
            "I hvilken udstrækning har de andre viden om dine opgaver og udfordringer?",
          ],
        },
        {
          dimension: "Gensidig respekt",
          cronbachAlpha: 0.917,
          spoergsmaal: [
            "I hvilken udstrækning oplever du gensidig respekt i samarbejdet?",
            "I hvilken udstrækning værdsætter I hinandens bidrag til opgaveløsningen?",
          ],
        },
        {
          dimension: "Kommunikation",
          beskrivelse: "Hyppig, rettidig, præcis og problemløsende",
          cronbachAlpha: 0.921,
          spoergsmaal: [
            "I hvilken udstrækning kommunikerer I hyppigt nok til at løse opgaven?",
            "I hvilken udstrækning får I fat i hinanden, når I har brug for det?",
            "I hvilken udstrækning giver I hinanden de informationer I har brug for?",
            "I hvilken udstrækning fokuserer I på at løse problemer frem for at lede efter syndebukke?",
          ],
        },
      ],
    },

    psykologiskTryghed: {
      cronbachAlpha: 0.906,
      spoergsmaal: [
        {
          nr: 1,
          tekst: "I hvilken udstrækning er det trygt at tale åbent om problemer og udfordringer i jeres samarbejde?",
          skala: "1 (Slet ikke trygt) til 10 (Meget trygt)",
        },
        {
          nr: 2,
          tekst: "I hvilken udstrækning er det trygt at stille spørgsmål, når du er i tvivl?",
          skala: "1 (Slet ikke trygt) til 10 (Meget trygt)",
        },
        {
          nr: 3,
          tekst: "I hvilken udstrækning er det trygt at begå fejl i jeres samarbejde?",
          skala: "1 (Slet ikke trygt) til 10 (Meget trygt)",
        },
        {
          nr: 4,
          tekst: "I hvilken udstrækning er det trygt at være uenig i jeres samarbejde?",
          skala: "1 (Slet ikke trygt) til 10 (Meget trygt)",
        },
        {
          nr: 5,
          tekst: "I hvilken udstrækning er det trygt at dele nye ideer?",
          skala: "1 (Slet ikke trygt) til 10 (Meget trygt)",
        },
      ],
    },

    relationelLedelse: {
      cronbachAlpha: 0.951,
      dimensioner: [
        {
          dimension: "Rammesættende ledelse",
          cronbachAlpha: 0.884,
          spoergsmaal: [
            "I hvilken udstrækning sætter din leder klare rammer for samarbejdet?",
            "I hvilken udstrækning kommunikerer din leder klare forventninger til samarbejdet?",
          ],
        },
        {
          dimension: "Engageret ledelse",
          cronbachAlpha: 0.911,
          spoergsmaal: [
            "I hvilken udstrækning tager din leder aktivt hånd om udfordringer i samarbejdet?",
            "I hvilken udstrækning roser din leder god samarbejdsadfærd?",
            "I hvilken udstrækning insisterer din leder på, at alle relevante parter bidrager?",
          ],
        },
        {
          dimension: "Involverende ledelse",
          cronbachAlpha: 0.889,
          spoergsmaal: [
            "I hvilken udstrækning involverer din leder dig i beslutninger om samarbejdet?",
            "I hvilken udstrækning lytter din leder til dine synspunkter?",
          ],
        },
      ],
    },

    vigtigt: `Alle spørgsmål bruger skala fra 1-10. Dette giver mere nuancerede svar
end traditionelle 5-punkts skalaer. Cronbach's Alpha over 0.90 indikerer fremragende
reliabilitet - spørgsmålene måler konsistent det vi ønsker at måle.`,
  },
};
