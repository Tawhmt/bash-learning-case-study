/* =========================================================
   TRANSLATIONS
========================================================= */

const translations = {

  fr: {

    summary: "Sommaire",

    tocIntro: "Introduction",
    tocBash: "1. Découvrir Bash",
    tocNavigation: "2. Se repérer",
    tocFiles: "3. Manipuler",
    tocRead: "4. Lire",
    tocSearch: "5. Rechercher",
    tocRedirect: "6. Redirections",
    tocEditors: "8. Nano & Vim",
    tocMemo: "Fiche mémo",

    heroMeta:
      "Cours débutant · 30–40 minutes",

    title:
      "Introduction à Bash",

    heroLead:
      "Apprenez à utiliser le terminal progressivement, à travers des commandes simples, des exercices et une mise en pratique concrète.",

    noPrerequisite:
      "Aucun prérequis n’est nécessaire.",

    start:
      "Commencer →",

    intro1:
      "Bash est un outil qui permet de communiquer avec un ordinateur en écrivant des commandes dans un terminal, plutôt qu'en utilisant uniquement une interface graphique.",

    intro2:
      "Ce type d'outil est appelé un shell : il reçoit les commandes écrites par l'utilisateur, les interprète, puis demande au système de les exécuter.",

    intro3:
      "Bash est particulièrement utilisé dans les environnements Unix et Linux pour naviguer dans les fichiers, les manipuler et automatiser certaines tâches.",

    objectivesTitle:
      "Objectifs du cours",

    objectivesIntro:
      "À la fin de ce cours, vous serez capable de :",


    obj1:
      "comprendre le rôle de Bash et du terminal ;",

    obj2:
      "naviguer dans les fichiers et dossiers ;",

    obj3:
      "créer, copier, déplacer et supprimer des fichiers ;",

    obj4:
      "consulter et rechercher du contenu ;",

    obj5:
      "utiliser les redirections et les pipes ;",

    obj6:
      "modifier un fichier depuis le terminal.",

    objectivesEnd:
      "L'objectif n'est pas de mémoriser une liste de commandes, mais de comprendre comment les commandes fonctionnent et comment les combiner pour résoudre un problème.",


    discoverBash:
      "Découvrir Bash",

    terminalShellBash:
      "Terminal, shell et Bash",

    terminalDefinition:
      "Le terminal est l'interface qui permet d'interagir avec un ordinateur en utilisant du texte.",

    shellDefinition:
      "Le programme qui interprète les commandes saisies dans le terminal est appelé un shell.",

    bashDefinition:
      "Bash, pour Bourne Again SHell, est l'un des shells les plus couramment utilisés dans les environnements Unix et Linux.",

    rememberSimply:
      "On peut donc retenir simplement :",


    lessonUse:
      "Dans cette leçon, nous utiliserons Bash pour interagir avec le système de fichiers et manipuler des données textuelles.",

    bashSyntax:
      "Syntaxe Bash",

    firstCommand:
      "Une première commande",

    commandComposition:
      "Une commande Bash est généralement composée d'un nom de commande, éventuellement suivi d'options et d'arguments.",

    example:
      "Prenons un exemple :",


    decomposition:
      "Cette commande peut être décomposée ainsi :",


    inExample:
      "Dans cet exemple :",


    lsExplanation:
      "ls est la commande : elle permet d'afficher le contenu d'un dossier.",

    optionExplanation:
      "-l est une option : elle demande un affichage détaillé.",

    argumentExplanation:
      "Documents est un argument : il indique le dossier sur lequel la commande agit.",

    keyTakeaway:
      "À retenir",

    commandTakeaway:
      "Une commande peut être utilisée seule ou être complétée par des options et des arguments selon l'action souhaitée.",

    whyDollar:
      "Pourquoi voit-on parfois $ ?",

    tutorialDollar:
      "Dans les tutoriels, vous verrez souvent les commandes écrites comme ceci :",


    promptExplanation:
      "Le symbole $ correspond au prompt du shell. Il indique que le terminal attend une nouvelle commande.",

    notCommand:
      "Il ne fait pas partie de la commande.",

    youType:
      "Vous devez donc saisir :",

    notType:
      "et non :",


    navigationTitle:
      "Se repérer dans le système de fichiers",

    navigationIntro:
      "Avant de créer, déplacer ou supprimer des fichiers, il faut d'abord comprendre où l'on se trouve et comment se déplacer.",

    pwdTitle:
      "pwd — Où suis-je ?",

    pwdMeans:
      "pwd signifie Print Working Directory.",

    pwdDesc:
      "La commande affiche le chemin du répertoire courant.",

    exampleResult:
      "Exemple de résultat :",


    absoluteExplanation:
      "Le résultat est un chemin absolu : il indique l'emplacement complet du dossier depuis la racine du système de fichiers.",

    yourTurn:
      "À vous de jouer",

    pwdExercise:
      "Ouvrez votre terminal et affichez votre répertoire courant.",

    viewAnswer:
      "Voir la réponse",

    lsTitle:
      "ls — Qu'y a-t-il ici ?",

    lsDesc:
      "Une fois que vous savez où vous êtes, vous pouvez regarder ce qui se trouve dans le répertoire courant.",


    moreInfo:
      "Afficher davantage d'informations",

    lsOptions:
      "ls accepte différentes options permettant de modifier son comportement.",

    longList:
      "affiche une liste détaillée.",

    hiddenFiles:
      "inclut les fichiers cachés.",

    humanSizes:
      "rend certaines tailles plus lisibles lorsqu'il est utilisé avec une option d'affichage détaillé.",

    combineOptions:
      "Les options peuvent être combinées :",


    mkdirTitle:
      "mkdir — Créer un dossier",

    mkdirMeans:
      "mkdir signifie make directory.",

    touchTitle:
      "touch — Créer un fichier",

    touchDesc:
      "touch peut notamment être utilisé pour créer un fichier vide :",


    mkdirTouchTakeaway:
      "mkdir crée un dossier. touch peut créer un fichier vide.",

    cdTitle:
      "cd — Se déplacer",

    cdDesc:
      "Pour entrer dans un autre répertoire, utilisez cd (change directory).",

    relativePath:
      "Chemin relatif",

    relativeExplanation:
      "Documents est un chemin relatif. Il est interprété à partir de votre répertoire courant.",

    absolutePath:
      "Chemin absolu",

    absoluteIndependent:
      "Ce chemin est indépendant de votre répertoire courant.",


    and:
      "et",

    notationsIntro:
      "Bash utilise plusieurs notations pratiques pour désigner des emplacements dans l'arborescence.",

    notation:
      "Notation",

    meaning:
      "Signification",

    currentDirectory:
      "Répertoire courant",

    parentDirectory:
      "Répertoire parent",

    homeDirectory:
      "Répertoire personnel",

    rootDirectory:
      "Racine du système de fichiers",


    navigationRecap:
      "🧠 Mini-récap — Navigation",

    command:
      "Commande",

    questionAnswered:
      "Question à laquelle elle répond",

    whereAmI:
      "Où suis-je ?",

    whatsHere:
      "Qu'y a-t-il ici ?",

    createDirectoryQuestion:
      "Comment créer un dossier ?",

    createFileQuestion:
      "Comment créer un fichier vide ?",

    enterDirectoryQuestion:
      "Comment entrer dans ce dossier ?",

    parentQuestion:
      "Comment revenir au dossier parent ?",

    homeQuestion:
      "Comment revenir à mon dossier personnel ?",


    practiceYourTurn:
      "Manipulation — À vous de jouer",

    navExercise1:
      "affichez votre répertoire courant avec pwd ;",

    navExercise2:
      "affichez son contenu avec ls ;",

    navExercise3:
      "entrez dans un dossier existant ;",

    navExercise4:
      "vérifiez votre nouvel emplacement avec pwd ;",

    navExercise5:
      "revenez au dossier parent avec cd .. ;",

    navExercise6:
      "revenez à votre dossier personnel avec cd ~.",

    viewExampleSolution:
      "Voir un exemple de solution",

    terminalTip:
      "Astuce terminal",

    historyUp:
      "↑ : retrouver les commandes précédentes ;",

    historyDown:
      "↓ : parcourir l'historique ;",

    arrows:
      "← / → : déplacer le curseur et modifier une commande ;",

    tabComplete:
      "Tab : compléter automatiquement les noms.",


    filesTitle:
      "Créer et manipuler des fichiers et des dossiers",

    filesIntro:
      "Maintenant que nous savons naviguer dans le système de fichiers, nous pouvons commencer à le modifier.",

    copyTitle:
      "cp — Copier",

    originalRemains:
      "Le fichier original reste présent.",

    moveTitle:
      "mv — Déplacer ou renommer",

    deleteTitle:
      "rm — Supprimer",

    warning:
      "⚠️ Attention",

    rmWarning:
      "rm est une commande potentiellement destructive. Vérifiez toujours le fichier ou le chemin ciblé avant d'exécuter la commande.",

    organizeProject:
      "Organiser un projet",

    createTree:
      "Créez l'arborescence suivante :",


    viewSolution:
      "Voir la solution",

    readFilesTitle:
      "Lire le contenu des fichiers",

    catTitle:
      "cat — Afficher le contenu",

    catUseful:
      "cat est particulièrement pratique pour consulter rapidement un fichier court.",

    lessTitle:
      "less — Parcourir un fichier",

    lessUseful:
      "less est notamment utile pour consulter des fichiers contenant beaucoup de lignes.",


    grepTitle:
      "Rechercher dans des fichiers avec grep",

    grepIntro1:
      "Imaginez un fichier CSV contenant plusieurs milliers de lignes.",

    grepIntro2:
      "Vous souhaitez retrouver uniquement les lignes correspondant à un pays, à un statut ou à un identifiant précis.",

    grepIntro3:
      "Lire tout le fichier manuellement n'est pas très efficace. C'est là que grep devient intéressant.",

    simpleSearch:
      "Recherche simple",

    caseInsensitive:
      "Recherche sans tenir compte des majuscules",

    recursiveSearch:
      "Recherche récursive",

    grepExercise:
      "Affichez uniquement les lignes contenant ERROR.",


    redirectTitle:
      "Rediriger la sortie d'une commande",

    redirectIntro:
      "Jusqu'ici, les résultats de nos commandes apparaissaient directement dans le terminal.",

    writeFile:
      "> — Écrire dans un fichier",

    redirectReplace:
      "Le résultat de ls est écrit dans files.txt. Si le fichier existe déjà, son contenu est remplacé.",

    appendFile:
      ">> — Ajouter à un fichier",

    operator:
      "Opérateur",

    behavior:
      "Comportement",

    replaceBehavior:
      "écrit en remplaçant le contenu existant",

    appendBehavior:
      "ajoute à la fin du fichier",


    pipesTitle:
      "Combiner des commandes avec les pipes",

    pipesIntro:
      "Le pipe permet d'envoyer directement la sortie d'une commande vers une autre.",

    pipeTakeaway:
      "Le pipe permet de connecter la sortie d'une commande à l'entrée d'une autre.",


    editorsTitle:
      "Modifier des fichiers depuis le terminal",

    editorsIntro:
      "Deux éditeurs couramment rencontrés sont Nano et Vim.",

    nanoDesc:
      "Nano est un éditeur de texte en ligne de commande relativement simple à prendre en main.",

    save:
      "Enregistrer",

    exit:
      "Quitter",

    search:
      "Rechercher",

    cutLine:
      "Couper une ligne",

    nanoLook:
      "À quoi ressemble Nano ?",


    vimDesc:
      "Vim est un éditeur de texte puissant et très utilisé dans les environnements Unix/Linux.",

    vimModes:
      "Vim fonctionne avec différents modes, ce qui le distingue notamment de Nano.",

    vimNormal:
      "Lorsque vous ouvrez Vim, vous êtes d'abord en mode normal, utilisé pour exécuter des commandes.",

    vimInsert:
      "Pour commencer à écrire, appuyez sur i. Vim passe alors en mode insertion. L'indication -- INSERT -- apparaît généralement en bas du terminal.",

    vimEsc:
      "Pour revenir au mode normal, appuyez sur Esc.",

    insertMode:
      "Passer en mode insertion",

    normalMode:
      "Revenir au mode normal",

    saveQuit:
      "Enregistrer et quitter",

    vimLook:
      "À quoi ressemble Vim ?",


    workflowTitle:
      "Mise en pratique — Un petit workflow Data",

    workflowIntro:
      "Nous avons étudié chaque notion séparément. Il est maintenant temps de les combiner.",

    mission1:
      "Mission 1 — Organiser les fichiers",

    mission2:
      "Mission 2 — Rechercher des clients",

    mission3:
      "Mission 3 — Conserver le résultat",

    mission4:
      "Mission 4 — Vérifier",

    mission5:
      "Mission 5 — Utiliser un pipe",

    viewPossibleSolution:
      "Voir une solution possible",


    trainingTerminal:
      "Terminal d'entraînement",

    terminalSimulation:
      "Testez quelques commandes sans risque. Ce terminal est entièrement simulé.",

    terminalWelcome:
      "Tapez help pour afficher les commandes disponibles.",


    quizTitle:
      "Quiz — Vérifier ses connaissances",

    quizQuestion1:
      "Quelle commande permet d'afficher le répertoire courant ?",

    quizQuestion2:
      "Que fait l'opérateur >> ?",

    replaceContent:
      "Il remplace le contenu.",

    appendContent:
      "Il ajoute à la fin.",

    check:
      "Vérifier",

    correct:
      "Bonne réponse ✓",

    incorrect:
      "Pas tout à fait.",

    chooseAnswer:
      "Choisissez une réponse.",


    memoTitle:
      "Fiche mémo",

    memoPlaceholder:
      "Rechercher une commande...",

    memoPwd:
      "Afficher le répertoire courant",

    memoLs:
      "Afficher le contenu d'un dossier",

    memoCd:
      "Changer de répertoire",

    memoMkdir:
      "Créer un dossier",

    memoTouch:
      "Créer un fichier",

    memoCp:
      "Copier",

    memoMv:
      "Déplacer ou renommer",

    memoRm:
      "Supprimer",

    memoCat:
      "Afficher le contenu d'un fichier",

    memoLess:
      "Parcourir un fichier",

    memoGrep:
      "Rechercher du texte",

    memoRedirect:
      "Rediriger en remplaçant",

    memoAppend:
      "Rediriger en ajoutant",

    memoPipe:
      "Transmettre la sortie à une autre commande",

    memoNano:
      "Éditer un fichier avec Nano",

    memoVim:
      "Éditer un fichier avec Vim",


    courseFinished:
      "Cours terminé",

    basicsDone:
      "Vous avez les bases.",

    endingText:
      "L'objectif maintenant est surtout de pratiquer : naviguer, créer, rechercher et combiner les commandes.",

    reviewMemo:
      "Revoir la fiche mémo →"

  },


  /* =====================================================
     ENGLISH
  ====================================================== */

  en: {

    summary:
      "Contents",

    tocIntro:
      "Introduction",

    tocBash:
      "1. Discovering Bash",

    tocNavigation:
      "2. Finding your way",

    tocFiles:
      "3. Manipulating files",

    tocRead:
      "4. Reading files",

    tocSearch:
      "5. Searching",

    tocRedirect:
      "6. Redirections",

    tocEditors:
      "8. Nano & Vim",

    tocMemo:
      "Cheat sheet",


    heroMeta:
      "Beginner course · 30–40 minutes",

    title:
      "Introduction to Bash",

    heroLead:
      "Learn how to use the terminal step by step through simple commands, exercises, and hands-on practice.",

    noPrerequisite:
      "No prior knowledge required.",

    start:
      "Start the course →",


    intro1:
      "Bash is a tool that allows you to communicate with a computer by typing commands in a terminal, rather than using only a graphical interface.",

    intro2:
      "This type of tool is called a shell: it receives the commands entered by the user, interprets them, and then asks the system to execute them.",

    intro3:
      "Bash is particularly used in Unix and Linux environments to navigate through files, manipulate them, and automate certain tasks.",


    objectivesTitle:
      "Course objectives",

    objectivesIntro:
      "By the end of this course, you will be able to:",

    obj1:
      "understand the role of Bash and the terminal;",

    obj2:
      "navigate through files and directories;",

    obj3:
      "create, copy, move, and delete files;",

    obj4:
      "view and search content;",

    obj5:
      "use redirections and pipes;",

    obj6:
      "edit a file from the terminal.",

    objectivesEnd:
      "The goal is not to memorize a list of commands, but to understand how commands work and how to combine them to solve a problem.",


    discoverBash:
      "Discovering Bash",

    terminalShellBash:
      "Terminal, shell, and Bash",

    terminalDefinition:
      "The terminal is the interface that allows you to interact with a computer using text.",

    shellDefinition:
      "The program that interprets the commands entered in the terminal is called a shell.",

    bashDefinition:
      "Bash, which stands for Bourne Again SHell, is one of the most commonly used shells in Unix and Linux environments.",

    rememberSimply:
      "A simple way to remember this is:",

    lessonUse:
      "In this lesson, we will use Bash to interact with the file system and manipulate text data.",


    bashSyntax:
      "Bash syntax",

    firstCommand:
      "A first command",

    commandComposition:
      "A Bash command generally consists of a command name, optionally followed by options and arguments.",

    example:
      "Let's take an example:",

    decomposition:
      "This command can be broken down as follows:",

    inExample:
      "In this example:",

    lsExplanation:
      "ls is the command: it displays the contents of a directory.",

    optionExplanation:
      "-l is an option: it requests a detailed listing.",

    argumentExplanation:
      "Documents is an argument: it indicates the directory the command acts on.",

    keyTakeaway:
      "Key takeaway",

    commandTakeaway:
      "A command can be used on its own or completed with options and arguments depending on the action you want to perform.",


    whyDollar:
      "Why do we sometimes see $ ?",

    tutorialDollar:
      "In tutorials, you will often see commands written like this:",

    promptExplanation:
      "The $ symbol corresponds to the shell prompt. It indicates that the terminal is waiting for a new command.",

    notCommand:
      "It is not part of the command.",

    youType:
      "You should therefore type:",

    notType:
      "and not:",


    navigationTitle:
      "Finding your way around the file system",

    navigationIntro:
      "Before creating, moving, or deleting files, you first need to understand where you are and how to move around.",


    pwdTitle:
      "pwd — Where am I?",

    pwdMeans:
      "pwd stands for Print Working Directory.",

    pwdDesc:
      "The command displays the path of the current directory.",

    exampleResult:
      "Example result:",

    absoluteExplanation:
      "The result is an absolute path: it indicates the complete location of the directory from the root of the file system.",


    yourTurn:
      "Your turn",

    pwdExercise:
      "Open your terminal and display your current directory.",

    viewAnswer:
      "View the answer",


    lsTitle:
      "ls — What's here?",

    lsDesc:
      "Once you know where you are, you can look at what is inside the current directory.",

    moreInfo:
      "Displaying more information",

    lsOptions:
      "ls accepts different options that modify its behavior.",

    longList:
      "displays a detailed list.",

    hiddenFiles:
      "includes hidden files.",

    humanSizes:
      "makes some file sizes easier to read when used with a detailed listing option.",

    combineOptions:
      "Options can be combined:",


    mkdirTitle:
      "mkdir — Create a directory",

    mkdirMeans:
      "mkdir stands for make directory.",

    touchTitle:
      "touch — Create a file",

    touchDesc:
      "touch can notably be used to create an empty file:",

    mkdirTouchTakeaway:
      "mkdir creates a directory. touch can create an empty file.",


    cdTitle:
      "cd — Move around",

    cdDesc:
      "To enter another directory, use cd (change directory).",

    relativePath:
      "Relative path",

    relativeExplanation:
      "Documents is a relative path. It is interpreted from your current directory.",

    absolutePath:
      "Absolute path",

    absoluteIndependent:
      "This path is independent of your current directory.",


    and:
      "and",

    notationsIntro:
      "Bash uses several useful notations to refer to locations in the directory tree.",

    notation:
      "Notation",

    meaning:
      "Meaning",

    currentDirectory:
      "Current directory",

    parentDirectory:
      "Parent directory",

    homeDirectory:
      "Home directory",

    rootDirectory:
      "Root of the file system",


    navigationRecap:
      "🧠 Mini recap — Navigation",

    command:
      "Command",

    questionAnswered:
      "Question it answers",

    whereAmI:
      "Where am I?",

    whatsHere:
      "What's here?",

    createDirectoryQuestion:
      "How do I create a directory?",

    createFileQuestion:
      "How do I create an empty file?",

    enterDirectoryQuestion:
      "How do I enter this directory?",

    parentQuestion:
      "How do I return to the parent directory?",

    homeQuestion:
      "How do I return to my home directory?",


    practiceYourTurn:
      "Practice — Your turn",

    navExercise1:
      "display your current directory with pwd;",

    navExercise2:
      "display its contents with ls;",

    navExercise3:
      "enter an existing directory;",

    navExercise4:
      "check your new location with pwd;",

    navExercise5:
      "return to the parent directory with cd ..;",

    navExercise6:
      "return to your home directory with cd ~.",


    viewExampleSolution:
      "View an example solution",

    terminalTip:
      "Terminal tip",

    historyUp:
      "↑ : retrieve previous commands;",

    historyDown:
      "↓ : browse command history;",

    arrows:
      "← / → : move the cursor and edit a command;",

    tabComplete:
      "Tab : automatically complete names.",


    filesTitle:
      "Creating and manipulating files and directories",

    filesIntro:
      "Now that we know how to navigate the file system, we can start modifying it.",

    copyTitle:
      "cp — Copy",

    originalRemains:
      "The original file remains present.",

    moveTitle:
      "mv — Move or rename",

    deleteTitle:
      "rm — Delete",

    warning:
      "⚠️ Warning",

    rmWarning:
      "rm is a potentially destructive command. Always check the file or path you are targeting before running the command.",


    organizeProject:
      "Organize a project",

    createTree:
      "Create the following directory structure:",

    viewSolution:
      "View the solution",


    readFilesTitle:
      "Reading file contents",

    catTitle:
      "cat — Display content",

    catUseful:
      "cat is particularly useful for quickly viewing a short file.",

    lessTitle:
      "less — Browse a file",

    lessUseful:
      "less is particularly useful for viewing files containing many lines.",


    grepTitle:
      "Searching files with grep",

    grepIntro1:
      "Imagine a CSV file containing several thousand lines.",

    grepIntro2:
      "You want to find only the lines corresponding to a country, a status, or a specific identifier.",

    grepIntro3:
      "Reading the entire file manually is not very efficient. This is where grep becomes useful.",

    simpleSearch:
      "Simple search",

    caseInsensitive:
      "Case-insensitive search",

    recursiveSearch:
      "Recursive search",

    grepExercise:
      "Display only the lines containing ERROR.",


    redirectTitle:
      "Redirecting the output of a command",

    redirectIntro:
      "So far, the results of our commands have appeared directly in the terminal.",

    writeFile:
      "> — Write to a file",

    redirectReplace:
      "The result of ls is written to files.txt. If the file already exists, its contents are replaced.",

    appendFile:
      ">> — Append to a file",

    operator:
      "Operator",

    behavior:
      "Behavior",

    replaceBehavior:
      "writes by replacing the existing content",

    appendBehavior:
      "adds to the end of the file",


    pipesTitle:
      "Combining commands with pipes",

    pipesIntro:
      "The pipe allows you to send the output of one command directly to another.",

    pipeTakeaway:
      "The pipe allows you to connect the output of one command to the input of another.",


    editorsTitle:
      "Editing files from the terminal",

    editorsIntro:
      "Two commonly used editors are Nano and Vim.",

    nanoDesc:
      "Nano is a command-line text editor that is relatively easy to get started with.",

    save:
      "Save",

    exit:
      "Exit",

    search:
      "Search",

    cutLine:
      "Cut a line",

    nanoLook:
      "What does Nano look like?",


    vimDesc:
      "Vim is a powerful text editor widely used in Unix/Linux environments.",

    vimModes:
      "Vim works with different modes, which is one of the main differences compared with Nano.",

    vimNormal:
      "When you open Vim, you first start in Normal mode, which is used to execute commands.",

    vimInsert:
      "To start writing, press i. Vim then switches to Insert mode. The -- INSERT -- indicator usually appears at the bottom of the terminal.",

    vimEsc:
      "To return to Normal mode, press Esc.",

    insertMode:
      "Switch to Insert mode",

    normalMode:
      "Return to Normal mode",

    saveQuit:
      "Save and quit",

    vimLook:
      "What does Vim look like?",


    workflowTitle:
      "Practice — A small Data workflow",

    workflowIntro:
      "We have studied each concept separately. Now it is time to combine them.",

    mission1:
      "Mission 1 — Organize the files",

    mission2:
      "Mission 2 — Search for customers",

    mission3:
      "Mission 3 — Save the result",

    mission4:
      "Mission 4 — Check",

    mission5:
      "Mission 5 — Use a pipe",

    viewPossibleSolution:
      "View a possible solution",


    trainingTerminal:
      "Practice terminal",

    terminalSimulation:
      "Try a few commands safely. This terminal is entirely simulated.",

    terminalWelcome:
      "Type help to display the available commands.",


    quizTitle:
      "Quiz — Check your knowledge",

    quizQuestion1:
      "Which command displays the current directory?",

    quizQuestion2:
      "What does the >> operator do?",

    replaceContent:
      "It replaces the content.",

    appendContent:
      "It appends to the end.",

    check:
      "Check",

    correct:
      "Correct ✓",

    incorrect:
      "Not quite.",

    chooseAnswer:
      "Choose an answer.",


    memoTitle:
      "Cheat sheet",

    memoPlaceholder:
      "Search for a command...",

    memoPwd:
      "Display the current directory",

    memoLs:
      "Display the contents of a directory",

    memoCd:
      "Change directory",

    memoMkdir:
      "Create a directory",

    memoTouch:
      "Create a file",

    memoCp:
      "Copy",

    memoMv:
      "Move or rename",

    memoRm:
      "Delete",

    memoCat:
      "Display the contents of a file",

    memoLess:
      "Browse a file",

    memoGrep:
      "Search for text",

    memoRedirect:
      "Redirect by replacing",

    memoAppend:
      "Redirect by appending",

    memoPipe:
      "Pass output to another command",

    memoNano:
      "Edit a file with Nano",

    memoVim:
      "Edit a file with Vim",


    courseFinished:
      "Course completed",

    basicsDone:
      "You have the basics.",

    endingText:
      "The goal now is mainly to practice: navigate, create, search, and combine commands.",

    reviewMemo:
      "Review the cheat sheet →"

  }

};


