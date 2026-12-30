export async function GET() {
    const response = await fetch("https://api.zeffy.com/api/v1/campaigns", {
    headers: { Authorization: `Bearer ${process.env.ZEFFY_API_KEY}` },
  });
  const data = await response.json();
  return Response.json(data, { status: response.status });
}