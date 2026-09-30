// To save the results
var results = "time,event,response,score\n";

const startTime = Date.now();
function addResults(evnt, response, score) {
  let text = `${Date.now() - startTime},${evnt},${response},${score}\n`;
  console.log(text);
  results = results.concat(text);
}

const storeScriptURL = "/store.php";
const code = new URLSearchParams(window.location.search).get("PROLIFIC_PID");
const PROLIFIC_CODE = "C11I11PK";
const PROLIFIC_REDIRECT_URL = "https://app.prolific.com/submissions/complete?cc="

function getstrtime() {
  const ts = new Date().getTime();
  const d = new Date(ts);
  return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0") + "-" +
    String(d.getHours()).padStart(2, "0") + "-" +
    String(d.getMinutes()).padStart(2, "0") + "-" +
    String(d.getSeconds()).padStart(2, "0");
}

async function saveData(bonus) {
  const filename = `sub_${code}_${getstrtime()}_${bonus.replace(".", "-")}.csv`;

  try {
    const response = await fetch(storeScriptURL, {
      method: "POST",
      body: JSON.stringify({ filename: filename, filedata: results }),
                                  headers: {
                                    "Content-type": "application/json",
                                  },
    });
    if (response.ok) {
      saveDataOk();
    }
    else {
      addResults("save_fail", filename, 0);
      saveDataError(bonus);
    }
  } catch {
    addResults("save_fail", filename, 0);
    saveDataError(bonus);
  }
}

async function saveStart() {
  const filename = `sub_${code}_lg_${getstrtime()}_start.csv`;

  await fetch(storeScriptURL, {
    method: "POST",
    body: JSON.stringify({
      filename: filename,
      filedata: `${code} started`
    }),
    headers: {
      "Content-Type": "application/json"
    }
  });
}

// Payment settings

const MAXSCORE = 25722;
const MINSCORE = 20037;
const MAXBONUS = 2.5;
const BONUSRATE = MAXBONUS / (MAXSCORE - MINSCORE);


// End of payment


const imagesToPreload = [
  "./assets/player1.png",
  "./assets/player2.png",
  "./assets/player3.png",
  "./assets/player4.png",
  "./assets/player5.png",
  "./assets/player6.png",
  "./assets/player7.png",
  "./assets/player8.png",
  "./assets/chosen.png",
  "./assets/odclogo.png",
  "./assets/championshiplogo.png",
];

const preloadedImages = [];

