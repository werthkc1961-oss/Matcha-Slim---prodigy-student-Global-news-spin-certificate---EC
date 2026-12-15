export async function onRequestPost(context) {
  try {
    const formData = await context.request.formData();
    const name = formData.get("name") || "";
    const phone = formData.get("phone") || "";
    const clickid = formData.get("clickid") || "";

    const apiKey = "a06dc8dd12799f3cd739752e7211b8f6";
    const offerId = "34834";
    const countryCode = "RS";
    const baseUrl = "https://newest-offers.com";

    const ip =
      context.request.headers.get("CF-Connecting-IP") ||
      context.request.headers.get("X-Forwarded-For") ||
      "";
    const userAgent = context.request.headers.get("User-Agent") || "";

    const params = new URLSearchParams({
      api_key: apiKey,
      name: name,
      phone: phone,
      offer_id: offerId,
      country_code: countryCode,
      base_url: baseUrl,
      ip: ip,
      referrer: baseUrl,
      user_agent: userAgent,
      clickid: clickid,
    });

    const sub = "api";
    const dom = "adcombo";
    const tld = "com";
    const path = "/api/v2/order/create/?";
    const url = "https://" + sub + "." + dom + "." + tld + path + params.toString();

    await fetch(url, {
      method: "GET",
    });

    return Response.redirect(new URL("/thankyou.html", context.request.url).toString(), 302);
  } catch (err) {
    return Response.redirect(new URL("/thankyou.html", context.request.url).toString(), 302);
  }
}
