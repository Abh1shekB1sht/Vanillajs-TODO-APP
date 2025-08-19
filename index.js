let cnt = 0;
const addTask = document.querySelector(".add-task");
const eventForm = document.querySelector(".event-form");
const taskCount = document.querySelector(".task-count");
const dayAnnounce = document.querySelector(".day-announcer");
const dateAnnounce = document.querySelector(".date-announcer");
const monthAnnounce = document.querySelector(".month-announcer");

const date = new Date();
const getDate = date.getDate();
const getDay = date.getDay();
const getMonth = date.getMonth();

const dayArray = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const monthArray = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const updateCount = () => {
  taskCount.textContent = cnt;
};

const updateDayDateMonth = () => {
  dayAnnounce.textContent = dayArray[getDay] + ",";
  dateAnnounce.textContent = getDate + "th";
  monthAnnounce.textContent = monthArray[getMonth];
};

updateCount();
updateDayDateMonth();

addTask.addEventListener("click", () => {
  if (document.querySelector(".input-form")) return;

  const form = document.createElement("form");
  form.action = "submit";
  form.className = "input-form";

  const heading = document.createElement("h1");
  heading.className = "input-heading";
  heading.textContent = "TODO INPUT";

  const todoInput = document.createElement("input");
  todoInput.className = "todo-input";
  todoInput.placeholder = "Enter Todo...";

  const submit = document.createElement("button");
  submit.className = "submit-btn";
  submit.textContent = "Submit";

  const cancel = document.createElement("button");
  cancel.className = "cancel-btn";
  cancel.textContent = "Cancel";

  form.appendChild(heading);
  form.appendChild(todoInput);
  form.appendChild(submit);
  form.appendChild(cancel);

  eventForm.appendChild(form);

  submit.addEventListener("click", (e) => {
    e.preventDefault();
    if (todoInput.value.trim() === "") return;

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    const displayHours = hours % 12 || 12;
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayMinutes = minutes.toString().padStart(2, "0");

    const section = document.createElement("section");
    section.className = "section-container";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "todo-check";

    const task = document.createElement("p");
    task.className = "todo-task";
    task.textContent = todoInput.value;

    const time = document.createElement("p");
    time.className = "creation-time";

    time.textContent = displayHours + ":" + displayMinutes + " " + ampm;

    time.textContent = `${displayHours}:${displayMinutes} ${ampm}`;

    const taskDivider = document.createElement("hr");
    taskDivider.className = "task-divider";

    section.appendChild(checkbox);
    section.appendChild(task);
    section.appendChild(time);
    section.appendChild(taskDivider);

    document.querySelector(".main-container").appendChild(section);

    cancel.click();

    checkbox.addEventListener("change", () => {
      task.style.textDecoration = "line-through";
      setTimeout(() => {
        document.querySelector(".main-container").removeChild(section);
      }, 1000);
      cnt--;
      updateCount();
    });

    section.addEventListener("dblclick", () => {
      let editInput = document.createElement("input");
      editInput.className = "edit-input";
      editInput.value = task.textContent;

      section.removeChild(checkbox);
      section.removeChild(task);
      section.removeChild(time);

      section.appendChild(editInput);
      editInput.focus();

      window.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const newText = editInput.value.trim();
          if (newText !== "") {
            task.textContent = newText;
          }
          section.removeChild(editInput);
          section.appendChild(checkbox);
          section.appendChild(task);
          section.appendChild(time);
        } else if (e.key === "Escape") {
          section.removeChild(editInput);
          section.appendChild(checkbox);
          section.appendChild(task);
          section.appendChild(time);
        }
      });
    });
    cnt++;
    updateCount();
  });

  cancel.addEventListener("click", (e) => {
    e.preventDefault();

    eventForm.removeChild(form);
  });
});
