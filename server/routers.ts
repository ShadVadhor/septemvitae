import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createSampleRequest } from "./db";

export const sampleRequestInput = z.object({
  fullName: z.string().trim().min(2).max(160),
  organization: z.string().trim().max(200).optional().default(""),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(60).optional().default(""),
  country: z.string().trim().min(2).max(120),
  crop: z.string().trim().min(2).max(200),
  farmArea: z.string().trim().max(120).optional().default(""),
  variant: z.enum(["BM7", "BM8", "BM6", "Not sure"]).default("BM7"),
  message: z.string().trim().max(2000).optional().default(""),
  /** Honeypot field: real visitors never fill it. */
  website: z.string().max(200).optional().default(""),
});

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  samples: router({
    submit: publicProcedure.input(sampleRequestInput).mutation(async ({ input }) => {
      // Silently accept bot submissions that fill the honeypot.
      if (input.website) {
        return { success: true, reference: null } as const;
      }
      const { website: _website, ...fields } = input;
      const { id } = await createSampleRequest(fields);
      return { success: true, reference: id ? `SV-${String(id).padStart(5, "0")}` : null } as const;
    }),
  }),
});

export type AppRouter = typeof appRouter;
