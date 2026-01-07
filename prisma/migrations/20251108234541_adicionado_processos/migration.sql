-- CreateEnum
CREATE TYPE "StatusProcesso" AS ENUM ('PENDENTE', 'EM_ANDAMENTO', 'CONCLUIDO');

-- CreateEnum
CREATE TYPE "StatusProcessoItem" AS ENUM ('PENDENTE', 'CONCLUIDO');

-- CreateTable
CREATE TABLE "processos" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "status" "StatusProcesso" NOT NULL DEFAULT 'PENDENTE',
    "tenant_id" TEXT NOT NULL,
    "template_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "processos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "processo_itens" (
    "id" TEXT NOT NULL,
    "titulo_tarefa" TEXT NOT NULL,
    "descricao" TEXT,
    "status" "StatusProcessoItem" NOT NULL DEFAULT 'PENDENTE',
    "processo_id" TEXT NOT NULL,
    "tenant_id" TEXT NOT NULL,
    "responsavel_id" TEXT,
    "concluido_por_id" TEXT,
    "data_conclusao" TIMESTAMP(3),

    CONSTRAINT "processo_itens_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "processos" ADD CONSTRAINT "processos_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "processos" ADD CONSTRAINT "processos_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "template_checklists"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "processo_itens" ADD CONSTRAINT "processo_itens_processo_id_fkey" FOREIGN KEY ("processo_id") REFERENCES "processos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "processo_itens" ADD CONSTRAINT "processo_itens_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "processo_itens" ADD CONSTRAINT "processo_itens_responsavel_id_fkey" FOREIGN KEY ("responsavel_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "processo_itens" ADD CONSTRAINT "processo_itens_concluido_por_id_fkey" FOREIGN KEY ("concluido_por_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
