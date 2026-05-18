import { Router, type IRouter } from "express";
import healthRouter from "./health";
import storageRouter from "./storage";
import portfolioRouter from "./portfolio";
import leadRouter from "./lead";

const router: IRouter = Router();

router.use(healthRouter);
router.use(storageRouter);
router.use(portfolioRouter);
router.use(leadRouter);

export default router;
