function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(255); // 검정 배경
  
  //격자 사각형
  noStroke(); 
  fill(0);
  rect(50, 0, 50, 400);
  rect(0, 300, 600, 50);
  //사각형 선
  stroke(255)
  strokeWeight(3)
  line(60, 0, 60, 400);
  line(0, 310, 600, 310);
  strokeWeight(2)
  line(72, 0, 72, 400);
  line(0, 322, 600, 322);
  strokeWeight(4)
  line(85, 0, 85, 400);
  line(0, 335, 600, 335);
  //삼각형1~12
  strokeWeight(0)
  fill('#CD0000');
  triangle(600, 0, 100, 0, 100, 100);
  fill('#00CDCD');
  triangle(100, 100, 100, 300, 140, 300);
  fill('#CDCA00');
  triangle(140, 300, 600, 300, 600, 200);
  fill('#0003CD');
  triangle(600, 200, 600, 0, 435, 35); 
  fill('#6CC409');
  triangle(435, 35, 100, 100, 115, 165);
  fill('#FF8C00');
  triangle(115, 165, 140, 300, 295, 265);
  fill('#8A2BE2');
  triangle(295, 265, 600, 200, 545, 145);
  fill('#FF69B4');
  triangle(545, 145, 435, 35, 325, 80);
  fill('#87CEEB');
  triangle(325, 80, 115, 165, 175, 200);
  fill('#F0E68C');
  triangle(175, 200, 295, 265, 375, 225);
  fill('#20B2AA');
  triangle(375, 225, 545, 145, 470, 120);
  fill('#A52A2A');
  triangle(470, 120, 325, 80, 275, 120);
  //동심원
  noFill(0);
  stroke(0);
  strokeWeight(2);
  circle(325,175, 80);
  circle(325,175, 70);
  circle(325,175, 60);
  circle(325,175, 50);
  circle(325,175, 40);
}