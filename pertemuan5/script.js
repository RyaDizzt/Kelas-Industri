const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

addBtn.onclick = function () {
    if (input.value.trim() === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    list.innerHTML += `
        <li>
            <span onclick="this.parentElement.classList.toggle('completed')">
                ${input.value}
            </span>
            <button class="delete-btn" onclick="this.parentElement.remove()">Hapus</button>
        </li>
        `;
    input.value = "";
}