import { Request, Response } from 'express';
import prisma from '../db/prisma';

export class EpmController {
  // POST /api/epm/save-data
  async saveData(req: Request, res: Response) {
    try {
      const { contrato, periodo, fecha_pago, total, servicios } = req.body;

      // Inside a transaction to save the Factura and all its services sequentially/atomically
      const factura = await prisma.$transaction(async (tx) => {
        return await tx.factura.create({
          data: {
            contrato,
            periodo,
            fecha_pago: fecha_pago ? new Date(fecha_pago) : null,
            total,
            acueducto: servicios.acueducto ? { create: servicios.acueducto } : undefined,
            alcantarillado: servicios.alcantarillado ? { create: servicios.alcantarillado } : undefined,
            energia: servicios.energia ? { create: servicios.energia } : undefined,
            gas: servicios.gas ? { create: servicios.gas } : undefined,
            aseo: servicios.aseo ? { create: servicios.aseo } : undefined
          },
          include: {
            acueducto: true,
            alcantarillado: true,
            energia: true,
            gas: true,
            aseo: true
          }
        });
      });

      return res.status(201).json({ 
        message: 'Data saved successfully', 
        data: factura 
      });

    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(409).json({ 
          error: 'Data for this contract and period already exists' 
        });
      }
      return res.status(500).json({ 
        error: 'Internal server error', 
        details: error.message 
      });
    }
  }

  // GET /api/epm/report
  async getReport(req: Request, res: Response) {
    try {
      const { contrato } = req.query;

      // Get last 3 months
      const facturas = await prisma.factura.findMany({
        where: { contrato: contrato as string },
        orderBy: { periodo: 'desc' },
        take: 3,
        include: {
          acueducto: true,
          alcantarillado: true,
          energia: true,
          gas: true,
          aseo: true
        }
      });

      if (facturas.length === 0) {
        return res.status(404).json({ message: 'No records found for this contract' });
      }

      const mostRecent = facturas[0];
      const previous = facturas.length > 1 ? facturas[1] : null;

      const compareService = (current: any, prev: any) => {
        if (!current) return null;
        if (!prev) return {
          consumo: Number(current.consumo),
          valor: Number(current.valor),
          incremento_consumo: null,
          incremento_valor: null
        };
        
        return {
          consumo: Number(current.consumo),
          valor: Number(current.valor),
          incremento_consumo: Number(current.consumo) - Number(prev.consumo),
          incremento_valor: Number(current.valor) - Number(prev.valor)
        };
      };

      const comparativa = {
        total: {
          valor: Number(mostRecent.total),
          incremento_valor: previous ? Number(mostRecent.total) - Number(previous.total) : null
        },
        servicios: {
          acueducto: compareService(mostRecent.acueducto, previous?.acueducto),
          alcantarillado: compareService(mostRecent.alcantarillado, previous?.alcantarillado),
          energia: compareService(mostRecent.energia, previous?.energia),
          gas: compareService(mostRecent.gas, previous?.gas),
          aseo: compareService(mostRecent.aseo, previous?.aseo)
        }
      };

      return res.status(200).json({
        contrato,
        mes_actual: mostRecent.periodo,
        mes_anterior: previous?.periodo || null,
        historial_reciente: facturas.map(f => ({
          periodo: f.periodo,
          total: Number(f.total)
        })),
        comparativa
      });
    } catch (error: any) {
      return res.status(500).json({ 
        error: 'Internal server error', 
        details: error.message 
      });
    }
  }
}