/* =========================================================
   TRANSLATED CODE BLOCKS
========================================================= */

const codeTranslations = {

  fr: {

    terminalDiagram:
`Terminal → interface
Shell    → programme qui interprète les commandes
Bash     → un shell`,

    commandDiagram:
`ls      -l      Documents
│       │       │
│       │       └── argument : indique sur quoi agit la commande
│       └────────── option : modifie le comportement de la commande
└────────────────── commande : indique l'action à effectuer`,

    pipeDiagram:
`ls
 ↓
liste des fichiers
 ↓
 |
 ↓
grep ".csv"
 ↓
fichiers correspondant au motif`

  },


  en: {

    terminalDiagram:
`Terminal → interface
Shell    → program that interprets commands
Bash     → a shell`,

    commandDiagram:
`ls      -l      Documents
│       │       │
│       │       └── argument: indicates what the command acts on
│       └────────── option: modifies the command's behavior
└────────────────── command: indicates the action to perform`,

    pipeDiagram:
`ls
 ↓
list of files
 ↓
 |
 ↓
grep ".csv"
 ↓
files matching the pattern`

  }

};


/* =========================================================
   CURRENT LANGUAGE
========================================================= */

let currentLanguage =
  localStorage.getItem(
    "bash-course-language"
  ) || "fr";


