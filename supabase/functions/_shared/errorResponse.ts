import { corsResponse } from './cors.ts';

const SERVER_ERROR_STRING = 'サーバーエラーが発生しました。';
// Predefined error codes with display messages
export const ERROR_CODES = {
  // base - only keeping the ones actually used
  UNHANDLED: SERVER_ERROR_STRING,
  VALIDATION_ERROR: '入力値が不正です。入力値を確認してください。',
  UNAUTHORIZED: '権限がありません。',
  NOT_FOUND: 'リソースが見つかりません。',
  // Add new error codes from frontend schema
  RATE_LIMIT_EXCEEDED: 'Too many requests. Please try again later.',
  AUTHENTICATION_REQUIRED: 'Authentication required. Please log in.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT_ERROR: 'Request timed out. Please try again.',
  INVALID_HTML: 'Invalid HTML content provided.',
  CONTENT_TOO_LARGE: 'Content is too large.',
  TOO_MANY_BUTTONS: 'Too many buttons in popup.',
  INVALID_ACTION: 'Invalid action specified.',
  NESTED_POPUP_TOO_DEEP: 'Nested popup is too deep.',
  CONTENT_STRUCTURE_ERROR: 'Invalid content structure.',
  PERMISSION_DENIED: 'Permission denied.',
};

export class CustomError extends Error {
  code: string;
  displayMessage: string;
  // deno-lint-ignore no-explicit-any
  extra: any;

  constructor(
    code: keyof typeof ERROR_CODES,
    options?: {
      displayMessage?: string;
      // deno-lint-ignore no-explicit-any
      extra?: any;
    },
  ) {
    super(options?.displayMessage || ERROR_CODES[code]);
    this.code = code;
    this.displayMessage = options?.displayMessage || ERROR_CODES[code];
    this.extra = options?.extra;
  }

  errorResponse = (requestId: string) => {
    // Map error codes to appropriate HTTP status codes
    const statusMap: Record<string, number> = {
      UNHANDLED: 500,
      VALIDATION_ERROR: 400,
      UNAUTHORIZED: 401,
      NOT_FOUND: 404,
      RATE_LIMIT_EXCEEDED: 429,
      AUTHENTICATION_REQUIRED: 401,
      NETWORK_ERROR: 503,
      TIMEOUT_ERROR: 408,
      INVALID_HTML: 400,
      CONTENT_TOO_LARGE: 400,
      TOO_MANY_BUTTONS: 400,
      INVALID_ACTION: 400,
      NESTED_POPUP_TOO_DEEP: 400,
      CONTENT_STRUCTURE_ERROR: 400,
      PERMISSION_DENIED: 403,
    };

    const status = statusMap[this.code] || 500;

    // Convert to error response format
    const errorResponse = {
      code: this.code as string, // Type assertion needed since backend codes might not match frontend enum
      message: this.displayMessage,
      details: this.extra ? { extra: this.extra } : undefined,
    };
    // eslint-disable-next-line no-console
    console.log(
      `❌ [${requestId}] Output validation failed`,
      this.code,
      this.displayMessage,
      this.extra,
    );
    return corsResponse(
      new Response(
        JSON.stringify({
          success: false,
          error: errorResponse,
        }),
        {
          headers: { 'Content-Type': 'application/json' },
          status,
        },
      ),
    );
  };
}
