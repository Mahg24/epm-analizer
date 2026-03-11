import { Router } from 'express';
import { EpmController } from '../controllers/epm.controller';
import { validate } from '../middlewares/validate.middleware';
import { SaveDataSchema, ReportQuerySchema } from '../schemas/epm.schema';

const router = Router();
const epmController = new EpmController();

router.post('/save-data', validate(SaveDataSchema), epmController.saveData);
router.get('/report', validate(ReportQuerySchema), epmController.getReport);

export default router;