/* =========================================================
   APPLY LANGUAGE
========================================================= */

function setLanguage(language) {

  currentLanguage = language;


  localStorage.setItem(
    "bash-course-language",
    language
  );


  document.documentElement.lang =
    language;


  document
    .querySelectorAll("[data-i18n]")
    .forEach((element) => {

      const key =
        element.dataset.i18n;

      const value =
        translations[language][key];

      if (value !== undefined) {
        element.textContent = value;
      }

    });


  document
    .querySelectorAll(
      "[data-i18n-code]"
    )
    .forEach((element) => {

      const key =
        element.dataset.i18nCode;

      const value =
        codeTranslations[language][key];

      if (value !== undefined) {
        element.textContent = value;
      }

    });


  document
    .querySelectorAll(
      "[data-i18n-placeholder]"
    )
    .forEach((element) => {

      const key =
        element.dataset
          .i18nPlaceholder;

      const value =
        translations[language][key];

      if (value !== undefined) {
        element.placeholder = value;
      }

    });


  document
    .querySelectorAll(".lang-button")
    .forEach((button) => {

      button.classList.toggle(
        "active",
        button.dataset.lang === language
      );

    });


  document.title =
    translations[language].title;


  updateTerminalLanguage();

}


/* =========================================================
   LANGUAGE BUTTONS
========================================================= */

