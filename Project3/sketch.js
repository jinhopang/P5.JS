//키보드
let hairX = 0;
let hairY = 0;
let surprised = false;
//마우스
let dragging = false;
let offsetX = 0;
let offsetY = 0;

function setup() {
  createCanvas(600, 400);
}  

function draw() {
  background(210, 210, 210);
 //키보드 누르기 
  if (keyIsDown(87)) {// W
    hairY -= 3;
    surprised = true;
  }
  if (keyIsDown(83)) {// S
    hairY += 3;
    surprised = true;
  }
  if (keyIsDown(65)) {// A
    hairX -= 3;
    surprised = true;
  }
  if (keyIsDown(68)) {// D
    hairX += 3;
    surprised = true;
  }
  //드래그
  if (dragging) {
    hairX = mouseX + offsetX - 300;
    hairY = mouseY + offsetY - 100;
    surprised = true;
  }

  let hairCenterX = 300 + hairX;
  let hairCenterY = 100 + hairY;

  let eyeX = 300 + hairX;
  let eyeY = 100 + hairY;

  let movexL = eyeX - 260;
  let moveyL = eyeY - 150;
  let movexR = eyeX - 340;
  let moveyR = eyeY - 150;
  
  //정장
  fill(45, 50, 70);
  quad(80, 400, 80, 310, 245, 250, 300, 400);
  quad(520, 400, 520, 310, 355, 250, 300, 400);
  stroke(0);
  strokeWeight(3);
  line(150, 330, 150, 400);
  line(450, 330, 450, 400);
  noStroke();

  //셔츠
  fill(255);
  quad(230, 250, 370, 250, 340, 400, 260, 400);

  //넥타이
  fill(60, 90, 180);
  quad(300, 285, 325, 295, 300, 320, 275, 295);
  triangle(265, 315, 335, 315, 300, 400);

  //목
  fill(244, 214, 188);
  rect(265, 205, 70, 50, 10);
  triangle(265, 245, 335, 245, 300, 285);

  //귀
  ellipse(220, 165, 25, 40);
  ellipse(380, 165, 25, 40);

  //얼굴
  ellipse(300, 155, 170, 185);

  //눈
  fill(255);

  if (surprised) {
    ellipse(260, 150, 45, 40);
    ellipse(340, 150, 45, 40);

    fill(0);
    ellipse(260 + movexL * 0.05, 150 + moveyL * 0.05, 12, 12);
    ellipse(340 + movexR * 0.05, 150 + moveyR * 0.05, 12, 12);

    fill(255);
    ellipse(257 + movexL * 0.05, 145 + moveyL * 0.05, 3, 3);
    ellipse(337 + movexR * 0.05, 145 + moveyR * 0.05, 3, 3);

  } 
  else {
    ellipse(260, 150, 40, 25);
    ellipse(340, 150, 40, 25);

    fill(0);
    ellipse(260, 150, 20, 20);
    ellipse(340, 150, 20, 20);

    fill(255);
    ellipse(255, 145, 4, 4);
    ellipse(335, 145, 4, 4);
  }

  //눈썹
  fill(0);
  beginShape();
  vertex(240, 135);
  bezierVertex(255, 128, 265, 128, 280, 135);
  bezierVertex(265, 133, 255, 133, 240, 135);
  endShape(CLOSE);

  beginShape();
  vertex(320, 135);
  bezierVertex(335, 128, 345, 128, 360, 135);
  bezierVertex(345, 133, 335, 133, 320, 135);
  endShape(CLOSE);

  //코
  stroke(210, 170, 150);
  strokeWeight(4);
  line(300, 165, 300, 190);
  noFill();
  stroke(190, 150, 130);
  strokeWeight(3);
  arc(300, 192, 18, 10, 0, PI);

  //입술
  stroke(150, 0, 0);
  strokeWeight(2);

  if (surprised) {
    fill(200, 50, 50);
    ellipse(300, 215, 18, 25);
    noFill();
  } 
  else {
    noFill();
    arc(300, 210, 60, 10, 0, PI);
  }

  //머리카락
  push();
  translate(hairX, hairY);
  
  noStroke();
  fill(40, 30, 30);
  
  beginShape();
  vertex(300, 60);
  bezierVertex(250, 40, 200, 60, 200, 140);  
  bezierVertex(200, 160, 260, 100, 290, 120);
  endShape(CLOSE);

  beginShape();
  vertex(300, 60);
  bezierVertex(350, 40, 400, 60, 400, 140);
  bezierVertex(400, 160, 340, 100, 310, 120);
  endShape(CLOSE);

  stroke(40, 30, 30);
  strokeWeight(8);
  line(300, 60, 300, 80);
  pop();
  noStroke();
}

function mousePressed() {
  let hairCenterX = 300 + hairX;
  let hairCenterY = 100 + hairY;

  if (
    mouseX > hairCenterX - 80 &&
    mouseX < hairCenterX + 80 &&
    mouseY > hairCenterY - 80 &&
    mouseY < hairCenterY + 80
  ) {
    dragging = true;
    offsetX = hairCenterX - mouseX;
    offsetY = hairCenterY - mouseY;
  }
}

function mouseReleased() {
  dragging = false;
}
function keyPressed() {
  if (key === 'o' || key === 'O') {
    saveGif('mySketch', 5);
  }
}