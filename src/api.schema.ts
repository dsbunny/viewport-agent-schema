// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
//
// `@type` field is optional for requests with no other required fields.
//
// Query and path parameters together with schema fields all follow snake_case
// convention for consistency with the API design.
//
// Schema and type names follow PascalCase convention for consistency with the
// API design.

import * as z from "zod";
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
import { ErrorResponseSchema } from "@dsbunny/error-schema";

export const ViewportAgentPingResponseSchema = z.object({
	ping: z.literal('pong'),
	timestamp: z.iso.datetime(),
}).register(dsbunnyRegistry, {
	id: 'ViewportAgentPingResponseSchema',
	description: 'Viewport Agent ping response schema',
});
export type ViewportAgentPingResponse = z.infer<typeof ViewportAgentPingResponseSchema>;

export const GetScreenshotRequestSchema = z.object({
	'@type': z.literal('GetScreenshotRequest')
		.describe('Type of the get screenshot request'),
}).optional().register(dsbunnyRegistry, {
	id: 'GetScreenshotRequestSchema',
	description: 'Get screenshot request schema',
});
export type GetScreenshotRequest = z.infer<typeof GetScreenshotRequestSchema>;

export const GetScreenshotResponseSchema = z.object({
	'@type': z.literal('GetScreenshotResponse')
		.describe('Type of the get screenshot response'),
	width: z.number()
		.describe('The width of the screenshot in pixels'),
	height: z.number()
		.describe('The height of the screenshot in pixels'),
	date: z.union([z.iso.date(), z.iso.datetime()])
		.describe('The date and time when the screenshot was taken'),
	uri: z.url()
		.describe('The data URI of the screenshot'),
}).register(dsbunnyRegistry, {
	id: 'GetScreenshotResponseSchema',
	description: 'Get screenshot response schema',
});
export type GetScreenshotResponse = z.infer<typeof GetScreenshotResponseSchema>;

// #region API
export const ViewportAgentRequestSchema = z.union([
	GetScreenshotRequestSchema,
]).register(dsbunnyRegistry, {
	id: 'ViewportAgentRequestSchema',
	description: 'Viewport Agent request schema',
});
export type ViewportAgentRequest = z.infer<typeof ViewportAgentRequestSchema>;

export const ViewportAgentResponseSchema = z.union([
	GetScreenshotResponseSchema,
	ErrorResponseSchema,
]).register(dsbunnyRegistry, {
	id: 'ViewportAgentResponseSchema',
	description: 'Viewport Agent response schema',
});
export type ViewportAgentResponse = z.infer<typeof ViewportAgentResponseSchema>;
// #endregion

export const ViewportIdParamsSchema = z.object({
	viewport_id: z.string(),
}).register(dsbunnyRegistry, {
	id: 'ViewportIdParamsSchema',
	description: 'ViewportIdParams schema',
});
export type ViewportIdParams = z.infer<typeof ViewportIdParamsSchema>;
