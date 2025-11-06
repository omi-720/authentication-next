export const runtime = "edge";

export async function GET() {
  return new Response(JSON.stringify({ 
    timestamp: Date.now(),
    message: "Fast edge response",
    edge: true 
  }), {
    headers: { 
      "content-type": "application/json",
      "cache-control": "no-cache"
    }
  });
}
