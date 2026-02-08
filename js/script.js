/*  BÀI 1: CAROUSEL  */
/*
TƯ DUY:
- index là trạng thái ảnh hiện tại
- Dùng phép chia dư (%) để không vượt giới hạn
- transform + transition tối ưu hiệu năng
*/
let index = 0;
const slides = document.getElementById("slides");

function showSlide() {
  if (!slides) return;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
  index = (index + 1) % slides.children.length;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + slides.children.length) % slides.children.length;
  showSlide();
}

if (slides) setInterval(nextSlide, 3000);


/*   BÀI 2: TODO LIST   */
/*
TƯ DUY:
- tasks là state chính
- render() cập nhật DOM từ state
- LocalStorage giúp lưu dữ liệu lâu dài
*/
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  if (!list) return;

  list.innerHTML = "";
  tasks.forEach((task, i) => {
    list.innerHTML += `
      <li>
        <span>${task}</span>
        <button onclick="editTask(${i})">Sửa</button>
        <button onclick="deleteTask(${i})">Xóa</button>
      </li>`;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;
  tasks.push(input.value);
  input.value = "";
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  renderTasks();
}

function editTask(i) {
  const newTask = prompt("Sửa công việc:", tasks[i]);
  if (newTask) tasks[i] = newTask;
  renderTasks();
}

renderTasks();


/*   BÀI 3: GAME ĐOÁN SỐ   */
/*
TƯ DUY:
- Math.random tạo số ngẫu nhiên
- parseInt tránh lỗi kiểu dữ liệu
*/
let secret = Math.floor(Math.random() * 100) + 1;
let count = 0;

function checkGuess() {
  const input = document.getElementById("guessInput");
  const result = document.getElementById("result");
  if (!input || !result) return;

  const guess = parseInt(input.value);
  if (guess < 1 || guess > 100) return;

  count++;
  if (guess > secret) result.textContent = "Quá cao!";
  else if (guess < secret) result.textContent = "Quá thấp!";
  else {
    result.textContent = `Đúng! Sau ${count} lần đoán`;
    firework();
  }
}

function firework() {
  const f = document.createElement("div");
  f.className = "firework";
  f.style.left = "50%";
  f.style.top = "50%";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1000);
}
