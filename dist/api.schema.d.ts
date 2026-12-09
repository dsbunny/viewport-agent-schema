import * as z from "zod";
export declare const ViewportAgentPingResponseSchema: z.ZodObject<{
    ping: z.ZodLiteral<"pong">;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>;
export type ViewportAgentPingResponse = z.infer<typeof ViewportAgentPingResponseSchema>;
export declare const GetScreenshotResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetScreenshotResponse">;
    width: z.ZodNumber;
    height: z.ZodNumber;
    date: z.ZodUnion<readonly [z.ZodISODate, z.ZodISODateTime]>;
    uri: z.ZodURL;
}, z.core.$strip>;
export type GetScreenshotResponse = z.infer<typeof GetScreenshotResponseSchema>;
export declare const ViewportAgentBodySchema: z.ZodUnion<readonly []>;
export type ViewportAgentBody = z.infer<typeof ViewportAgentBodySchema>;
export declare const ViewportAgentResponseSchema: z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"GetScreenshotResponse">;
    width: z.ZodNumber;
    height: z.ZodNumber;
    date: z.ZodUnion<readonly [z.ZodISODate, z.ZodISODateTime]>;
    uri: z.ZodURL;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"ErrorResponse">;
    code: z.ZodString;
    message: z.ZodString;
    detail: z.ZodString;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>]>;
export type ViewportAgentResponse = z.infer<typeof ViewportAgentResponseSchema>;
export declare const ViewportIdParamsSchema: z.ZodObject<{
    viewport_id: z.ZodString;
}, z.core.$strip>;
export type ViewportIdParams = z.infer<typeof ViewportIdParamsSchema>;
//# sourceMappingURL=api.schema.d.ts.map