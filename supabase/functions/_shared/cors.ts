export const corsResponse = (response: Response) => {
  response.headers.append('Access-Control-Allow-Origin', '*');
  response.headers.append('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.headers.append(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization, apikey, x-client-info',
  );
  return response;
};
