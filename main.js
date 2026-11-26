const siteName = "일본 재해정보";
let count = 0;

const quakes = [
  { place: "千葉県東方沖", magnitude: 4.5, pref: "千葉県" },
  { place: "釧路沖", magnitude: 5.6, pref: "北海道" },
  { place: "熊本県熊本地方", magnitude: 3.2, pref: "熊本県" },
];

console.log(siteName);
console.log(quakes.length);
console.log(quakes[1].place);

function isStrong(quake) {
    return quake.magnitude >= 5; //bool
}

for (const quake of quakes) {
    if(isStrong(quake)) {
        console.log(`강한 지진 : ${quake.place} (M${quake.magnitude})`);
        count = count + 1;
    } else {
        console.log(`약한 지진 : ${quake.place} (M${quake.magnitude})`);
    }
}

console.log(`M5 이상: ${count}건`);