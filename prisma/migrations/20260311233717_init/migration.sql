-- CreateTable
CREATE TABLE "Factura" (
    "id" TEXT NOT NULL,
    "contrato" TEXT NOT NULL,
    "periodo" TEXT NOT NULL,
    "fecha_pago" TIMESTAMP(3),
    "total" DECIMAL(12,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Factura_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Acueducto" (
    "id" TEXT NOT NULL,
    "consumo" DECIMAL(10,2) NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "facturaId" TEXT NOT NULL,

    CONSTRAINT "Acueducto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Alcantarillado" (
    "id" TEXT NOT NULL,
    "consumo" DECIMAL(10,2) NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "facturaId" TEXT NOT NULL,

    CONSTRAINT "Alcantarillado_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Energia" (
    "id" TEXT NOT NULL,
    "consumo" DECIMAL(10,2) NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "facturaId" TEXT NOT NULL,

    CONSTRAINT "Energia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Gas" (
    "id" TEXT NOT NULL,
    "consumo" DECIMAL(10,2) NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "facturaId" TEXT NOT NULL,

    CONSTRAINT "Gas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AseoEnviaseo" (
    "id" TEXT NOT NULL,
    "consumo" DECIMAL(10,2) NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "facturaId" TEXT NOT NULL,

    CONSTRAINT "AseoEnviaseo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Factura_contrato_periodo_key" ON "Factura"("contrato", "periodo");

-- CreateIndex
CREATE UNIQUE INDEX "Acueducto_facturaId_key" ON "Acueducto"("facturaId");

-- CreateIndex
CREATE UNIQUE INDEX "Alcantarillado_facturaId_key" ON "Alcantarillado"("facturaId");

-- CreateIndex
CREATE UNIQUE INDEX "Energia_facturaId_key" ON "Energia"("facturaId");

-- CreateIndex
CREATE UNIQUE INDEX "Gas_facturaId_key" ON "Gas"("facturaId");

-- CreateIndex
CREATE UNIQUE INDEX "AseoEnviaseo_facturaId_key" ON "AseoEnviaseo"("facturaId");

-- AddForeignKey
ALTER TABLE "Acueducto" ADD CONSTRAINT "Acueducto_facturaId_fkey" FOREIGN KEY ("facturaId") REFERENCES "Factura"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Alcantarillado" ADD CONSTRAINT "Alcantarillado_facturaId_fkey" FOREIGN KEY ("facturaId") REFERENCES "Factura"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Energia" ADD CONSTRAINT "Energia_facturaId_fkey" FOREIGN KEY ("facturaId") REFERENCES "Factura"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Gas" ADD CONSTRAINT "Gas_facturaId_fkey" FOREIGN KEY ("facturaId") REFERENCES "Factura"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AseoEnviaseo" ADD CONSTRAINT "AseoEnviaseo_facturaId_fkey" FOREIGN KEY ("facturaId") REFERENCES "Factura"("id") ON DELETE CASCADE ON UPDATE CASCADE;
