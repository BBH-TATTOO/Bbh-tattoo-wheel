let rotation = 0;

function spin() {
  
  rotation += 1440 + Math.random() * 500;
  
  document.getElementById("wheel")
    .style.transform =
    "rotate(" + rotation + "deg)";
  
}