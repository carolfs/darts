const imagesToPreload = [
  "/assets/player1.png",
  "/assets/player2.png",
  "/assets/player3.png",
  "/assets/player4.png",
  "/assets/player5.png",
  "/assets/player6.png",
  "/assets/player7.png",
  "/assets/player8.png",
  "/assets/chosen.png",
  "/assets/odclogo.png"
];

const preloadedImages = [];

imagesToPreload.forEach(src => {
  const img = new Image();
  img.src = src;
  preloadedImages.push(img);
});

const PLAYERS = [
  "Ronny Baxter",
  "Ewan Porter",
  "Reggie Blythe",
  "Vince O'Shea",
  "Julian Hayes",
  "Sid Jones",
  "Alfie Richards",
  "Freddie Fox",
];

const LEAGUES = [
  "Novice",
  "Intermediate",
  "Semi-Pro",
  "Professional",
];

const LTRIALS = [
  {context:1,option1:68,option2:61,left_option:1,right_option:2,scenario:1},
  {context:1,option1:48,option2:88,left_option:2,right_option:1,scenario:2},
  {context:1,option1:69,option2:65,left_option:2,right_option:1,scenario:3},
  {context:1,option1:53,option2:74,left_option:2,right_option:1,scenario:4},
  {context:1,option1:52,option2:69,left_option:1,right_option:2,scenario:5},
  {context:1,option1:52,option2:84,left_option:2,right_option:1,scenario:6},
  {context:1,option1:63,option2:77,left_option:2,right_option:1,scenario:7},
  {context:1,option1:50,option2:72,left_option:2,right_option:1,scenario:8},
  {context:1,option1:73,option2:88,left_option:1,right_option:2,scenario:9},
  {context:1,option1:62,option2:75,left_option:2,right_option:1,scenario:10},
  {context:1,option1:65,option2:72,left_option:2,right_option:1,scenario:11},
  {context:1,option1:55,option2:75,left_option:2,right_option:1,scenario:12},
  {context:1,option1:60,option2:72,left_option:1,right_option:2,scenario:13},
  {context:1,option1:68,option2:73,left_option:2,right_option:1,scenario:14},
  {context:1,option1:68,option2:62,left_option:2,right_option:1,scenario:15},
  {context:1,option1:66,option2:80,left_option:1,right_option:2,scenario:16},
  {context:1,option1:55,option2:64,left_option:1,right_option:2,scenario:17},
  {context:1,option1:62,option2:87,left_option:2,right_option:1,scenario:18},
  {context:1,option1:69,option2:82,left_option:1,right_option:2,scenario:19},
  {context:1,option1:61,option2:66,left_option:1,right_option:2,scenario:20},
  {context:1,option1:63,option2:67,left_option:1,right_option:2,scenario:21},
  {context:1,option1:60,option2:63,left_option:1,right_option:2,scenario:22},
  {context:1,option1:68,option2:74,left_option:2,right_option:1,scenario:23},
  {context:1,option1:46,option2:72,left_option:1,right_option:2,scenario:24},
  {context:1,option1:35,option2:52,left_option:1,right_option:2,scenario:25},
  {context:1,option1:50,option2:65,left_option:2,right_option:1,scenario:26},
  {context:1,option1:53,option2:69,left_option:1,right_option:2,scenario:27},
  {context:1,option1:77,option2:69,left_option:1,right_option:2,scenario:28},
  {context:2,option1:86,option2:99,left_option:3,right_option:4,scenario:29},
  {context:2,option1:84,option2:104,left_option:3,right_option:4,scenario:30},
  {context:2,option1:84,option2:98,left_option:4,right_option:3,scenario:31},
  {context:2,option1:82,option2:80,left_option:4,right_option:3,scenario:32},
  {context:2,option1:80,option2:97,left_option:4,right_option:3,scenario:33},
  {context:2,option1:87,option2:83,left_option:3,right_option:4,scenario:34},
  {context:2,option1:72,option2:98,left_option:4,right_option:3,scenario:35},
  {context:2,option1:82,option2:92,left_option:3,right_option:4,scenario:36},
  {context:2,option1:87,option2:103,left_option:4,right_option:3,scenario:37},
  {context:2,option1:83,option2:96,left_option:3,right_option:4,scenario:38},
  {context:2,option1:95,option2:108,left_option:4,right_option:3,scenario:39},
  {context:2,option1:87,option2:92,left_option:3,right_option:4,scenario:40},
  {context:2,option1:103,option2:93,left_option:3,right_option:4,scenario:41},
  {context:2,option1:83,option2:111,left_option:3,right_option:4,scenario:42},
  {context:2,option1:90,option2:90,left_option:4,right_option:3,scenario:43},
  {context:2,option1:70,option2:98,left_option:3,right_option:4,scenario:44},
  {context:2,option1:94,option2:96,left_option:3,right_option:4,scenario:45},
  {context:2,option1:85,option2:91,left_option:4,right_option:3,scenario:46},
  {context:2,option1:78,option2:91,left_option:4,right_option:3,scenario:47},
  {context:2,option1:93,option2:98,left_option:4,right_option:3,scenario:48},
  {context:2,option1:71,option2:100,left_option:4,right_option:3,scenario:49},
  {context:2,option1:75,option2:100,left_option:4,right_option:3,scenario:50},
  {context:2,option1:88,option2:101,left_option:3,right_option:4,scenario:51},
  {context:2,option1:91,option2:87,left_option:4,right_option:3,scenario:52},
  {context:2,option1:96,option2:88,left_option:3,right_option:4,scenario:53},
  {context:2,option1:69,option2:100,left_option:3,right_option:4,scenario:54},
  {context:2,option1:86,option2:105,left_option:3,right_option:4,scenario:55},
  {context:2,option1:67,option2:109,left_option:4,right_option:3,scenario:56},
  {context:3,option1:112,option2:125,left_option:6,right_option:5,scenario:57},
  {context:3,option1:106,option2:120,left_option:6,right_option:5,scenario:58},
  {context:3,option1:115,option2:97,left_option:6,right_option:5,scenario:59},
  {context:3,option1:115,option2:126,left_option:5,right_option:6,scenario:60},
  {context:3,option1:104,option2:105,left_option:5,right_option:6,scenario:61},
  {context:3,option1:120,option2:119,left_option:5,right_option:6,scenario:62},
  {context:3,option1:111,option2:108,left_option:6,right_option:5,scenario:63},
  {context:3,option1:101,option2:127,left_option:5,right_option:6,scenario:64},
  {context:3,option1:103,option2:116,left_option:6,right_option:5,scenario:65},
  {context:3,option1:92,option2:122,left_option:5,right_option:6,scenario:66},
  {context:3,option1:100,option2:124,left_option:6,right_option:5,scenario:67},
  {context:3,option1:105,option2:117,left_option:5,right_option:6,scenario:68},
  {context:3,option1:117,option2:126,left_option:5,right_option:6,scenario:69},
  {context:3,option1:108,option2:115,left_option:6,right_option:5,scenario:70},
  {context:3,option1:109,option2:124,left_option:6,right_option:5,scenario:71},
  {context:3,option1:113,option2:124,left_option:5,right_option:6,scenario:72},
  {context:3,option1:122,option2:131,left_option:6,right_option:5,scenario:73},
  {context:3,option1:111,option2:119,left_option:6,right_option:5,scenario:74},
  {context:3,option1:100,option2:114,left_option:6,right_option:5,scenario:75},
  {context:3,option1:102,option2:125,left_option:5,right_option:6,scenario:76},
  {context:3,option1:117,option2:100,left_option:6,right_option:5,scenario:77},
  {context:3,option1:112,option2:135,left_option:5,right_option:6,scenario:78},
  {context:3,option1:112,option2:128,left_option:6,right_option:5,scenario:79},
  {context:3,option1:103,option2:113,left_option:5,right_option:6,scenario:80},
  {context:3,option1:108,option2:116,left_option:6,right_option:5,scenario:81},
  {context:3,option1:117,option2:129,left_option:5,right_option:6,scenario:82},
  {context:3,option1:89,option2:128,left_option:5,right_option:6,scenario:83},
  {context:3,option1:101,option2:127,left_option:5,right_option:6,scenario:84},
  {context:4,option1:138,option2:144,left_option:8,right_option:7,scenario:85},
  {context:4,option1:134,option2:148,left_option:7,right_option:8,scenario:86},
  {context:4,option1:133,option2:142,left_option:7,right_option:8,scenario:87},
  {context:4,option1:126,option2:139,left_option:8,right_option:7,scenario:88},
  {context:4,option1:141,option2:139,left_option:8,right_option:7,scenario:89},
  {context:4,option1:130,option2:156,left_option:8,right_option:7,scenario:90},
  {context:4,option1:121,option2:143,left_option:7,right_option:8,scenario:91},
  {context:4,option1:123,option2:143,left_option:7,right_option:8,scenario:92},
  {context:4,option1:129,option2:142,left_option:7,right_option:8,scenario:93},
  {context:4,option1:134,option2:149,left_option:8,right_option:7,scenario:94},
  {context:4,option1:137,option2:156,left_option:7,right_option:8,scenario:95},
  {context:4,option1:120,option2:145,left_option:7,right_option:8,scenario:96},
  {context:4,option1:142,option2:166,left_option:7,right_option:8,scenario:97},
  {context:4,option1:136,option2:134,left_option:7,right_option:8,scenario:98},
  {context:4,option1:120,option2:136,left_option:7,right_option:8,scenario:99},
  {context:4,option1:127,option2:143,left_option:7,right_option:8,scenario:100},
  {context:4,option1:116,option2:132,left_option:8,right_option:7,scenario:101},
  {context:4,option1:129,option2:151,left_option:8,right_option:7,scenario:102},
  {context:4,option1:123,option2:168,left_option:8,right_option:7,scenario:103},
  {context:4,option1:125,option2:157,left_option:8,right_option:7,scenario:104},
  {context:4,option1:145,option2:146,left_option:8,right_option:7,scenario:105},
  {context:4,option1:144,option2:143,left_option:7,right_option:8,scenario:106},
  {context:4,option1:135,option2:131,left_option:8,right_option:7,scenario:107},
  {context:4,option1:136,option2:139,left_option:8,right_option:7,scenario:108},
  {context:4,option1:132,option2:142,left_option:8,right_option:7,scenario:109},
  {context:4,option1:143,option2:157,left_option:7,right_option:8,scenario:110},
  {context:4,option1:140,option2:146,left_option:8,right_option:7,scenario:111},
  {context:4,option1:127,option2:159,left_option:7,right_option:8,scenario:112},
];

