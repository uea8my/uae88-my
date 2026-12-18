document.addEventListener("DOMContentLoaded", () => {
  const path = (location.pathname || "").toLowerCase();
  const isLander = path.endsWith("lander.html");
  if (!isLander) return;

  // Prevent double rendering
  if (document.querySelector(".modal-backdrop")) return;

  setTimeout(() => {
  // Create popup
  const bd = document.createElement("div");
  bd.className = "modal-backdrop cookie-modal-backdrop";
  bd.classList.add("cookie-modal-backdrop--betfinal");
  bd.innerHTML = `
    <div class="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
      <button class="cookie-modal-close" id="gn-dismiss" type="button" aria-label="Close">×</button>
      <div class="cookie-illustration" role="img" aria-label="Chocolate chip cookie">
        <svg viewBox="0 0 160 160" aria-hidden="true">
          <circle cx="80" cy="80" r="72" fill="#d88d53"/>
          <circle cx="77" cy="75" r="68" fill="#f3b36c"/>
          <g fill="#60382f">
            <circle cx="62" cy="29" r="8"/><circle cx="107" cy="45" r="8"/>
            <circle cx="42" cy="65" r="8"/><circle cx="78" cy="57" r="8"/>
            <circle cx="132" cy="89" r="7"/><circle cx="77" cy="91" r="8"/>
            <circle cx="51" cy="108" r="8"/><circle cx="103" cy="116" r="8"/>
            <circle cx="82" cy="137" r="8"/><circle cx="113" cy="78" r="7"/>
          </g>
        </svg>
      </div>
      <div class="cookie-modal-content">
        <div class="cookie-brand" aria-label="UEA8"><span>UEA</span><span>8</span></div>
        <h2 id="cookie-title">Age Verification (18+)</h2>
        <p>This site is intended for adults only. Please confirm that you are at least 18 years old to continue.</p>
        <div class="cookie-modal-actions">
          <button class="cookie-button cookie-button-accept" id="gn-yes" type="button">I am 18 or older</button>
          <button class="cookie-button cookie-button-decline" id="gn-close" type="button">I am under 18</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(bd);
  bd.style.display = "flex";

  const close = () => {
    bd.style.display = "none";
    bd.remove();
  };

  /**
   * LANDER LOGIC (Redirect on both buttons)
   */
  const landerRedirect = "https://www.uea8gaming1.com/en-my/register?affid=2789";

  document.getElementById("gn-yes").addEventListener("click", () => {
    window.location.href = landerRedirect;
  });

  document.getElementById("gn-close").addEventListener("click", () => {
    window.location.href = landerRedirect;
  });
  document.getElementById("gn-dismiss").addEventListener("click", () => {
    document.getElementById("gn-close").click();
  });
  },   300);//Delay to avoid flash of content
});
