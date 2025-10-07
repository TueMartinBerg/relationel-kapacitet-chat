# Joint Action Analytics Chat - Projekt Dokumentation

## Projektoversigt
En Next.js chat-applikation der hjælper brugere med at forstå og arbejde med Joint Action Analytics® - et forskningsbaseret framework for relationel kapacitet og ledelse på tværs i offentlige organisationer.

## Teknologi Stack
- **Framework:** Next.js 15.1.3 med App Router
- **Database:** SQLite via Prisma ORM
- **AI:** Anthropic Claude 3.5 Sonnet
- **Styling:** Tailwind CSS
- **Markdown:** react-markdown

## Projektstruktur

```
relationel-kapacitet-chat/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API endpoint for chat (Anthropic integration)
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Hovedside med chat interface
├── components/
│   └── Chat.tsx                  # Chat UI komponent med markdown support
├── lib/
│   └── prisma.ts                 # Prisma client
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── dev.db                    # SQLite database
├── .env                          # Environment variabler (ANTHROPIC_API_KEY)
└── package.json
```

## Nøgle Features

### 1. AI-Drevet Chat
- Bruger Anthropic Claude 3.5 Sonnet til naturlig samtale
- Omfattende system prompt med al Joint Action viden
- Markdown formatering i svar (overskrifter, fed tekst, bullets)

### 2. Privacy-First Design
- AI'en har IKKE adgang til konkrete målinger fra databasen
- Referer aldrig til specifikke tal medmindre brugeren selv deler dem
- Ingen navne på konsulenter/organisationer i svar

### 3. Database Schema
Prisma schema med følgende modeller:
- `Organisation` - Organisationsdata
- `Measurement` - Målinger med dato
- `RelationelKapacitet` - 7 dimensioner
- `PsykologiskTryghed` - 5 dimensioner
- `RelationelLedelse` - 5 dimensioner

## Environment Variabler

```env
DATABASE_URL="file:./dev.db"
ANTHROPIC_API_KEY=sk-ant-api03-...
```

## Installation & Kørsel

```bash
# Install dependencies
npm install

# Setup database
npx prisma generate
npx prisma db push

# Development server
npm run dev
```

## API Endpoints

### POST /api/chat
Request:
```json
{
  "message": "Hvad er relationel kapacitet?"
}
```

Response:
```json
{
  "response": "Relationel kapacitet er evnen til at skabe effektive samarbejdsrelationer..."
}
```

## Joint Action Analytics® Framework

### De 3 Hoveddimensioner:

#### 1. Relationel Kapacitet (7 dimensioner)
- Fælles mål
- Fælles viden
- Gensidig respekt
- Problemløsende kommunikation
- Hyppig kommunikation
- Rettidig kommunikation
- Præcis kommunikation

#### 2. Psykologisk Tryghed (5 dimensioner)
- Tryghed ved at tale åbent om problemer
- Tryghed ved at stille spørgsmål
- Tryghed ved at lave fejl
- Tryghed ved at være uenig
- Tryghed ved at dele nye ideer

#### 3. Relationel Ledelse (5 dimensioner)
- Lederens støtte
- Lederens åbenhed
- Facilitering af samarbejde
- Tillid til lederen
- Evne til at skabe fællesskab

## Vigtige Design Beslutninger

### Hvorfor Anthropic Claude?
- Gratis tier tilgængelig
- Fremragende dansk sprogforståelse
- God til at følge komplekse system prompts
- Stærk reasoning evne til forbedringsforslag

### Hvorfor Ingen Målinger i System Prompt?
- Privacy: Undgå at dele følsomme organisationsdata
- Fleksibilitet: Brugeren styrer hvad der deles
- Generel vejledning: AI'en giver råd der virker bredt

### Markdown Support
- Bedre læsbarhed med formatering
- Strukturerede svar med overskrifter og lister
- Professionel præsentation af information

## Videreudvikling

### Potentielle Features:
- [ ] Upload af måledata i chat (sikker håndtering)
- [ ] Eksport af chat-historik til PDF
- [ ] Multi-language support (svensk, norsk)
- [ ] Visualisering af forbedringsforslag
- [ ] Integration med spørgeskema-system
- [ ] Team chat - flere brugere samtidig

### Performance Optimering:
- [ ] Streaming responses fra Claude
- [ ] Cache af hyppige spørgsmål
- [ ] Rate limiting på API calls
- [ ] Optimering af token forbrug

## Troubleshooting

### Chat virker ikke (401 error)
- Check at ANTHROPIC_API_KEY er sat korrekt i .env
- Verificer at API key er aktiv på console.anthropic.com
- Restart development server efter .env ændringer

### Markdown formatering vises ikke
- Verificer at react-markdown er installeret
- Check at Tailwind prose classes er aktive
- Se console for eventuelle import errors

### Database fejl
- Kør `npx prisma generate` efter schema ændringer
- Kør `npx prisma db push` for at synkronisere database
- Check at dev.db har korrekte permissions

## Kontakt & Support
Dette projekt er udviklet som en prototype for Joint Action Analytics®.

For spørgsmål om frameworket, se [Joint Action forskning og dokumentation].