imagesToPreload.forEach((src) => {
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

const PLAYER_IMGS = [
  "./assets/player1.png",
  "./assets/player2.png",
  "./assets/player3.png",
  "./assets/player4.png",
  "./assets/player5.png",
  "./assets/player6.png",
  "./assets/player7.png",
  "./assets/player8.png",
];

const LEAGUES = ["Novice", "Intermediate", "Semi-Pro", "Professional"];

const LTRIALS = [
  {
    context: 1,
    option1: 68,
    option2: 61,
    left_option: 1,
    right_option: 2,
    scenario: 1,
  },
  {
    context: 1,
    option1: 48,
    option2: 88,
    left_option: 2,
    right_option: 1,
    scenario: 2,
  },
  {
    context: 1,
    option1: 69,
    option2: 65,
    left_option: 2,
    right_option: 1,
    scenario: 3,
  },
  {
    context: 1,
    option1: 53,
    option2: 74,
    left_option: 2,
    right_option: 1,
    scenario: 4,
  },
  {
    context: 1,
    option1: 52,
    option2: 69,
    left_option: 1,
    right_option: 2,
    scenario: 5,
  },
  {
    context: 1,
    option1: 52,
    option2: 84,
    left_option: 2,
    right_option: 1,
    scenario: 6,
  },
  {
    context: 1,
    option1: 63,
    option2: 77,
    left_option: 2,
    right_option: 1,
    scenario: 7,
  },
  {
    context: 1,
    option1: 50,
    option2: 72,
    left_option: 2,
    right_option: 1,
    scenario: 8,
  },
  {
    context: 1,
    option1: 73,
    option2: 88,
    left_option: 1,
    right_option: 2,
    scenario: 9,
  },
  {
    context: 1,
    option1: 62,
    option2: 75,
    left_option: 2,
    right_option: 1,
    scenario: 10,
  },
  {
    context: 1,
    option1: 65,
    option2: 72,
    left_option: 2,
    right_option: 1,
    scenario: 11,
  },
  {
    context: 1,
    option1: 55,
    option2: 75,
    left_option: 2,
    right_option: 1,
    scenario: 12,
  },
  {
    context: 1,
    option1: 60,
    option2: 72,
    left_option: 1,
    right_option: 2,
    scenario: 13,
  },
  {
    context: 1,
    option1: 68,
    option2: 73,
    left_option: 2,
    right_option: 1,
    scenario: 14,
  },
  {
    context: 1,
    option1: 68,
    option2: 62,
    left_option: 2,
    right_option: 1,
    scenario: 15,
  },
  {
    context: 1,
    option1: 66,
    option2: 80,
    left_option: 1,
    right_option: 2,
    scenario: 16,
  },
  {
    context: 1,
    option1: 55,
    option2: 64,
    left_option: 1,
    right_option: 2,
    scenario: 17,
  },
  {
    context: 1,
    option1: 62,
    option2: 87,
    left_option: 2,
    right_option: 1,
    scenario: 18,
  },
  {
    context: 1,
    option1: 69,
    option2: 82,
    left_option: 1,
    right_option: 2,
    scenario: 19,
  },
  {
    context: 1,
    option1: 61,
    option2: 66,
    left_option: 1,
    right_option: 2,
    scenario: 20,
  },
  {
    context: 1,
    option1: 63,
    option2: 67,
    left_option: 1,
    right_option: 2,
    scenario: 21,
  },
  {
    context: 1,
    option1: 60,
    option2: 63,
    left_option: 1,
    right_option: 2,
    scenario: 22,
  },
  {
    context: 1,
    option1: 68,
    option2: 74,
    left_option: 2,
    right_option: 1,
    scenario: 23,
  },
  {
    context: 1,
    option1: 46,
    option2: 72,
    left_option: 1,
    right_option: 2,
    scenario: 24,
  },
  {
    context: 1,
    option1: 35,
    option2: 52,
    left_option: 1,
    right_option: 2,
    scenario: 25,
  },
  {
    context: 1,
    option1: 50,
    option2: 65,
    left_option: 2,
    right_option: 1,
    scenario: 26,
  },
  {
    context: 1,
    option1: 53,
    option2: 69,
    left_option: 1,
    right_option: 2,
    scenario: 27,
  },
  {
    context: 1,
    option1: 77,
    option2: 69,
    left_option: 1,
    right_option: 2,
    scenario: 28,
  },
  {
    context: 2,
    option1: 86,
    option2: 99,
    left_option: 3,
    right_option: 4,
    scenario: 29,
  },
  {
    context: 2,
    option1: 84,
    option2: 104,
    left_option: 3,
    right_option: 4,
    scenario: 30,
  },
  {
    context: 2,
    option1: 84,
    option2: 98,
    left_option: 4,
    right_option: 3,
    scenario: 31,
  },
  {
    context: 2,
    option1: 82,
    option2: 80,
    left_option: 4,
    right_option: 3,
    scenario: 32,
  },
  {
    context: 2,
    option1: 80,
    option2: 97,
    left_option: 4,
    right_option: 3,
    scenario: 33,
  },
  {
    context: 2,
    option1: 87,
    option2: 83,
    left_option: 3,
    right_option: 4,
    scenario: 34,
  },
  {
    context: 2,
    option1: 72,
    option2: 98,
    left_option: 4,
    right_option: 3,
    scenario: 35,
  },
  {
    context: 2,
    option1: 82,
    option2: 92,
    left_option: 3,
    right_option: 4,
    scenario: 36,
  },
  {
    context: 2,
    option1: 87,
    option2: 103,
    left_option: 4,
    right_option: 3,
    scenario: 37,
  },
  {
    context: 2,
    option1: 83,
    option2: 96,
    left_option: 3,
    right_option: 4,
    scenario: 38,
  },
  {
    context: 2,
    option1: 95,
    option2: 108,
    left_option: 4,
    right_option: 3,
    scenario: 39,
  },
  {
    context: 2,
    option1: 87,
    option2: 92,
    left_option: 3,
    right_option: 4,
    scenario: 40,
  },
  {
    context: 2,
    option1: 103,
    option2: 93,
    left_option: 3,
    right_option: 4,
    scenario: 41,
  },
  {
    context: 2,
    option1: 83,
    option2: 111,
    left_option: 3,
    right_option: 4,
    scenario: 42,
  },
  {
    context: 2,
    option1: 90,
    option2: 90,
    left_option: 4,
    right_option: 3,
    scenario: 43,
  },
  {
    context: 2,
    option1: 70,
    option2: 98,
    left_option: 3,
    right_option: 4,
    scenario: 44,
  },
  {
    context: 2,
    option1: 94,
    option2: 96,
    left_option: 3,
    right_option: 4,
    scenario: 45,
  },
  {
    context: 2,
    option1: 85,
    option2: 91,
    left_option: 4,
    right_option: 3,
    scenario: 46,
  },
  {
    context: 2,
    option1: 78,
    option2: 91,
    left_option: 4,
    right_option: 3,
    scenario: 47,
  },
  {
    context: 2,
    option1: 93,
    option2: 98,
    left_option: 4,
    right_option: 3,
    scenario: 48,
  },
  {
    context: 2,
    option1: 71,
    option2: 100,
    left_option: 4,
    right_option: 3,
    scenario: 49,
  },
  {
    context: 2,
    option1: 75,
    option2: 100,
    left_option: 4,
    right_option: 3,
    scenario: 50,
  },
  {
    context: 2,
    option1: 88,
    option2: 101,
    left_option: 3,
    right_option: 4,
    scenario: 51,
  },
  {
    context: 2,
    option1: 91,
    option2: 87,
    left_option: 4,
    right_option: 3,
    scenario: 52,
  },
  {
    context: 2,
    option1: 96,
    option2: 88,
    left_option: 3,
    right_option: 4,
    scenario: 53,
  },
  {
    context: 2,
    option1: 69,
    option2: 100,
    left_option: 3,
    right_option: 4,
    scenario: 54,
  },
  {
    context: 2,
    option1: 86,
    option2: 105,
    left_option: 3,
    right_option: 4,
    scenario: 55,
  },
  {
    context: 2,
    option1: 67,
    option2: 109,
    left_option: 4,
    right_option: 3,
    scenario: 56,
  },
  {
    context: 3,
    option1: 112,
    option2: 125,
    left_option: 6,
    right_option: 5,
    scenario: 57,
  },
  {
    context: 3,
    option1: 106,
    option2: 120,
    left_option: 6,
    right_option: 5,
    scenario: 58,
  },
  {
    context: 3,
    option1: 115,
    option2: 97,
    left_option: 6,
    right_option: 5,
    scenario: 59,
  },
  {
    context: 3,
    option1: 115,
    option2: 126,
    left_option: 5,
    right_option: 6,
    scenario: 60,
  },
  {
    context: 3,
    option1: 104,
    option2: 105,
    left_option: 5,
    right_option: 6,
    scenario: 61,
  },
  {
    context: 3,
    option1: 120,
    option2: 119,
    left_option: 5,
    right_option: 6,
    scenario: 62,
  },
  {
    context: 3,
    option1: 111,
    option2: 108,
    left_option: 6,
    right_option: 5,
    scenario: 63,
  },
  {
    context: 3,
    option1: 101,
    option2: 127,
    left_option: 5,
    right_option: 6,
    scenario: 64,
  },
  {
    context: 3,
    option1: 103,
    option2: 116,
    left_option: 6,
    right_option: 5,
    scenario: 65,
  },
  {
    context: 3,
    option1: 92,
    option2: 122,
    left_option: 5,
    right_option: 6,
    scenario: 66,
  },
  {
    context: 3,
    option1: 100,
    option2: 124,
    left_option: 6,
    right_option: 5,
    scenario: 67,
  },
  {
    context: 3,
    option1: 105,
    option2: 117,
    left_option: 5,
    right_option: 6,
    scenario: 68,
  },
  {
    context: 3,
    option1: 117,
    option2: 126,
    left_option: 5,
    right_option: 6,
    scenario: 69,
  },
  {
    context: 3,
    option1: 108,
    option2: 115,
    left_option: 6,
    right_option: 5,
    scenario: 70,
  },
  {
    context: 3,
    option1: 109,
    option2: 124,
    left_option: 6,
    right_option: 5,
    scenario: 71,
  },
  {
    context: 3,
    option1: 113,
    option2: 124,
    left_option: 5,
    right_option: 6,
    scenario: 72,
  },
  {
    context: 3,
    option1: 122,
    option2: 131,
    left_option: 6,
    right_option: 5,
    scenario: 73,
  },
  {
    context: 3,
    option1: 111,
    option2: 119,
    left_option: 6,
    right_option: 5,
    scenario: 74,
  },
  {
    context: 3,
    option1: 100,
    option2: 114,
    left_option: 6,
    right_option: 5,
    scenario: 75,
  },
  {
    context: 3,
    option1: 102,
    option2: 125,
    left_option: 5,
    right_option: 6,
    scenario: 76,
  },
  {
    context: 3,
    option1: 117,
    option2: 100,
    left_option: 6,
    right_option: 5,
    scenario: 77,
  },
  {
    context: 3,
    option1: 112,
    option2: 135,
    left_option: 5,
    right_option: 6,
    scenario: 78,
  },
  {
    context: 3,
    option1: 112,
    option2: 128,
    left_option: 6,
    right_option: 5,
    scenario: 79,
  },
  {
    context: 3,
    option1: 103,
    option2: 113,
    left_option: 5,
    right_option: 6,
    scenario: 80,
  },
  {
    context: 3,
    option1: 108,
    option2: 116,
    left_option: 6,
    right_option: 5,
    scenario: 81,
  },
  {
    context: 3,
    option1: 117,
    option2: 129,
    left_option: 5,
    right_option: 6,
    scenario: 82,
  },
  {
    context: 3,
    option1: 89,
    option2: 128,
    left_option: 5,
    right_option: 6,
    scenario: 83,
  },
  {
    context: 3,
    option1: 101,
    option2: 127,
    left_option: 5,
    right_option: 6,
    scenario: 84,
  },
  {
    context: 4,
    option1: 138,
    option2: 144,
    left_option: 8,
    right_option: 7,
    scenario: 85,
  },
  {
    context: 4,
    option1: 134,
    option2: 148,
    left_option: 7,
    right_option: 8,
    scenario: 86,
  },
  {
    context: 4,
    option1: 133,
    option2: 142,
    left_option: 7,
    right_option: 8,
    scenario: 87,
  },
  {
    context: 4,
    option1: 126,
    option2: 139,
    left_option: 8,
    right_option: 7,
    scenario: 88,
  },
  {
    context: 4,
    option1: 141,
    option2: 139,
    left_option: 8,
    right_option: 7,
    scenario: 89,
  },
  {
    context: 4,
    option1: 130,
    option2: 156,
    left_option: 8,
    right_option: 7,
    scenario: 90,
  },
  {
    context: 4,
    option1: 121,
    option2: 143,
    left_option: 7,
    right_option: 8,
    scenario: 91,
  },
  {
    context: 4,
    option1: 123,
    option2: 143,
    left_option: 7,
    right_option: 8,
    scenario: 92,
  },
  {
    context: 4,
    option1: 129,
    option2: 142,
    left_option: 7,
    right_option: 8,
    scenario: 93,
  },
  {
    context: 4,
    option1: 134,
    option2: 149,
    left_option: 8,
    right_option: 7,
    scenario: 94,
  },
  {
    context: 4,
    option1: 137,
    option2: 156,
    left_option: 7,
    right_option: 8,
    scenario: 95,
  },
  {
    context: 4,
    option1: 120,
    option2: 145,
    left_option: 7,
    right_option: 8,
    scenario: 96,
  },
  {
    context: 4,
    option1: 142,
    option2: 166,
    left_option: 7,
    right_option: 8,
    scenario: 97,
  },
  {
    context: 4,
    option1: 136,
    option2: 134,
    left_option: 7,
    right_option: 8,
    scenario: 98,
  },
  {
    context: 4,
    option1: 120,
    option2: 136,
    left_option: 7,
    right_option: 8,
    scenario: 99,
  },
  {
    context: 4,
    option1: 127,
    option2: 143,
    left_option: 7,
    right_option: 8,
    scenario: 100,
  },
  {
    context: 4,
    option1: 116,
    option2: 132,
    left_option: 8,
    right_option: 7,
    scenario: 101,
  },
  {
    context: 4,
    option1: 129,
    option2: 151,
    left_option: 8,
    right_option: 7,
    scenario: 102,
  },
  {
    context: 4,
    option1: 123,
    option2: 168,
    left_option: 8,
    right_option: 7,
    scenario: 103,
  },
  {
    context: 4,
    option1: 125,
    option2: 157,
    left_option: 8,
    right_option: 7,
    scenario: 104,
  },
  {
    context: 4,
    option1: 145,
    option2: 146,
    left_option: 8,
    right_option: 7,
    scenario: 105,
  },
  {
    context: 4,
    option1: 144,
    option2: 143,
    left_option: 7,
    right_option: 8,
    scenario: 106,
  },
  {
    context: 4,
    option1: 135,
    option2: 131,
    left_option: 8,
    right_option: 7,
    scenario: 107,
  },
  {
    context: 4,
    option1: 136,
    option2: 139,
    left_option: 8,
    right_option: 7,
    scenario: 108,
  },
  {
    context: 4,
    option1: 132,
    option2: 142,
    left_option: 8,
    right_option: 7,
    scenario: 109,
  },
  {
    context: 4,
    option1: 143,
    option2: 157,
    left_option: 7,
    right_option: 8,
    scenario: 110,
  },
  {
    context: 4,
    option1: 140,
    option2: 146,
    left_option: 8,
    right_option: 7,
    scenario: 111,
  },
  {
    context: 4,
    option1: 127,
    option2: 159,
    left_option: 7,
    right_option: 8,
    scenario: 112,
  },
];

const TTRIALS = [
  { scenario: 113, option1: 1, option2: 2, left_option: 2, right_option: 1 },
  { scenario: 114, option1: 1, option2: 2, left_option: 2, right_option: 1 },
  { scenario: 115, option1: 1, option2: 2, left_option: 1, right_option: 2 },
  { scenario: 116, option1: 1, option2: 2, left_option: 1, right_option: 2 },
  { scenario: 117, option1: 1, option2: 3, left_option: 3, right_option: 1 },
  { scenario: 118, option1: 1, option2: 3, left_option: 3, right_option: 1 },
  { scenario: 119, option1: 1, option2: 3, left_option: 1, right_option: 3 },
  { scenario: 120, option1: 1, option2: 3, left_option: 1, right_option: 3 },
  { scenario: 121, option1: 1, option2: 4, left_option: 4, right_option: 1 },
  { scenario: 122, option1: 1, option2: 4, left_option: 4, right_option: 1 },
  { scenario: 123, option1: 1, option2: 4, left_option: 1, right_option: 4 },
  { scenario: 124, option1: 1, option2: 4, left_option: 1, right_option: 4 },
  { scenario: 125, option1: 1, option2: 5, left_option: 5, right_option: 1 },
  { scenario: 126, option1: 1, option2: 5, left_option: 5, right_option: 1 },
  { scenario: 127, option1: 1, option2: 5, left_option: 1, right_option: 5 },
  { scenario: 128, option1: 1, option2: 5, left_option: 1, right_option: 5 },
  { scenario: 129, option1: 1, option2: 6, left_option: 6, right_option: 1 },
  { scenario: 130, option1: 1, option2: 6, left_option: 6, right_option: 1 },
  { scenario: 131, option1: 1, option2: 6, left_option: 1, right_option: 6 },
  { scenario: 132, option1: 1, option2: 6, left_option: 1, right_option: 6 },
  { scenario: 133, option1: 1, option2: 7, left_option: 7, right_option: 1 },
  { scenario: 134, option1: 1, option2: 7, left_option: 7, right_option: 1 },
  { scenario: 135, option1: 1, option2: 7, left_option: 1, right_option: 7 },
  { scenario: 136, option1: 1, option2: 7, left_option: 1, right_option: 7 },
  { scenario: 137, option1: 1, option2: 8, left_option: 8, right_option: 1 },
  { scenario: 138, option1: 1, option2: 8, left_option: 8, right_option: 1 },
  { scenario: 139, option1: 1, option2: 8, left_option: 1, right_option: 8 },
  { scenario: 140, option1: 1, option2: 8, left_option: 1, right_option: 8 },
  { scenario: 141, option1: 2, option2: 3, left_option: 3, right_option: 2 },
  { scenario: 142, option1: 2, option2: 3, left_option: 3, right_option: 2 },
  { scenario: 143, option1: 2, option2: 3, left_option: 2, right_option: 3 },
  { scenario: 144, option1: 2, option2: 3, left_option: 2, right_option: 3 },
  { scenario: 145, option1: 2, option2: 4, left_option: 4, right_option: 2 },
  { scenario: 146, option1: 2, option2: 4, left_option: 4, right_option: 2 },
  { scenario: 147, option1: 2, option2: 4, left_option: 2, right_option: 4 },
  { scenario: 148, option1: 2, option2: 4, left_option: 2, right_option: 4 },
  { scenario: 149, option1: 2, option2: 5, left_option: 5, right_option: 2 },
  { scenario: 150, option1: 2, option2: 5, left_option: 5, right_option: 2 },
  { scenario: 151, option1: 2, option2: 5, left_option: 2, right_option: 5 },
  { scenario: 152, option1: 2, option2: 5, left_option: 2, right_option: 5 },
  { scenario: 153, option1: 2, option2: 6, left_option: 6, right_option: 2 },
  { scenario: 154, option1: 2, option2: 6, left_option: 6, right_option: 2 },
  { scenario: 155, option1: 2, option2: 6, left_option: 2, right_option: 6 },
  { scenario: 156, option1: 2, option2: 6, left_option: 2, right_option: 6 },
  { scenario: 157, option1: 2, option2: 7, left_option: 7, right_option: 2 },
  { scenario: 158, option1: 2, option2: 7, left_option: 7, right_option: 2 },
  { scenario: 159, option1: 2, option2: 7, left_option: 2, right_option: 7 },
  { scenario: 160, option1: 2, option2: 7, left_option: 2, right_option: 7 },
  { scenario: 161, option1: 2, option2: 8, left_option: 8, right_option: 2 },
  { scenario: 162, option1: 2, option2: 8, left_option: 8, right_option: 2 },
  { scenario: 163, option1: 2, option2: 8, left_option: 2, right_option: 8 },
  { scenario: 164, option1: 2, option2: 8, left_option: 2, right_option: 8 },
  { scenario: 165, option1: 3, option2: 4, left_option: 4, right_option: 3 },
  { scenario: 166, option1: 3, option2: 4, left_option: 4, right_option: 3 },
  { scenario: 167, option1: 3, option2: 4, left_option: 3, right_option: 4 },
  { scenario: 168, option1: 3, option2: 4, left_option: 3, right_option: 4 },
  { scenario: 169, option1: 3, option2: 5, left_option: 5, right_option: 3 },
  { scenario: 170, option1: 3, option2: 5, left_option: 5, right_option: 3 },
  { scenario: 171, option1: 3, option2: 5, left_option: 3, right_option: 5 },
  { scenario: 172, option1: 3, option2: 5, left_option: 3, right_option: 5 },
  { scenario: 173, option1: 3, option2: 6, left_option: 6, right_option: 3 },
  { scenario: 174, option1: 3, option2: 6, left_option: 6, right_option: 3 },
  { scenario: 175, option1: 3, option2: 6, left_option: 3, right_option: 6 },
  { scenario: 176, option1: 3, option2: 6, left_option: 3, right_option: 6 },
  { scenario: 177, option1: 3, option2: 7, left_option: 7, right_option: 3 },
  { scenario: 178, option1: 3, option2: 7, left_option: 7, right_option: 3 },
  { scenario: 179, option1: 3, option2: 7, left_option: 3, right_option: 7 },
  { scenario: 180, option1: 3, option2: 7, left_option: 3, right_option: 7 },
  { scenario: 181, option1: 3, option2: 8, left_option: 8, right_option: 3 },
  { scenario: 182, option1: 3, option2: 8, left_option: 8, right_option: 3 },
  { scenario: 183, option1: 3, option2: 8, left_option: 3, right_option: 8 },
  { scenario: 184, option1: 3, option2: 8, left_option: 3, right_option: 8 },
  { scenario: 185, option1: 4, option2: 5, left_option: 5, right_option: 4 },
  { scenario: 186, option1: 4, option2: 5, left_option: 5, right_option: 4 },
  { scenario: 187, option1: 4, option2: 5, left_option: 4, right_option: 5 },
  { scenario: 188, option1: 4, option2: 5, left_option: 4, right_option: 5 },
  { scenario: 189, option1: 4, option2: 6, left_option: 6, right_option: 4 },
  { scenario: 190, option1: 4, option2: 6, left_option: 6, right_option: 4 },
  { scenario: 191, option1: 4, option2: 6, left_option: 4, right_option: 6 },
  { scenario: 192, option1: 4, option2: 6, left_option: 4, right_option: 6 },
  { scenario: 193, option1: 4, option2: 7, left_option: 7, right_option: 4 },
  { scenario: 194, option1: 4, option2: 7, left_option: 7, right_option: 4 },
  { scenario: 195, option1: 4, option2: 7, left_option: 4, right_option: 7 },
  { scenario: 196, option1: 4, option2: 7, left_option: 4, right_option: 7 },
  { scenario: 197, option1: 4, option2: 8, left_option: 8, right_option: 4 },
  { scenario: 198, option1: 4, option2: 8, left_option: 8, right_option: 4 },
  { scenario: 199, option1: 4, option2: 8, left_option: 4, right_option: 8 },
  { scenario: 200, option1: 4, option2: 8, left_option: 4, right_option: 8 },
  { scenario: 201, option1: 5, option2: 6, left_option: 6, right_option: 5 },
  { scenario: 202, option1: 5, option2: 6, left_option: 6, right_option: 5 },
  { scenario: 203, option1: 5, option2: 6, left_option: 5, right_option: 6 },
  { scenario: 204, option1: 5, option2: 6, left_option: 5, right_option: 6 },
  { scenario: 205, option1: 5, option2: 7, left_option: 7, right_option: 5 },
  { scenario: 206, option1: 5, option2: 7, left_option: 7, right_option: 5 },
  { scenario: 207, option1: 5, option2: 7, left_option: 5, right_option: 7 },
  { scenario: 208, option1: 5, option2: 7, left_option: 5, right_option: 7 },
  { scenario: 209, option1: 5, option2: 8, left_option: 8, right_option: 5 },
  { scenario: 210, option1: 5, option2: 8, left_option: 8, right_option: 5 },
  { scenario: 211, option1: 5, option2: 8, left_option: 5, right_option: 8 },
  { scenario: 212, option1: 5, option2: 8, left_option: 5, right_option: 8 },
  { scenario: 213, option1: 6, option2: 7, left_option: 7, right_option: 6 },
  { scenario: 214, option1: 6, option2: 7, left_option: 7, right_option: 6 },
  { scenario: 215, option1: 6, option2: 7, left_option: 6, right_option: 7 },
  { scenario: 216, option1: 6, option2: 7, left_option: 6, right_option: 7 },
  { scenario: 217, option1: 6, option2: 8, left_option: 8, right_option: 6 },
  { scenario: 218, option1: 6, option2: 8, left_option: 8, right_option: 6 },
  { scenario: 219, option1: 6, option2: 8, left_option: 6, right_option: 8 },
  { scenario: 220, option1: 6, option2: 8, left_option: 6, right_option: 8 },
  { scenario: 221, option1: 7, option2: 8, left_option: 8, right_option: 7 },
  { scenario: 222, option1: 7, option2: 8, left_option: 8, right_option: 7 },
  { scenario: 223, option1: 7, option2: 8, left_option: 7, right_option: 8 },
  { scenario: 224, option1: 7, option2: 8, left_option: 7, right_option: 8 },
];

const OPTIONEV = [ 60,  72,  84,  96, 108, 120, 132, 144];

function showAlert(contentHtml) {
  const dialog = document.getElementById('alertmsg');
  const innerDiv = dialog.querySelector('div');

  // Inject the content safely (ensure contentHtml is trusted to avoid XSS)
  innerDiv.innerHTML = contentHtml;

  // showModal() forces it into the browser's top-layer
  dialog.showModal();
}

function startLtrials() {
  const screen = document.getElementById("ltrial");
  updateFromCurrentLTrial(screen);
  screen.style.display = "block";
  showAlert("<h2>Tournament matches</h2><p>The tournament matches have started! Make your choices by clicking one of the “Choose this player” butttons.</p>");
}

function startTtrials() {
  const ltrial = document.getElementById("ltrial");
  ltrial.style.display = "none";
  const screen = document.getElementById("ttrial");
  screen.style.display = "block";
  updateFromCurrentTTrial(screen);
  showAlert("<h2>Lightning matches</h2><p>These are the scheduled Lightning matches. Make your choices by clicking one of the “Choose this player” butttons.</p>");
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
      array[randomIndex],
      array[currentIndex],
    ];
  }
  return array;
}

