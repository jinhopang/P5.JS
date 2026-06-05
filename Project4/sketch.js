let cx = 325;
let cy = 175;
let targetX = 325;
let targetY = 175;
let circleSize = 80;
let targetSize = 80;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(255);

  // 랜덤 목표 지점 변경
  if (frameCount % 40 === 0) {
    targetX = random(140, 560);
    targetY = random(60, 260);
    targetSize = random(40, 120);
  }

  // 부드럽게 이동
  cx = lerp(cx, targetX, 0.05);
  cy = lerp(cy, targetY, 0.05);
  circleSize = lerp(circleSize, targetSize, 0.05);

  //격자 사각형
  noStroke(); 
  fill(0);
  rect(50, 0, 50, 400);
  rect(0, 300, 600, 50);

  //사각형 선
  stroke(255);
  strokeWeight(3);
  line(60, 0, 60, 400);
  line(0, 310, 600, 310);

  strokeWeight(2);
  line(72, 0, 72, 400);
  line(0, 322, 600, 322);

  strokeWeight(4);
  line(85, 0, 85, 400);
  line(0, 335, 600, 335);

  let colors = [
    color('#CD0000'),
    color('#00CDCD'),
    color('#CDCA00'),
    color('#0003CD'),
    color('#6CC409'),
    color('#FF8C00'),
    color('#8A2BE2'),
    color('#FF69B4'),
    color('#FF69B4'),
    color('#F0E68C'),
    color('#20B2AA'),
    color('#A52A2A')
  ];

  //삼각형1~12
  noStroke();

  fill(changingColor(colors, 0));
  triangle(600, 0, 100, 0, 100, 100);

  fill(changingColor(colors, 1));
  triangle(100, 100, 100, 300, 140, 300);

  fill(changingColor(colors, 2));
  triangle(140, 300, 600, 300, 600, 200);

  fill(changingColor(colors, 3));
  triangle(600, 200, 600, 0, 435, 35); 

  fill(changingColor(colors, 4));
  triangle(435, 35, 100, 100, 115, 165);

  fill(changingColor(colors, 5));
  triangle(115, 165, 140, 300, 295, 265);

  fill(changingColor(colors, 6));
  triangle(295, 265, 600, 200, 545, 145);

  fill(changingColor(colors, 7));
  triangle(545, 145, 435, 35, 325, 80);

  fill(changingColor(colors, 8));
  triangle(325, 80, 115, 165, 175, 200);

  fill(changingColor(colors, 9));
  triangle(175, 200, 295, 265, 375, 225);

  fill(changingColor(colors, 10));
  triangle(375, 225, 545, 145, 470, 120);

  fill(changingColor(colors, 11));
  triangle(470, 120, 325, 80, 275, 120);

  //동심원
  noFill();
  stroke(0);
  strokeWeight(2);

  circle(cx, cy, circleSize);
  circle(cx, cy, circleSize - 10);
  circle(cx, cy, circleSize - 20);
  circle(cx, cy, circleSize - 30);
  circle(cx, cy, circleSize - 40);
}

function changingColor(colors, n) {
  return lerpColor(
    colors[(floor(frameCount / 30) + n) % 12],
    colors[(floor(frameCount / 30) + n + 1) % 12],
    (frameCount % 30) / 30
  );
}

function keyPressed() {
  if (key === 'o' || key === 'O') {
    saveGif('mySketch', 5);
  }
}