document
  .querySelectorAll(".lang-button")
  .forEach((button) => {

    button.addEventListener(
      "click",
      () => {

        setLanguage(
          button.dataset.lang
        );

      }
    );

  });


/* =========================================================
   SUMMARY
========================================================= */

const toc =
  document.getElementById("toc");

const tocButton =
  document.getElementById(
    "tocButton"
  );

const closeToc =
  document.getElementById(
    "closeToc"
  );

const tocOverlay =
  document.getElementById(
    "tocOverlay"
  );


function openToc() {

  toc.classList.add("open");

  tocOverlay.classList.add(
    "open"
  );

  tocButton.setAttribute(
    "aria-expanded",
    "true"
  );

}


function closeTocMenu() {

  toc.classList.remove("open");

  tocOverlay.classList.remove(
    "open"
  );

  tocButton.setAttribute(
    "aria-expanded",
    "false"
  );

}


tocButton.addEventListener(
  "click",
  openToc
);


closeToc.addEventListener(
  "click",
  closeTocMenu
);


tocOverlay.addEventListener(
  "click",
  closeTocMenu
);


document
  .querySelectorAll(".toc-links a")
  .forEach((link) => {

    link.addEventListener(
      "click",
      closeTocMenu
    );

  });


document.addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Escape") {
      closeTocMenu();
    }

  }
);