const TTRIALS = [
  {scenario:113,option1:1,option2:2,left_option:2,right_option:1},
  {scenario:114,option1:1,option2:2,left_option:2,right_option:1},
  {scenario:115,option1:1,option2:2,left_option:1,right_option:2},
  {scenario:116,option1:1,option2:2,left_option:1,right_option:2},
  {scenario:117,option1:1,option2:3,left_option:3,right_option:1},
  {scenario:118,option1:1,option2:3,left_option:3,right_option:1},
  {scenario:119,option1:1,option2:3,left_option:1,right_option:3},
  {scenario:120,option1:1,option2:3,left_option:1,right_option:3},
  {scenario:121,option1:1,option2:4,left_option:4,right_option:1},
  {scenario:122,option1:1,option2:4,left_option:4,right_option:1},
  {scenario:123,option1:1,option2:4,left_option:1,right_option:4},
  {scenario:124,option1:1,option2:4,left_option:1,right_option:4},
  {scenario:125,option1:1,option2:5,left_option:5,right_option:1},
  {scenario:126,option1:1,option2:5,left_option:5,right_option:1},
  {scenario:127,option1:1,option2:5,left_option:1,right_option:5},
  {scenario:128,option1:1,option2:5,left_option:1,right_option:5},
  {scenario:129,option1:1,option2:6,left_option:6,right_option:1},
  {scenario:130,option1:1,option2:6,left_option:6,right_option:1},
  {scenario:131,option1:1,option2:6,left_option:1,right_option:6},
  {scenario:132,option1:1,option2:6,left_option:1,right_option:6},
  {scenario:133,option1:1,option2:7,left_option:7,right_option:1},
  {scenario:134,option1:1,option2:7,left_option:7,right_option:1},
  {scenario:135,option1:1,option2:7,left_option:1,right_option:7},
  {scenario:136,option1:1,option2:7,left_option:1,right_option:7},
  {scenario:137,option1:1,option2:8,left_option:8,right_option:1},
  {scenario:138,option1:1,option2:8,left_option:8,right_option:1},
  {scenario:139,option1:1,option2:8,left_option:1,right_option:8},
  {scenario:140,option1:1,option2:8,left_option:1,right_option:8},
  {scenario:141,option1:2,option2:3,left_option:3,right_option:2},
  {scenario:142,option1:2,option2:3,left_option:3,right_option:2},
  {scenario:143,option1:2,option2:3,left_option:2,right_option:3},
  {scenario:144,option1:2,option2:3,left_option:2,right_option:3},
  {scenario:145,option1:2,option2:4,left_option:4,right_option:2},
  {scenario:146,option1:2,option2:4,left_option:4,right_option:2},
  {scenario:147,option1:2,option2:4,left_option:2,right_option:4},
  {scenario:148,option1:2,option2:4,left_option:2,right_option:4},
  {scenario:149,option1:2,option2:5,left_option:5,right_option:2},
  {scenario:150,option1:2,option2:5,left_option:5,right_option:2},
  {scenario:151,option1:2,option2:5,left_option:2,right_option:5},
  {scenario:152,option1:2,option2:5,left_option:2,right_option:5},
  {scenario:153,option1:2,option2:6,left_option:6,right_option:2},
  {scenario:154,option1:2,option2:6,left_option:6,right_option:2},
  {scenario:155,option1:2,option2:6,left_option:2,right_option:6},
  {scenario:156,option1:2,option2:6,left_option:2,right_option:6},
  {scenario:157,option1:2,option2:7,left_option:7,right_option:2},
  {scenario:158,option1:2,option2:7,left_option:7,right_option:2},
  {scenario:159,option1:2,option2:7,left_option:2,right_option:7},
  {scenario:160,option1:2,option2:7,left_option:2,right_option:7},
  {scenario:161,option1:2,option2:8,left_option:8,right_option:2},
  {scenario:162,option1:2,option2:8,left_option:8,right_option:2},
  {scenario:163,option1:2,option2:8,left_option:2,right_option:8},
  {scenario:164,option1:2,option2:8,left_option:2,right_option:8},
  {scenario:165,option1:3,option2:4,left_option:4,right_option:3},
  {scenario:166,option1:3,option2:4,left_option:4,right_option:3},
  {scenario:167,option1:3,option2:4,left_option:3,right_option:4},
  {scenario:168,option1:3,option2:4,left_option:3,right_option:4},
  {scenario:169,option1:3,option2:5,left_option:5,right_option:3},
  {scenario:170,option1:3,option2:5,left_option:5,right_option:3},
  {scenario:171,option1:3,option2:5,left_option:3,right_option:5},
  {scenario:172,option1:3,option2:5,left_option:3,right_option:5},
  {scenario:173,option1:3,option2:6,left_option:6,right_option:3},
  {scenario:174,option1:3,option2:6,left_option:6,right_option:3},
  {scenario:175,option1:3,option2:6,left_option:3,right_option:6},
  {scenario:176,option1:3,option2:6,left_option:3,right_option:6},
  {scenario:177,option1:3,option2:7,left_option:7,right_option:3},
  {scenario:178,option1:3,option2:7,left_option:7,right_option:3},
  {scenario:179,option1:3,option2:7,left_option:3,right_option:7},
  {scenario:180,option1:3,option2:7,left_option:3,right_option:7},
  {scenario:181,option1:3,option2:8,left_option:8,right_option:3},
  {scenario:182,option1:3,option2:8,left_option:8,right_option:3},
  {scenario:183,option1:3,option2:8,left_option:3,right_option:8},
  {scenario:184,option1:3,option2:8,left_option:3,right_option:8},
  {scenario:185,option1:4,option2:5,left_option:5,right_option:4},
  {scenario:186,option1:4,option2:5,left_option:5,right_option:4},
  {scenario:187,option1:4,option2:5,left_option:4,right_option:5},
  {scenario:188,option1:4,option2:5,left_option:4,right_option:5},
  {scenario:189,option1:4,option2:6,left_option:6,right_option:4},
  {scenario:190,option1:4,option2:6,left_option:6,right_option:4},
  {scenario:191,option1:4,option2:6,left_option:4,right_option:6},
  {scenario:192,option1:4,option2:6,left_option:4,right_option:6},
  {scenario:193,option1:4,option2:7,left_option:7,right_option:4},
  {scenario:194,option1:4,option2:7,left_option:7,right_option:4},
  {scenario:195,option1:4,option2:7,left_option:4,right_option:7},
  {scenario:196,option1:4,option2:7,left_option:4,right_option:7},
  {scenario:197,option1:4,option2:8,left_option:8,right_option:4},
  {scenario:198,option1:4,option2:8,left_option:8,right_option:4},
  {scenario:199,option1:4,option2:8,left_option:4,right_option:8},
  {scenario:200,option1:4,option2:8,left_option:4,right_option:8},
  {scenario:201,option1:5,option2:6,left_option:6,right_option:5},
  {scenario:202,option1:5,option2:6,left_option:6,right_option:5},
  {scenario:203,option1:5,option2:6,left_option:5,right_option:6},
  {scenario:204,option1:5,option2:6,left_option:5,right_option:6},
  {scenario:205,option1:5,option2:7,left_option:7,right_option:5},
  {scenario:206,option1:5,option2:7,left_option:7,right_option:5},
  {scenario:207,option1:5,option2:7,left_option:5,right_option:7},
  {scenario:208,option1:5,option2:7,left_option:5,right_option:7},
  {scenario:209,option1:5,option2:8,left_option:8,right_option:5},
  {scenario:210,option1:5,option2:8,left_option:8,right_option:5},
  {scenario:211,option1:5,option2:8,left_option:5,right_option:8},
  {scenario:212,option1:5,option2:8,left_option:5,right_option:8},
  {scenario:213,option1:6,option2:7,left_option:7,right_option:6},
  {scenario:214,option1:6,option2:7,left_option:7,right_option:6},
  {scenario:215,option1:6,option2:7,left_option:6,right_option:7},
  {scenario:216,option1:6,option2:7,left_option:6,right_option:7},
  {scenario:217,option1:6,option2:8,left_option:8,right_option:6},
  {scenario:218,option1:6,option2:8,left_option:8,right_option:6},
  {scenario:219,option1:6,option2:8,left_option:6,right_option:8},
  {scenario:220,option1:6,option2:8,left_option:6,right_option:8},
  {scenario:221,option1:7,option2:8,left_option:8,right_option:7},
  {scenario:222,option1:7,option2:8,left_option:8,right_option:7},
  {scenario:223,option1:7,option2:8,left_option:7,right_option:8},
  {scenario:224,option1:7,option2:8,left_option:7,right_option:8},
];

