// supabase/functions/_shared/requestHandler.ts

import { z } from 'zod';

import { dataResponse } from './dataResponse.ts';
import { CustomError } from './errorResponse.ts';
import { checkAndIncrementRateLimit } from './rateLimit.ts';
import { getAuthUserId } from './supabaseClient.ts';

// Request context schema (internal backend use only)
export const RequestContextSchema = z.object({
  requestId: z.string(),
  userId: z.string(),
  startTime: z.number(),
  headers: z.record(z.string(), z.unknown()),
  origin: z.string().optional(),
});

// TypeScript types derived from schemas
export type RequestContext = z.infer<typeof RequestContextSchema>;

export type RequestHandlerOptions<T> = {
  requireAuth?: boolean;
  validatePayload?: (payload: unknown) => payload is T;
  rateLimit?: {
    requestsPerMinute: number;
    keyPrefix: string;
  };
  activityLogging?: {
    eventType: string;
    getPayload: (context: RequestContext, data: T) => Record<string, unknown>;
  };
};

export async function handleRequest<T, R extends z.ZodTypeAny>(
  req: Request,
  handler: (context: RequestContext, payload: T) => Promise<z.infer<R>>,
  options: RequestHandlerOptions<T> = {},
): Promise<Response> {
  const startTime = Date.now();
  let requestBody: T | unknown = null;
  let responseBody: unknown = null;
  const requestId = crypto.randomUUID();

  console.log(`🚀 [${requestId}] Request started:`, {
    method: req.method,
    url: req.url,
    headers: Object.fromEntries(req.headers.entries()),
  });

  try {
    // Handle OPTIONS requests for CORS
    if (req.method === 'OPTIONS') {
      const response = new Response(null, {
        status: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers':
            'Content-Type, Authorization, apikey, x-client-info',
        },
      });
      console.log(`✅ [${requestId}] OPTIONS response:`, {
        status: response.status,
        headers: Object.fromEntries(response.headers.entries()),
      });
      return response;
    }

    // Extract headers and user ID
    const headers = Object.fromEntries(req.headers.entries());
    let userId: string | null = null;

    // Extract user ID from JWT token if authorization header is present
    if (headers.authorization) {
      try {
        userId = await getAuthUserId(req);
      } catch {
        userId = null;
      }
    }

    // Create context
    const context: RequestContext = {
      requestId,
      userId: userId || 'anonymous',
      startTime: Date.now(),
      headers,
      origin: headers.origin,
    };

    // Request started

    // Check authentication if required
    if (options.requireAuth && !userId) {
      // Authentication failed
      throw new CustomError('AUTHENTICATION_REQUIRED', {
        displayMessage: 'Authentication required',
        extra: {
          userId,
          headers,
        },
      });
    }

    // Parse request body
    requestBody = await req.json();
    console.log(
      `➡️ [${requestId}] ~ requestBody:`,
      JSON.stringify(requestBody, null, 2),
    );

    // Input payload parsed

    // Validate payload if validator provided
    if (options.validatePayload && !options.validatePayload(requestBody)) {
      // Payload validation failed
      throw new CustomError('VALIDATION_ERROR', {
        displayMessage: 'Invalid payload format',
      });
    }

    // Check rate limit if configured
    if (options.rateLimit) {
      const rateLimitOk = await checkAndIncrementRateLimit(
        userId || 'anonymous',
        options.rateLimit,
      );
      if (!rateLimitOk) {
        // Rate limit exceeded
        throw new CustomError('RATE_LIMIT_EXCEEDED', {
          displayMessage: 'Too many requests. Please try again later.',
        });
      }
    }

    // Call the handler
    const result = await handler(context, requestBody as T);
    responseBody = result;

    const duration = Date.now() - startTime;
    console.log(
      `✅ [${requestId}] Request completed successfully in ${duration}ms`,
    );

    return dataResponse(result, requestId);
  } catch (error) {
    const duration = Date.now() - startTime;

    // Log error with emoji
    console.error(`💥 [${requestId}] Request failed after ${duration}ms:`, {
      error: error instanceof Error ? error.message : JSON.stringify(error),
      stack: error instanceof Error ? error.stack : undefined,
      input: requestBody ? JSON.stringify(requestBody, null, 2) : 'No input',
      output: responseBody
        ? JSON.stringify(responseBody, null, 2)
        : 'No output',
    });

    if (error instanceof CustomError) {
      return error.errorResponse(requestId);
    }

    const unhandledError = new CustomError('UNHANDLED', {
      displayMessage: 'An unexpected error occurred',
    });
    return unhandledError.errorResponse(requestId);
  }
}