/* =========================================================
   PROGRESS
========================================================= */

const progressBar =
  document.getElementById(
    "progressBar"
  );


function updateProgress() {

  const maxScroll =
    document.documentElement
      .scrollHeight -
    window.innerHeight;


  const progress =
    maxScroll > 0
      ? (
          window.scrollY /
          maxScroll
        ) * 100
      : 0;


  progressBar.style.width =
    `${Math.min(
      progress,
      100
    )}%`;

}


window.addEventListener(
  "scroll",
  updateProgress
);


updateProgress();


/* =========================================================
   COPY BUTTONS
========================================================= */

function createCopyIcon() {

  return `
    <svg
      viewBox="0 0 24 24"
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

}


function createCheckIcon() {

  return `
    <svg
      viewBox="0 0 24 24"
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

}


document
  .querySelectorAll("pre")
  .forEach((block) => {

    const code =
      block.querySelector("code");


    if (!code) {
      return;
    }


    const button =
      document.createElement(
        "button"
      );


    button.className =
      "copy-button";


    button.type =
      "button";


    button.innerHTML =
      createCopyIcon();


    button.addEventListener(
      "click",
      async () => {

        try {

          await navigator.clipboard
            .writeText(
              code.innerText
            );


          button.classList.add(
            "copied"
          );


          button.innerHTML =
            createCheckIcon();


          setTimeout(
            () => {

              button.classList.remove(
                "copied"
              );

              button.innerHTML =
                createCopyIcon();

            },
            1200
          );

        } catch (error) {

          console.error(
            "Copy failed",
            error
          );

        }

      }
    );


    block.appendChild(button);

  });


