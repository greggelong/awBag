let mic;
let bagImg;
let baseSize = 300;
let angle = 0;
let cnv;

function preload() {
  bagImg = loadImage("awbag.png"); // put your bag.png in project folder
}

function setup() {
  cnv = createCanvas(800, 800);
  let cx = (windowWidth - width) / 2;
  let cy = (windowHeight - height) / 2;
  cnv.position(cx, cy);

  textAlign(CENTER, CENTER);
  textSize(30);
  // Set up microphone input
  mic = new p5.AudioIn();
  mic.start(); // Start capturing audio
  micbutt = createButton("Press to Start Mic");
  micbutt.style("font-size", "48px");
  micbutt.style("background-color", "yellow");

  micbutt.position(width / 2, height / 2);
  micbutt.mouseClicked(unlockAudioContext);
}

function draw() {
  background(255);

  // microphone volume
  let vol = mic.getLevel();
  let breath = map(vol, 0, 0.3, 0, 150);

  // sine wave pulsation
  let pulse = sin(angle) * 15;
  angle += 0.05;

  // total size
  let bagSize = baseSize + pulse + breath;

  // draw bag image centered
  imageMode(CENTER);
  image(bagImg, width / 2, height / 2, bagSize, bagSize * 1.4);

  // text overlay: white text on red rectangle
  let rectW = 500;
  let rectH = 80;
  fill(200, 0, 0);
  noStroke();
  rect(width / 2 - rectW / 2, height - 80, rectW, rectH);

  fill(255);
  text("购物袋是身体的新器官", width / 2, height - 80 + rectH / 4);
  text(
    "Shopping bag is new bodily organ",
    width / 2,
    height - 80 + rectH * 0.75
  );
}
function unlockAudioContext() {
  micbutt.hide();
  const audioCtx = getAudioContext();
  if (audioCtx.state === "suspended") {
    audioCtx
      .resume()
      .then(() => {
        console.log("Audio context unlocked");
      })
      .catch((err) => {
        console.error("Failed to unlock audio context:", err);
      });
  }
}
