-- CreateTable
CREATE TABLE "Organisation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Measurement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "organisationId" TEXT NOT NULL,
    "measurementDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Measurement_organisationId_fkey" FOREIGN KEY ("organisationId") REFERENCES "Organisation" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RelationelKapacitet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "measurementId" TEXT NOT NULL,
    "faellesMaal" REAL NOT NULL,
    "faellesViden" REAL NOT NULL,
    "gensdigRespekt" REAL NOT NULL,
    "problemloesendeKommunikation" REAL NOT NULL,
    "hyppigKommunikation" REAL NOT NULL,
    "rettidigKommunikation" REAL NOT NULL,
    "praecisKommunikation" REAL NOT NULL,
    "overallScore" REAL NOT NULL,
    CONSTRAINT "RelationelKapacitet_measurementId_fkey" FOREIGN KEY ("measurementId") REFERENCES "Measurement" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PsykologiskTryghed" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "measurementId" TEXT NOT NULL,
    "tryghedVedAtTaleAabent" REAL NOT NULL,
    "tryghedVedAtStilleSpoergsmaal" REAL NOT NULL,
    "tryghedVedAtLaveFejl" REAL NOT NULL,
    "tryghedVedAtVaereUenig" REAL NOT NULL,
    "tryghedVedAtDeleIdeer" REAL NOT NULL,
    "overallScore" REAL NOT NULL,
    CONSTRAINT "PsykologiskTryghed_measurementId_fkey" FOREIGN KEY ("measurementId") REFERENCES "Measurement" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RelationelLedelse" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "measurementId" TEXT NOT NULL,
    "lederensStotte" REAL NOT NULL,
    "lederensAabenhed" REAL NOT NULL,
    "lederensFaciliteringAfSamarbejde" REAL NOT NULL,
    "lederensTillid" REAL NOT NULL,
    "lederensEvneTilAtSkabeFaellesskab" REAL NOT NULL,
    "overallScore" REAL NOT NULL,
    CONSTRAINT "RelationelLedelse_measurementId_fkey" FOREIGN KEY ("measurementId") REFERENCES "Measurement" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "RelationelKapacitet_measurementId_key" ON "RelationelKapacitet"("measurementId");

-- CreateIndex
CREATE UNIQUE INDEX "PsykologiskTryghed_measurementId_key" ON "PsykologiskTryghed"("measurementId");

-- CreateIndex
CREATE UNIQUE INDEX "RelationelLedelse_measurementId_key" ON "RelationelLedelse"("measurementId");
