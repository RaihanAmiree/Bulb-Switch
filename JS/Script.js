const bulb = document.getElementById("bulb");
const button = document.getElementById("switch");

let isOn = false;

button.addEventListener("click", function(){
    if (isOn) {
  bulb.src = "./images/bulb-off.png";
  button.src = "./images/switch-off.png";
  document.body.style.backgroundImage = "url('./images/room-wall dark.jpg')";     
  isOn = false;
} else {
  bulb.src = "./images/bulb-on.png";
  button.src = "./images/switch-on.png";
  document.body.style.backgroundImage = "url('./images/room-wall lit.jpg')";
  isOn = true;
}
})
