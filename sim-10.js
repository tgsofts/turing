const Sim10 = (() => {
  const state = { prog: "invert", tape: new Array(1, 0, 1, 1, 0, 1, 0, 0), head: 0, qState: "q0", steps: 0, halted: false, running: true, timer: 0 };

  function resetMachine() {
    state.tape = new Array(1, 0, 1, 1, 0, 1, 0, 0);
    state.head = state.prog === "invert" ? 0 : 7;
    state.qState = "q0";
    state.steps = 0;
    state.halted = false;
    state.timer = 0;
  }
  resetMachine();

  function getControls(t) {
    return new Array({
      key: "prog", label: t.tmProgram, type: "toggle", val: state.prog,
      options: new Array(
        { value: "invert", label: t.progInvert },
        { value: "inc", label: t.progInc }
      )
    });
  }

  function setParam(key, val) {
    state[key] = val;
    resetMachine();
    state.running = true;
  }

  function reset(playSound = true) {
    resetMachine(); state.running = true;
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() {
    if (state.halted) resetMachine();
    state.running = !state.running;
    SoundFX.pop(state.running ? 620 : 480);
    return state.running;
  }

  function getMetrics(t) {
    return new Array(
      { label: t.headPos, value: `[${state.head}]` },
      { label: t.curState, value: state.halted ? "HALT" : state.qState },
      { label: t.stepsCount, value: `${state.steps}` }
    );
  }

  function stepTM() {
    if (state.halted) return;
    const sym = state.tape[state.head];
    state.steps++;

    if (state.prog === "invert") {
      state.tape[state.head] = sym === 1 ? 0 : 1;
      if (state.head < 7) { state.head++; SoundFX.tick(); }
      else { state.halted = true; state.running = false; SoundFX.chime(); }
    } else {
      // חיבור 1 בינארי מימין לשמאל
      if (sym === 1) {
        state.tape[state.head] = 0;
        if (state.head > 0) { state.head--; SoundFX.tick(); }
        else { state.halted = true; state.running = false; SoundFX.chime(); }
      } else {
        state.tape[state.head] = 1;
        state.halted = true; state.running = false; SoundFX.chime();
      }
    }
  }

  function update(dt) {
    if (!state.running || state.halted) return false;
    state.timer += dt;
    if (state.timer >= 0.45) {
      state.timer = 0;
      stepTM();
    }
    return state.halted;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const cellW = 72, gap = 8;
    const totalW = 8 * cellW + 7 * gap;
    const startX = (w - totalW) / 2, tapeY = 185;

    // ציור ראש הקורא/כותב מעל התא הפעיל
    const hx = startX + state.head * (cellW + gap) + cellW / 2;
    ctx.fillStyle = state.halted ? "#00ca72" : "#ff642e";
    ctx.beginPath();
    ctx.moveTo(hx, tapeY - 14);
    ctx.lineTo(hx - 18, tapeY - 46);
    ctx.lineTo(hx + 18, tapeY - 46);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#323338"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(state.halted ? "HALT ✓" : `State: ${state.qState}`, hx, tapeY - 56);

    // ציור תאי סרט הזיכרון
    for (let i = 0; i < 8; i++) {
      const x = startX + i * (cellW + gap);
      const active = i === state.head;
      ctx.fillStyle = active ? "rgba(0, 115, 234, 0.14)" : "#f8fafc";
      ctx.strokeStyle = active ? "#0073ea" : "#94a3b8";
      ctx.lineWidth = active ? 3.5 : 2;
      ctx.beginPath(); ctx.roundRect(x, tapeY, cellW, 78, 10); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#323338"; ctx.font = "bold 30px sans-serif";
      ctx.fillText(`${state.tape[i]}`, x + cellW / 2, tapeY + 49);

      ctx.fillStyle = "#94a3b8"; ctx.font = "12px sans-serif";
      ctx.fillText(`[${i}]`, x + cellW / 2, tapeY + 100);
    }
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
