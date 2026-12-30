-- AlterTable
ALTER TABLE "requests" ADD COLUMN     "categoryGroup" VARCHAR(40) NOT NULL DEFAULT 'Home & Living';

-- CreateIndex
CREATE INDEX "requests_categoryGroup_idx" ON "requests"("categoryGroup");