function startLtrials() {
  const screen = document.getElementById("ltrial");
  updateFromCurrentLTrial(screen);
  screen.style.display = "block";
}

function startTtrials() {
  const ltrial = document.getElementById("ltrial");
  ltrial.style.display = "none";
  const screen = document.getElementById("ttrial");
  screen.style.display = "block";
  updateFromCurrentTTrial(screen);
}

// from https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
function shuffle(arr) {
  let array = arr.slice();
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
  return array;
}

// Return shuffled versions
const SHUFFLED_PLAYERS = shuffle(PLAYERS);
const SHUFFLED_TTRIALS = shuffle(TTRIALS);
const SHUFFLED_LTRIALS = shuffle(LTRIALS);

var ltrial = 0;
var roundnum = [1, 1, 1, 1];

function updateFromCurrentLTrial(screen) {
  const trial = SHUFFLED_LTRIALS[ltrial];
  const leftIdx = trial.left_option - 1;
  const rightIdx = trial.right_option - 1;

  const leftName = SHUFFLED_PLAYERS[leftIdx] ?? "";
  const rightName = SHUFFLED_PLAYERS[rightIdx] ?? "";

  const leftEl = screen.querySelector(".playerleftinfo .playername");
  const rightEl = screen.querySelector(".playerrightinfo .playername");

  const leftImg = screen.querySelector(".playerleftinfo img.avatar");
  const rightImg = screen.querySelector(".playerrightinfo img.avatar");

  const roundNumEl = screen.querySelector("span.roundnum");
  const rn = roundnum[trial.context - 1];
  roundNumEl.textContent = rn;

  const roundLeagueEl = screen.querySelector("span.roundleague");
  const leagueText = LEAGUES[trial.context - 1];
  roundLeagueEl.textContent = leagueText;
  const playerLeagueEl = screen.querySelectorAll(".playerleague");
  for (let i = 0; i < playerLeagueEl.length; i++) {
    const el = playerLeagueEl[i];
    el.className = `playerleague ${leagueText.toLowerCase()}league`;
    el.textContent = leagueText;
  }

  let selected_option;
  const leftButton = screen.querySelector(".playerleftinfo button");
  leftButton.onclick = function () {
    selected_option = trial.left_option < trial.right_option ? 1 : 2;
    showLTrialResults(screen, selected_option, "left");
  };
  
  const rightButton = screen.querySelector(".playerrightinfo button");
  rightButton.onclick = function () {
    selected_option = trial.left_option < trial.right_option ? 2 : 1;
    showLTrialResults(screen, selected_option, "right");
  };
  if (leftImg) leftImg.src = `assets/player${trial.left_option}.png`;
  if (rightImg) rightImg.src = `assets/player${trial.right_option}.png`;
  if (leftEl) leftEl.textContent = leftName;
  if (rightEl) rightEl.textContent = rightName;

}

