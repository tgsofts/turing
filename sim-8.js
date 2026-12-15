const Sim8 = (() => {
  const NODES = new Array(
    { val: 50, x: 400, y: 70, left: 1, right: 2 },
    { val: 30, x: 240, y: 165, left: 3, right: 4 },
    { val: 70, x: 560, y: 165, left: 5, right: 6 },
    { val: 20, x: 160, y: 265, left: -1, right: -1 },
    { val: 40, x: 320, y: 265, left: -1, right: -1 },
    { val: 60, x: 480, y: 265, left: 7, right: 8 },
    { val: 80, x: 640, y: 265, left: -1, right: -1 },
    { val: 55, x: 440, y: 360, left: -1, right: -1 },
    { val: 65, x: 520, y: 360, left: -1, right: -1 }
  );

  const state = { target: 65, running: false };

  function getControls(t) {
    return new Array({
      key: "target", label: t.searchNode, type: "toggle", val: state.target,
      options: new Array(
        { value: 50, label: "50" },
        { value: 20, label: "20" },
        { value: 40, label: "40" },
        { value: 65, label: "65" },
        { value: 80, label: "80" }
      )
    });
  }

  function setParam(key, val) { state[key] = parseInt(val, 10); }
  function reset(playSound = true) { state.target = 65; if (playSound) SoundFX.pop(460); }
  function togglePlay() { SoundFX.pop(520); return false; }

  function findPath() {
    const path = new Array();
    let idx = 0;
    while (idx !== -1) {
      path.push(idx);
      const node = NODES[idx];
      if (node.val === state.target) break;
      idx = state.target < node.val ? node.left : node.right;
    }
    return path;
  }

  function getMetrics(t) {
    const path = findPath();
    return new Array(
      { label: t.treeNodes, value: `${NODES.length}` },
      { label: t.treeHeight, value: "4" },
      { label: t.stepsToFind, value: `${path.length}` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const path = findPath();

    // ציור קשתות העץ
    NODES.forEach((node, idx) => {
      new Array(node.left, node.right).forEach((childIdx) => {
        if (childIdx === -1) return;
        const child = NODES[childIdx];
        const onPath = path.indexOf(idx) !== -1 && path.indexOf(childIdx) !== -1;
        ctx.strokeStyle = onPath ? "#00ca72" : "#cbd5e1";
        ctx.lineWidth = onPath ? 4.5 : 2.5;
        ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(child.x, child.y); ctx.stroke();
      });
    });

    // ציור צמתי העץ
    NODES.forEach((node, idx) => {
      const isFound = node.val === state.target;
      const inPath = path.indexOf(idx) !== -1;
      ctx.fillStyle = isFound ? "#00ca72" : (inPath ? "#0073ea" : "#ffffff");
      ctx.strokeStyle = inPath ? "#005bb5" : "#676879";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(node.x, node.y, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = inPath ? "#ffffff" : "#323338";
      ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${node.val}`, node.x, node.y + 5);
    });
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
