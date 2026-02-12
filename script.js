document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("noteInput");
    const addBtn = document.getElementById("addBtn");
    const list = document.getElementById("noteList");

    // Load notes from localStorage
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    // Render notes
    function renderNotes() {
        list.innerHTML = "";

        notes.forEach((note, index) => {
            const li = document.createElement("li");
            li.textContent = note;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("delete-btn");

            deleteBtn.addEventListener("click", function () {
                deleteNote(index);
            });

            li.appendChild(deleteBtn);
            list.appendChild(li);
        });
    }

    // Add note
    function addNote() {
        const noteText = input.value.trim();

        if (noteText === "") return;

        notes.push(noteText);
        localStorage.setItem("notes", JSON.stringify(notes));

        input.value = "";
        renderNotes();
    }

    // Delete note
    function deleteNote(index) {
        notes.splice(index, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        renderNotes();
    }

    // Event listener for Add button
    addBtn.addEventListener("click", addNote);

    // Allow Enter key
    input.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            addNote();
        }
    });

    // Initial render
    renderNotes();

});
