/* CSE-66 Semester 5 Study Hub — OpenBoard-style Interactive Whiteboard.
   Supports Pen, Highlighter, Eraser, Line, Rect, Circle, Text, Laser Pointer,
   Multi-page slides, Blackboard/Whiteboard/Grid/Ruled backgrounds, Undo/Redo, Fullscreen & PNG Export. */
(function () {
  "use strict";

  const WB_KEY = "sem5hub_v1_whiteboard";
  const COLORS = ["#ffffff", "#ef4444", "#22c55e", "#38bdf8", "#facc15", "#0f172a"];
  const SIZES = [2, 5, 11];
  const BGS = [
    { id: "black", label: "Blackboard" },
    { id: "white", label: "Whiteboard" },
    { id: "grid", label: "Grid" },
    { id: "ruled", label: "Ruled" }
  ];

  const wb = {
    tool: "pen",
    color: "#ffffff",
    size: 5,
    bg: "black",
    pages: [],
    pageIdx: 0,
    undoStack: [],
    redoStack: [],
    drawing: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    snapshot: null,
    laserPts: []
  };

  function loadPages() {
    try {
      const saved = JSON.parse(localStorage.getItem(WB_KEY));
      if (saved && Array.isArray(saved.pages) && saved.pages.length) {
        wb.pages = saved.pages;
        wb.pageIdx = Math.min(saved.pageIdx || 0, wb.pages.length - 1);
        wb.bg = saved.bg || "black";
        return;
      }
    } catch (e) {}
    wb.pages = [null];
    wb.pageIdx = 0;
  }

  function savePages() {
    try {
      localStorage.setItem(WB_KEY, JSON.stringify({
        pages: wb.pages,
        pageIdx: wb.pageIdx,
        bg: wb.bg
      }));
    } catch (e) {}
  }

  window.vWhiteboard = function () {
    if (!wb.pages.length) loadPages();
    const app = document.getElementById("app");
    if (!app) return;

    app.innerHTML = `
      <div class="wb-wrap" id="wbWrap">
        <div class="wb-toolbar" role="toolbar" aria-label="Whiteboard tools">
          <div class="wb-group">
            ${[
              ["pen", "Pen"],
              ["hi", "Highlight"],
              ["eraser", "Eraser"],
              ["line", "Line"],
              ["rect", "Rect"],
              ["circle", "Circle"],
              ["text", "Text"],
              ["laser", "Laser"]
            ].map(([id, lbl]) => `<button type="button" class="wb-btn ${wb.tool === id ? "on" : ""}" data-wb-tool="${id}">${lbl}</button>`).join("")}
          </div>
          <div class="wb-sep"></div>
          <div class="wb-group">
            ${COLORS.map(c => `<button type="button" class="wb-color ${wb.color === c ? "on" : ""}" data-wb-col="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join("")}
            <input type="color" id="wbCustomCol" value="${wb.color}" title="Custom color" class="wb-col-pick">
          </div>
          <div class="wb-sep"></div>
          <div class="wb-group">
            ${SIZES.map((sz, i) => `<button type="button" class="wb-btn wb-sz ${wb.size === sz ? "on" : ""}" data-wb-sz="${sz}" title="Size ${sz}px"><span style="width:${sz + 4}px;height:${sz + 4}px"></span></button>`).join("")}
          </div>
          <div class="wb-sep"></div>
          <div class="wb-group">
            <select id="wbBgSel" class="wb-sel" aria-label="Board background">
              ${BGS.map(b => `<option value="${b.id}" ${wb.bg === b.id ? "selected" : ""}>${b.label}</option>`).join("")}
            </select>
            <button type="button" class="wb-btn" id="wbUndo" title="Undo (Ctrl+Z)">Undo</button>
            <button type="button" class="wb-btn" id="wbRedo" title="Redo">Redo</button>
            <button type="button" class="wb-btn" id="wbClear">Clear</button>
          </div>
          <div class="wb-sep"></div>
          <div class="wb-group">
            <button type="button" class="wb-btn" id="wbPrev">‹</button>
            <span class="wb-pg" id="wbPgLbl">${wb.pageIdx + 1} / ${wb.pages.length}</span>
            <button type="button" class="wb-btn" id="wbNext">›</button>
            <button type="button" class="wb-btn" id="wbAddPg">+ Page</button>
            <button type="button" class="wb-btn" id="wbSavePng">PNG</button>
            <button type="button" class="wb-btn wb-fs" id="wbFull">Full</button>
          </div>
        </div>
        <div class="wb-stage bg-${wb.bg}" id="wbStage">
          <canvas id="wbCanvas"></canvas>
          <canvas id="wbOverlay"></canvas>
        </div>
      </div>`;

    const wrap = document.getElementById("wbWrap");
    const stage = document.getElementById("wbStage");
    const canvas = document.getElementById("wbCanvas");
    const overlay = document.getElementById("wbOverlay");
    const ctx = canvas.getContext("2d");
    const octx = overlay.getContext("2d");

    function resizeCanvas(preserve) {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(360, Math.floor(rect.height));
      let dataUrl = null;
      if (preserve && canvas.width > 0 && canvas.height > 0) {
        dataUrl = canvas.toDataURL();
      }
      canvas.width = w;
      canvas.height = h;
      overlay.width = w;
      overlay.height = h;
      const src = dataUrl || wb.pages[wb.pageIdx];
      if (src) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = src;
      }
    }

    function pushUndo() {
      wb.undoStack.push(canvas.toDataURL());
      if (wb.undoStack.length > 25) wb.undoStack.shift();
      wb.redoStack = [];
    }

    function commitPage() {
      wb.pages[wb.pageIdx] = canvas.toDataURL();
      savePages();
    }

    function loadPage(idx) {
      wb.pageIdx = idx;
      wb.undoStack = [];
      wb.redoStack = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const src = wb.pages[idx];
      if (src) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = src;
      }
      document.getElementById("wbPgLbl").textContent = `${wb.pageIdx + 1} / ${wb.pages.length}`;
      savePages();
    }

    function pos(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function applyStrokeStyle(c) {
      c.lineCap = "round";
      c.lineJoin = "round";
      if (wb.tool === "eraser") {
        c.globalCompositeOperation = "destination-out";
        c.globalAlpha = 1;
        c.lineWidth = wb.size * 3.2;
      } else if (wb.tool === "hi") {
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 0.28;
        c.strokeStyle = wb.color;
        c.lineWidth = wb.size * 3.5;
      } else {
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 1;
        c.strokeStyle = wb.color;
        c.lineWidth = wb.size;
      }
    }

    overlay.addEventListener("pointerdown", (e) => {
      const p = pos(e);
      if (wb.tool === "text") {
        const txt = prompt("Text likho:");
        if (txt && txt.trim()) {
          pushUndo();
          ctx.save();
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = 1;
          ctx.fillStyle = wb.color;
          ctx.font = `600 ${Math.max(16, wb.size * 3.2)}px Inter, "Hind Siliguri", sans-serif`;
          ctx.fillText(txt, p.x, p.y);
          ctx.restore();
          commitPage();
        }
        return;
      }
      overlay.setPointerCapture(e.pointerId);
      wb.drawing = true;
      wb.startX = wb.lastX = p.x;
      wb.startY = wb.lastY = p.y;
      if (wb.tool !== "laser") pushUndo();
      if (["line", "rect", "circle"].includes(wb.tool)) {
        wb.snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      }
    });

    overlay.addEventListener("pointermove", (e) => {
      const p = pos(e);
      if (wb.tool === "laser") {
        octx.clearRect(0, 0, overlay.width, overlay.height);
        octx.beginPath();
        octx.arc(p.x, p.y, 7, 0, Math.PI * 2);
        octx.fillStyle = "rgba(239, 68, 68, 0.9)";
        octx.shadowColor = "#ef4444";
        octx.shadowBlur = 14;
        octx.fill();
        octx.shadowBlur = 0;
        return;
      }
      if (!wb.drawing) return;
      if (["pen", "hi", "eraser"].includes(wb.tool)) {
        ctx.save();
        applyStrokeStyle(ctx);
        ctx.beginPath();
        ctx.moveTo(wb.lastX, wb.lastY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.restore();
        wb.lastX = p.x;
        wb.lastY = p.y;
      } else if (["line", "rect", "circle"].includes(wb.tool)) {
        ctx.putImageData(wb.snapshot, 0, 0);
        ctx.save();
        applyStrokeStyle(ctx);
        ctx.beginPath();
        if (wb.tool === "line") {
          ctx.moveTo(wb.startX, wb.startY);
          ctx.lineTo(p.x, p.y);
        } else if (wb.tool === "rect") {
          ctx.strokeRect(wb.startX, wb.startY, p.x - wb.startX, p.y - wb.startY);
        } else if (wb.tool === "circle") {
          const rx = Math.hypot(p.x - wb.startX, p.y - wb.startY);
          ctx.arc(wb.startX, wb.startY, rx, 0, Math.PI * 2);
        }
        ctx.stroke();
        ctx.restore();
      }
    });

    const endDraw = () => {
      if (!wb.drawing) return;
      wb.drawing = false;
      wb.snapshot = null;
      if (wb.tool !== "laser") commitPage();
    };
    overlay.addEventListener("pointerup", endDraw);
    overlay.addEventListener("pointercancel", endDraw);
    overlay.addEventListener("pointerleave", () => {
      if (wb.tool === "laser") octx.clearRect(0, 0, overlay.width, overlay.height);
    });

    wrap.querySelectorAll("[data-wb-tool]").forEach(b => b.onclick = () => {
      wb.tool = b.dataset.wbTool;
      wrap.querySelectorAll("[data-wb-tool]").forEach(x => x.classList.toggle("on", x === b));
      octx.clearRect(0, 0, overlay.width, overlay.height);
    });
    wrap.querySelectorAll("[data-wb-col]").forEach(b => b.onclick = () => {
      wb.color = b.dataset.wbCol;
      document.getElementById("wbCustomCol").value = wb.color;
      wrap.querySelectorAll("[data-wb-col]").forEach(x => x.classList.toggle("on", x === b));
    });
    document.getElementById("wbCustomCol").oninput = (e) => {
      wb.color = e.target.value;
      wrap.querySelectorAll("[data-wb-col]").forEach(x => x.classList.remove("on"));
    };
    wrap.querySelectorAll("[data-wb-sz]").forEach(b => b.onclick = () => {
      wb.size = +b.dataset.wbSz;
      wrap.querySelectorAll("[data-wb-sz]").forEach(x => x.classList.toggle("on", x === b));
    });
    document.getElementById("wbBgSel").onchange = (e) => {
      wb.bg = e.target.value;
      stage.className = "wb-stage bg-" + wb.bg;
      if (wb.bg === "white" && wb.color === "#ffffff") { wb.color = "#0f172a"; }
      if (wb.bg === "black" && wb.color === "#0f172a") { wb.color = "#ffffff"; }
      savePages();
    };
    document.getElementById("wbUndo").onclick = () => {
      if (!wb.undoStack.length) return;
      wb.redoStack.push(canvas.toDataURL());
      const prev = wb.undoStack.pop();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const img = new Image();
      img.onload = () => { ctx.drawImage(img, 0, 0); commitPage(); };
      img.src = prev;
    };
    document.getElementById("wbRedo").onclick = () => {
      if (!wb.redoStack.length) return;
      wb.undoStack.push(canvas.toDataURL());
      const next = wb.redoStack.pop();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const img = new Image();
      img.onload = () => { ctx.drawImage(img, 0, 0); commitPage(); };
      img.src = next;
    };
    document.getElementById("wbClear").onclick = () => {
      pushUndo();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      commitPage();
    };
    document.getElementById("wbPrev").onclick = () => { if (wb.pageIdx > 0) loadPage(wb.pageIdx - 1); };
    document.getElementById("wbNext").onclick = () => { if (wb.pageIdx < wb.pages.length - 1) loadPage(wb.pageIdx + 1); };
    document.getElementById("wbAddPg").onclick = () => {
      commitPage();
      wb.pages.push(null);
      loadPage(wb.pages.length - 1);
    };
    document.getElementById("wbSavePng").onclick = () => {
      const tmp = document.createElement("canvas");
      tmp.width = canvas.width; tmp.height = canvas.height;
      const tctx = tmp.getContext("2d");
      tctx.fillStyle = wb.bg === "black" ? "#0b0f17" : "#ffffff";
      tctx.fillRect(0, 0, tmp.width, tmp.height);
      tctx.drawImage(canvas, 0, 0);
      const a = document.createElement("a");
      a.href = tmp.toDataURL("image/png");
      a.download = `cse66-board-page-${wb.pageIdx + 1}.png`;
      a.click();
    };
    document.getElementById("wbFull").onclick = () => {
      if (!document.fullscreenElement) {
        wrap.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.();
      }
    };

    resizeCanvas(false);
    window.addEventListener("resize", () => resizeCanvas(true));
  };
})();
