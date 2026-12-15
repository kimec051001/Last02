const firebaseConfig = { apiKey: "AIzaSyDK3TJfS1_S95vjtElD5JgD2935tR0e6zY",
  authDomain: "last-69dc5.firebaseapp.com",
  databaseURL: "https://last-69dc5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "last-69dc5",
  storageBucket: "last-69dc5.firebasestorage.app",
  messagingSenderId: "387853475610",
  appId: "1:387853475610:web:c4c41d3420adfb04f956a3"};   // 1단계에서 복사한 내용
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

let buttonX1;
let buttonX2;
let buttonY;
let buttonRadius;
let number;

function setup() {
  createCanvas(windowWidth, windowHeight);
  init();
  number = 0;

  // Firebase에 저장된 현재 숫자를 받아 핸드폰 화면과 맞춤
  db.ref("number/value").on("value", (snap) => {
    if (snap.val() !== null) number = snap.val();
  });
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  init();
}

function init() {
  buttonX1 = width * 0.2;
  buttonX2 = width * 0.8;
  buttonY = height * 0.5;
  buttonRadius = 50;
}

function draw() {
  background(0);

  fill(255);
  textSize(150);
  textAlign(CENTER, CENTER);
  text(number, width * 0.5, height * 0.5);

  push();
  translate(buttonX1, buttonY);
  stroke(255);
  strokeWeight(2);
  noFill();
  ellipse(0, 0, buttonRadius * 2, buttonRadius * 2);
  triangle(-20, 0, 10, -20, 10, 20);
  pop();

  push();
  translate(buttonX2, buttonY);
  stroke(255);
  strokeWeight(2);
  noFill();
  ellipse(0, 0, buttonRadius * 2, buttonRadius * 2);
  triangle(20, 0, -10, -20, -10, 20);
  pop();
}

function mousePressed() {
  if (dist(mouseX, mouseY, buttonX1, buttonY) < buttonRadius) {
    number = number - 1;
    if (number < 0) {
      number = 0;
    }
    sendNumber();
  }

  if (dist(mouseX, mouseY, buttonX2, buttonY) < buttonRadius) {
    number = number + 1;
    if (number > 9) {
      number = 9;
    }
    sendNumber();
  }
}

function sendNumber() {
  db.ref("number/value").set(number);
}
