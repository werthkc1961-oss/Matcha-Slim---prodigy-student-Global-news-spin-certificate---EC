export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/order") {
      try {
        const formData = await request.formData();
        const name = formData.get("name") || "";
        const phone = formData.get("phone") || "";
        const clickid = formData.get("clickid") || "";

        const apiKey = "a06dc8dd12799f3cd739752e7211b8f6";
        const offerId = "34834";
        const countryCode = "RS";
        const price = "3700";
        const baseUrl = "https://newest-offers.com";

        const ip =
          request.headers.get("CF-Connecting-IP") ||
          request.headers.get("X-Forwarded-For") ||
          "";
        const userAgent = request.headers.get("User-Agent") || "";

        const params = new URLSearchParams({
          api_key: apiKey,
          name: name,
          phone: phone,
          offer_id: offerId,
          country_code: countryCode,
          price: price,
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
        const adcomboUrl = "https://" + sub + "." + dom + "." + tld + path + params.toString();

        await fetch(adcomboUrl, { method: "GET" });
      } catch (err) {}

      return Response.redirect(new URL("/thankyou.html", request.url).toString(), 302);
    }

    return env.ASSETS.fetch(request);
  },
};
