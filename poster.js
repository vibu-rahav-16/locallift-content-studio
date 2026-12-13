"use strict";

const form = document.querySelector("#poster-form");
const canvas = document.querySelector("#poster-canvas");
const placeholder = document.querySelector("#poster-placeholder");
const downloadButton = document.querySelector("#download-poster");
const caption = document.querySelector("#poster-caption");

const themes = {
  garden: {
    background: "#d5ef76",
    ink: "#1d2925",
    accent: "#2f664f",
    shape: "#f7f6f0",
  },
  sunset: {
    background: "#f4c9a5",
    ink: "#38261f",
    accent: "#8d4936",
    shape: "#fff2df",
  },
  night: {
    background: "#263d54",
    ink: "#fff8e9",
    accent: "#d5ef76",
    shape: "#38576c",
  },
};

function wrapText(context, text, maxWidth, maxLines) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let line = "";

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) break;
    } else {
      line = candidate;
    }
  }

  if (line && lines.length < maxLines) lines.push(line);
  const consumed = lines.join(" ").length;
  if (consumed < text.trim().length && lines.length) {
    let last = lines.length - 1;
    while (lines[last].length && context.measureText(`${lines[last]}…`).width > maxWidth) {
      lines[last] = lines[last].slice(0, -1);
    }
    lines[last] = `${lines[last].trimEnd()}…`;
  }
  return lines;
}

function drawWrapped(context, text, x, y, maxWidth, lineHeight, maxLines) {
  const lines = wrapText(context, text, maxWidth, maxLines);
  lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
  return lines.length;
}

function drawPoster(brief) {
  const context = canvas.getContext("2d");
  if (!context) {
    caption.textContent = "Your browser could not create the poster. Try a current browser.";
    return false;
  }

  const theme = themes[brief.style] || themes.garden;
  const width = canvas.width;
  const height = canvas.height;
  const margin = 92;

  context.clearRect(0, 0, width, height);
  context.fillStyle = theme.background;
  context.fillRect(0, 0, width, height);

  context.fillStyle = theme.shape;
  context.beginPath();
  context.arc(width - 95, 92, 175, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 0.3;
  context.beginPath();
  context.arc(55, height - 90, 225, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;

  context.fillStyle = theme.accent;
  context.font = "700 23px 'DM Sans', sans-serif";
  context.textBaseline = "top";
  context.fillText("A LOCAL BUSINESS", margin, 85);
  context.fillRect(margin, 130, 88, 7);

  context.fillStyle = theme.ink;
  context.font = "800 48px 'Manrope', sans-serif";
  const businessLines = drawWrapped(context, brief.businessName, margin, 174, width - margin * 2, 58, 2);

  context.fillStyle = theme.accent;
  context.font = "700 21px 'DM Sans', sans-serif";
  context.fillText(`MADE FOR ${brief.audience.toLocaleUpperCase()}`.slice(0, 64), margin, 174 + businessLines * 58 + 28);

  const offerY = 360 + Math.max(0, businessLines - 1) * 55;
  context.fillStyle = theme.ink;
  context.font = "800 78px 'Manrope', sans-serif";
  const offerLines = drawWrapped(context, brief.offer, margin, offerY, width - margin * 2, 91, 4);

  const aboutY = offerY + offerLines * 91 + 38;
  context.fillStyle = theme.ink;
  context.globalAlpha = 0.82;
  context.font = "500 32px 'DM Sans', sans-serif";
  drawWrapped(context, brief.about, margin, aboutY, width - margin * 2, 44, 4);
  context.globalAlpha = 1;

  const actionY = Math.min(height - 260, Math.max(aboutY + 205, 930));
  context.fillStyle = theme.accent;
  context.beginPath();
  context.roundRect(margin, actionY, width - margin * 2, 104, 12);
  context.fill();
  context.fillStyle = theme.background;
  context.font = "700 33px 'DM Sans', sans-serif";
  drawWrapped(context, brief.callToAction, margin + 28, actionY + 32, width - margin * 2 - 56, 40, 2);

  context.fillStyle = theme.ink;
  context.globalAlpha = 0.65;
  context.font = "600 19px 'DM Sans', sans-serif";
  context.fillText("MADE WITH CARE · MADE FOR YOUR COMMUNITY", margin, height - 84);
  context.globalAlpha = 1;
  canvas.setAttribute("aria-label", `Poster for ${brief.businessName}: ${brief.offer}`);
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const brief = {
    businessName: data.get("businessName").trim(),
    about: data.get("about").trim(),
    audience: data.get("audience").trim(),
    offer: data.get("offer").trim(),
    callToAction: data.get("callToAction").trim(),
    style: data.get("style"),
  };

  if (!drawPoster(brief)) return;
  canvas.hidden = false;
  placeholder.hidden = true;
  downloadButton.hidden = false;
  caption.textContent = "Draft created from your brief. Check the wording before sharing.";
});

downloadButton.addEventListener("click", () => {
  const data = new FormData(form);
  const businessName = String(data.get("businessName") || "local-business")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  canvas.toBlob((blob) => {
    if (!blob) {
      caption.textContent = "Could not download the image. Please try again.";
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${businessName || "local-business"}-poster.png`;
    link.click();
    URL.revokeObjectURL(url);
  }, "image/png");
});
