const Sim4 = (() => {
  const state = { items: new Array(10, 20, 30), nextVal: 40, op: 0, running: false };

  function getControls(t) {
    return new Array({
      key: "op", label: t.dsAction, type: "toggle", val: state.op,
      options: new Array(
        { value: 1, label: t.actPush },
        { value: -1, label: t.actPop }
      )
    });
  }

  function setParam(key, val) {
    const num = parseInt(val, 10);
    if (key === "op") {
      if (num === 1 && state.items.length < 6) {
        state.items.push(state.nextVal);
        state.nextVal += 10;
        SoundFX.pop(660);
      } else if (num === -1 && state.items.length > 0) {
        state.items.pop();
        SoundFX.pop(420);
      } else {
        SoundFX.thud();
      }
      state.op = 0;
    }
  }

  function reset(playSound = true) {
    state.items = new Array(10, 20, 30);
    state.nextVal = 40;
    state.op = 0;
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() {
    setParam("op", state.items.length < 5 ? 1 : -1);
    return false;
  }

  function getMetrics(t) {
    const len = state.items.length;
    const topVal = len > 0 ? `${state.items[len - 1]}` : "—";
    const frontVal = len > 0 ? `${state.items[0]}` : "—";
    return new Array(
      { label: t.stackTop, value: topVal },
      { label: t.queueFront, value: frontVal },
      { label: t.dsCount, value: `${len} / 6` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);

    // צד שמאל: מחסנית (Stack - LIFO)
    const sx = 175, sBot = 370, boxW = 110, boxH = 42;
    ctx.strokeStyle = "#323338"; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(sx - boxW / 2 - 6, 95);
    ctx.lineTo(sx - boxW / 2 - 6, sBot);
    ctx.lineTo(sx + boxW / 2 + 6, sBot);
    ctx.lineTo(sx + boxW / 2 + 6, 95);
    ctx.stroke();

    ctx.fillStyle = "#323338"; ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Stack (LIFO)", sx, 72);

    state.items.forEach((val, idx) => {
      const y = sBot - (idx + 1) * (boxH + 4);
      const isTop = idx === state.items.length - 1;
      ctx.fillStyle = isTop ? "#e2445c" : "#0073ea";
      ctx.beginPath(); ctx.roundRect(sx - boxW / 2, y, boxW, boxH, 6); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 15px sans-serif";
      ctx.fillText(`${val}${isTop ? " (Top)" : ""}`, sx, y + 26);
    });

    // צד ימין: תור (Queue - FIFO)
    const qLeft = 365, qY = 215, qW = 58, qH = 64;
    ctx.fillStyle = "#323338"; ctx.font = "bold 15px sans-serif";
    ctx.fillText("Queue (FIFO)", qLeft + 185, 72);

    ctx.strokeStyle = "#323338"; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(qLeft, qY - 6); ctx.lineTo(qLeft + 375, qY - 6);
    ctx.moveTo(qLeft, qY + qH + 6); ctx.lineTo(qLeft + 375, qY + qH + 6);
    ctx.stroke();

    state.items.forEach((val, idx) => {
      const x = qLeft + 8 + idx * (qW + 4);
      const isFront = idx === 0;
      ctx.fillStyle = isFront ? "#00ca72" : "#a25ddc";
      ctx.beginPath(); ctx.roundRect(x, qY, qW, qH, 6); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${val}`, x + qW / 2, qY + 37);
    });

    if (state.items.length > 0) {
      ctx.fillStyle = "#00854d"; ctx.font = "bold 12px sans-serif";
      ctx.fillText("Front ↑", qLeft + 36, qY + qH + 26);
    }
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
