export async function GET() {
  const id = process.env.ZEFFY_CAMPAIGN_ID;
  const response = await fetch(
    `https://api.zeffy.com/api/v1/payments?campaign=${id}&limit=100`,
    { headers: { Authorization: `Bearer ${process.env.ZEFFY_API_KEY}` } }
  );
  const data = await response.json();
  return Response.json(data, { status: response.status });
}