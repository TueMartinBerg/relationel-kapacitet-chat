import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Opretter en eksempel organisation
  const organisation = await prisma.organisation.create({
    data: {
      name: "Eksempel Virksomhed A/S",
    },
  });

  console.log(`✅ Created organisation: ${organisation.name}`);

  // Opretter en måling med alle tre hoveddimensioner
  const measurement = await prisma.measurement.create({
    data: {
      organisationId: organisation.id,
      measurementDate: new Date("2025-09-15"),

      // Relationel Kapacitet - De 7 dimensioner fra relationel koordinering
      relationelKapacitet: {
        create: {
          faellesMaal: 7.2,
          faellesViden: 6.8,
          gensdigRespekt: 7.5,
          problemloesendeKommunikation: 7.1,
          hyppigKommunikation: 6.5,
          rettidigKommunikation: 7.0,
          praecisKommunikation: 6.9,
          overallScore: 7.0, // Gennemsnit
        },
      },

      // Psykologisk Tryghed
      psykologiskTryghed: {
        create: {
          tryghedVedAtTaleAabent: 6.8,
          tryghedVedAtStilleSpoergsmaal: 7.2,
          tryghedVedAtLaveFejl: 6.5,
          tryghedVedAtVaereUenig: 6.3,
          tryghedVedAtDeleIdeer: 7.0,
          overallScore: 6.76, // Gennemsnit
        },
      },

      // Relationel Ledelse
      relationelLedelse: {
        create: {
          lederensStotte: 7.3,
          lederensAabenhed: 6.9,
          lederensFaciliteringAfSamarbejde: 7.1,
          lederensTillid: 7.4,
          lederensEvneTilAtSkabeFaellesskab: 6.8,
          overallScore: 7.1, // Gennemsnit
        },
      },
    },
    include: {
      relationelKapacitet: true,
      psykologiskTryghed: true,
      relationelLedelse: true,
    },
  });

  console.log(`✅ Created measurement with ID: ${measurement.id}`);
  console.log(`   - Relationel Kapacitet score: ${measurement.relationelKapacitet?.overallScore}`);
  console.log(`   - Psykologisk Tryghed score: ${measurement.psykologiskTryghed?.overallScore}`);
  console.log(`   - Relationel Ledelse score: ${measurement.relationelLedelse?.overallScore}`);

  // Beregn samlet organisatorisk sammenhængskraft
  const overallOrgScore = (
    (measurement.relationelKapacitet?.overallScore || 0) +
    (measurement.psykologiskTryghed?.overallScore || 0) +
    (measurement.relationelLedelse?.overallScore || 0)
  ) / 3;

  console.log(`   - Samlet Organisatorisk Sammenhængskraft: ${overallOrgScore.toFixed(2)}`);
  console.log("✨ Database seed completed!");
}

main()
  .catch((e) => {
    console.error("❌ Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
