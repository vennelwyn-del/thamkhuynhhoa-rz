/* ==========================================================================
   FILE 9/11 · js/pinboard.js
   Thẩm Khuynh Hòa (沈倾禾) · Sơ Đồ Dây Nối Quan Hệ SVG Tương Tác
   ========================================================================== */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CANVAS_W = 960;
  const CANVAS_H = 540;

  let activeGroup = "all";
  let selectedNodeId = null;
  let initialized = false;

  const GROUP_LABELS = {
    all: "ĐANG XEM TỔNG QUAN MẠNG LƯỚI",
    marriage: "NHÓM: HÔN NHÂN & GIA TỘC BẮC KINH",
    business: "NHÓM: QUỸ KINH HOA & ĐỜI SỐNG QUỐC MẬU",
    past: "NHÓM: QUÁ KHỨ & 2 BẠN TÌNH CŨ CANON"
  };

  function getBoardData() {
    return (window.TKH_DATA && window.TKH_DATA.pinboard) || { nodes: [], edges: [] };
  }

  function findNode(nodes, id) {
    return nodes.find((n) => n.id === id) || null;
  }

  /* ------------------------------------------------------------------------
     1. VẼ ĐƯỜNG CONG BEZIER TRÊN SVG
  ------------------------------------------------------------------------ */
  function buildCurvedPath(x1, y1, x2, y2, index) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const sign = index % 2 === 0 ? 1 : -1;
    const offset = Math.min(34, Math.max(16, dist * 0.11)) * sign;

    const cx = mx + (-dy / dist) * offset;
    const cy = my + (dx / dist) * offset;

    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  function renderEdges() {
    const svg = document.getElementById("pinboard-svg");
    if (!svg) return;

    const { nodes, edges } = getBoardData();
    svg.innerHTML = "";

    edges.forEach((edge, idx) => {
      const fromNode = findNode(nodes, edge.from);
      const toNode = findNode(nodes, edge.to);
      if (!fromNode || !toNode) return;

      const x1 = (fromNode.x / 100) * CANVAS_W;
      const y1 = (fromNode.y / 100) * CANVAS_H;
      const x2 = (toNode.x / 100) * CANVAS_W;
      const y2 = (toNode.y / 100) * CANVAS_H;

      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", buildCurvedPath(x1, y1, x2, y2, idx));
      path.setAttribute("data-edge-id", edge.id);
      path.setAttribute("data-group", edge.group);

      let classes = "pin-edge";
      if (edge.dashed) classes += " is-dashed";

      const matchesGroup = activeGroup === "all" || edge.group === activeGroup;
      const matchesSelected =
        !selectedNodeId || edge.from === selectedNodeId || edge.to === selectedNodeId;

      if (selectedNodeId) {
        if (matchesSelected && matchesGroup) {
          classes += " is-highlighted";
        } else {
          classes += " is-dimmed";
        }
      } else if (activeGroup !== "all") {
        classes += matchesGroup ? " is-highlighted" : " is-dimmed";
      }

      path.setAttribute("class", classes);
      svg.appendChild(path);
    });
  }

  /* ------------------------------------------------------------------------
     2. RENDER CÁC THẺ NHÂN VẬT (NODES)
  ------------------------------------------------------------------------ */
  function getConnectedNodeIds(edges, nodeId, groupFilter) {
    const set = new Set();
    edges.forEach((edge) => {
      const groupOk = groupFilter === "all" || edge.group === groupFilter;
      if (!groupOk) return;
      if (edge.from === nodeId) set.add(edge.to);
      if (edge.to === nodeId) set.add(edge.from);
    });
    return set;
  }

  function isNodeRelevantToGroup(node, edges, groupFilter) {
    if (groupFilter === "all") return true;
    if (node.group === groupFilter) return true;
    return edges.some(
      (e) => e.group === groupFilter && (e.from === node.id || e.to === node.id)
    );
  }

  function renderNodes() {
    const container = document.getElementById("pinboard-nodes");
    if (!container) return;

    const { nodes, edges } = getBoardData();
    container.innerHTML = "";

    const connectedSet = selectedNodeId
      ? getConnectedNodeIds(edges, selectedNodeId, activeGroup)
      : new Set();

    nodes.forEach((node) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pin-node";
      btn.style.left = `${node.x}%`;
      btn.style.top = `${node.y}%`;
      btn.setAttribute("data-node-id", node.id);

      if (selectedNodeId) {
        if (node.id === selectedNodeId) {
          btn.classList.add("is-selected");
        } else if (connectedSet.has(node.id)) {
          btn.classList.add("is-connected");
        } else {
          btn.classList.add("is-dimmed");
        }
      } else if (!isNodeRelevantToGroup(node, edges, activeGroup)) {
        btn.classList.add("is-dimmed");
      }

      const pin = document.createElement("span");
      pin.className = "pin-node-pin";
      pin.setAttribute("aria-hidden", "true");

      const role = document.createElement("span");
      role.className = "pin-node-role";
      role.textContent = node.role;

      const name = document.createElement("strong");
      name.className = "pin-node-name";
      name.textContent = node.name;

      const sub = document.createElement("span");
      sub.className = "pin-node-sub";
      sub.textContent = node.sub;

      btn.appendChild(pin);
      btn.appendChild(role);
      btn.appendChild(name);
      btn.appendChild(sub);

      btn.addEventListener("click", () => handleNodeSelect(node.id));
      container.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     3. BẢNG INSPECTOR ĐỌC CHI TIẾT DÂY NỐI
  ------------------------------------------------------------------------ */
  function renderInspector() {
    const inspector = document.getElementById("pinboard-inspector");
    if (!inspector) return;

    const badge = inspector.querySelector(".inspector-badge");
    const title = inspector.querySelector(".inspector-title");
    const desc = inspector.querySelector(".inspector-desc");
    const linksWrap = document.getElementById("inspector-links");

    const { nodes, edges } = getBoardData();
    if (linksWrap) linksWrap.innerHTML = "";

    if (!selectedNodeId) {
      if (badge) badge.textContent = GROUP_LABELS[activeGroup] || GROUP_LABELS.all;
      if (title) {
        title.textContent =
          activeGroup === "all"
            ? "Chạm vào một nhân vật trên sơ đồ"
            : `Đang lọc: ${GROUP_LABELS[activeGroup]}`;
      }
      if (desc) {
        desc.textContent =
          "Chọn bất kỳ nút nào (như Thẩm Khuynh Hòa, {{user}}, Lương Văn Tâm, Ôn Nhược Thủy, Hứa Gia Ý hay Triệu Kỳ Sơn) để làm rõ các dây nối ràng buộc trực tiếp.";
      }

      if (linksWrap) {
        const visibleEdges = edges.filter(
          (e) => activeGroup === "all" || e.group === activeGroup
        );
        visibleEdges.slice(0, 4).forEach((e) => {
          const fromN = findNode(nodes, e.from);
          const toN = findNode(nodes, e.to);
          if (!fromN || !toN) return;
          const chip = document.createElement("span");
          chip.className = "inspector-link-chip";
          const pair = document.createElement("strong");
          pair.textContent = `${fromN.name} ↔ ${toN.name}: `;
          chip.appendChild(pair);
          chip.appendChild(document.createTextNode(e.label));
          linksWrap.appendChild(chip);
        });
      }
      return;
    }

    const node = findNode(nodes, selectedNodeId);
    if (!node) return;

    if (badge) badge.textContent = node.role;
    if (title) title.textContent = `${node.name} · ${node.sub}`;
    if (desc) desc.textContent = node.summary;

    if (linksWrap) {
      const directEdges = edges.filter(
        (e) => e.from === node.id || e.to === node.id
      );

      directEdges.forEach((edge) => {
        const partnerId = edge.from === node.id ? edge.to : edge.from;
        const partner = findNode(nodes, partnerId);
        if (!partner) return;

        const chipBtn = document.createElement("button");
        chipBtn.type = "button";
        chipBtn.className = "inspector-link-chip";

        const strong = document.createElement("strong");
        strong.textContent = `⇄ ${partner.name}: `;
        chipBtn.appendChild(strong);
        chipBtn.appendChild(document.createTextNode(edge.label));

        chipBtn.addEventListener("click", () => handleNodeSelect(partner.id));
        linksWrap.appendChild(chipBtn);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. XỬ LÝ TƯƠNG TÁC & ĐỒNG BỘ NÚT LỌC
  ------------------------------------------------------------------------ */
  function syncFilterButtons() {
    document.querySelectorAll("#pinboard-filters .pill-btn[data-pin-group]").forEach((btn) => {
      const grp = btn.getAttribute("data-pin-group");
      btn.classList.toggle("active", grp === activeGroup);
    });
  }

  function handleNodeSelect(nodeId) {
    if (selectedNodeId === nodeId) {
      selectedNodeId = null;
    } else {
      const { nodes, edges } = getBoardData();
      const targetNode = findNode(nodes, nodeId);
      if (targetNode && !isNodeRelevantToGroup(targetNode, edges, activeGroup)) {
        activeGroup = "all";
        syncFilterButtons();
      }
      selectedNodeId = nodeId;
    }

    renderEdges();
    renderNodes();
    renderInspector();
  }

  function bindEvents() {
    document.querySelectorAll("#pinboard-filters .pill-btn[data-pin-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGroup = btn.getAttribute("data-pin-group") || "all";
        selectedNodeId = null;
        syncFilterButtons();
        renderEdges();
        renderNodes();
        renderInspector();
      });
    });

    const resetBtn = document.getElementById("pinboard-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeGroup = "all";
        selectedNodeId = null;
        syncFilterButtons();
        renderEdges();
        renderNodes();
        renderInspector();
      });
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    syncFilterButtons();
    renderEdges();
    renderNodes();
    renderInspector();
    bindEvents();
  }

  window.TKH_PINBOARD = {
    init,
    refresh: () => {
      renderEdges();
      renderNodes();
      renderInspector();
    }
  };
})();