var height = 4;
var width = 4;

const alessias_bday = {
  groups: [
    {
      id: "essen",
      title: "Homophone zu Alessias Lieblingsessen (Pommbären, Tortellini, Pizza Bagguettes, Buger King)",
      words: ["Bear", "Trottel", "Faggot", "Kink"],
      color: "yellow"
    },
    {
      id: "liebe",
      title: "Alessia sagt: Ich liebe __",
      words: ["Twin", "Dick", "Mich", "Roku"],
      color: "green"
    },
    {
      id: "rides",
      title: "Was Alessias Lieblingscharaktere reiten",
      words: ["Hoverboard", "Toothless", "Anyone can cook", "Ilya Rozanov"],
      color: "blue"
    },
    {
      id: "tiere",
      title: "Körperteile von Tieren, die in Bandnamen vorkommen, welche Alessia auf Platte hat (Scorpions, Blue Oyster Cult, Eagles, Beatles)",
      words: ["Stinger", "Shell", "Beak", "Elytra"],
      color: "purple"
    }
  ]
};

window.onload = function () {
    initialize();
};

function initialize () {
  round = alessias_bday;
  game_over = false;
  mistakes_remaining = 4;
  n_free_rows = 4;
  n_cols = 4;

  // for tile or word selection 
  selected_tiles = [];

  // keeping track of "unsolved" words in this array
  open_words = [];
  for (let i = 0; i < round.groups.length; i++) {
    let group = round.groups[i];
    for (let j = 0; j < group.words.length; j++) {
      open_words.push(group.words[j]);
    }
  }

  //wrong_combinations_tried = [];

  place_open_words_randomly();

  

  document.addEventListener("click", processInput);
}

function processInput () {
    if (gameOver) return;
}

function place_open_words_randomly () {
  deselect_all_tiles();

  words_to_display = [...open_words];
  shuffle(words_to_display);

  for (let y = 0; y < n_free_rows; y++) {
    for (let x = 0; x < n_cols; x++) {

      word = words_to_display.pop();

      const tile = document.createElement("tile");
      tile.id = `${word}`;
      tile.classList.add("tile");
      tile.innerText = word;
      board.appendChild(tile);
    }
  } 

}

function submit () {
  if () {
    // tiles into correct row

    n_free_rows -= 1;
    if (n_free_rows === 0) {
      // game over
      game_over = true;
    }

    place_open_words_randomly();
  }
  else {

    // later
    // wrong_combinations_tried.push([...selected_tiles]);

    mistakes_remaining -= 1;
    if (mistakes_remaining === 0) {
      // game over
      game_over = true;
    }
    deselect_all_tiles();
  }

  
}

function deselect_all_tiles () {
  for (let i = 0; i < selected_tiles.length; i++) {
    let tile = selected_tiles[i];
    tile.classList.remove("selected");
  }
  selected_tiles = [];
}

function shuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {

    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}