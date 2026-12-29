(() => {
  const dialog = document.getElementById("walkthrough");
  const form = document.getElementById("walk-form");
  const action = form.querySelector("button");
  const error = document.getElementById("walk-error");
  const title = document.getElementById("walk-title");
  const done = document.getElementById("walk-done");
  const open = event => {
    event?.preventDefault();
    if (dialog.open) return;
    form.elements.preferredDate.min = new Date().toLocaleDateString("sv-SE", {timeZone:"America/Denver"});
    dialog.showModal();
    title.focus();
  };
  document.querySelectorAll('a[href="#pilot"]').forEach(link => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", open);
  });
  document.getElementById("stBtn").onclick = open;
  document.getElementById("walk-close").onclick = () => dialog.close();
  done.querySelector("button").onclick = () => dialog.close();
  if (location.hash === "#pilot") open();

  form.onsubmit = async event => {
    event.preventDefault();
    if (action.disabled) return;
    action.disabled = true;
    action.textContent = "Sending…";
    error.hidden = true;
    const source = {};
    const params = new URLSearchParams(location.search);
    for (const key of ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","qr"]) {
      const value = params.get(key)?.trim();
      if (value && /^[\p{L}\p{N} ._~:+/-]{1,100}$/u.test(value)) source[key] = value;
    }
    try {
      const response = await fetch("https://book.parklinecarcare.com/api/walkthrough", {
        method: "POST", credentials: "omit", redirect: "error", referrerPolicy: "no-referrer",
        headers: {"Content-Type": "application/json"}, signal: AbortSignal.timeout(15000),
        body: JSON.stringify({...Object.fromEntries(new FormData(form)), source}),
      });
      if (response.status !== 202) {
        error.textContent = response.status === 429 ? "Please wait 15 minutes before trying again."
          : response.status === 422 ? "Check your details, including email, phone and preferred date."
          : "We couldn’t confirm receipt. Please try again or call (720) 927-0053.";
        error.hidden = false;
        return;
      }
      form.reset();
      form.hidden = true;
      title.textContent = "Request received";
      done.hidden = false;
      title.focus();
    } catch {
      error.textContent = "We couldn’t confirm receipt. Check your connection and try again.";
      error.hidden = false;
    } finally {
      action.disabled = false;
      action.textContent = "Send request →";
    }
  };
})();
