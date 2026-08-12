const tocButton = document.getElementById("tocButton");
const toc = document.getElementById("toc");
const closeToc = document.getElementById("closeToc");
const tocOverlay = document.getElementById("tocOverlay");
const progressBar = document.getElementById("progressBar");

/* =========================================================
   SOMMAIRE
========================================================= */

function openToc() {
  toc.classList.add("open");
  tocOverlay.classList.add("open");

  tocButton.setAttribute("aria-expanded", "true");
}

function closeTocMenu() {
  toc.classList.remove("open");
  tocOverlay.classList.remove("open");

  tocButton.setAttribute("aria-expanded", "false");
}

tocButton.addEventListener("click", openToc);

closeToc.addEventListener("click", closeTocMenu);

tocOverlay.addEventListener("click", closeTocMenu);

document.querySelectorAll(".toc-links a").forEach((link) => {
  link.addEventListener("click", closeTocMenu);
});

/* fermeture avec Escape */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeTocMenu();
  }
});


/* =========================================================
   BARRE DE PROGRESSION
========================================================= */

function updateProgress() {
  const maxScroll =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress =
    maxScroll > 0
      ? (window.scrollY / maxScroll) * 100
      : 0;

  progressBar.style.width =
    `${Math.min(progress, 100)}%`;
}

window.addEventListener("scroll", updateProgress);

updateProgress();


/* =========================================================
   BOUTONS COPIER
========================================================= */

document.querySelectorAll("pre").forEach((block) => {
  const code = block.querySelector("code");

  if (!code) return;

  const copyButton =
    document.createElement("button");

  copyButton.className =
    "copy-button";

  copyButton.type =
    "button";

  copyButton.setAttribute(
    "aria-label",
    "Copier la commande"
  );

  copyButton.title =
    "Copier";

  copyButton.innerHTML = `
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect
        x="9"
        y="9"
        width="13"
        height="13"
        rx="2"
      ></rect>

      <path
        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
      ></path>
    </svg>
  `;

  block.appendChild(copyButton);

  copyButton.addEventListener(
    "click",
    async () => {
      try {
        await navigator.clipboard.writeText(
          code.innerText
        );

        copyButton.classList.add(
          "copied"
        );

        copyButton.innerHTML = `
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <polyline
              points="20 6 9 17 4 12"
            ></polyline>
          </svg>
        `;

        setTimeout(() => {
          copyButton.classList.remove(
            "copied"
          );

          copyButton.innerHTML = `
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect
                x="9"
                y="9"
                width="13"
                height="13"
                rx="2"
              ></rect>

              <path
                d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
              ></path>
            </svg>
          `;
        }, 1200);

      } catch (error) {
        console.error(
          "Impossible de copier.",
          error
        );
      }
    }
  );
});


/* =========================================================
   TERMINAL SIMPLIFIÉ
========================================================= */

const terminalInput =
  document.getElementById(
    "terminalInput"
  );

const terminalOutput =
  document.getElementById(
    "terminalOutput"
  );


const files = {
  "notes.txt":
    "Premier projet Bash",

  "status.txt":
`status: OK
status: ERROR
status: OK
status: WARNING`,

  "customers.csv":
`id,name,country
1,Alice,France
2,John,USA
3,Sarah,France`
};


let folders = [
  "Documents",
  "data",
  "bash-project"
];


/* historique */

let history = [];

let historyIndex = 0;


/* affichage terminal */

function printTerminal(text) {
  terminalOutput.textContent +=
    `\n${text}`;

  terminalOutput.scrollTop =
    terminalOutput.scrollHeight;
}


/* exécution commande */

