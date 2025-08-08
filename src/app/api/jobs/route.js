export async function GET(req) {
  const { searchParams } = new URL(req.url);
  
  const countryid = searchParams.get("countryid");
  let apiUrl = "https://staffnip.com/jobs?company=Skywalk%20Global";
  if (countryid) {
    apiUrl += `&countryid=${countryid}`;
  }

  const res = await fetch(apiUrl);

  if (!res.ok) {
    return new Response("Failed to fetch jobs", { status: 500 });
  }

  const data = await res.json();
  return Response.json(data.data);
}