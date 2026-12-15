const Sim9 = (() => {
  const state = { n: 25, running: false };

  function getControls(t) {
    return new Array({ key: "n", label: t.inputN, min: 5, max: 50, step: 1, unit: "", val: state.n });
  }
  function setParam(key, val) { state[key] = parseInt(val, 10); }
  function reset(playSound = true) { state.n = 25; if (playSound) SoundFX.pop(460); }
  function togglePlay() { SoundFX.pop(520); return false; }

  function getMetrics(t) {
    const n = state.n;
    const nlogn = Math.round(n * Math.log2(n));
    return new Array(
      { label: t.opsLinear, value: `${n}` },
      { label: t.opsNLogN, value: `${nlogn}` },
      { label: t.opsQuad, value: `${n * n}` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const gLeft = 90, gRight = w - 120, gTop = 45, gBot = h - 55;
    const gW = gRight - gLeft, gH = gBot - gTop;
    const maxOps = 2500; // 50^2

    ctx.strokeStyle = "#676879"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gLeft, gTop); ctx.lineTo(gLeft, gBot); ctx.lineTo(gRight, gBot); ctx.stroke();

    const curves = new Array(
      { label: "O(n²)", color: "#e2445c", fn: (x) => x * x },
      { label: "O(n log n)", color: "#ffab00", fn: (x) => x * Math.log2(Math.max(1, x)) },
      { label: "O(n)", color: "#0073ea", fn: (x) => x },
      { label: "O(log n)", color: "#00ca72", fn: (x) => Math.log2(Math.max(1, x)) }
    );

    curves.forEach((c) => {
      ctx.strokeStyle = c.color; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 1; x <= state.n; x++) {
        const px = gLeft + (x / 50) * gW;
        const py = gBot - Math.min(1, c.fn(x) / maxOps) * gH;
        if (x === 1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const endX = gLeft + (state.n / 50) * gW;
      const endY = gBot - Math.min(1, c.fn(state.n) / maxOps) * gH;
      ctx.fillStyle = c.color;
      ctx.beginPath(); ctx.arc(endX, endY, 5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(c.label, endX + 8, endY + 4);
    });
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
