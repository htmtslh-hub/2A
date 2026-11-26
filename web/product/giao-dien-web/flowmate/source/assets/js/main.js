"use strict";
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s),
    nav = $("#navigation"),
    menu = $(".nav-toggle"),
    motion = $("#motionToggleBtn");
  menu.hidden = false;
  motion.hidden = false;
  const close = () => {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      close();
      menu.focus();
    }
  });
  matchMedia("(min-width:951px)").addEventListener("change", close);
  const stages = { todo: "To do", doing: "In progress", done: "Done" },
    message = $("#board-message"),
    editor = $("#task-editor"),
    board = $(".board-columns");
  const initialTasks = [
    {
      id: "task-1",
      title: "Outline the first page",
      notes: "Write the question this page should answer.",
      status: "todo",
    },
    {
      id: "task-2",
      title: "Collect the useful details",
      notes: "Keep only the material that helps the reader decide.",
      status: "doing",
    },
    {
      id: "task-3",
      title: "Choose a starting point",
      notes: "A small first step is enough.",
      status: "done",
    },
  ];
  let tasks = initialTasks.map((t) => ({ ...t })),
    serial = 3,
    pending = null,
    importSerial = 0,
    raf = 0,
    paused = false,
    visible = board.getBoundingClientRect().top < innerHeight;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    board.style.opacity = "1";
    board.style.transform = "none";
  };
  function animate() {
    stop();
    if (paused || document.hidden || !visible) return;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 280),
        q = 1 - Math.pow(1 - p, 3);
      board.style.opacity = String(0.65 + 0.35 * q);
      board.style.transform = `translateY(${(1 - q) * 6}px)`;
      if (p < 1) raf = requestAnimationFrame(tick);
      else stop();
    };
    raf = requestAnimationFrame(tick);
  }
  function hideEditor() {
    editor.hidden = true;
    editor.reset();
    $("#edit-id").value = "";
  }
  function startEdit(task) {
    editor.hidden = false;
    $("#editor-title").textContent = task ? "Edit task" : "Add a task";
    $("#edit-id").value = task?.id || "";
    $("#task-title").value = task?.title || "";
    $("#task-notes").value = task?.notes || "";
    $("#task-status").value = task?.status || "todo";
    $("#task-title").setCustomValidity("");
    $("#task-title").focus();
    editor.scrollIntoView({ block: "nearest" });
  }
  function render() {
    stop();
    for (const status of Object.keys(stages)) {
      const list = $("#" + status + "-list"),
        items = tasks.filter((t) => t.status === status);
      list.replaceChildren();
      $('[data-count="' + status + '"]').textContent = String(items.length);
      for (const task of items) {
        const li = el("li", "task");
        li.dataset.id = task.id;
        li.append(el("p", "task-title", task.title));
        if (task.notes) li.append(el("p", "task-notes", task.notes));
        const label = el("label", "", "Stage for " + task.title),
          select = el("select");
        for (const [key, name] of Object.entries(stages)) {
          const option = el("option", "", name);
          option.value = key;
          select.append(option);
        }
        select.value = status;
        label.append(select);
        select.addEventListener("change", () => {
          if (!Object.hasOwn(stages, select.value)) {
            select.value = task.status;
            message.textContent = "Choose one of the listed stages.";
            return;
          }
          task.status = select.value;
          message.textContent =
            "Moved “" + task.title + "” to " + stages[task.status] + ".";
          render();
          document
            .querySelector('[data-id="' + task.id + '"] select')
            ?.focus({ preventScroll: true });
        });
        const actions = el("div", "task-actions"),
          edit = el("button", "", "Edit"),
          remove = el("button", "", "Remove");
        edit.type = remove.type = "button";
        edit.setAttribute("aria-label", "Edit " + task.title);
        remove.setAttribute("aria-label", "Remove " + task.title);
        edit.addEventListener("click", () => startEdit(task));
        actions.append(edit, remove);
        li.append(label, actions);
        remove.addEventListener("click", () => {
          if (li.querySelector(".task-confirm")) return;
          const confirm = el("div", "task-confirm"),
            yes = el("button", "", "Remove task"),
            no = el("button", "", "Keep task");
          confirm.append(el("p", "", "Remove “" + task.title + "”?"), yes, no);
          yes.addEventListener("click", () => {
            tasks = tasks.filter((t) => t.id !== task.id);
            if ($("#edit-id").value === task.id) hideEditor();
            message.textContent =
              "Task removed. Save JSON to keep this version.";
            render();
            $("#new-task").focus({ preventScroll: true });
          });
          no.addEventListener("click", () => {
            confirm.remove();
            remove.focus();
          });
          li.append(confirm);
          yes.focus();
        });
        list.append(li);
      }
      if (!items.length)
        list.append(el("li", "lane-empty", "No tasks here yet."));
    }
    $("#board-count").textContent =
      tasks.length +
      " " +
      (tasks.length === 1 ? "task" : "tasks") +
      " · " +
      tasks.filter((t) => t.status === "done").length +
      " complete";
    $("#new-task").disabled = tasks.length >= 30;
    animate();
  }
  $("#new-task").addEventListener("click", () => {
    if (tasks.length < 30) startEdit(null);
  });
  $("#cancel-edit").addEventListener("click", () => {
    hideEditor();
    $("#new-task").focus();
  });
  $("#task-title").addEventListener("input", () =>
    $("#task-title").setCustomValidity(""),
  );
  editor.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("#task-title").value.trim(),
      notes = $("#task-notes").value.trim(),
      status = $("#task-status").value,
      id = $("#edit-id").value;
    if (
      !title ||
      title.length > 100 ||
      notes.length > 500 ||
      !Object.hasOwn(stages, status)
    ) {
      $("#task-title").setCustomValidity(
        "Enter a title of 1–100 characters and choose a listed stage.",
      );
      $("#task-title").reportValidity();
      return;
    }
    if (id) {
      const old = tasks.find((t) => t.id === id);
      if (!old) {
        message.textContent = "This task no longer exists.";
        hideEditor();
        return;
      }
      Object.assign(old, { title, notes, status });
    } else {
      if (tasks.length >= 30) return;
      let next;
      do {
        next = "task-" + ++serial;
      } while (tasks.some((t) => t.id === next));
      tasks.push({ id: next, title, notes, status });
    }
    hideEditor();
    message.textContent =
      "Task saved in this session. Save JSON before leaving.";
    render();
    $("#new-task").focus({ preventScroll: true });
  });
  $("#export-board").addEventListener("click", () => {
    const data = { version: 1, tasks: tasks.map((t) => ({ ...t })) },
      url = URL.createObjectURL(
        new Blob([JSON.stringify(data, null, 2) + "\n"], {
          type: "application/json;charset=utf-8",
        }),
      ),
      a = el("a");
    a.href = url;
    a.download = "flowmate-board.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    message.textContent =
      "JSON download requested. Check your downloads before leaving.";
  });
  function validate(data) {
    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      Object.keys(data).sort().join(",") !== "tasks,version" ||
      data.version !== 1 ||
      !Array.isArray(data.tasks) ||
      data.tasks.length > 30
    )
      throw Error("Expected version 1 and an array of up to 30 tasks.");
    const ids = new Set();
    return data.tasks.map((t) => {
      if (
        !t ||
        typeof t !== "object" ||
        Array.isArray(t) ||
        Object.keys(t).sort().join(",") !== "id,notes,status,title" ||
        typeof t.id !== "string" ||
        !/^task-[1-9][0-9]{0,8}$/.test(t.id) ||
        ids.has(t.id) ||
        typeof t.title !== "string" ||
        !t.title.trim() ||
        t.title.length > 100 ||
        typeof t.notes !== "string" ||
        t.notes.length > 500 ||
        typeof t.status !== "string" ||
        !Object.hasOwn(stages, t.status)
      )
        throw Error(
          "Each task needs a unique task-number ID, title (1–100 characters), notes (up to 500) and a listed stage.",
        );
      ids.add(t.id);
      return {
        id: t.id,
        title: t.title.trim(),
        notes: t.notes.trim(),
        status: t.status,
      };
    });
  }
  $("#import-board").addEventListener("change", async (e) => {
    const ticket = ++importSerial,
      file = e.target.files[0];
    pending = null;
    $("#import-confirm").hidden = true;
    e.target.value = "";
    if (!file) return;
    try {
      if (file.size > 65536) throw Error("File exceeds 64 KiB.");
      const text = await file.text();
      if (ticket !== importSerial) return;
      const next = validate(JSON.parse(text));
      pending = next;
      $("#import-summary").textContent =
        "This file contains " + next.length + " tasks.";
      $("#import-confirm").hidden = false;
      $("#confirm-import").focus();
      message.textContent = "File checked. The current board has not changed.";
    } catch (error) {
      if (ticket === importSerial)
        message.textContent =
          "Could not open JSON. " +
          (error instanceof SyntaxError
            ? "The file is not valid JSON."
            : error.message);
    }
  });
  $("#confirm-import").addEventListener("click", () => {
    if (!pending) return;
    tasks = pending;
    pending = null;
    hideEditor();
    $("#import-confirm").hidden = true;
    message.textContent =
      "Board replaced from JSON. Changes remain in this session until saved.";
    render();
    $("#export-board").focus({ preventScroll: true });
  });
  $("#cancel-import").addEventListener("click", () => {
    pending = null;
    $("#import-confirm").hidden = true;
    message.textContent = "Import cancelled. Current board kept.";
    $("#import-board").focus();
  });
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Play motion" : "Pause motion";
    if (paused) stop();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (!visible) stop();
    }).observe(board);
  $("#board-tools").hidden = false;
  render();
});
