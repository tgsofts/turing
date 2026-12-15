const Sim5 = (() => {
  const state = { gate: "AND", a: 1, b: 1, running: false };

  function getControls(t) {
    return new Array(
      {
        key: "gate", label: t.gateType, type: "toggle", val: state.gate,
        options: new Array(
          { value: "AND", label: "AND" },
          { value: "OR", label: "OR" },
          { value: "XOR", label: "XOR" },
          { value: "NAND", label: "NAND" }
        )
      },
      {
        key: "a", label: t.inputA, type: "toggle", val: state.a,
        options: new Array({ value: 0, label: "0 (OFF)" }, { value: 1, label: "1 (ON)" })
      },
      {
        key: "b", label: t.inputB, type: "toggle", val: state.b,
        options: new Array({ value: 0, label: "0 (OFF)" }, { value: 1, label: "1 (ON)" })
      }
    );
  }

  function setParam(key, val) {
    state[key] = key === "gate" ? val : parseInt(val, 10);
  }

  function reset(playSound = true) {
    state.gate = "AND"; state.a = 1; state.b = 1;
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() { SoundFX.pop(520); return false; }

  function evalGate(g, a, b) {
    if (g === "AND") return a & b;
    if (g === "OR") return a | b;
    if (g === "XOR") return a ^ b;
    return (a & b) ? 0 : 1;
  }

  function getMetrics(t) {
    const q = evalGate(state.gate, state.a, state.b);
    const exprMap = { AND: "A · B", OR: "A + B", XOR: "A ⊕ B", NAND: "¬(A · B)" };
    return new Array(
      { label: t.outputQ, value: `${q}` },
      { label: t.boolExpr, value: exprMap[state.gate] },
      { label: t.gateState, value: q === 1 ? t.stateHigh : t.stateLow }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const q = evalGate(state.gate, state.a, state.b);
    const gx = 290, gy = h / 2;

    // קווי כניסה A ו-B
    drawWire(ctx, 110, gy - 45, gx - 55, gy - 45, state.a, "A");
    drawWire(ctx, 110, gy + 45, gx - 55, gy + 45, state.b, "B");

    // גוף השער הלוגי
    ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#323338"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.roundRect(gx - 55, gy - 65, 115, 130, 18); ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#323338"; ctx.font = "bold 20px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(state.gate, gx + 2, gy + 7);

    // קו מוצא Q ונורת LED
    drawWire(ctx, gx + 60, gy, gx + 185, gy, q, "Q");
    ctx.fillStyle = q === 1 ? "#00ca72" : "#cbd5e1";
    ctx.beginPath(); ctx.arc(gx + 210, gy, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#323338"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(`${q}`, gx + 210, gy + 6);

    // טבלת אמת מיניאטורית בצד ימין
    const tx = 585, ty = 115;
    ctx.fillStyle = "#323338"; ctx.font = "bold 13px sans-serif";
    ctx.fillText("A   B   |   Q", tx + 45, ty - 12);
    const combos = new Array(new Array(0, 0), new Array(0, 1), new Array(1, 0), new Array(1, 1));
    combos.forEach((pair, idx) => {
      const ry = ty + idx * 38;
      const active = pair[0] === state.a && pair[1] === state.b;
      const res = evalGate(state.gate, pair[0], pair[1]);
      ctx.fillStyle = active ? "rgba(0, 115, 234, 0.16)" : "#f8fafc";
      ctx.fillRect(tx, ry, 95, 32);
      ctx.fillStyle = active ? "#0073ea" : "#475569";
      ctx.font = active ? "bold 14px sans-serif" : "13px sans-serif";
      ctx.fillText(`${pair[0]}   ${pair[1]}   |   ${res}`, tx + 47, ry + 21);
    });
    ctx.textAlign = "start";
  }

  function drawWire(ctx, x1, y1, x2, y2, bit, label) {
    ctx.strokeStyle = bit === 1 ? "#00ca72" : "#94a3b8";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = "#323338"; ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(`${label} = ${bit}`, x1 - 35, y1 + 5);
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
