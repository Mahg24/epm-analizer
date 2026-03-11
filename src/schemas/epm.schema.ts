import { z } from 'zod';

const ServiceSchema = z.object({
  consumo: z.number().min(0).optional().default(0),
  valor: z.number().min(0)
});

export const SaveDataSchema = z.object({
  body: z.object({
    contrato: z.string().min(1, "Contrato is required"),
    periodo: z.string().regex(/^\d{4}-\d{2}$/, "Periodo must be in YYYY-MM format"),
    fecha_pago: z.string().datetime().optional(),
    total: z.number().min(0, "Total must be positive"),
    servicios: z.object({
      acueducto: ServiceSchema.optional(),
      alcantarillado: ServiceSchema.optional(),
      energia: ServiceSchema.optional(),
      gas: ServiceSchema.optional(),
      aseo: ServiceSchema.optional()
    })
  })
});

export const ReportQuerySchema = z.object({
  query: z.object({
    contrato: z.string().min(1, "Contrato query parameter is required")
  })
});
