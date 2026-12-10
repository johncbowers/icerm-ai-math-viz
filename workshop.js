const canvas = document.querySelector("#circle");
const context = canvas.getContext("2d");
const points = document.querySelector("#points");
const factor = document.querySelector("#factor");
const reset = document.querySelector("#reset");

function drawCircle() {
  const count = Number(points.value);
  const multiplier = Number(factor.value);
  document.querySelector("#points-value").value = String(count);
  document.querySelector("#factor-value").value = String(multiplier);
  canvas.setAttribute("aria-label", `Modular multiplication circle with ${count} points and multiplier ${multiplier}.`);

  const center = canvas.width / 2;
  const radius = center - 30;
  const positions = Array.from({ length: count }, (_, index) => {
    const angle = 2 * Math.PI * index / count - Math.PI / 2;
    return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
  });

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#526d82";
  context.beginPath();
  context.arc(center, center, radius, 0, 2 * Math.PI);
  context.stroke();

  context.strokeStyle = "rgba(20, 93, 132, .42)";
  positions.forEach(([x, y], index) => {
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(...positions[(index * multiplier) % count]);
    context.stroke();
  });

  context.fillStyle = "#174c72";
  context.font = "13px system-ui";
  context.textAlign = "center";
  context.textBaseline = "middle";
  positions.forEach(([x, y], index) => {
    context.beginPath();
    context.arc(x, y, count <= 24 ? 3 : 1.5, 0, 2 * Math.PI);
    context.fill();
    if (count <= 16) {
      context.fillText(String(index), center + (x - center) * 1.12, center + (y - center) * 1.12);
    }
  });
}

if (context) {
  points.disabled = factor.disabled = reset.disabled = false;
  points.addEventListener("input", drawCircle);
  factor.addEventListener("input", drawCircle);
  reset.addEventListener("click", () => {
    points.value = points.defaultValue;
    factor.value = factor.defaultValue;
    drawCircle();
  });
  drawCircle();
}

document.querySelectorAll(".copy").forEach(button => {
  button.hidden = false;
  button.addEventListener("click", async () => {
    const prompt = button.parentElement.querySelector("pre");
    const status = button.parentElement.querySelector(".copy-status");
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      status.textContent = "Copied.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(prompt);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Selected. Press Ctrl+C or Command+C to copy.";
    }
  });
});
