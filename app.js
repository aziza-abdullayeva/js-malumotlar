// Todo list uchun barcha vazifalarni saqlash
let tasks = [];

// Yangi vazifa qo'shish funksiyasi
function addTask() {

  // inputdan yozilgan matnni olish
  const input = document.getElementById("taskInput");

  // input qiymatini olish
  const task = input.value;

  // agar input bo'sh bo'lmasa
  if(task !== ""){

    // tasks arrayga qo'shish
    tasks.push(task);

    // inputni tozalash
    input.value = "";

    // vazifalarni ekranga chiqarish
    renderTasks();
  }
}

// Vazifalarni ekranga chiqarish funksiyasi
function renderTasks(){

  // ul elementini olish
  const list = document.getElementById("taskList");

  // eski elementlarni tozalash
  list.innerHTML = "";

  // barcha vazifalarni aylanish
  tasks.forEach(function(task){

    // yangi li element yaratish
    const li = document.createElement("li");

    // vazifa matnini qo'shish
    li.textContent = task;

    // li ni ul ichiga joylash
    list.appendChild(li);
  });
}