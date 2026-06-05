function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(210, 210, 210);

  // 정장
  fill(45, 50, 70);
  quad(80, 400, 80, 310, 245, 250, 300, 400);
  quad(520, 400, 520, 310, 355, 250, 300, 400);

  stroke(0);
  strokeWeight(3);
  line(150, 330, 150, 400);
  line(450, 330, 450, 400);
  noStroke();

  // 셔츠
  fill(255);
  quad(230, 250, 370, 250, 340, 400, 260, 400);

  // 넥타이
  fill(60, 90, 180);
  quad(300, 285, 325, 295, 300, 320, 275, 295);
  triangle(265, 315, 335, 315, 300, 400);

  // 목
  fill(244, 214, 188);
  rect(265, 205, 70, 50, 10);
  triangle(265, 245, 335, 245, 300, 285);

  // 귀
  ellipse(220, 165, 25, 40);
  ellipse(380, 165, 25, 40);

  // 얼굴
  ellipse(300, 155, 170, 185);

  // 눈
  fill(255);
  ellipse(260, 150, 40, 25);
  ellipse(340, 150, 40, 25);

  // 검은자
  fill(0);
  ellipse(260, 150, 20, 20);
  ellipse(340, 150, 20, 20);

  // 눈 하이라이트
  fill(255);
  ellipse(255, 145, 4, 4);
  ellipse(335, 145, 4, 4);

  // 눈썹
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

  // 코
  stroke(210, 170, 150);
  strokeWeight(4);
  line(300, 165, 300, 190);

  noFill();
  stroke(190, 150, 130);
  strokeWeight(3);
  arc(300, 192, 18, 10, 0, PI);

  // 입술
  noFill();
  stroke(150, 0, 0);
  strokeWeight(2);
  arc(300, 210, 60, 10, 0, PI);

  // 머리카락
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

  noStroke();
}