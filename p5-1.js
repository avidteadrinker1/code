///<reference path="lib/p5.global.d.ts" />
class Circle {
  size = random(25, 75);
  x = random(width - this.size);
  y = random(height - this.size);
  vx = random(-5, 5);
  vy = random(-5, 5);
  color = [random(255), random(255), random(255)];

  draw() {
    fill(this.color);
    this.x += this.vx;
    this.y += this.vy;

    circle(this.x, this.y, this.size);

    let radius = this.size / 2;
    if (this.x - radius < 0) {
      this.vx = abs(this.vx);
    } else if (this.x + radius > width) {
      this.vx = -abs(this.vx);
    }
    if (this.y - radius < 0) {
      this.vy = abs(this.vy);
    } else if (this.y + radius > height) {
      this.vy = -abs(this.vy);
    }
  }
}

let shapees = [];

var setup = function () {
  createCanvas(800, 600);
  for (let i = 0; i < array.length; i++) {
    shapes.pudsh(new Circle());
  }
  shapes.push = new Circle();
};
var draw = function () {
  background(100);
  shape1.draw();
  for (shape of shapes) {
    shape.draw();
  }
  // fill("red");
  // circle((shape.x += random(-4, 4)), (shape.y += random(-4, 4)));
};
