/* eslint-disable no-console */
class StudentManager {
  constructor(root) {
    this.root = root;
    this.storageKey = "students_v1";
    this.students = this.load() || [
      { id: 1, name: "Nguyễn Văn A", dob: "2000-01-01", gender: "Nam" },
      { id: 2, name: "Trần Thị B", dob: "2001-05-12", gender: "Nữ" }
    ];
    this.nextId = this.getNextId();
    this.render();
  }

  getNextId() {
    if (!this.students.length) return 1;
    return Math.max(...this.students.map((s) => s.id)) + 1;
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.students));
  }

  load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error("Load error", e);
      return null;
    }
  }

  addStudent(student) {
    student.id = this.nextId++;
    this.students.push(student);
    this.save();
    this.renderList();
  }

  removeStudent(id) {
    this.students = this.students.filter((s) => s.id !== id);
    this.save();
    this.renderList();
  }

  render() {
    this.root.innerHTML = `
      <div class="container">
        <h1>Quản lý danh sách sinh viên</h1>
        <div id="form-area">
          <div class="form-row">
            <input id="name" placeholder="Họ và tên" />
            <input id="dob" type="date" />
            <select id="gender">
              <option value="">Giới tính</option>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
            <button id="addBtn">Thêm</button>
          </div>
        </div>

        <div id="list-area">
          <table class="table" id="studentTable">
            <thead>
              <tr>
                <th>ID</th><th>Tên</th><th>Ngày sinh</th><th>Giới tính</th><th>Hành động</th>
              </tr>
            </thead>
            <tbody id="studentTbody"></tbody>
          </table>
        </div>
      </div>
    `;

    // bindings
    document.getElementById("addBtn").addEventListener("click", () => {
      const name = document.getElementById("name").value.trim();
      const dob = document.getElementById("dob").value;
      const gender = document.getElementById("gender").value;

      if (!name) {
        alert("Vui lòng nhập tên.");
        return;
      }
      if (!dob) {
        alert("Vui lòng chọn ngày sinh.");
        return;
      }
      if (!gender) {
        alert("Vui lòng chọn giới tính.");
        return;
      }

      this.addStudent({ name, dob, gender });

      // clear form
      document.getElementById("name").value = "";
      document.getElementById("dob").value = "";
      document.getElementById("gender").value = "";
    });

    this.renderList();
  }

  renderList() {
    const tbody = document.getElementById("studentTbody");
    tbody.innerHTML = "";

    if (!this.students.length) {
      tbody.innerHTML = "<tr><td colspan=\"5\">Không có sinh viên nào.</td></tr>";
      return;
    }

    this.students.forEach((s) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
    <td>${s.id}</td>
    <td>${s.name}</td>
    <td>${s.dob}</td>
    <td>${s.gender}</td>
    <td><button class="del-btn" data-id="${s.id}">Xóa</button></td>
    `;
      tbody.appendChild(tr);
    });

    // attach delete handlers
    tbody.querySelectorAll(".del-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(e.target.getAttribute("data-id"), 10);
        if (confirm("Bạn có chắc muốn xóa sinh viên này?")) {
          this.removeStudent(id);
        }
      });
    });
  }
}

export default StudentManager;
