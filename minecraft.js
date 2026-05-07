function setup() {
  createCanvas(1000, 400);
}

function draw() {
  background("skyblue");
  noStroke();

  // Sun
  fill("yellow");
  square(80, 40, 60);

  // Clouds
  fill(255, 255, 255, 200);
  rect(100, 50, 150, 40); // Left cloud
  rect(width / 2 - 50, 80, 200, 50); // Middle cloud
  rect(800, 40, 100, 30); // Right cloud

  // Ground

  fill("#477A1E");
  square(width / 300, height - 100, 1000, 10);

  // Trunk
  fill("#A7855C");
  rect(width / 2, height - 200, 50, 100);

  // Leaves
  fill("#48B518");
  rect(width / 2, height - 300, 120, 100); // Right
  rect(width / 2.3, height - 300, 120, 100); // Left
  rect(width / 2 - 35, height - 380, 120, 80); // Upper
}
