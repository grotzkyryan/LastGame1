/*
  Warnings:

  - You are about to drop the `Event` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `character` to the `Campaign` table without a default value. This is not possible if the table is not empty.
  - Added the required column `setting` to the `Campaign` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Event" DROP CONSTRAINT "Event_campaignId_fkey";

-- AlterTable
ALTER TABLE "Campaign" ADD COLUMN     "character" TEXT NOT NULL,
ADD COLUMN     "setting" TEXT NOT NULL,
ALTER COLUMN "name" DROP NOT NULL;

-- DropTable
DROP TABLE "Event";