function showLTrialResults(screen, selected_option, selected_side) {
  const trial = SHUFFLED_LTRIALS[ltrial];
  const leftScoreEl = screen.querySelector(".playerleftinfo .score");
  const leftScore = trial.left_option < trial.right_option ? trial.option1 : trial.option2;
  leftScoreEl.textContent = leftScore.toString();
  const rightScoreEl = screen.querySelector(".playerrightinfo .score");
  const rightScore = trial.right_option < trial.left_option ? trial.option1 : trial.option2;
  rightScoreEl.textContent = rightScore.toString();
  const choiceEls = screen.getElementsByClassName("choice");
  for (let i = 0; i < choiceEls.length; i++) {
    choiceEls[i].style.visibility = "hidden";
  }
  const tscoreEl = screen.querySelector("#trialscore span");
  const tscore = selected_option == 1 ? trial.option1 : trial.option2;
  tscoreEl.textContent = tscore.toString();
  const feedbackEls = screen.querySelectorAll(".feedback:not(img)");
  for (let i = 0; i < feedbackEls.length; i++) {
    feedbackEls[i].style.visibility = "visible";
  }
  const chosenimg = screen.querySelector(`.player${selected_side}info img.feedback`);
  chosenimg.style.visibility = "visible";
  function toNextTrial() {
    ltrial += 1;
    roundnum[trial.context - 1] += 1;
    if (ltrial < SHUFFLED_LTRIALS.length) {
      for (let i = 0; i < choiceEls.length; i++) {
        choiceEls[i].style.visibility = "visible";
      }
      for (let i = 0; i < feedbackEls.length; i++) {
        feedbackEls[i].style.visibility = "hidden";
      }
      chosenimg.style.visibility = "hidden";
      const contbutton = screen.querySelector("button.nexttrial");
      contbutton.style.visibility = "hidden";
      updateFromCurrentLTrial(screen);
    }
  }
  setTimeout(function() {
    const contbutton = screen.querySelector("button.nexttrial");
    contbutton.onclick = toNextTrial;
    contbutton.style.visibility = "visible";
  }, 2000);
}