/* =========================================================
   TERMINAL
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


let terminalHistory = [];

let historyIndex = 0;


/* =========================================================
   TERMINAL LANGUAGE
========================================================= */

function updateTerminalLanguage() {

  if (!terminalOutput) {
    return;
  }


  if (
    terminalOutput.dataset.started ===
    "true"
  ) {
    return;
  }


  terminalOutput.textContent =
    translations[
      currentLanguage
    ].terminalWelcome;

}


/* =========================================================
   PRINT TERMINAL
========================================================= */

function printTerminal(text) {

  terminalOutput.textContent +=
    `\n${text}`;


  terminalOutput.scrollTop =
    terminalOutput.scrollHeight;

}


/* =========================================================
   EXECUTE COMMAND
========================================================= */

function executeCommand(command) {

  const trimmed =
    command.trim();


  if (!trimmed) {
    return;
  }


  terminalOutput.dataset.started =
    "true";


  printTerminal(
    `student@bash-course:~$ ${trimmed}`
  );


  if (trimmed === "pwd") {

    printTerminal(
      "/home/student"
    );

    return;

  }


  if (trimmed === "ls") {

    printTerminal(
      [
        ...folders,
        ...Object.keys(files)
      ].join("  ")
    );

    return;

  }


  if (trimmed === "help") {

    if (
      currentLanguage === "fr"
    ) {

      printTerminal(
`Commandes disponibles :

pwd
ls
mkdir dossier
touch fichier
cat fichier
grep "motif" fichier
clear`
      );

    } else {

      printTerminal(
`Available commands:

pwd
ls
mkdir directory
touch file
cat file
grep "pattern" file
clear`
      );

    }

    return;

  }


  if (trimmed === "clear") {

    terminalOutput.textContent =
      "";

    terminalOutput.dataset.started =
      "false";

    updateTerminalLanguage();

    return;

  }


  if (
    trimmed.startsWith(
      "mkdir "
    )
  ) {

    const folder =
      trimmed
        .slice(6)
        .trim();


    if (
      folder &&
      !folders.includes(folder)
    ) {

      folders.push(folder);

    }

    return;

  }


  if (
    trimmed.startsWith(
      "touch "
    )
  ) {

    const file =
      trimmed
        .slice(6)
        .trim();


    if (file) {

      files[file] =
        files[file] || "";

    }

    return;

  }


  if (
    trimmed.startsWith(
      "cat "
    )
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
        currentLanguage === "fr"
          ? `cat: ${file}: fichier introuvable`
          : `cat: ${file}: file not found`
      );

    }

    return;

  }


  if (
    trimmed.startsWith(
      "grep "
    )
  ) {

    const match =
      trimmed.match(
        /^grep\s+"([^"]+)"\s+(.+)$/
      );


    if (!match) {

      printTerminal(
        'grep "ERROR" status.txt'
      );

      return;

    }


    const pattern =
      match[1];


    const file =
      match[2];


    if (!(file in files)) {

      printTerminal(
        currentLanguage === "fr"
          ? `grep: ${file}: fichier introuvable`
          : `grep: ${file}: file not found`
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
      result ||
      (
        currentLanguage === "fr"
          ? "Aucun résultat."
          : "No results."
      )
    );


    return;

  }


  printTerminal(
    currentLanguage === "fr"
      ? "Commande non reconnue. Tapez help."
      : "Unknown command. Type help."
  );

}


