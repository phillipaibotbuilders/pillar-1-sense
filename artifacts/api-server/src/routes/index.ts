import { Router, type IRouter } from "express";
import healthRouter from "./health";
import senseRouter from "./sense";

const router: IRouter = Router();

router.use(healthRouter);
router.use(senseRouter);

export default router;
