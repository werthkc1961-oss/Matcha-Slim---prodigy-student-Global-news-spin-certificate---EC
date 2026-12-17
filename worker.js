<script>
  async function submitOcapsOrder(btn) {
    const nameEl = document.querySelector('[name="name"]');
    const phoneEl = document.querySelector('[name="phone"]');
    const name = nameEl ? nameEl.value.trim() : "";
    const phone = phoneEl ? phoneEl.value.trim() : "";
    if (!name || !phone) {
      alert("Unesite ime i broj telefona.");
      return;
    }
    const allClickIds = new URLSearchParams(window.location.search).getAll("clickid").filter(Boolean);
    const clickid = allClickIds.length ? allClickIds[allClickIds.length - 1] : "";
    const body = new URLSearchParams({ name, phone, clickid });
    try {
      await fetch("/order", { method: "POST", body });
    } catch (e) {}
    window.location.href = "/thankyou.html";
  }
</script>
