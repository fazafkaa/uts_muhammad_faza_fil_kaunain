let zIndexCounter = 1;
const openWindows = {}; // track state

function setActive(win) {
  document
    .querySelectorAll(".window")
    .forEach((w) => w.classList.remove("active"));
  win.classList.add("active");
}

function openWindow(id) {
  const win = document.getElementById(id);
  if (!win) return;

  win.style.display = "block";
  bringToFront(win);
  setActive(win);

  // create task item once
  if (!openWindows[id]) {
    createTaskItem(id);
    openWindows[id] = { minimized: false };
  } else {
    openWindows[id].minimized = false;
  }
  setTaskActive(id);
}

function closeWindow(id) {
  const el = document.getElementById(id);
  if (!el) return;

  el.style.display = "none";
  removeTaskItem(id);
  delete openWindows[id];
}

function bringToFront(el) {
  zIndexCounter++;
  el.style.zIndex = zIndexCounter;
}

function minimizeWindow(id) {
  const el = document.getElementById(id);
  if (!el) return;

  el.style.display = "none";
  if (openWindows[id]) openWindows[id].minimized = true;
  setTaskActive(null);
}

/* TASKBAR */
function createTaskItem(id) {
  const bar = document.getElementById("taskItems");
  const item = document.createElement("div");
  item.className = "task-item";
  item.id = "task-" + id;
  item.innerText = id.replace("Window", "");

  item.onclick = () => {
    const state = openWindows[id];
    if (!state) return;

    if (state.minimized) {
      openWindow(id);
    } else {
      // toggle minimize
      minimizeWindow(id);
    }
  };

  bar.appendChild(item);
}

function removeTaskItem(id) {
  const el = document.getElementById("task-" + id);
  if (el) el.remove();
}

function setTaskActive(id) {
  document
    .querySelectorAll(".task-item")
    .forEach((i) => i.classList.remove("active"));
  if (!id) return;
  const el = document.getElementById("task-" + id);
  if (el) el.classList.add("active");
}

/* DRAG (punya lo, keep) */
let isDragging = false;
let offsetX = 0,
  offsetY = 0,
  currentWindow = null;

function startDrag(e, el) {
  isDragging = true;
  currentWindow = el;

  offsetX = e.clientX - el.offsetLeft;
  offsetY = e.clientY - el.offsetTop;

  bringToFront(el);
  setActive(el);

  document.addEventListener("mousemove", drag);
  document.addEventListener("mouseup", stopDrag);
}

function drag(e) {
  if (!isDragging || !currentWindow) return;
  currentWindow.style.left = e.clientX - offsetX + "px";
  currentWindow.style.top = e.clientY - offsetY + "px";
}

function stopDrag() {
  isDragging = false;
  currentWindow = null;
  document.removeEventListener("mousemove", drag);
  document.removeEventListener("mouseup", stopDrag);
}

/* CLOCK (punya lo, keep) */
function updateClock() {
  const now = new Date();

  let h = now.getHours().toString().padStart(2, "0");
  let m = now.getMinutes().toString().padStart(2, "0");

  let day = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();

  document.getElementById("clock").innerText = h + ":" + m;
  document.getElementById("date").innerText = `${day}/${month}/${year}`;
}

// TASKBAR ITEM
function addToTaskbar(id) {
  const taskItems = document.getElementById("taskItems");

  // cegah duplicate
  if (document.querySelector(`[data-window="${id}"]`)) return;

  const item = document.createElement("div");
  item.className = "task-item";
  item.innerText = id.replace("Window", "");
  item.dataset.window = id;

  item.onclick = () => {
    openWindow(id);
    item.remove();
  };

  taskItems.appendChild(item);
}

// GRID PORTOFOLIO
// function showDetail(title) {
//   document.getElementById("detailBox").innerHTML = `
//         <h3>${title}</h3>
//         <p>Deskripsi project ${title}</p>
//         <p><b>Tools:</b> Photoshop</p>
//     `;

//   document.getElementById("detailBox").innerHTML = `
//         <h3>${title}</h3>
//         <p>${data[title]}</p>
//     `;
// }

// JALANKAN CLOCK
setInterval(updateClock, 1000);
updateClock();

// ABOUT
// function switchTab(tabId) {
//   // hide semua
//   document.querySelectorAll(".tab").forEach(tab => {
//     tab.style.display = "none";
//   });

//   // remove active sidebar
//   document.querySelectorAll(".about-sidebar div").forEach(item => {
//     item.classList.remove("active");
//   });

//   // show tab
//   document.getElementById(tabId).style.display = "block";

//   // set active
//   event.target.classList.add("active");
// }
function switchTab(tabId) {
  document.querySelectorAll(".tab").forEach(t => t.style.display = "none");
  document.getElementById(tabId).style.display = "block";

  // update path
  document.querySelector(".explorer-path").innerText =
    "Computer > Users > fil.archive > " + tabId;
}