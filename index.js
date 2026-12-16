// Предустановленные задачи, которые показываются, если в хранилище ничего нет
let items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

// Возвращает сохранённые задачи из localStorage или предустановленные, если сохранённых нет
function loadTasks() {
	const savedTasks = localStorage.getItem("tasks");

	if (savedTasks) {
		return JSON.parse(savedTasks);
	}

	return items;
}

// Создаёт элемент задачи из шаблона, подставляет текст и навешивает обработчики
function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");

	textElement.textContent = item;

	// Удаляем задачу со страницы и обновляем хранилище
	deleteButton.addEventListener("click", function () {
		clone.remove();
		const items = getTasksFromDOM();
		saveTasks(items);
	});

	// Копия задачи появляется в начале списка
	duplicateButton.addEventListener("click", function () {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		const items = getTasksFromDOM();
		saveTasks(items);
	});

	return clone;
}

// Собирает тексты всех задач из разметки в массив строк
function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach(function (element) {
		tasks.push(element.textContent);
	});

	return tasks;
}

// Сохраняет массив задач в localStorage в виде JSON-строки
function saveTasks(tasks) {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Выводим текущие задачи при загрузке страницы
items = loadTasks();

items.forEach(function (item) {
	const itemElement = createItem(item);
	listElement.append(itemElement);
});

// Добавление новой задачи через форму
formElement.addEventListener("submit", function (evt) {
	evt.preventDefault();

	const taskText = inputElement.value;
	const itemElement = createItem(taskText);
	listElement.prepend(itemElement);

	// Обновляем список из разметки и сохраняем его
	items = getTasksFromDOM();
	saveTasks(items);

	inputElement.value = "";
});