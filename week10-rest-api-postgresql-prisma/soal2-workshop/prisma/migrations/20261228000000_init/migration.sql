CREATE TYPE "Attendance" AS ENUM ('pending', 'hadir', 'absen');

CREATE TABLE "Workshop" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Workshop_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Registration" (
    "id" UUID NOT NULL,
    "workshopId" UUID NOT NULL,
    "participantEmail" TEXT NOT NULL,
    "attendance" "Attendance" NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Registration_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Registration_workshopId_participantEmail_key"
ON "Registration"("workshopId", "participantEmail");
CREATE INDEX "Registration_workshopId_idx" ON "Registration"("workshopId");

ALTER TABLE "Registration"
ADD CONSTRAINT "Registration_workshopId_fkey"
FOREIGN KEY ("workshopId") REFERENCES "Workshop"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
