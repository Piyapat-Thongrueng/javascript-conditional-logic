//Exercise 1
let lightBulbStatus = "On";

// Start coding here.

function lightBulb(bulbStatus) {
  if (bulbStatus === "On") {
    console.log("Light bulb is On.");
  } else if (bulbStatus === "Off") {
    console.log("Light bulb is Off.");
  } else {
    console.log("Invalid light Bulb status, please try again!");
  }
}

let result = lightBulb(lightBulbStatus);
