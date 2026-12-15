const Sim7 = (() => {
  const WORDS = new Array("TURING", "CIPHER", "SECRET");
  const state = { wordIdx: 0, key: 3, running: false };

  function getControls(t) {
    return new Array(
      {
        key: "wordIdx", label: t.plainWord, type: "toggle", val: state.wordIdx,
        options: new Array(
          { value: 0, label: "TURING" },
          { value: 1, label: "CIPHER" },
          { value: 2, label: "SECRET" }
        )
      },
      { key: "key", label: t.shiftKey, min: 1, max: 25, step: 1, unit: "", val: state.key }
    );
  }

  function setParam(key, val) { state[key] = parseInt(val, 10); }
  function reset(playSound = true) { state.wordIdx = 0; state.key = 3; if (playSound) SoundFX.pop(460); }
  function togglePlay() { SoundFX.pop(520); return false; }

  function encrypt(word, k) {
    let out = "";
    for (let i = 0; i < word.length; i++) {
      const code = word.charCodeAt(i) - 65;
      out += String.fromCharCode(((code + k) % 26) + 65);
    }
    return out;
  }

  function getMetrics(t) {
    const plain = WORDS[state.wordIdx];
    const cipher = encrypt(plain, state.key);
    return new Array(
      { label: t.cipherWord, value: cipher },
      { label: t.keyVal, value: `+${state.key}` },
      { label: t.decryptHint, value: `-${state.key} (או +${26 - state.key})` }
    );
  }

  function update() { return false; }

  function draw(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    const plain = WORDS[state.wordIdx];
    const cipher = encrypt(plain, state.key);
    const boxW = 76, gap = 18;
    const startX = (w - (plain.length * boxW + (plain.length - 1) * gap)) / 2;

    for (let i = 0; i < plain.length; i++) {
      const x = startX + i * (boxW + gap);

      // אות מקור (למעלה)
      ctx.fillStyle = "#0073ea";
      ctx.beginPath(); ctx.roundRect(x, 85, boxW, 68, 12); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 28px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(plain[i], x + boxW / 2, 129);

      // חץ הזזה באמצע
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x + boxW / 2, 162); ctx.lineTo(x + boxW / 2, 238); ctx.stroke();
      ctx.fillStyle = "#676879"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(`+${state.key}`, x + boxW / 2 + 18, 205);

      // אות מוצפנת (למטה)
      ctx.fillStyle = "#00ca72";
      ctx.beginPath(); ctx.roundRect(x, 248, boxW, 68, 12); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 28px sans-serif";
      ctx.fillText(cipher[i], x + boxW / 2, 292);
    }
    ctx.textAlign = "start";
  }

  return { state, getControls, setParam, reset, togglePlay, getMetrics, update, draw };
})();
