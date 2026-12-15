import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { createServiceRequest } from "./queries/serviceRequests";

const serviceRequestInput = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[0-9+()\-\s.]+$/),
  email: z.string().trim().email().max(320).optional(),
  service: z.enum(["towing", "mechanic", "not-sure"]),
  zipCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/),
  vehicle: z.string().trim().max(120).optional(),
  details: z.string().trim().min(10).max(2000),
  website: z.string().max(0).optional(),
});

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  serviceRequests: createRouter({
    create: publicQuery
      .input(serviceRequestInput)
      .mutation(async ({ input }) => {
        const { website: _honeypot, ...request } = input;
        const id = await createServiceRequest(request);
        return {
          ok: true as const,
          reference: `SM-${id.toString().padStart(5, "0")}`,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