// Return shuffled versions
const SHUFFLED_PLAYERS = shuffle(PLAYERS);
const SHUFFLED_PLAYER_IMGS = shuffle(PLAYER_IMGS);
const SHUFFLED_TTRIALS = shuffle(TTRIALS);
const SHUFFLED_LTRIALS = shuffle(LTRIALS);

// Log the player names and images
addResults("player_mapping", `"${SHUFFLED_PLAYERS.join("|")}"`, 0);
addResults("image_mapping",  `"${SHUFFLED_PLAYER_IMGS.join("|")}"`, 0);

var ltrial = 0;
var ttrial = 0;
var roundnum = [1, 1, 1, 1];
var lttscore = 0;
var tttscore = 0;

function playerImg(playernum) {
  return SHUFFLED_PLAYER_IMGS[playernum - 1];
}

function updateFromCurrentLTrial(screen) {
  const trial = SHUFFLED_LTRIALS[ltrial];
  addResults(`show_trial_${trial.scenario}`, "", 0);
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
  if (leftImg) leftImg.src = playerImg(trial.left_option);
  if (rightImg) rightImg.src = playerImg(trial.right_option);
  if (leftEl) leftEl.textContent = leftName;
  if (rightEl) rightEl.textContent = rightName;
}

function showLTrialResults(screen, selected_option, selected_side) {
  const trial = SHUFFLED_LTRIALS[ltrial];
  const leftScoreEl = screen.querySelector(".playerleftinfo .score");
  const leftScore =
    trial.left_option < trial.right_option ? trial.option1 : trial.option2;
  leftScoreEl.textContent = leftScore.toString();
  const rightScoreEl = screen.querySelector(".playerrightinfo .score");
  const rightScore =
    trial.right_option < trial.left_option ? trial.option1 : trial.option2;
  rightScoreEl.textContent = rightScore.toString();
  const choiceEls = screen.getElementsByClassName("choice");
  for (let i = 0; i < choiceEls.length; i++) {
    choiceEls[i].style.visibility = "hidden";
  }
  const tscoreEl = screen.querySelector("#trialscore span");
  const tscore = selected_option == 1 ? trial.option1 : trial.option2;
  addResults(`show_trial_results_${trial.scenario}`, selected_option, tscore);
  lttscore += tscore;
  tscoreEl.textContent = tscore.toString();
  const feedbackEls = screen.querySelectorAll(".feedback:not(img)");
  for (let i = 0; i < feedbackEls.length; i++) {
    feedbackEls[i].style.visibility = "visible";
  }
  const chosenimg = screen.querySelector(
    `.player${selected_side}info img.feedback`,
  );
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
    else {
      screen.style.display = "none";
      setupPhase2Instructions();
    }
  }
  setTimeout(function () {
    const contbutton = screen.querySelector("button.nexttrial");
    contbutton.onclick = toNextTrial;
    contbutton.style.visibility = "visible";
  }, 2000);
}

