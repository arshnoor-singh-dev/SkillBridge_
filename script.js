// Get references to HTML elements
const searchInput = document.getElementById("searchInput");
const skillCards = document.getElementById("skillCards");
const skillForm = document.getElementById("skillForm");
const requestMessage = document.getElementById("requestMessage");
const requestList = document.getElementById("requestList");

// 1. Search / Filter skills
searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();
  const cards = skillCards.getElementsByClassName("card");

  for (let i = 0; i < cards.length; i++) {
    const cardText = cards[i].textContent.toLowerCase();
    if (cardText.includes(searchText)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
});

// 2. Add a new skill card from the form
skillForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const student = document.getElementById("studentName").value.trim();
  const skill = document.getElementById("skillName").value.trim();
  const desc = document.getElementById("skillDesc").value.trim();

  if (student === "" || skill === "" || desc === "") {
    return;
  }

  // Create new card elements
  const newCard = document.createElement("div");
  newCard.className = "card";

  const img = document.createElement("img");
  img.src = "images/hero.jpg";
  img.alt = skill;
  img.className = "card-img";

  const title = document.createElement("h3");
  title.textContent = skill;

  const studentPara = document.createElement("p");
  const strongLabel = document.createElement("strong");
  strongLabel.textContent = "Student: ";
  studentPara.appendChild(strongLabel);
  studentPara.appendChild(document.createTextNode(student));

  const descPara = document.createElement("p");
  descPara.textContent = desc;

  const btn = document.createElement("button");
  btn.className = "btn request-btn";
  btn.textContent = "Request to Learn";

  newCard.appendChild(img);
  newCard.appendChild(title);
  newCard.appendChild(studentPara);
  newCard.appendChild(descPara);
  newCard.appendChild(btn);

  skillCards.appendChild(newCard);
  skillForm.reset();

  requestMessage.textContent = "New skill '" + skill + "' added by " + student + "!";
});

// 3. Show a message and add a pending request when Request to Learn is clicked
skillCards.addEventListener("click", function (event) {
  if (event.target.classList.contains("request-btn")) {
    const card = event.target.parentElement;
    const skillName = card.querySelector("h3").textContent;
    const studentLine = card.querySelector("p").textContent;
    const studentName = studentLine.replace("Student:", "").trim();

    requestMessage.textContent = "Request sent to " + studentName + " for " + skillName + "!";

    // Add request to My Requests section
    const item = document.createElement("div");
    item.className = "request-item";

    const info = document.createElement("p");
    const boldSkill = document.createElement("strong");
    boldSkill.textContent = skillName;
    info.appendChild(boldSkill);
    info.appendChild(document.createTextNode(" - Mentor: " + studentName));

    const actions = document.createElement("div");
    actions.className = "request-actions";

    const badge = document.createElement("span");
    badge.className = "status pending";
    badge.textContent = "Pending";

    const acceptBtn = document.createElement("button");
    acceptBtn.className = "small-btn accept-btn";
    acceptBtn.textContent = "Accept";

    const removeBtn = document.createElement("button");
    removeBtn.className = "small-btn remove-btn";
    removeBtn.textContent = "Remove";

    actions.appendChild(badge);
    actions.appendChild(acceptBtn);
    actions.appendChild(removeBtn);

    item.appendChild(info);
    item.appendChild(actions);
    requestList.appendChild(item);
  }
});

// 4. Accept or Remove a request in My Requests section
requestList.addEventListener("click", function (event) {
  if (event.target.classList.contains("accept-btn")) {
    const actions = event.target.parentElement;
    const badge = actions.querySelector(".status");
    badge.textContent = "Accepted";
    badge.className = "status accepted";
    event.target.remove();
  }

  if (event.target.classList.contains("remove-btn")) {
    const item = event.target.parentElement.parentElement;
    item.remove();
  }
});
