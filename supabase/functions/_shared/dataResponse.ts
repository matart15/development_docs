import { corsResponse } from './cors.ts';

export const dataResponse = (data: unknown, requestId: string) => {
  if (typeof data === 'object') {
    console.log(
      `🔄 [${requestId}] Handler output is an object:`,
      JSON.stringify(data, null, 2),
    );
  } else {
    console.log(`🔄 [${requestId}] Handler output is not an object:`, data);
  }

  const response = corsResponse(
    new Response(
      JSON.stringify({
        success: true,
        data,
      }),
      {
        headers: { 'Content-Type': 'application/json' },
        status: 200,
      },
    ),
  );
  return response;
};
