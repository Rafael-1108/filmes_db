-- CreateTable
CREATE TABLE "filmes_terror" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "diretor" TEXT NOT NULL,
    "subgenero" TEXT NOT NULL,
    "anoLancamento" INTEGER NOT NULL,
    "classificacao" TEXT NOT NULL,
    "duracao" INTEGER NOT NULL,
    "franquia" BOOLEAN NOT NULL DEFAULT false,
    "sequencia" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "filmes_terror_pkey" PRIMARY KEY ("id")
);
