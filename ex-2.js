//Exercise 2
let lightBulbStatus = "Broken";

// Start coding here.
function lightBulb(bulbStatus) {
  if (bulbStatus === "On") {
    console.log("Light bulb is On.");
  } else if (bulbStatus === "Off") {
    console.log("Light bulb is Off.");
  } else if (bulbStatus === "Broken") {
    console.log("light bulb is Broken");
  } else {
    console.log("Please choose the correct input (On/Off/Broken)");
  }
}

let result = lightBulb(lightBulbStatus);