/* =========================================================
   TERMINAL KEYBOARD
========================================================= */

terminalInput.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Enter"
    ) {

      event.preventDefault();


      const command =
        terminalInput
          .value
          .trim();


      if (!command) {
        return;
      }


      terminalHistory.push(
        command
      );


      historyIndex =
        terminalHistory.length;


      executeCommand(command);


      terminalInput.value =
        "";

    }


    if (
      event.key === "ArrowUp"
    ) {

      event.preventDefault();


      if (
        historyIndex > 0
      ) {

        historyIndex--;


        terminalInput.value =
          terminalHistory[
            historyIndex
          ];

      }

    }


    if (
      event.key === "ArrowDown"
    ) {

      event.preventDefault();


      if (
        historyIndex <
        terminalHistory.length - 1
      ) {

        historyIndex++;


        terminalInput.value =
          terminalHistory[
            historyIndex
          ];

      } else {

        historyIndex =
          terminalHistory.length;


        terminalInput.value =
          "";

      }

    }

  }
);


/* =========================================================
   TERMINAL QUICK COMMANDS
========================================================= */

document
  .querySelectorAll(
    "[data-command]"
  )
  .forEach((button) => {

    button.addEventListener(
      "click",
      () => {

        terminalInput.value =
          button.dataset.command;


        terminalInput.focus();

      }
    );

  });


/* =========================================================
   QUIZ
========================================================= */

document
  .querySelectorAll(
    ".quiz-question"
  )
  .forEach((question) => {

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
            translations[
              currentLanguage
            ].chooseAnswer;


          feedback.className =
            "feedback incorrect";


          return;

        }


        if (
          selected.value ===
          question.dataset.answer
        ) {

          feedback.textContent =
            translations[
              currentLanguage
            ].correct;


          feedback.className =
            "feedback correct";

        } else {

          feedback.textContent =
            translations[
              currentLanguage
            ].incorrect;


          feedback.className =
            "feedback incorrect";

        }

      }
    );

  });


/* =========================================================
   MEMO SEARCH
========================================================= */

const memoSearch =
  document.getElementById(
    "memoSearch"
  );


const memoRows =
  document.querySelectorAll(
    "#memoTable tbody tr"
  );


memoSearch.addEventListener(
  "input",
  () => {

    const search =
      memoSearch
        .value
        .toLowerCase()
        .trim();


    memoRows.forEach((row) => {

      row.style.display =
        row
          .innerText
          .toLowerCase()
          .includes(search)

          ? ""

          : "none";

    });

  }
);


/* =========================================================
   INITIALIZE
========================================================= */

setLanguage(
  currentLanguage
);