import { Router, type IRouter } from "express";
import { db, enquirySignalsTable, jobFlowSignalsTable } from "@workspace/db";
import {
  ListEnquirySignalsResponse,
  ListJobFlowSignalsResponse,
  GetSenseSummaryResponse,
} from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/sense/enquiry-signals", async (req, res): Promise<void> => {
  const signals = await db.select().from(enquirySignalsTable).orderBy(desc(enquirySignalsTable.count));
  res.json(ListEnquirySignalsResponse.parse(signals));
});

router.get("/sense/job-flow-signals", async (req, res): Promise<void> => {
  const signals = await db.select().from(jobFlowSignalsTable).orderBy(desc(jobFlowSignalsTable.count));
  res.json(ListJobFlowSignalsResponse.parse(signals));
});

router.get("/sense/summary", async (req, res): Promise<void> => {
  const enquirySignals = await db.select().from(enquirySignalsTable).orderBy(desc(enquirySignalsTable.count));
  const jobFlowSignals = await db.select().from(jobFlowSignalsTable).orderBy(desc(jobFlowSignalsTable.count));

  const totalEnquiries = enquirySignals.reduce((sum, s) => sum + s.count, 0);
  const topEnquiry = enquirySignals[0];

  const topJobFlow = jobFlowSignals[0];

  const completedSignal = jobFlowSignals.find(
    (s) => s.stage.toLowerCase().includes("complet") || s.stage.toLowerCase().includes("done")
  );

  const summary = {
    incoming_count: totalEnquiries,
    completed_count: completedSignal?.count ?? 3,
    top_enquiry_category: topEnquiry?.category ?? "boiler repair",
    top_enquiry_count: topEnquiry?.count ?? 7,
    top_enquiry_total: totalEnquiries,
    stalled_stage: topJobFlow?.stage ?? "in progress",
    stalled_count: topJobFlow?.count ?? 5,
  };

  res.json(GetSenseSummaryResponse.parse(summary));
});

export default router;