function updateFromCurrentTTrial(screen) {
  const trial = SHUFFLED_TTRIALS[ttrial];
  addResults(`show_trial_${trial.scenario}`, "", 0);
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
    const idx = Math.trunc(
      ((i == 0 ? trial.left_option : trial.right_option) - 1) / 2,
    );
    const leagueText = LEAGUES[idx];
    el.className = `playerleague ${leagueText.toLowerCase()}league`;
    el.textContent = leagueText;
  }

  let selected_option;
  const leftButton = screen.querySelector(".playerleftinfo button");
  leftButton.onclick = function () {
    selected_option = trial.left_option;
    showTTrialResults(screen, selected_option, "left");
  };

  const rightButton = screen.querySelector(".playerrightinfo button");
  rightButton.onclick = function () {
    selected_option = trial.right_option;
    showTTrialResults(screen, selected_option, "right");
  };
  if (leftImg) leftImg.src = playerImg(trial.left_option);
  if (rightImg) rightImg.src = playerImg(trial.right_option);
  if (leftEl) leftEl.textContent = leftName;
  if (rightEl) rightEl.textContent = rightName;
}

function showTTrialResults(screen, selected_option, selected_side) {
  const trial = SHUFFLED_TTRIALS[ttrial];
  const choiceEls = screen.getElementsByClassName("choice");
  for (let i = 0; i < choiceEls.length; i++) {
    choiceEls[i].style.visibility = "hidden";
  }
  const tscore = OPTIONEV[selected_option - 1];
  addResults(`show_trial_results_${trial.scenario}`, selected_option, tscore);
  tttscore += tscore;
  const feedbackEls = screen.querySelectorAll(".feedback:not(img)");
  for (let i = 0; i < feedbackEls.length; i++) {
    feedbackEls[i].style.visibility = "visible";
  }
  const chosenimg = screen.querySelector(
    `.player${selected_side}info img.feedback`,
  );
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
    else {
      screen.style.display = "none";
      showResults();
    }
  }
  setTimeout(toNextTrial, 2000);
}

