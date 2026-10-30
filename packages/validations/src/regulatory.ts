import { z } from "zod";
import { RegulatoryServiceType } from "@ayursetu/types";

export const createRegulatoryCaseSchema = z.object({
  serviceType: z.nativeEnum(RegulatoryServiceType),
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z
    .string()
    .min(20, "Please provide detailed information regarding the case"),
  organizationId: z.string().uuid("Invalid organization ID"),
  targetProductCategory: z.string().optional(),
  existingLicenseNumber: z.string().optional(),
});

export type CreateRegulatoryCaseInput = z.infer<
  typeof createRegulatoryCaseSchema
>;