var ttrial = 0;

function updateFromCurrentTTrial(screen) {
  const trial = SHUFFLED_TTRIALS[ttrial];
  const leftIdx = trial.left_option - 1;
  const rightIdx = trial.right_option - 1;

  const leftName = SHUFFLED_PLAYERS[leftIdx] ?? "";
  const rightName = SHUFFLED_PLAYERS[rightIdx] ?? "";

  const leftEl = screen.querySelector(".playerleftinfo .playername");
  const rightEl = screen.querySelector(".playerrightinfo .playername");

  const leftImg = screen.querySelector(".playerleftinfo img.avatar");
  const rightImg = screen.querySelector(".playerrightinfo img.avatar");

  const roundNumEl = screen.querySelector("span.roundnum");
  
  roundNumEl.textContent = ttrial + 1;

  const playerLeagueEl = screen.querySelectorAll(".playerleague");
  for (let i = 0; i < playerLeagueEl.length; i++) {
    const el = playerLeagueEl[i];
    const idx = Math.trunc((((i == 0) ? trial.left_option : trial.right_option) - 1) / 2);
    const leagueText = LEAGUES[idx];
    el.className = `playerleague ${leagueText.toLowerCase()}league`;
    el.textContent = leagueText;
  }

  let selected_option;
  const leftButton = screen.querySelector(".playerleftinfo button");
  leftButton.onclick = function () {
    selected_option = trial.left_option < trial.right_option ? 1 : 2;
    showTTrialResults(screen, selected_option, "left");
  };
  
  const rightButton = screen.querySelector(".playerrightinfo button");
  rightButton.onclick = function () {
    selected_option = trial.left_option < trial.right_option ? 2 : 1;
    showTTrialResults(screen, selected_option, "right");
  };
  if (leftImg) leftImg.src = `assets/player${trial.left_option}.png`;
  if (rightImg) rightImg.src = `assets/player${trial.right_option}.png`;
  if (leftEl) leftEl.textContent = leftName;
  if (rightEl) rightEl.textContent = rightName;

}