function setupInitInstructions() {
  const quizbutton = document.getElementById("gotoquiz");
  const initDiv = document.getElementById("initinstructions");

  initDiv.style.display = "block";

  // Find the video inside this div
  const video = initDiv.querySelector("video");

  video.addEventListener("ended", () => {
    quizbutton.style.display = "block";
  });
  quizbutton.onclick = function() {
    initDiv.style.display = "none";
    video.pause();
    startQuiz();
  }
  addResults("init_instructions", "", 0);
}

function setupPhase2Instructions() {
  const button = document.getElementById("startphase2");
  const div = document.getElementById("phase2instructions");

  div.style.display = "block";

  // Find the video inside this div
  const video = div.querySelector("video");

  video.addEventListener("ended", () => {
    button.style.display = "block";
  });
  button.onclick = function() {
    div.style.display = "none";
    video.pause();
    startTtrials();
  }
  addResults("phase2_instructions", "", 0);
}

function startQuiz() {
  const quiz = document.getElementById("quiz");
  const rewatch = document.getElementById("instrrewatch");
  const rewatchbt = document.querySelector("#instrrewatch h1")
  const rwcontent = document.getElementById("instrrewatch-content");
  const closebt = document.getElementById("instrrewatch-close");
  const submitbt = document.getElementById("quiz-submit");
  const video = quiz.querySelector("video");
  const watch = function() {
    rwcontent.style.display = "block";
    closebt.style.display = "block";
    rewatch.classList.add("watching");
    quiz.style.overflowY = 'hidden';
    rewatchbt.onclick = function() {};
  }
  rewatchbt.onclick = watch;
  closebt.onclick = function() {
    video.pause();
    rwcontent.style.display = "none";
    closebt.style.display = "none";
    rewatch.classList.remove("watching");
    quiz.style.overflowY = 'scroll';
    rewatchbt.onclick = watch;
  }
  submitbt.onclick = checkquiz;

  quiz.style.display = "block";
  addResults("start_quiz", "", 0);
}

