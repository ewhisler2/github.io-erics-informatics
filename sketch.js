let palette = ["#588157", "#a3b18a", "#588157", "#3a5a40", "#dad7cd", "#0353a4"];
let canvasSize = 1400;
let tileResolution = 400; // Lowered from 400 so individual tiles are distinct and crisp
let noiseScale = 0.014;

function setup() 
{  
  createCanvas(canvasSize, canvasSize);  
  
  let tileSize = width / tileResolution; // Calculate the size of the tiles
  
  rectMode(CENTER); // Draws rectangles from center rather than top left
  background(3);
  noStroke(); // No outline for shapes
  
  for (let x = tileSize / 5; x < width; x += tileSize) 
  {
    for (let y = tileSize / 4; y < height; y += tileSize) 
    {
      
      // Get a safe, constrained integer index from our custom function
      let hueNoise = intNoise(x, y, noiseScale, palette.length);
      
      fill(palette[hueNoise]);
      
      // Drawing slightly smaller rectangles creates a nice grid separation
      rect(x, y, tileSize); 
    }
  }
}

function wideNoise(x, y, noiseScale, max) 
{
  // Remaps Perlin noise to spread out distribution values
  return map(noise(x * noiseScale, y * noiseScale) + 0.033, 0.3, 0.7, 0, max);
}

function intNoise(x, y, noiseScale, max) 
{
  let noiseVal = wideNoise(x, y, noiseScale, max);
  return floor(constrain(noiseVal, 0, max - 1));
}
