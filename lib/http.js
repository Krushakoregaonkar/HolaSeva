export const fail = (message, status = 400, extra = {}) =>
  Response.json({ error: message, ...extra }, { status });

export function handle(fn) {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (e) {
      console.error(e);
      return fail("Something went wrong on the server", 500);
    }
  };
}
