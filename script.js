let data = JSON.parse(localStorage.getItem("students") ?? "");
    let editId = null;

    function readAll() {
      const table = document.querySelector(".data_table");
      let rows = "";

      data.forEach((student, index) => {
        rows += `
          <tr>
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>
              <button class="btn btn-sm btn-warning me-1" onclick="edit(${index})">Edit</button>
              <button class="btn btn-sm btn-danger" onclick="remove(${index})">Delete</button>
            </td>
          </tr>`;
      });

      table.innerHTML = rows;
    }

    function showCreateForm() {
      document.querySelector(".create_form").classList.remove("hidden");
      document.querySelector(".update_form").classList.add("hidden");
    }


    document.querySelector(".create_form").addEventListener("submit", function (e) {
      e.preventDefault();

      const roll = document.querySelector(".roll_num").value.trim();
      const name = document.querySelector(".name").value.trim();

      if (roll && name) {
        data.push({ roll, name });
        localStorage.setItem("students", JSON.stringify(data));
        readAll();
        this.reset();
      }
    });


    function remove(index) {
      if (confirm("Are you sure you want to delete this record?")) {
        data.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(data));
        readAll();
      }
    }


    function edit(index) {
      editId = index;
      const student = data[index];

      document.querySelector(".uroll_num").value = student.roll;
      document.querySelector(".uname").value = student.name;

      document.querySelector(".update_form").classList.remove("hidden");
      document.querySelector(".create_form").classList.add("hidden");
    }


    document.querySelector(".update_form").addEventListener("submit", function (e) {
      e.preventDefault();

      const roll = document.querySelector(".uroll_num").value.trim();
      const name = document.querySelector(".uname").value.trim();

      if (roll && name && editId !== null) {
        data[editId] = { roll, name };
        localStorage.setItem("students", JSON.stringify(data));
        readAll();
        this.reset();
        editId = null;
        document.querySelector(".update_form").classList.add("hidden");
      }
    });