const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const spinBtn = document.getElementById("spinBtn");
const result = document.getElementById("result");

// 轉盤獎項
const prizes = [
  "大吉",
  "中吉",
  "小吉",
  "吉",
  "末吉",
  "凶",
  "大凶",
];

// 每個區塊的顏色
const colors = [
  "#FF6384",
  "#36A2EB",
  "#FFCE56",
  "#9966FF",
  "#4BC0C0",
  "#FF9F40",
  "#C9CBCF",
  "#E879F9"
];

const count = prizes.length;
const arc = Math.PI * 2 / count;

let rotation = 0;
let spinning = false;

// 繪製轉盤
function drawWheel() {
  const center = 250;
  const radius = 240;

  ctx.clearRect(0, 0, 500, 500);

  for (let i = 0; i < count; i++) {
    const start = rotation + i * arc - Math.PI / 2;
    const end = start + arc;

    // 畫出扇形
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();

    ctx.fillStyle = colors[i];
    ctx.fill();

    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;
    ctx.stroke();

    // 獎項文字
    ctx.save();

    ctx.translate(center, center);
    ctx.rotate(start + arc / 2);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 19px Arial";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    ctx.fillText(prizes[i], radius - 20, 0);

    ctx.restore();
  }

  // 中央圓形
  ctx.beginPath();
  ctx.arc(center, center, 32, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.strokeStyle = "#555";
  ctx.lineWidth = 3;
  ctx.stroke();
}

// 初始繪製
drawWheel();

// 開始旋轉
spinBtn.addEventListener("click", function() {

  if (spinning) return;

  spinning = true;
  spinBtn.disabled = true;
  result.textContent = "旋轉中...";

  // 隨機決定停止角度
  const extraRotation =
    Math.PI * 2 * (5 + Math.random() * 5);

  const startRotation = rotation;
  const targetRotation = rotation + extraRotation;

  const duration = 4000;
  const startTime = performance.now();

  function animate(now) {

    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // 逐漸減速
    const easeOut = 1 - Math.pow(1 - progress, 4);

    rotation =
      startRotation +
      (targetRotation - startRotation) * easeOut;

    drawWheel();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      rotation = rotation % (Math.PI * 2);

      drawWheel();

      // 計算指針指向哪個獎項
      let angle =
        ((-rotation % (Math.PI * 2)) +
          Math.PI * 2) % (Math.PI * 2);

      const index = Math.floor(angle / arc);

      result.textContent =
        "🎉 恭喜抽中：" + prizes[index];

      spinning = false;
      spinBtn.disabled = false;
    }
  }

  requestAnimationFrame(animate);
});