const Sim1 = (() => {
  const state = { algo: "bubble", size: 20, speed: 3, arr: new Array(), i: 0, j: 0, minIdx: 0, comps: 0, swaps: 0, done: false, running: true };

  function initArray() {
    state.arr = new Array();
    for (let k = 0; k < state.size; k++) {
      state.arr.push(15 + Math.floor(Math.random() * 85));
    }
    state.i = 0; state.j = 0; state.minIdx = 0;
    state.comps = 0; state.swaps = 0; state.done = false;
  }
  initArray();

  function getControls(t) {
    return new Array(
      {
        key: "algo", label: t.sortAlgo, type: "toggle", val: state.algo,
        options: new Array(
          { value: "bubble", label: t.algoBubble },
          { value: "selection", label: t.algoSelection }
        )
      },
      { key: "size", label: t.arraySize, min: 8, max: 40, step: 2, unit: "", val: state.size },
      { key: "speed", label: t.sortSpeed, min: 1, max: 5, step: 1, unit: "×", val: state.speed }
    );
  }

  function setParam(key, val) {
    state[key] = key === "algo" ? val : parseInt(val, 10);
    if (key === "algo" || key === "size") initArray();
  }

  function reset(playSound = true) {
    initArray(); state.running = true;
    if (playSound) SoundFX.pop(460);
  }

  function togglePlay() {
    if (state.done) initArray();
    state.running = !state.running;
    SoundFX.pop(state.running ? 620 : 480);
    return state.running;
  }

  function getMetrics(t) {
    return new Array(
      { label: t.comparisons, value: `${state.comps}` },
      { label: t.swapsCount, value: `${state.swaps}` },
      { label: t.sortStatus, value: state.done ? t.statusDone : t.statusSorting }
    );
  }

  function stepSort() {
    const n = state.arr.length;
    if (state.done) return;

    if (state.algo === "bubble") {
      if (state.i < n - 1) {
        if (state.j < n - 1 - state.i) {
          state.comps++;
          if (state.arr[state.j] > state.arr[state.j + 1]) {
            const tmp = state.arr[state.j];
            state.arr[state.j] = state.arr[state.j + 1];
            state.arr[state.j + 1] = tmp;
            state.swaps++;
          }
          state.j++;
        } else {
          state.j = 0;
          state.i++;
        }
      } else {
        state.done = true; state.running = false; SoundFX.chime();
      }
    } else {
      if (state.i < n - 1) {
        if (state.j === 0) { state.minIdx = state.i; state.j = state.i + 1; }
        if (state.j < n) {
          state.comps++;
          if (state.arr[state.j] < state.arr[state.minIdx]) state.minIdx = state.j;
          state.j++;
        } else {
          if (state.minIdx !== state.i) {
            const tmp = state.arr[state.i];
            state.arr[state.i] = state.arr[state.minIdx];
            state.arr[state.minIdx] = tmp;
            state.swaps++;
          }
          state.i++; state.j = 0;
        }
      } else {
        state.done = true; state.running = false; SoundFX.chime();
      }
    }
  }

  function update() {
    if (!state.running || state.done) return false;
    const steps = state.speed * 2;
    for (let s = 0; s < steps; s++) stepSort();
    return state.done;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const n = state.arr.length;
    const padX = 50, baseY = h - 45, maxH = h - 95;
    const colW = (w - padX * 2) / n;

    for (let k = 0; k < n; k++) {
      const barH = (state.arr[k] / 100) * maxH;
      const x = padX + k * colW;
      let color = "#0073ea";
      if (state.done) color = "#00ca72";
      else if (state.algo === "bubble" && (k === state.j || k === state.j + 1)) color = "#ff642e";
      else if (state.algo === "selection" && (k === state.j || k === state.minIdx)) color = "#e2445c";
      else if ((state.algo === "bubble" && k >= n - state.i) || (state.algo === "selection" && k < state.i)) color = "#00ca72";

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x + 2, baseY - barH, Math.max(4, colW - 4), barH, 4);
      ctx.fill();
    }
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