function executeCommand(command) {
  const trimmed =
    command.trim();

  if (!trimmed) return;


  printTerminal(
    `student@bash-course:~$ ${trimmed}`
  );


  /* pwd */

  if (trimmed === "pwd") {
    printTerminal(
      "/home/student"
    );

    return;
  }


  /* ls */

  if (trimmed === "ls") {
    printTerminal(
      [
        ...folders,
        ...Object.keys(files)
      ].join("  ")
    );

    return;
  }


  /* ls -l */

  if (
    trimmed === "ls -l" ||
    trimmed === "ls -la" ||
    trimmed === "ls -lah"
  ) {
    const elements = [
      ...folders,
      ...Object.keys(files)
    ];

    elements.forEach(
      (item) => {
        if (folders.includes(item)) {
          printTerminal(
            `drwxr-xr-x  ${item}`
          );
        } else {
          printTerminal(
            `-rw-r--r--  ${item}`
          );
        }
      }
    );

    return;
  }


  /* ls -a */

  if (trimmed === "ls -a") {
    printTerminal(
      ".  ..  " +
      [
        ...folders,
        ...Object.keys(files)
      ].join("  ")
    );

    return;
  }


  /* help */

  if (trimmed === "help") {
    printTerminal(
`Commandes disponibles :

pwd
ls
ls -l
ls -a
ls -la
ls -lah

mkdir dossier
touch fichier

cat fichier

grep "motif" fichier
grep -i "motif" fichier

clear`
    );

    return;
  }


  /* clear */

  if (trimmed === "clear") {
    terminalOutput.textContent =
      "";

    return;
  }


  /* mkdir */

  if (
    trimmed.startsWith("mkdir ")
  ) {
    const folder =
      trimmed
        .slice(6)
        .trim();

    if (!folder) {
      printTerminal(
        "mkdir: nom du dossier manquant"
      );

      return;
    }

    if (
      folders.includes(folder)
    ) {
      printTerminal(
        `mkdir: ${folder}: le dossier existe déjà`
      );

      return;
    }

    folders.push(folder);

    return;
  }


  /* touch */

  if (
    trimmed.startsWith("touch ")
  ) {
    const file =
      trimmed
        .slice(6)
        .trim();

    if (!file) {
      printTerminal(
        "touch: nom du fichier manquant"
      );

      return;
    }

    if (!(file in files)) {
      files[file] =
        "";
    }

    return;
  }


  /* cat */

  if (
    trimmed.startsWith("cat ")
  ) {
    const file =
      trimmed
        .slice(4)
        .trim();

    if (file in files) {
      printTerminal(
        files[file]
      );
    } else {
      printTerminal(
        `cat: ${file}: fichier introuvable`
      );
    }

    return;
  }


  /* grep -i */

  if (
    trimmed.startsWith(
      "grep -i "
    )
  ) {
    const match =
      trimmed.match(
        /^grep\s+-i\s+"([^"]+)"\s+(.+)$/
      );

    if (!match) {
      printTerminal(
        'Exemple : grep -i "error" status.txt'
      );

      return;
    }

    const pattern =
      match[1].toLowerCase();

    const file =
      match[2];

    if (!(file in files)) {
      printTerminal(
        `grep: ${file}: fichier introuvable`
      );

      return;
    }

    const result =
      files[file]
        .split("\n")
        .filter(
          (line) =>
            line
              .toLowerCase()
              .includes(pattern)
        )
        .join("\n");

    printTerminal(
      result || "Aucun résultat."
    );

    return;
  }


  /* grep simple */

  if (
    trimmed.startsWith("grep ")
  ) {
    const match =
      trimmed.match(
        /^grep\s+"([^"]+)"\s+(.+)$/
      );

    if (!match) {
      printTerminal(
        'Exemple : grep "ERROR" status.txt'
      );

      return;
    }

    const pattern =
      match[1];

    const file =
      match[2];

    if (!(file in files)) {
      printTerminal(
        `grep: ${file}: fichier introuvable`
      );

      return;
    }

    const result =
      files[file]
        .split("\n")
        .filter(
          (line) =>
            line.includes(pattern)
        )
        .join("\n");

    printTerminal(
      result || "Aucun résultat."
    );

    return;
  }


  /* commande inconnue */

  printTerminal(
    "Commande non reconnue. Tapez help."
  );
}


/* =========================================================
   ENTRÉE TERMINAL
========================================================= */

if (terminalInput) {
  terminalInput.addEventListener(
    "keydown",
    (event) => {

      /* Entrée */

      if (
        event.key === "Enter"
      ) {
        event.preventDefault();

        const command =
          terminalInput.value.trim();

        if (!command) {
          return;
        }

        history.push(command);

        historyIndex =
          history.length;

        executeCommand(command);

        terminalInput.value =
          "";

        return;
      }


      /* historique précédent */

      if (
        event.key === "ArrowUp"
      ) {
        event.preventDefault();

        if (
          history.length > 0 &&
          historyIndex > 0
        ) {
          historyIndex--;

          terminalInput.value =
            history[
              historyIndex
            ];
        }

        return;
      }


      /* historique suivant */

      if (
        event.key === "ArrowDown"
      ) {
        event.preventDefault();

        if (
          historyIndex <
          history.length - 1
        ) {
          historyIndex++;

          terminalInput.value =
            history[
              historyIndex
            ];
        } else {
          historyIndex =
            history.length;

          terminalInput.value =
            "";
        }

        return;
      }


      /* autocomplete simple */

      if (
        event.key === "Tab"
      ) {
        event.preventDefault();

        const value =
          terminalInput.value;

        const parts =
          value.split(/\s+/);

        const lastPart =
          parts.pop() || "";

        const choices = [
          ...folders,
          ...Object.keys(files)
        ];

        const match =
          choices.find(
            (choice) =>
              choice.startsWith(
                lastPart
              )
          );

        if (match) {
          parts.push(match);

          terminalInput.value =
            parts.join(" ");
        }
      }

    }
  );
}


/* =========================================================
   SUGGESTIONS TERMINAL
========================================================= */

document
  .querySelectorAll(
    "[data-command]"
  )
  .forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => {

          terminalInput.value =
            button.dataset.command;

          terminalInput.focus();
        }
      );
    }
  );


/* =========================================================
   QUIZ
========================================================= */

document
  .querySelectorAll(
    ".quiz-question"
  )
  .forEach(
    (question) => {

      const button =
        question.querySelector(
          ".check-answer"
        );

      const feedback =
        question.querySelector(
          ".feedback"
        );


      button.addEventListener(
        "click",
        () => {

          const selected =
            question.querySelector(
              "input:checked"
            );


          if (!selected) {
            feedback.textContent =
              "Choisissez une réponse.";

            feedback.className =
              "feedback incorrect";

            return;
          }


          if (
            selected.value ===
            question.dataset.answer
          ) {
            feedback.textContent =
              "Bonne réponse ✓";

            feedback.className =
              "feedback correct";

          } else {
            feedback.textContent =
              "Pas tout à fait.";

            feedback.className =
              "feedback incorrect";
          }
        }
      );
    }
  );


/* =========================================================
   RECHERCHE FICHE MÉMO
========================================================= */

const memoSearch =
  document.getElementById(
    "memoSearch"
  );

const memoRows =
  document.querySelectorAll(
    "#memoTable tbody tr"
  );


if (memoSearch) {
  memoSearch.addEventListener(
    "input",
    () => {

      const search =
        memoSearch.value
          .toLowerCase()
          .trim();


      memoRows.forEach(
        (row) => {

          const text =
            row.innerText
              .toLowerCase();

          row.style.display =
            text.includes(search)
              ? ""
              : "none";

        }
      );
    }
  );
}