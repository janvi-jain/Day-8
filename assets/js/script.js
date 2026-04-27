
    function getNotes() {
      return JSON.parse(localStorage.getItem("notes")) || [];
    }

    function saveNotes(notes) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }

    function addNote() {
      const input = document.getElementById("noteInput");
      const text = input.value.trim();

      if (text === "") return;

      const notes = getNotes();

      const newNote = {
        id: Date.now(),
        text: text
      };

      notes.push(newNote);
      saveNotes(notes);

      input.value = "";
      displayNotes();
    }

    function deleteNote(id) {
      let notes = getNotes();
      notes = notes.filter(note => note.id !== id);
      saveNotes(notes);
      displayNotes();
    }

    function displayNotes() {
      const notes = getNotes();
      const container = document.getElementById("notesContainer");
      const emptyMsg = document.getElementById("emptyMsg");

      container.innerHTML = "";

      if (notes.length === 0) {
        emptyMsg.style.display = "block";
      } else {
        emptyMsg.style.display = "none";
      }

      notes.forEach(note => {
        const col = document.createElement("div");
        col.className = "col-lg-4 col-md-6 col-12";

        col.innerHTML = `
          <div class="card note-card p-3">
            <p class="note-text">${note.text}</p>
            <button class="btn btn-danger btn-sm delete-btn" onclick="deleteNote(${note.id})">X</button>
          </div>
        `;

        container.appendChild(col);
      });
    }

    displayNotes();