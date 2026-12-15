const SIM_PRESETS = {
  sim1: new Array(
    { he: "מיון בועות מהיר (16 איברים)", en: "Bubble Sort (n=16)", params: { algo: "bubble", size: 16, speed: 3 } },
    { he: "מיון בחירה (24 איברים)", en: "Selection Sort (n=24)", params: { algo: "selection", size: 24, speed: 4 } },
    { he: "מערך גדול (36 איברים)", en: "Large Array (n=36)", params: { algo: "bubble", size: 36, speed: 5 } }
  ),
  sim2: new Array(
    { he: "חיפוש בקצה הימני (95)", en: "Search Far Right (95)", params: { target: 95 } },
    { he: "פגיעה במרכז (50)", en: "Center Hit (50)", params: { target: 50 } },
    { he: "חיפוש בתחילת המערך (10)", en: "Search Start (10)", params: { target: 10 } }
  ),
  sim3: new Array(
    { he: "מכשול מרכזי (BFS)", en: "Center Wall (BFS)", params: { maze: "open" } },
    { he: "מבוך זיגזג מאתגר", en: "Zigzag Maze", params: { maze: "zigzag" } }
  ),
  sim4: new Array(
    { he: "הכנסת איבר חדש", en: "Push / Enqueue", params: { op: 1 } },
    { he: "הוצאת איבר", en: "Pop / Dequeue", params: { op: -1 } }
  ),
  sim5: new Array(
    { he: "שער AND (שני 1)", en: "AND Gate (1, 1)", params: { gate: "AND", a: 1, b: 1 } },
    { he: "שער XOR (כניסות שונות)", en: "XOR Gate (1, 0)", params: { gate: "XOR", a: 1, b: 0 } },
    { he: "שער NAND (היפוך AND)", en: "NAND Gate (1, 1)", params: { gate: "NAND", a: 1, b: 1 } }
  ),
  sim6: new Array(
    { he: "בית מלא (255 = 0xFF)", en: "Full Byte (255)", params: { val: 255, shift: "none" } },
    { he: "חזקת 2 (64 = 2⁶)", en: "Power of 2 (64)", params: { val: 64, shift: "none" } },
    { he: "הכפלה ב-2 (42 << 1)", en: "Multiply by 2 (42 << 1)", params: { val: 42, shift: "left" } }
  ),
  sim7: new Array(
    { he: "היסט קיסר קלאסי (+3)", en: "Classic Caesar (+3)", params: { wordIdx: 0, key: 3 } },
    { he: "צופן ROT13 (+13)", en: "ROT13 Cipher (+13)", params: { wordIdx: 1, key: 13 } },
    { he: "מפתח מתקדם (+19)", en: "Advanced Key (+19)", params: { wordIdx: 2, key: 19 } }
  ),
  sim8: new Array(
    { he: "חיפוש שורש העץ (50)", en: "Find Root (50)", params: { target: 50 } },
    { he: "חיפוש עלה עמוק (65)", en: "Deep Leaf (65)", params: { target: 65 } },
    { he: "חיפוש בצד שמאל (20)", en: "Left Branch (20)", params: { target: 20 } }
  ),
  sim9: new Array(
    { he: "קלט קטן (n = 10)", en: "Small Input (n = 10)", params: { n: 10 } },
    { he: "קלט בינוני (n = 30)", en: "Medium Input (n = 30)", params: { n: 30 } },
    { he: "קלט גדול (n = 50 — זינוק O(n²))", en: "Large Input (n = 50)", params: { n: 50 } }
  ),
  sim10: new Array(
    { he: "היפוך כל הביטים (NOT)", en: "Invert Bits (NOT)", params: { prog: "invert" } },
    { he: "חיבור 1 בינארי (+1)", en: "Binary +1", params: { prog: "inc" } }
  )
};
