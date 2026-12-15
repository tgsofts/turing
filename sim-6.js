const Sim6 = (() => {
  const state = { val: 42, shift: "none", running: false };

  function getControls(t) {
    return new Array(
      { key: "val", label: t.decNumber, min: 0, max: 255, step: 1, unit: "", val: state.val },
      {
        key: "shift", label: t.shiftOp, type: "toggle", val: state.shift,
        options: new Array(
          { value: "none", label: t.shiftNone },
          { value: "left", label: t.shiftLeft },
          { value: "right", label: t.shiftRight }
        )
      }
    );
  }

  function setParam(key, val) {
    state[key] = key === "shift" ? val : parseInt(val, 10);
  }

  function reset(playSound = true) {
    state.val = 42; state.shift = "none";
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() { SoundFX.pop(520); return false; }

  function getResultVal() {
    if (state.shift === "left") return (state.val << 1) & 255;
    if (state.shift === "right") return state.val >> 1;
    return state.val;
  }

  function getMetrics(t) {
    const res = getResultVal();
    const binStr = res.toString(2).padStart(8, "0");
    const hexStr = "0x" + res.toString(16).toUpperCase().padStart(2, "0");
    return new Array(
      { label: t.binVal, value: binStr },
      { label: t.hexVal, value: hexStr },
      { label: t.resDec, value: `${res}` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const res = getResultVal();
    const binStr = res.toString(2).padStart(8, "0");
    const boxW = 72, gap = 12;
    const totalW = 8 * boxW + 7 * gap;
    const startX = (w - totalW) / 2, y = 165;

    for (let i = 0; i < 8; i++) {
      const bit = binStr[i];
      const power = 7 - i;
      const weight = Math.pow(2, power);
      const x = startX + i * (boxW + gap);

      // משקל הביט למעלה
      ctx.fillStyle = "#676879"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`2^${power} (${weight})`, x + boxW / 2, y - 14);

      // תיבת הביט
      ctx.fillStyle = bit === "1" ? "#0073ea" : "#eef2f8";
      ctx.strokeStyle = bit === "1" ? "#005bb5" : "#cbd5e1";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(x, y, boxW, 84, 12); ctx.fill(); ctx.stroke();

      ctx.fillStyle = bit === "1" ? "#ffffff" : "#64748b";
      ctx.font = "bold 32px sans-serif";
      ctx.fillText(bit, x + boxW / 2, y + 53);

      // תרומה למספר למטה
      ctx.fillStyle = bit === "1" ? "#00854d" : "#94a3b8";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(bit === "1" ? `+${weight}` : "0", x + boxW / 2, y + 108);
    }
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