// Track the number of attempts the user has made
let quizAttempt = 1;
// Track the number of failed attention checks
let numfailedAC = 0;

function checkquiz() {
  // 2. Bot detection: Check if #last-quiz is answered
  const botQuestionRadios = document.querySelectorAll('#last-quiz input[type="radio"]');
  let isBotDetected = false;
  botQuestionRadios.forEach(radio => {
    if (radio.checked) {
      addResults("bot_detected", "", 0);
      isBotDetected = true;
    }
  });
  if (isBotDetected) {
    botdetected();
    return;
  }

  // Select all questions excluding the bot detection question
  const questions = document.querySelectorAll('.quiz-container > li:not(#last-quiz)');
  let allAnswered = true;

  // 1. Check if every question has an answer selected
  questions.forEach(q => {
    const checkedRadio = q.querySelector('input[type="radio"]:checked');
    if (!checkedRadio) {
      allAnswered = false;
    }
  });

  if (!allAnswered) {
    addResults("blank_quiz", "", 0);
    showAlert("<p>Please complete the entire quiz before submitting.</p>");
    return;
  }

  // Variables to track correctness and attention checks
  let allCorrect = true;

  // Evaluate answers
  questions.forEach(q => {
    const checkedRadio = q.querySelector('input[type="radio"]:checked');

    // The radio is inside a <label> which is inside an <li>.
    // We check if that specific parent <li> has the class "opt-hexp38" (correct).
    const isCorrect = checkedRadio.closest('li').classList.contains('opt-hexp38');
    addResults(`check_quiz_${q.id}`, `"${checkedRadio.closest('label').innerText}"`, Number(isCorrect));

    if (!isCorrect) {
      allCorrect = false;
      // The attentio check questions
      if (q.id === 'qq06' || q.id === 'qq09') numfailedAC++;
    }
  });

  // 3 & 4. If everything is correct (works for both 1st and 2nd attempt)
  if (allCorrect) {
    document.getElementById('quiz').style.display = 'none';
    startLtrials();
    return;
  }

  // Check if two or more attention checks are wrong
  if (numfailedAC >= 2) {
    addResults(`failed_attention_checks`, "", 0);
    failedAttentionChecks();
    return;
  }

  // Logic for failed attempts
  if (quizAttempt === 1) {

    // Process visual feedback for the first attempt mistakes
    questions.forEach(q => {
      const checkedRadio = q.querySelector('input[type="radio"]:checked');
      const isCorrect = checkedRadio.closest('li').classList.contains('opt-hexp38');

      if (isCorrect) {
        q.classList.remove('wronganswer');
        q.classList.add('rightanswer');

        // Disable all radio buttons for this correctly answered question
        const radios = q.querySelectorAll('input[type="radio"]');
        radios.forEach(r => r.disabled = true);
      } else {
        q.classList.remove('rightanswer');
        q.classList.add('wronganswer');

        // Clear the wrong answer so they can try again
        checkedRadio.checked = false;
      }
    });

    showAlert("You have some wrong answers. Please try again. If you fail, you will be redirected to Prolific and asked to return the study.");
    quizAttempt++;

  } else {
    // 4. Second attempt failed
    addResults(`failed_comprehension_checks`, "", 0);
    failedComprehensionChecks();
  }
}

