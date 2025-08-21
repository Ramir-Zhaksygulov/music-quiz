// Массив квизов
const quizzes = [
  {
    title: "Поп-музыка",
    date: "2025-08-23 19:30",
    place: "Бар «Понаехали», ул. Толе би 280",
    image:
      "https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Рок-хиты",
    date: "2025-08-30 19:30",
    place: "Arena Pub, ул. Байзакова 22",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Кино-саундтреки",
    date: "2025-09-06 19:30",
    place: "Mad Murphy, ул. Казыбек би 55",
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Кино и музыка",
    date: "2025-09-13 19:30",
    place: "Guiness pub, ул. Доыстык 47",
    image:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Музыкальный микс",
    date: "2025-09-20 19:30",
    place: "Бар «Понаехали», ул. Толе би 280",
    image:
      "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Зарубежная музыка",
    date: "2025-09-27 19:30",
    place: "Mad Murphy, ул. Казыбек би 55",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80",
  },
];

let selectedQuiz = "";

// Рендер квизов
function renderQuizzes() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";

  const now = new Date();

  quizzes.forEach((quiz) => {
    const quizDate = new Date(quiz.date);

    if (quizDate > now) {
      const div = document.createElement("div");
      div.className = "quiz";
      div.innerHTML = `
        <img src="${quiz.image}" alt="${quiz.title}" class="quiz-img" />
        <h2>${quiz.title}</h2>
        <p>📅 ${quizDate.toLocaleDateString("ru-RU", {
          day: "numeric",
          month: "long",
        })}, 
           ${quizDate.toLocaleTimeString("ru-RU", {
             hour: "2-digit",
             minute: "2-digit",
           })}<br>
           📍 ${quiz.place}</p>
        <button onclick="openForm('${quiz.title}')">Записаться</button>
      `;
      container.appendChild(div);
    }
  });

  if (!container.innerHTML) {
    container.innerHTML =
      "<p style='text-align:center;font-size:1.2rem;'>Нет предстоящих квизов</p>";
  }
}

// Открыть форму
function openForm(quizName) {
  selectedQuiz = quizName;
  document.getElementById("formTitle").innerText =
    "Регистрация на: " + quizName;
  document.getElementById("formPopup").style.display = "flex";
  document.getElementById("successMsg").innerText = "";
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

// Отправка формы
function submitForm() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    alert("Пожалуйста, заполните все поля!");
    return;
  }

  console.log("Регистрация:", { quiz: selectedQuiz, name, phone });

  document.getElementById("successMsg").innerText =
    "Вы успешно зарегистрировались!";

  setTimeout(() => {
    document.getElementById("formPopup").style.display = "none";
  }, 2000);
}

// Закрытие формы при клике вне
window.onclick = (e) => {
  const popup = document.getElementById("formPopup");
  if (e.target === popup) popup.style.display = "none";
};

// Запуск при загрузке
window.onload = renderQuizzes;
