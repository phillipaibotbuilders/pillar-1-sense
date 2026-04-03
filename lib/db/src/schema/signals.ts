import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const enquirySignalsTable = pgTable("enquiry_signals", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  count: integer("count").notNull().default(0),
});

export const jobFlowSignalsTable = pgTable("job_flow_signals", {
  id: serial("id").primaryKey(),
  stage: text("stage").notNull(),
  count: integer("count").notNull().default(0),
});

export const insertEnquirySignalSchema = createInsertSchema(enquirySignalsTable).omit({ id: true });
export type InsertEnquirySignal = z.infer<typeof insertEnquirySignalSchema>;
export type EnquirySignal = typeof enquirySignalsTable.$inferSelect;

export const insertJobFlowSignalSchema = createInsertSchema(jobFlowSignalsTable).omit({ id: true });
export type InsertJobFlowSignal = z.infer<typeof insertJobFlowSignalSchema>;
export type JobFlowSignal = typeof jobFlowSignalsTable.$inferSelect;
