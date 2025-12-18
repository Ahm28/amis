-- CreateTable
CREATE TABLE "Milss" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "warehouse" TEXT NOT NULL,
    "millsName" TEXT NOT NULL,
    "continent" TEXT NOT NULL,
    "officePhone" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "abbrevation" TEXT NOT NULL,
    "freightCost" TEXT NOT NULL,
    "picId" UUID,

    CONSTRAINT "Milss_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactPersonMills" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "whatsapp" TEXT NOT NULL,
    "zalo" TEXT,
    "wechat" TEXT,
    "millsId" UUID,

    CONSTRAINT "ContactPersonMills_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Milss" ADD CONSTRAINT "Milss_picId_fkey" FOREIGN KEY ("picId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContactPersonMills" ADD CONSTRAINT "ContactPersonMills_millsId_fkey" FOREIGN KEY ("millsId") REFERENCES "Milss"("id") ON DELETE SET NULL ON UPDATE CASCADE;
