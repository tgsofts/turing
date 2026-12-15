const Sim3 = (() => {
  const ROWS = 9, COLS = 15;
  const state = { maze: "open", visited: new Array(), path: new Array(), queue: new Array(), parent: {}, found: false, running: true };

  function buildGrid() {
    state.visited = new Array();
    state.path = new Array();
    state.parent = {};
    state.found = false;
    state.queue = new Array("4,1");
    state.visited.push("4,1");
  }
  buildGrid();

  function isWall(r, c) {
    if (state.maze === "open") return c === 7 && r >= 2 && r <= 6;
    return (c === 4 && r <= 6) || (c === 8 && r >= 2) || (c === 11 && r <= 5);
  }

  function getControls(t) {
    return new Array({
      key: "maze", label: t.mazePreset, type: "toggle", val: state.maze,
      options: new Array(
        { value: "open", label: t.mazeOpen },
        { value: "zigzag", label: t.mazeZigzag }
      )
    });
  }

  function setParam(key, val) { state[key] = val; buildGrid(); state.running = true; }
  function reset(playSound = true) { buildGrid(); state.running = true; if (playSound) SoundFX.pop(460); }
  function togglePlay() {
    if (state.found) buildGrid();
    state.running = !state.running;
    SoundFX.pop(state.running ? 620 : 480);
    return state.running;
  }

  function getMetrics(t) {
    return new Array(
      { label: t.visitedNodes, value: `${state.visited.length}` },
      { label: t.pathLength, value: state.found ? `${state.path.length}` : "—" },
      { label: t.pathStatus, value: state.found ? t.pathFound : t.pathSearching }
    );
  }

  function update() {
    if (!state.running || state.found || state.queue.length === 0) return false;
    const cur = state.queue.shift();
    if (cur === "4,13") {
      state.found = true; state.running = false;
      let p = cur;
      while (p) { state.path.push(p); p = state.parent[p]; }
      SoundFX.chime();
      return true;
    }

    const parts = cur.split(",");
    const r = parseInt(parts[0], 10), c = parseInt(parts[1], 10);
    const dirs = new Array(new Array(-1, 0), new Array(1, 0), new Array(0, -1), new Array(0, 1));
    dirs.forEach((d) => {
      const nr = r + d[0], nc = c + d[1];
      const key = `${nr},${nc}`;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !isWall(nr, nc) && state.visited.indexOf(key) === -1) {
        state.visited.push(key);
        state.parent[key] = cur;
        state.queue.push(key);
      }
    });
    return false;
  }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const cell = 38;
    const startX = (w - COLS * cell) / 2, startY = (h - ROWS * cell) / 2;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const key = `${r},${c}`;
        let fill = "#f8fafc";
        if (r === 4 && c === 1) fill = "#00ca72";
        else if (r === 4 && c === 13) fill = "#e2445c";
        else if (isWall(r, c)) fill = "#323338";
        else if (state.path.indexOf(key) !== -1) fill = "#ffab00";
        else if (state.visited.indexOf(key) !== -1) fill = "#bae6fd";

        ctx.fillStyle = fill;
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.fillRect(startX + c * cell, startY + r * cell, cell - 2, cell - 2);
        ctx.strokeRect(startX + c * cell, startY + r * cell, cell - 2, cell - 2);
      }
    }
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
