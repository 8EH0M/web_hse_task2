
// Загружаем данные об образовательной программе
// и её участниках из файла program.json.
fetch("./data/program.json")

  // Проверяем, успешно ли загружен файл.
  .then(response => {
    if (!response.ok) {
      throw new Error("Ошибка загрузки JSON: " + response.status);
    }

    // Преобразуем полученный JSON в JavaScript-объект.
    return response.json();
  })

  // После загрузки данных заполняем HTML-страницу.
  .then(({ program, people }) => {

    // Проверяем наличие необходимых данных.
    if (!program || !Array.isArray(people)) {
      throw new Error("Неверная структура файла program.json");
    }

    // Устанавливаем название образовательной программы.
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;

    // Добавляем описание образовательной программы.
    document.querySelector("#program-description").textContent = program.description;

    // Добавляем дополнительные сведения о программе.
    document.querySelector("#program-details").textContent = program.details;

    // Добавляем ссылку на сайт образовательной программы.
    document.querySelector("#programUrl").href = program.programUrl;

    // Находим контейнер, в который будут добавляться карточки участников.
    const peopleList = document.querySelector("#people-list");

    if (!peopleList) {
      throw new Error("Не найден элемент people-list");
    }

    // Создаём отдельную карточку для каждого участника программы.
    peopleList.innerHTML = people
      .map(person => `
        <div class="person-card">

          <img
            src="${person.photo}"
            class="people"
            alt="${person.alt}"
          >

          <div class="person-card-body">

            <p class="card-subtitle">${person.role}</p>

            <h6 class="card-title">${person.name}</h6>

            <p class="card-text">${person.note}</p>

            <a href="mailto:${person.email}">
              ${person.email}
            </a>

            ${person.role === "Студент программы" ? `
              <a href="${person.kr1Url}" target="_blank" rel="noopener noreferrer">
                <br>Контрольная 1
              </a>

              <a href="${person.kr2Url}" target="_blank" rel="noopener noreferrer">
                <br>Контрольная 2
              </a>
            ` : `
              <a href="${person.siteUrl}" target="_blank" rel="noopener noreferrer">
                <br>Ссылка на страницу
              </a>
            `}

          </div>
        </div>
      `)
      .join("");

    // Проверяем, загрузились ли фотографии участников.
    peopleList.querySelectorAll("img").forEach(img => {
      img.addEventListener("error", () => {
        console.error("Не удалось загрузить фотографию:", img.src);
      });
    });

  })

  // Если загрузить файл или обработать данные не удалось,
  // выводим сообщение об ошибке в консоль.
  .catch(error => {
    console.error("Не удалось загрузить данные программы:", error);
  });