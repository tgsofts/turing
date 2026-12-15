const I18N = {
  he: {
    subtitle: "מעבדת מדעי המחשב",
    shareBtn: "שלח לחבר",
    copiedMsg: "הקישור לניסוי הועתק! מוכן לשליחה",
    btnPlay: "▶ הפעל",
    btnPause: "⏸ השהה",
    btnReset: "↺ איפוס",
    paramsTitle: "פרמטרים לניסוי",

    // Sim 1: Sorting
    tabSim1: "אלגוריתמי מיון",
    sortAlgo: "שיטת מיון",
    algoBubble: "מיון בועות (Bubble)",
    algoSelection: "מיון בחירה (Selection)",
    arraySize: "גודל מערך (n)",
    sortSpeed: "מהירות ריצה",
    comparisons: "השוואות",
    swapsCount: "החלפות",
    sortStatus: "סטטוס",
    statusSorting: "ממיין...",
    statusDone: "ממוין! ✓",
    formulaSim1: "סיבוכיות זמן: O(n²) במקרה הגרוע והממוצע  |  סיבוכיות מקום: O(1) (In-Place)",

    // Sim 2: Binary vs Linear Search
    tabSim2: "חיפוש בינארי מול ליניארי",
    targetVal: "ערך לחיפוש (Target)",
    linearSteps: "צעדים בחיפוש ליניארי",
    binarySteps: "צעדים בחיפוש בינארי",
    searchResult: "אינדקס שנמצא",
    formulaSim2: "חיפוש ליניארי: O(n)  |  חיפוש בינארי (במערך ממוין): O(log₂ n)",

    // Sim 3: Pathfinding
    tabSim3: "מציאת נתיב קצר (BFS)",
    mazePreset: "מפת מכשולים",
    mazeOpen: "מכשול מרכזי",
    mazeZigzag: "מבוך זיגזג",
    visitedNodes: "צמתים שנסרקו",
    pathLength: "אורך המסלול הקצר",
    pathStatus: "מצב חיפוש",
    pathFound: "נמצא מסלול! ✓",
    pathSearching: "סורק שכבות...",
    formulaSim3: "אלגוריתם BFS (חיפוש לרוחב): מבטיח את המסלול הקצר ביותר בגרף לא ממושקל — O(V + E)",

    // Sim 4: Stack vs Queue
    tabSim4: "מחסנית (LIFO) ותור (FIFO)",
    dsAction: "פעולה על מבנה הנתונים",
    actPush: "הכנס איבר (Push / Enqueue)",
    actPop: "הוצא איבר (Pop / Dequeue)",
    stackTop: "ראש המחסנית (Top)",
    queueFront: "ראש התור (Front)",
    dsCount: "כמות איברים",
    formulaSim4: "מחסנית (Stack): נכנס אחרון יוצא ראשון (LIFO)  |  תור (Queue): נכנס ראשון יוצא ראשון (FIFO)",

    // Sim 5: Logic Gates
    tabSim5: "שערים לוגיים",
    gateType: "סוג שער לוגי",
    inputA: "כניסה A",
    inputB: "כניסה B",
    outputQ: "מוצא Q",
    boolExpr: "ביטוי בוליאני",
    gateState: "מצב לוגי",
    stateHigh: "HIGH (1 — דלוק)",
    stateLow: "LOW (0 — כבוי)",
    formulaSim5: "אלגברה בוליאנית: AND (A·B)  |  OR (A+B)  |  XOR (A⊕B)  |  NAND ¬(A·B)",

    // Sim 6: Binary & Bitwise
    tabSim6: "ייצוג בינארי והקסדצימלי",
    decNumber: "מספר עשרוני (0–255)",
    shiftOp: "פעולת הזזת סיביות",
    shiftNone: "ללא הזזה",
    shiftLeft: "הזזה שמאלה (<< 1)",
    shiftRight: "הזזה ימינה (>> 1)",
    binVal: "בינארי (בסיס 2)",
    hexVal: "הקסדצימלי (בסיס 16)",
    resDec: "תוצאה עשרונית",
    formulaSim6: "ייצוג 8 ביט (Byte): ערך = Σ bᵢ · 2ⁱ  |  הזזה שמאלה (<<1) מכפילה פי 2",

    // Sim 7: Cryptography
    tabSim7: "הצפנת קיסר (Cryptography)",
    plainWord: "טקסט מקור (Plaintext)",
    shiftKey: "מפתח הזזה (Key)",
    cipherWord: "טקסט מוצפן (Ciphertext)",
    keyVal: "היסט באלפבית",
    decryptHint: "מפתח פענוח",
    formulaSim7: "צופן קיסר: E(x) = (x + k) mod 26  |  פענוח: D(x) = (x - k + 26) mod 26",

    // Sim 8: Binary Search Tree
    tabSim8: "עץ חיפוש בינארי (BST)",
    searchNode: "ערך לחיפוש בעץ",
    treeNodes: "צמתים בעץ",
    treeHeight: "גובה העץ",
    stepsToFind: "צעדי חיפוש",
    formulaSim8: "תכונת עץ חיפוש בינארי: תת-עץ שמאלי < שורש < תת-עץ ימני  |  חיפוש ממוצע: O(log n)",

    // Sim 9: Big-O Complexity
    tabSim9: "סיבוכיות זמן ריצה (Big-O)",
    inputN: "גודל קלט (n)",
    opsLinear: "פעולות O(n)",
    opsNLogN: "פעולות O(n log n)",
    opsQuad: "פעולות O(n²)",
    formulaSim9: "סדר גודל אסימפטוטי: O(1) < O(log n) < O(n) < O(n log n) < O(n²)",

    // Sim 10: Turing Machine
    tabSim10: "מכונת טיורינג",
    tmProgram: "תוכנית מכונה",
    progInvert: "היפוך ביטים (NOT)",
    progInc: "חיבור 1 בינארי (+1)",
    headPos: "מיקום ראש קורא",
    curState: "מצב פנימי (State)",
    stepsCount: "צעדי מכונה",
    formulaSim10: "מכונת טיורינג: סרט זיכרון + ראש קורא/כותב + טבלת מעברים δ(q, s) → (q', s', L/R)"
  },
  en: {
    subtitle: "Computer Science Lab",
    shareBtn: "Share with a Friend",
    copiedMsg: "Experiment link copied! Ready to share",
    btnPlay: "▶ Play",
    btnPause: "⏸ Pause",
    btnReset: "↺ Reset",
    paramsTitle: "Experiment Parameters",

    // Sim 1: Sorting
    tabSim1: "Sorting Algorithms",
    sortAlgo: "Algorithm",
    algoBubble: "Bubble Sort",
    algoSelection: "Selection Sort",
    arraySize: "Array Size (n)",
    sortSpeed: "Speed",
    comparisons: "Comparisons",
    swapsCount: "Swaps",
    sortStatus: "Status",
    statusSorting: "Sorting...",
    statusDone: "Sorted! ✓",
    formulaSim1: "Time Complexity: O(n²) Worst/Average  |  Space Complexity: O(1) In-Place",

    // Sim 2: Binary vs Linear Search
    tabSim2: "Binary vs Linear Search",
    targetVal: "Target Value",
    linearSteps: "Linear Search Steps",
    binarySteps: "Binary Search Steps",
    searchResult: "Found Index",
    formulaSim2: "Linear Search: O(n)  |  Binary Search (Sorted Array): O(log₂ n)",

    // Sim 3: Pathfinding
    tabSim3: "Shortest Path (BFS)",
    mazePreset: "Obstacle Map",
    mazeOpen: "Center Wall",
    mazeZigzag: "Zigzag Maze",
    visitedNodes: "Visited Nodes",
    pathLength: "Shortest Path",
    pathStatus: "Status",
    pathFound: "Path Found! ✓",
    pathSearching: "Exploring...",
    formulaSim3: "Breadth-First Search (BFS): Guarantees shortest path in unweighted graphs — O(V + E)",

    // Sim 4: Stack vs Queue
    tabSim4: "Stack (LIFO) & Queue (FIFO)",
    dsAction: "Operation",
    actPush: "Insert (Push / Enqueue)",
    actPop: "Remove (Pop / Dequeue)",
    stackTop: "Stack Top",
    queueFront: "Queue Front",
    dsCount: "Element Count",
    formulaSim4: "Stack: Last-In First-Out (LIFO)  |  Queue: First-In First-Out (FIFO)",

    // Sim 5: Logic Gates
    tabSim5: "Logic Gates",
    gateType: "Gate Type",
    inputA: "Input A",
    inputB: "Input B",
    outputQ: "Output Q",
    boolExpr: "Boolean Expression",
    gateState: "Logic State",
    stateHigh: "HIGH (1)",
    stateLow: "LOW (0)",
    formulaSim5: "Boolean Algebra: AND (A·B)  |  OR (A+B)  |  XOR (A⊕B)  |  NAND ¬(A·B)",

    // Sim 6: Binary & Bitwise
    tabSim6: "Binary & Hexadecimal",
    decNumber: "Decimal Value (0–255)",
    shiftOp: "Bitwise Shift",
    shiftNone: "No Shift",
    shiftLeft: "Shift Left (<< 1)",
    shiftRight: "Shift Right (>> 1)",
    binVal: "Binary (Base 2)",
    hexVal: "Hexadecimal (Base 16)",
    resDec: "Result Decimal",
    formulaSim6: "8-Bit Byte: Value = Σ bᵢ · 2ⁱ  |  Left shift (<<1) multiplies by 2",

    // Sim 7: Cryptography
    tabSim7: "Caesar Cipher",
    plainWord: "Plaintext",
    shiftKey: "Shift Key (k)",
    cipherWord: "Ciphertext",
    keyVal: "Alphabet Shift",
    decryptHint: "Decrypt Key",
    formulaSim7: "Caesar Cipher: E(x) = (x + k) mod 26  |  Decrypt: D(x) = (x - k + 26) mod 26",

    // Sim 8: Binary Search Tree
    tabSim8: "Binary Search Tree",
    searchNode: "Search Value",
    treeNodes: "Total Nodes",
    treeHeight: "Tree Height",
    stepsToFind: "Search Steps",
    formulaSim8: "BST Property: Left Subtree < Root < Right Subtree  |  Average Search: O(log n)",

    // Sim 9: Big-O Complexity
    tabSim9: "Big-O Time Complexity",
    inputN: "Input Size (n)",
    opsLinear: "O(n) Ops",
    opsNLogN: "O(n log n) Ops",
    opsQuad: "O(n²) Ops",
    formulaSim9: "Asymptotic Order: O(1) < O(log n) < O(n) < O(n log n) < O(n²)",

    // Sim 10: Turing Machine
    tabSim10: "Turing Machine",
    tmProgram: "Machine Program",
    progInvert: "Bit Inverter (NOT)",
    progInc: "Binary Increment (+1)",
    headPos: "Head Position",
    curState: "Internal State",
    stepsCount: "Steps Taken",
    formulaSim10: "Turing Machine: Tape + Read/Write Head + Transition Table δ(q, s) → (q', s', L/R)"
  }
};