function showTTrialResults(screen, selected_option, selected_side) {
  const trial = SHUFFLED_TTRIALS[ltrial];
  const choiceEls = screen.getElementsByClassName("choice");
  for (let i = 0; i < choiceEls.length; i++) {
    choiceEls[i].style.visibility = "hidden";
  }
  const tscore = selected_option == 1 ? trial.option1 : trial.option2;
  const feedbackEls = screen.querySelectorAll(".feedback:not(img)");
  for (let i = 0; i < feedbackEls.length; i++) {
    feedbackEls[i].style.visibility = "visible";
  }
  const chosenimg = screen.querySelector(`.player${selected_side}info img.feedback`);
  chosenimg.style.visibility = "visible";
  function toNextTrial() {
    ttrial += 1;
    roundnum[trial.context - 1] += 1;
    if (ttrial < SHUFFLED_TTRIALS.length) {
      for (let i = 0; i < choiceEls.length; i++) {
        choiceEls[i].style.visibility = "visible";
      }
      for (let i = 0; i < feedbackEls.length; i++) {
        feedbackEls[i].style.visibility = "hidden";
      }
      chosenimg.style.visibility = "hidden";
      updateFromCurrentTTrial(screen);
    }
  }
  setTimeout(toNextTrial, 2000);
}

startTtrials();
