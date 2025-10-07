# Joint Action Chat Interface

Et interaktivt chat interface til at udforske organisatorisk sammenhængskraft baseret på Joint Action Analytics®.

Joint Action måler organisationers relationelle kapacitet gennem videnskabeligt funderede metoder, der hjælper med at skabe bedre sammenhæng i komplekse tværgående opgaver.

## Kom i gang

1. Installer dependencies:
```bash
npm install
```

2. Setup database (første gang):
```bash
npx prisma migrate dev
npm run db:seed
```

3. Kør development server:
```bash
npm run dev
```

4. Åbn [http://localhost:3000](http://localhost:3000) i din browser

## Features

- 💬 Interaktivt chat interface
- 📊 Database med Joint Action's rigtige framework
- 🎯 **3 Hoveddimensioner**: Relationel Kapacitet, Psykologisk Tryghed, Relationel Ledelse
- 📈 **7 Dimensioner af Relationel Koordinering** (baseret på Jody Hoffer Gittel's research)
- 💡 Konkrete forbedringsforslag baseret på Joint Action's metoder
- 🎨 Moderne UI med Tailwind CSS
- 🗄️ SQLite database med Prisma ORM

## Om Joint Action Analytics®

Joint Action Analytics® er udviklet gennem forskning og praksis med fokus på at måle og udvikle **organisatorisk sammenhængskraft**.

### Hvad er Relationel Kapacitet?

> "Evnen til at skabe effektive samarbejdsrelationer omkring komplekse og dynamiske tværfaglige og tværorganisatoriske opgaver, når og hvor behovet opstår."

Forskningen viser at høj relationel kapacitet skaber:
- 📈 **Effektivitet** - Mere effektiv kommunikation og kortere sagsbehandling
- 🎯 **Faglig Kvalitet** - Bedre brug af fagpersoners og faggruppers viden
- 💡 **Læring og Innovation** - Bedre læringsmiljø og nye løsninger
- 😊 **Arbejdsmiljø** - Lavere sygefravær og stress

## Database Struktur

### Organisatorisk Sammenhængskraft
Kombinationen af tre hoveddimensioner:

1. **Relationel Kapacitet** (7 dimensioner):
   - Fælles mål
   - Fælles viden
   - Gensidig respekt
   - Problemløsende kommunikation
   - Hyppig kommunikation
   - Rettidig kommunikation
   - Præcis kommunikation

2. **Psykologisk Tryghed** (5 dimensioner):
   - Tryghed ved at tale åbent
   - Tryghed ved at stille spørgsmål
   - Tryghed ved at lave fejl
   - Tryghed ved at være uenig
   - Tryghed ved at dele ideer

3. **Relationel Ledelse** (5 dimensioner):
   - Lederens støtte
   - Lederens åbenhed
   - Facilitering af samarbejde
   - Tillid til lederen
   - Evne til at skabe fællesskab

## Eksempel spørgsmål

### Om målinger
- "Hvad er min samlede score?"
- "Hvad er min relationelle kapacitet?"
- "Hvad er vores score for fælles mål?"
- "Vis relationel ledelse scores"

### Om koncepter
- "Hvad er relationel samskabelse?"
- "Hvad er vilde problemer?"
- "Hvad er forskellen på social kapital og relationel kapacitet?"
- "Fortæl om borgerperspektivet"

### Om forbedringer
- "Hvordan kan vi forbedre psykologisk tryghed?"
- "Hvordan kan vi forbedre fælles viden?"
- "Giv mig forbedringsforslag til gensidig respekt"

## Teknologier

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Prisma** - ORM og database management
- **SQLite** - Lokal database
- **Tailwind CSS** - Styling
- **React Hooks** - State management

## Database Commands

```bash
# Seed database med eksempel data
npm run db:seed

# Åbn Prisma Studio for at se data
npx prisma studio

# Generer ny migration efter schema ændringer
npx prisma migrate dev --name beskrivelse_af_ændring
```

## Centrale koncepter fra Joint Action

### Relationel Samskabelse
Fokus på sammenhæng i løsningerne set fra borgerens perspektiv. **"Lyt til borgeren, hvis I vil lykkes med samarbejde på tværs"** - Når professionelle mødes om det fælles tredje (borgerens ønsker og udfordringer), reduceres kompleksitet og skabes meningsfulde løsninger.

### Vilde Problemer
Komplekse problemer kendetegnet ved usikkerhed, uenighed mellem faggrupper, og lav forudsigelighed. Kan ikke løses med klassiske styringstiltag alene - kræver relationel kapacitet og borgerperspektiv.

### Social Kapital vs Relationel Kapacitet
Høj social kapital internt i afdelinger skaber IKKE automatisk bedre samarbejde på tværs. Relationel kapacitet fokuserer specifikt på tværgående samarbejde og borgerens mål.

## Næste skridt

- [x] Database integration med Joint Action framework
- [x] Relationel samskabelse koncept
- [x] Viden om vilde problemer og borgerperspektiv
- [ ] Integrer med OpenAI/Claude API for smartere svar
- [ ] Tilføj bruger-autentifikation
- [ ] Visualiser data med grafer og charts
- [ ] Multi-organisation support
- [ ] Upload af rigtige måledata fra Joint Action surveys
- [ ] Trend analysis over tid
