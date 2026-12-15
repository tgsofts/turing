const Sim2 = (() => {
  const ARR = new Array(5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100);
  const state = { target: 75, running: false };

  function getControls(t) {
    return new Array(
      { key: "target", label: t.targetVal, min: 5, max: 100, step: 5, unit: "", val: state.target }
    );
  }
  function setParam(key, val) { state[key] = parseInt(val, 10); }
  function reset(playSound = true) { state.target = 75; if (playSound) SoundFX.pop(460); }
  function togglePlay() { SoundFX.pop(520); return false; }

  function calcSearches() {
    let linSteps = 0, foundIdx = -1;
    for (let i = 0; i < ARR.length; i++) {
      linSteps++;
      if (ARR[i] === state.target) { foundIdx = i; break; }
    }

    let low = 0, high = ARR.length - 1, binSteps = 0;
    const binPath = new Array();
    while (low <= high) {
      binSteps++;
      const mid = Math.floor((low + high) / 2);
      binPath.push(mid);
      if (ARR[mid] === state.target) break;
      if (ARR[mid] < state.target) low = mid + 1;
      else high = mid - 1;
    }
    return { linSteps, binSteps, foundIdx, binPath };
  }

  function getMetrics(t) {
    const { linSteps, binSteps, foundIdx } = calcSearches();
    return new Array(
      { label: t.linearSteps, value: `${linSteps}` },
      { label: t.binarySteps, value: `${binSteps}` },
      { label: t.searchResult, value: `[${foundIdx}]` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const { foundIdx, binPath } = calcSearches();
    const n = ARR.length;
    const boxW = (w - 80) / n;

    // שורה עליונה: חיפוש ליניארי
    ctx.fillStyle = "#323338"; ctx.font = "bold 14px sans-serif";
    ctx.fillText("Linear Search — O(n):", 45, 95);
    ARR.forEach((val, idx) => {
      const x = 40 + idx * boxW;
      ctx.fillStyle = idx === foundIdx ? "#00ca72" : (idx < foundIdx ? "#ffab00" : "#eef2f8");
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5;
      ctx.fillRect(x + 1, 110, boxW - 2, 48);
      ctx.strokeRect(x + 1, 110, boxW - 2, 48);

      ctx.fillStyle = idx <= foundIdx ? "#fff" : "#323338";
      ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${val}`, x + boxW / 2, 139);
    });

    // שורה תחתונה: חיפוש בינארי
    ctx.textAlign = "start"; ctx.fillStyle = "#323338"; ctx.font = "bold 14px sans-serif";
    ctx.fillText("Binary Search — O(log₂ n):", 45, 245);
    ARR.forEach((val, idx) => {
      const x = 40 + idx * boxW;
      const stepNum = binPath.indexOf(idx);
      ctx.fillStyle = idx === foundIdx ? "#00ca72" : (stepNum !== -1 ? "#0073ea" : "#eef2f8");
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5;
      ctx.fillRect(x + 1, 260, boxW - 2, 48);
      ctx.strokeRect(x + 1, 260, boxW - 2, 48);

      ctx.fillStyle = stepNum !== -1 ? "#fff" : "#323338";
      ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${val}`, x + boxW / 2, 289);
      if (stepNum !== -1) {
        ctx.fillStyle = "#0073ea"; ctx.font = "bold 11px sans-serif";
        ctx.fillText(`#${stepNum + 1}`, x + boxW / 2, 324);
      }
    });
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