function botdetected() {
  addResults(`botdetected`, "", 0);
  saveData("0");
  window.alert("You have failed our validation checks and will be redirected to Prolific.");
  window.location.href = PROLIFIC_REDIRECT_URL + "C6BUDT2K";
}

function failedComprehensionChecks() {
  addResults(`failedComprehensionChecks`, "", 0);
  saveData("0");
  window.alert("You have failed the comprehension quiz and will be redirected to Prolific.");
  window.location.href = PROLIFIC_REDIRECT_URL + "C1GETB7Z";
}

function failedAttentionChecks() {
  addResults(`failedAttentionChecks`, "", 0);
  saveData("0");
  window.alert("You have failed the attention checks and will be redirected to Prolific.");
  window.location.href = PROLIFIC_REDIRECT_URL + "C15OWEMO";
}

function formatMoney(value) {
  return Number(value).toFixed(2);
}

function showResults() {
  const ttscore = lttscore + tttscore;
  const bonus = formatMoney((ttscore - MINSCORE)*BONUSRATE);
  const div = document.getElementById("results");
  div.style.display = "block";
  const lscoreEl = document.getElementById("lscore");
  const tscoreEl = document.getElementById("tscore");
  const bonusEl = document.getElementById("bonus");
  lscoreEl.innerHTML = lttscore.toString();
  tscoreEl.innerHTML = tttscore.toString();
  bonusEl.innerHTML = bonus;
  const button = document.querySelector("#results button");
  addResults(`results_lscore`, "", lttscore);
  addResults(`results_tscore`, "", tttscore);
  addResults(`results_bonus`, "", bonus);
  document.onfullscreenchange = function() {
    document.exitPointerLock();
  }
  saveData(bonus);
}

function saveDataOk() {
  const erEl = document.getElementById("savedataerror");
  if (erEl.style.display == "block") {
    // There was a previous error
    erEl.style.display == "none";
    showAlert("Your results were saved successfully!");
  }
  const okEl = document.getElementById("savedataok");
  okEl.style.display = "block";
  if (document.fullscreenElement)
    document.exitFullscreen();
  // Return to Prolific
  const bt = document.querySelector("#savedataok button");
  bt.onclick = function() {
    window.location.href = PROLIFIC_REDIRECT_URL + PROLIFIC_CODE;
  }
}

const publicKeyPem = `
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VuAyEA30GDBYJ1isArEI9k1pU/DtCI3wX/eqwKXT69SuDclBY=
-----END PUBLIC KEY-----
`;

