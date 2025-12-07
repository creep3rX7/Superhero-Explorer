// store API address
const ALL_HEROES_URL = "https://akabab.github.io/superhero-api/api/all.json";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

// saving loaded superhero data
let heroesList = [];

// event listeners
searchBtn.addEventListener("click", handleSearch);
clearBtn.addEventListener("click", clearResults);

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") 
    handleSearch();
});

searchInput.addEventListener("focus", () => {
  statusEl.textContent = "";
  statusEl.classList.remove("error");
});

// initial load when page opens
loadHeroes();

function loadHeroes() {
  setStatus("Loading heroes...");

  // calling API using URL
  fetch(ALL_HEROES_URL)
    .then((response) => {  // wait for response
      if (!response.ok) throw new Error("Network error");
      return response.json();  // extract data
    })
    .then((data) => {
      heroesList = data;  // save the heroes for searching
      setStatus(`Loaded ${heroesList.length} heroes. Type a name.`);
    })
    .catch((error) => {  // handle error
      console.error(error);
      setStatus("Could not load heroes. Please check your connection.");
    });
}

// reset everything
function clearResults() {
  resultsEl.innerHTML = ""; 
  searchInput.value = "";
  setStatus("");
}

// show status in white
function setStatus(message) {
  statusEl.textContent = message;
  statusEl.classList.remove("error");
}

// show error message in red
function showError(message) {
  clearResults();
  statusEl.textContent = message;
  statusEl.classList.add("error");
}

function handleSearch() {
  const specifiedHero = searchInput.value.trim().toLowerCase();  // easier comparison

  // if input field is empty, show error
  if (!specifiedHero) {
    showError("Please type a hero name to search.");
    return;
  }

  // API hasn't finished loading
  if (!heroesList.length) {
    showError("Heroes are still loading. Try again in a moment.");
    return;
  }

  // find hero specified by the user
  const hero = heroesList.find(
    (h) => 
      h.name.toLowerCase().includes(specifiedHero));

  // found, show hero card. not found, show error
  if (!hero) {
    showError(`No hero found matching "${specifiedHero}".`);
  } else {
    displayHero(hero);
    setStatus(`Showing result for "${hero.name}".`);
  }
}

// build the superhero card
function displayHero(hero) {
  clearResults();

  // create hero card container
  const card = document.createElement("div");
  card.className = "hero-card";

  const top = document.createElement("div");
  top.className = "hero-top";

  // image section
  const img = document.createElement("img");
  img.className = "hero-image";
  img.src = (hero.images && (hero.images.md) || "");  // load hero image
  img.alt = "superhero image"; // accessability

  // hero main information
  const info = document.createElement("div");
  info.className = "hero-main-info";

  // build indivisual data pieces
  const title = document.createElement("h2");
  title.textContent = hero.name;

  // alternative values included to prevent crashing
  const bio = hero.biography || {};
  const app = hero.appearance || {};
  const work = hero.work || {};

  const fullName = document.createElement("p");
  fullName.innerHTML = `<strong>Full name:</strong> ${bio.fullName || "Unknown"}`;

  const publisher = document.createElement("p");
  publisher.innerHTML = `<strong>Publisher:</strong> ${bio.publisher || "Unknown"}`;

  const birthPlace = document.createElement("p");
  birthPlace.innerHTML = `<strong>Place of birth:</strong> ${bio.placeOfBirth || "Unknown"}`;

  const alignment = document.createElement("p");
  alignment.innerHTML = `<strong>Alignment:</strong> ${bio.alignment || "Unknown"}`;

  const gender = app.gender || "Unknown";
  const race = app.race || "Unknown";
  const height = (app.height && app.height.join(" / " || "-"));
  const weight = (app.weight && app.weight.join(" / " || "-"));
  
  // show appearrance details in one line
  const appearance = document.createElement("p");
  appearance.innerHTML = `<strong>Appearance:</strong> ${gender}, ${race}, ${height}, ${weight}`;

  const occupation = document.createElement("p");
  occupation.innerHTML = `<strong>Occupation:</strong> ${work.occupation || "-"}`;

  // attach all text to card
  info.appendChild(title);
  info.appendChild(fullName);
  info.appendChild(publisher);
  info.appendChild(birthPlace);
  info.appendChild(alignment);
  info.appendChild(appearance);
  info.appendChild(occupation);

  // powerstats heading
  const statsTitle = document.createElement("div");
  statsTitle.className = "stats-title";
  statsTitle.textContent = "Powerstats";

  // powerstats grid
  const statsDiv = document.createElement("div");
  statsDiv.className = "powerstats";

  // list of stats names & values
  const ps = hero.powerstats || {};
  const statsList = [
    ["Intelligence", ps.intelligence],
    ["Strength", ps.strength],
    ["Speed", ps.speed],
    ["Durability", ps.durability],
    ["Power", ps.power],
    ["Combat", ps.combat],
  ];

  // loop to build each stat box
  statsList.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "stat-item";

    const labelDiv = document.createElement("div");
    labelDiv.className = "stat-label";
    labelDiv.textContent = label;

    const valueDiv = document.createElement("div");
    valueDiv.className = "stat-value";
    valueDiv.textContent = value != null ? value : "N/A";

    item.appendChild(labelDiv);
    item.appendChild(valueDiv);
    statsDiv.appendChild(item);
  });

  // top section of the card (image & info)
  top.appendChild(img);
  top.appendChild(info);

  // add card parts together
  card.appendChild(top);
  card.appendChild(statsTitle);
  card.appendChild(statsDiv);

  // dispaly full card
  resultsEl.appendChild(card);
}















