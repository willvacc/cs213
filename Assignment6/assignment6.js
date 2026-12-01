// Priority To Do List

const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const taskList = document.getElementById("taskList");
const taskError = document.getElementById("taskError");

// counts tasks not done yet and how many of those are high
function updateCount() {
  let remaining = 0;
  let high = 0;

  for (const task of document.querySelectorAll("#taskList li")) {
    if (!task.classList.contains("done")) {
      remaining++;

      if (task.classList.contains("High")) {
        high++;
      }
    }
  }

  document.getElementById("taskCount").textContent = `You have ${remaining} tasks remaining (${high} high priority).`;
}

function addTask() {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;

  // check if task is already on list
  let found = false;

  for (const existing of document.querySelectorAll("#taskList .task-text")) {
    if (existing.textContent.toLowerCase() === text.toLowerCase()) {
      found = true;
    }
  }

  if (text === "") {
    taskError.textContent = "Please enter a task.";
  } else if (found) {
    taskError.textContent = `"${text}" is already on your list.`;
  } else {
    const task = document.createElement("li");
    task.classList.add(priority);

    const label = document.createElement("span");
    label.textContent = priority;
    label.classList.add("label");

    const taskText = document.createElement("span");
    taskText.textContent = text;
    taskText.classList.add("task-text");

    // clicking text crosses it out or un crosses it
    taskText.addEventListener("click", () => {
      task.classList.toggle("done");
      updateCount();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete");

    deleteButton.addEventListener("click", () => {
      task.remove();
      updateCount();
    });

    task.appendChild(label);
    task.appendChild(taskText);
    task.appendChild(deleteButton);

    // high priority on top
    if (priority === "High") {
      taskList.insertBefore(task, taskList.firstChild);
    } else {
      taskList.appendChild(task);
    }

    taskInput.value = "";
    taskError.textContent = "";
    updateCount();
  }
}

document.getElementById("addTask").addEventListener("click", addTask);
updateCount();

// Text Analyzer

function analyzeText() {
  const text = document.getElementById("textInput").value.trim();
  const results = document.getElementById("results");
  const analyzeError = document.getElementById("analyzeError");

  if (text === "") {
    analyzeError.textContent = "Please enter a word or sentence.";
    results.hidden = true;
  } else {
    analyzeError.textContent = "";
    results.hidden = false;

    // split on spaces and skip empty pieces from extra spaces
    const words = [];

    for (const piece of text.split(" ")) {
      if (piece !== "") {
        words.push(piece);
      }
    }

    // go through every character to count vowels and letters
    const lower = text.toLowerCase();
    let vowels = 0;
    let letters = "";
    const letterCounts = {};

    for (let i = 0; i < lower.length; i++) {
      const char = lower[i];

      if (char >= "a" && char <= "z") {
        letters += char;

        if (letterCounts[char] === undefined) {
          letterCounts[char] = 1;
        } else {
          letterCounts[char]++;
        }

        if ("aeiou".includes(char)) {
          vowels++;
        }
      }
    }

    // longest word only counting letters in it
    let longest = "";

    for (const word of words) {
      let cleanWord = "";

      for (let i = 0; i < word.length; i++) {
        const lowerChar = word[i].toLowerCase();

        if (lowerChar >= "a" && lowerChar <= "z") {
          cleanWord += word[i];
        }
      }

      if (cleanWord.length > longest.length) {
        longest = cleanWord;
      }
    }

    // find letter w/ biggest count
    let commonLetter = "";
    let commonCount = 0;

    for (let letter in letterCounts) {
      if (letterCounts[letter] > commonCount) {
        commonLetter = letter;
        commonCount = letterCounts[letter];
      }
    }

    const reversedWords = [];

    for (const word of words) {
      reversedWords.push(word.split("").reverse().join(""));
    }

    const backwards = letters.split("").reverse().join("");

    document.getElementById("charCount").textContent = text.length;
    document.getElementById("wordCount").textContent = words.length;
    document.getElementById("vowelCount").textContent = vowels;
    document.getElementById("longestWord").textContent = longest;
    document.getElementById("reversedWords").textContent = reversedWords.join(" ");

    if (commonCount > 0) {
      document.getElementById("commonLetter").textContent = `${commonLetter} (${commonCount} times)`;
    } else {
      document.getElementById("commonLetter").textContent = "None";
    }

    if (letters !== "" && letters === backwards) {
      document.getElementById("palindrome").textContent = "Yes";
    } else {
      document.getElementById("palindrome").textContent = "No";
    }
  }
}

document.getElementById("analyzeButton").addEventListener("click", analyzeText);

// Theme Picker

const themes = [
  { name: "Ocean", background: "#1e6fa8", text: "#ffffff" },
  { name: "Forest", background: "#2e7d32", text: "#ffffff" },
  { name: "Sunset", background: "#f4845f", text: "#2b2b2b" },
  { name: "Lavender", background: "#d8c8f0", text: "#3c2a5c" },
  { name: "Midnight", background: "#1c1c3a", text: "#f0e68c" },
];

const themeSelect = document.getElementById("themeSelect");
const preview = document.getElementById("preview");

// builds the select box options from the themes array
function buildThemeOptions() {
  const firstOption = document.createElement("option");
  firstOption.textContent = "-- Select --";
  themeSelect.appendChild(firstOption);

  for (const theme of themes) {
    const option = document.createElement("option");
    option.textContent = theme.name;
    themeSelect.appendChild(option);
  }
}

// applies whichever theme is picked in the select box
function applyTheme() {
  const index = themeSelect.selectedIndex;
  const message = document.getElementById("themeMessage");

  if (index === 0) {
    preview.style.backgroundColor = "";
    preview.style.color = "";
    preview.textContent = "No theme selected.";
    message.textContent = "";
  } else {
    const theme = themes[index - 1];
    const themeCount = themeSelect.getElementsByTagName("option").length - 1;

    preview.style.backgroundColor = theme.background;
    preview.style.color = theme.text;
    preview.textContent = `This is the ${theme.name} theme.`;
    message.textContent = `You selected option ${index} of ${themeCount}: ${theme.name}`;
  }
}

// picks random theme different from current one
function randomTheme() {
  let newIndex = themeSelect.selectedIndex;

  while (newIndex === themeSelect.selectedIndex) {
    newIndex = Math.floor(Math.random() * themes.length) + 1;
  }

  themeSelect.selectedIndex = newIndex;
  applyTheme();
}

window.addEventListener("load", buildThemeOptions);
themeSelect.addEventListener("change", applyTheme);
document.getElementById("randomTheme").addEventListener("click", randomTheme);
