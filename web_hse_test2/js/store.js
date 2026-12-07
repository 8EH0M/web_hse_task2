// Загружаем данные из JSON-файла
fetch("./data/store.json")

    .then(response => {
        // Проверяем, успешно ли загружен файл
        if (!response.ok) {
            throw new Error("Ошибка загрузки JSON: " + response.status);
        }

        return response.json();
    })

    .then(data => {

        // Находим список для фотографий
        const list = document.querySelector("#node_for_insert");

        if (!list) {
            throw new Error("Не найден элемент node_for_insert");
        }

        // Создаём карточки фотографий
        list.innerHTML = data.map(product => `
            <li style="width: 210px"
                class="d-flex flex-column m-1 p-1 border photo-item">

                <img
                    style="width: 180px"
                    class="align-self-center mb-2"
                    src="${product.img}"
                    alt="${product.title}"
                >

                <div class="card-bottom">
                    <h6 class="card-subtitle">${product.title}</h6>

                    <p class="card-text product-price">
                        ${product.description}
                    </p>

                    <input type="hidden"
                        name="vendor_code"
                        value="${product.vendor_code}">

                    <p class="card-text mb-0">
                        Количество
                        <input class="w-25"
                            type="number"
                            name="количество"
                            value="0"
                            min="0"
                            max="10">
                    </p>
                </div>

            </li>
        `).join("");

        // Проверяем, загрузились ли сами изображения
        list.querySelectorAll("img").forEach(img => {
            img.addEventListener("error", () => {
                console.error("Не удалось загрузить изображение:", img.src);
            });
        });

    })

    .catch(error => {
        console.error("Ошибка:", error);
    });