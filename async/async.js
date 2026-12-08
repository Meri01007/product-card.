const loading = document.querySelector(".loading");
const usersContainer = document.querySelector(".users");
const userCardTemplate = document.querySelector(".users__template");
const buttonsControl = document.querySelector(".button-controls");
let allUsers = [];
let currentUsers = [];
const deleteAllButton = document.querySelector(".delete-allcards");
const returnAllButton = document.querySelector(".return-allcards");
const deleteCertainButton = document.querySelector(".delete-certaincard");
const deleteInput = document.querySelector(".delete-input");
const errorMessage = document.querySelector(".message");

async function fetchData() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const response = await fetch("./async.json");
    if (!response.ok) {
      throw new Error("Ошибка при загрузке данных");
    }
    const data = await response.json();
    allUsers = data.users;
    const savedData = localStorage.getItem("savedUsers");
    if (savedData) {
      currentUsers = JSON.parse(savedData);
    } else {
      currentUsers = data.users;
      saveToStorage();
    }
    renderUsers(currentUsers);
    buttonsControl.classList.remove("loading_off");
  } catch (error) {
    errorMessage.textContent = error.message;

    console.error("Ошибка загрузки:", error);
  } finally {
    loading.classList.add("loading_off");
  }
}

fetchData();

function renderUsers(userList) {
  userList.forEach((user) => {
    const userCardClone = userCardTemplate.content.cloneNode(true);
    userCardClone.querySelector(".user-id").textContent = user.id;
    userCardClone.querySelector(".user-name").textContent = user.name;
    userCardClone.querySelector(".user-surname").textContent = user.surname;
    userCardClone.querySelector(".user-email").textContent = user.email;
    userCardClone.querySelector(".user-age").textContent = user.age;
    usersContainer.append(userCardClone);
  });
}

deleteAllButton.addEventListener("click", () => {
  usersContainer.innerHTML = "";
  currentUsers = [];
  saveToStorage();
});

returnAllButton.addEventListener("click", () => {
  if (currentUsers.length === allUsers.length) {
    errorMessage.textContent = "Все карточки уже отображены";
    return;
  } errorMessage.textContent ="";
  usersContainer.innerHTML = "";
  currentUsers = allUsers;
  renderUsers(currentUsers);
  saveToStorage();
});

deleteCertainButton.addEventListener("click", () => {
  const idToDelete = Number(deleteInput.value);
  currentUsers = currentUsers.filter((user) => user.id !== idToDelete);
  usersContainer.innerHTML = "";
  renderUsers(currentUsers);
  deleteInput.value = "";
  saveToStorage();
});

function saveToStorage() {
  localStorage.setItem("savedUsers", JSON.stringify(currentUsers));
}
