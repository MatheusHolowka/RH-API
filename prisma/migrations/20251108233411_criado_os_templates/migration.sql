-- CreateTable
CREATE TABLE "template_checklists" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT,
    "tenant_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "template_checklists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "template_itens" (
    "id" TEXT NOT NULL,
    "titulo_tarefa" TEXT NOT NULL,
    "descricao" TEXT,
    "ordem" INTEGER NOT NULL,
    "template_id" TEXT NOT NULL,
    "tenant_id" TEXT NOT NULL,

    CONSTRAINT "template_itens_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "template_checklists" ADD CONSTRAINT "template_checklists_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "template_itens" ADD CONSTRAINT "template_itens_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "template_checklists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "template_itens" ADD CONSTRAINT "template_itens_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
