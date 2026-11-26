const quakes = [
  { place: "千葉県東方沖", magnitude: 4.5, pref: "千葉県" },
  { place: "釧路沖", magnitude: 5.6, pref: "北海道" },
  { place: "熊本県熊本地方", magnitude: 3.2, pref: "熊本県" },
];

const list = document.querySelector("#quake-list");
const strongBtn = document.querySelector("#strong-btn");
const allBtn = document.querySelector("#all-btn");

function isStrong(quake) {
    return quake.megnitude >= 5; //bool
}

function render(onlyStrong) {
    list.innerHTML = ""; 
    
    for(const quake of quakes) {
        if(onlyStrong && !isStrong(quake)){
            continue;
        }

        const li = document.createElement("li");
        li.textContent = `${quake.place} (M${quake.magnitude})`;

        if(isStrong(quake)){
            li.classList.add("strong");
        }

        list.appendChild(li);
    }
}

strongBtn.addEventListener("click", () => render(true));
allBtn.addEventListener("click", () => render(false));

render(false);