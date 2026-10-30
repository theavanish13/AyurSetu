import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(3, "Product name must be at least 3 characters"),
  description: z.string().min(10, "Product description is required"),
  manufacturerId: z.string().uuid(),
  ayushLicenseNumber: z.string().min(5, "Valid AYUSH license number required"),
  retailPrice: z.number().positive("Retail price must be greater than zero"),
  wholesalePrice: z
    .number()
    .positive("Wholesale price must be greater than zero")
    .optional(),
  moq: z.number().int().min(1, "MOQ must be at least 1").default(1),
  category: z.string().min(2),
  tags: z.array(z.string()).default([]),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