async function encryptText(text, recipientPublicKey) {
  // Generate ephemeral X25519 key pair
  const ephemeral = await crypto.subtle.generateKey(
    { name: "X25519" },
    true,
    ["deriveBits"]
  );

  // Derive shared secret
  const sharedSecret = await crypto.subtle.deriveBits(
    {
      name: "X25519",
      public: recipientPublicKey
    },
    ephemeral.privateKey,
    256
  );

  // Derive AES key
  const aesKey = await crypto.subtle.importKey(
    "raw",
    sharedSecret,
    { name: "AES-GCM" },
    false,
    ["encrypt"]
  );

  // Encrypt
  const iv = crypto.getRandomValues(new Uint8Array(12));

  const ciphertext = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv
    },
    aesKey,
    new TextEncoder().encode(text)
  );

  // Export ephemeral public key
  const ephemeralPub = await crypto.subtle.exportKey(
    "raw",
    ephemeral.publicKey
  );

  return {
    ephemeralPublicKey: btoa(
      String.fromCharCode(...new Uint8Array(ephemeralPub))
    ),
    iv: btoa(
      String.fromCharCode(...iv)
    ),
    ciphertext: btoa(
      String.fromCharCode(...new Uint8Array(ciphertext))
    )
  };
}

async function importX25519PublicKey(publicKeyPem) {
  const pem = publicKeyPem
  .replace(/-----BEGIN PUBLIC KEY-----/g, "")
  .replace(/-----END PUBLIC KEY-----/g, "")
  .replace(/\s+/g, "");

  const der = Uint8Array.from(
    atob(pem),
                              c => c.charCodeAt(0)
  );

  return crypto.subtle.importKey(
    "spki",
    der.buffer,
    { name: "X25519" },
    true,
    []
  );
}

async function saveDataError(bonus) {
  const erEl = document.getElementById("savedataerror");
  if (erEl.style.display == "block")
    showAlert("Error: Your results could not be saved!"); // Already set up
  else {
    erEl.style.display = "block";
    const resultsPre = document.querySelector("pre");
    try {
      const publicKey = await importX25519PublicKey(publicKeyPem);
      const encresults = await encryptText(results, publicKey);
      resultsPre.textContent = btoa(JSON.stringify(encresults));
    }
    catch (error) {
      resultsPre.textContent = results;
      window.console.log(error);
    }
    document.getElementById("copytext").onclick = async function() {
      navigator.clipboard.writeText(resultsPre.textContent)
      .then(() => showAlert("Your results were copied to your clipboard."))
      .catch(err => showAlert("Your results could not be copied to your clipboard. Please select and copied them manually."));
    }
    document.getElementById("sendresults").onclick = async function() {
      saveData(bonus);
    }
  }
}

function reloadVideo(triggerElement) {
  const parent = triggerElement.parentElement;
  // Find a sibling <video> element under the same parent
  const video = Array.from(parent.children).find(el => el.tagName === 'VIDEO');
  const videoEl = /** @type {HTMLVideoElement} */ (video);

  // Save current state
  const src = videoEl.currentSrc || videoEl.src;
  const currentTime = videoEl.currentTime;

  // Pause and reset the element
  videoEl.pause();

  // Clear source and force a fresh load
  videoEl.removeAttribute('src');
  videoEl.load();

  videoEl.src = src;
  videoEl.load();

  // Once metadata is loaded, try to resume from where it left off
  videoEl.addEventListener('loadedmetadata', function onLoaded() {
    videoEl.removeEventListener('loadedmetadata', onLoaded);
    videoEl.currentTime = currentTime;
  }, { once: true });
  addResults(`video_reloaded`, "", 0);
}

var fsElStack = [];

function controlExp() {
  const fsEl = document.fullscreenElement;
  if (fsEl) { // Becoming fullscreen
    fsElStack.push(fsEl);
    if (fsEl === document.documentElement || fsEl === document.body) {
      // Task started
      saveStart();
      const startpage = document.getElementById("startpage");
      startpage.style.display = "none";
      // Disable right click
      document.addEventListener("contextmenu", event => event.preventDefault());
      setupInitInstructions();
    }
    // Else video is fullscreen
  }
  else {
    const lastFsEl = fsElStack.pop();
    if (lastFsEl === document.documentElement || lastFsEl === document.body) {
      abort();
    }
  }
}

function abort() {
  addResults(`aborted`, "", 0);
  saveData("0");
  window.alert("You have aborted the study and will be redirected to Prolific.");
  window.location.href = PROLIFIC_REDIRECT_URL + "C102OWGE";
}

function fullStart() {
  let start_button = document.querySelector("#startpage button");
  start_button.innerHTML = "I agree to take part in this study";
  start_button.removeAttribute("disabled");
  start_button.onclick = function() {
    // Check ethics checkboxes
    const allChecked = [...document.querySelectorAll('#ethicscbxs input[type="checkbox"]')]
    .every(cb => cb.checked);
    if (allChecked)
      document.documentElement.requestFullscreen();
    else {
      showAlert("Please tick all of the checkboxes to confirm your agreement.");
    }
  }
  document.onfullscreenchange = controlExp;
}

function quickTest() {
  ltrial = 110;
  ttrial = 110;
  lttscore = 12282;
  tttscore = 13440;
/*
  const startpage = document.getElementById("startpage");
  startpage.style.display = "none";
  showResults();*/
  let start_button = document.querySelector("#startpage button");
  start_button.innerHTML = "I agree to take part in this study";
  start_button.removeAttribute("disabled");
  start_button.onclick = function() {
    document.documentElement.requestFullscreen();
  }
  document.onfullscreenchange = function() {
    const fsEl = document.fullscreenElement;
    if (fsEl) { // Becoming fullscreen
      fsElStack.push(fsEl);
      if (fsEl === document.documentElement || fsEl === document.body) {
        // Task started
        const startpage = document.getElementById("startpage");
        startpage.style.display = "none";
        setupInitInstructions();
        // startLtrials();
        // startQuiz();
        // showResults();
      }
      // Else video is fullscreen
    }
    else {
      const lastFsEl = fsElStack.pop();
      if (lastFsEl === document.documentElement || lastFsEl === document.body) {
        abort();
      }
    }
  }
}

window.onload = fullStart;
//window.onload = quickTest;
