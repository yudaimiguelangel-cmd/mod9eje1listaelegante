const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("itemList");
const count = document.getElementById("itemCount");
const clearBtn = document.getElementById("clearAll");
const fontSelect = document.getElementById("fontSelect");

let items = JSON.parse(localStorage.getItem("itemsElegant")) || [];
let currentFont = localStorage.getItem("fontElegant") || "Inter";

/* -------- FONT -------- */
document.body.style.fontFamily = currentFont;
fontSelect.value = currentFont;

fontSelect.addEventListener("change", () => {
    document.body.style.fontFamily = fontSelect.value;
    localStorage.setItem("fontElegant", fontSelect.value);
});

/* -------- LIST -------- */
function save() {
    localStorage.setItem("itemsElegant", JSON.stringify(items));
}

function render() {
    list.innerHTML = "";
    count.textContent = items.length;

    items.forEach((item, index) => {
        const li = document.createElement("li");
        if (item.completed) li.classList.add("completed");

        const span = document.createElement("span");
        span.textContent = item.text;
        span.onclick = () => toggle(index);

        const actions = document.createElement("div");
        actions.className = "actions";

        const edit = document.createElement("button");
        edit.textContent = "✏️";
        edit.onclick = () => editItem(index);

        const del = document.createElement("button");
        del.textContent = "🗑️";
        del.onclick = () => remove(index);

        actions.append(edit, del);
        li.append(span, actions);
        list.appendChild(li);
    });
}

function add() {
    const text = input.value.trim();
    if (!text) return;

    items.push({ text, completed: false });
    input.value = "";
    save();
    render();
}

function remove(index) {
    items.splice(index, 1);
    save();
    render();
}

function toggle(index) {
    items[index].completed = !items[index].completed;
    save();
    render();
}

function editItem(index) {
    const span = list.children[index].querySelector("span");
    span.contentEditable = true;
    span.focus();

    span.onblur = () => {
        items[index].text = span.textContent.trim();
        span.contentEditable = false;
        save();
        render();
    };
}

clearBtn.onclick = () => {
    if (confirm("¿Borrar toda la lista?")) {
        items = [];
        save();
        render();
    }
};

addBtn.onclick = add;
input.addEventListener("keydown", e => e.key === "Enter" && add());

render();
