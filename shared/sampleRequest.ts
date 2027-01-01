import { z } from "zod";

export const SAMPLE_VARIANTS = ["BM7", "BM8", "BM6", "Not sure"] as const;

export const sampleRequestSchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  organization: z.string().trim().max(200).optional().default(""),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(60).optional().default(""),
  country: z.string().trim().min(2).max(120),
  crop: z.string().trim().min(2).max(200),
  farmArea: z.string().trim().max(120).optional().default(""),
  variant: z.enum(SAMPLE_VARIANTS).default("BM7"),
  message: z.string().trim().max(2000).optional().default(""),
  /** Honeypot field: real visitors never fill it. */
  website: z.string().max(200).optional().default(""),
});

export type SampleRequestPayload = z.input<typeof sampleRequestSchema>;

export type SampleRequestResponse =
  | { success: true; reference: string | null }
  | { success: false; error: string };
