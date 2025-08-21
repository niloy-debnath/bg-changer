const colors = [
  "#FF5733", // vibrant orange-red
  "#E74C3C", // strong red
  "#C0392B", // dark red
  "#F39C12", // orange
  "#D35400", // deep orange
  "#F1C40F", // golden yellow
  "#F7DC6F", // soft yellow
  "#2ECC71", // emerald green
  "#27AE60", // deep green
  "#1ABC9C", // teal
  "#16A085", // dark teal
  "#00C853", // bright green
  "#3498DB", // sky blue
  "#2980B9", // royal blue
  "#3357FF", // vivid blue
  "#1E90FF", // dodger blue
  "#9B59B6", // purple
  "#8E44AD", // deep purple
  "#A569BD", // soft purple
  "#FF69B4", // hot pink
  "#E91E63", // strong pink
  "#F8BBD0", // pastel pink
  "#7F8C8D", // gray
  "#95A5A6", // light gray
  "#BDC3C7", // silver
  "#34495E", // dark slate
  "#2C3E50", // midnight blue
  "#A0522D", // sienna brown
  "#D2691E", // chocolate
  "#CD853F", // peru
  "#F5DEB3", // wheat
  "#000000", // black
  "#333333", // dark gray
  "#666666", // medium gray
  "#FFFFFF", // white
];

const buttonClick = document.getElementById("btn-click-me");
const backgroundColorText = document.getElementById("color-code");
let index = 0;
const clicked = buttonClick.addEventListener("click", function () {
  let colorCode = colors[index];
  document.body.style.backgroundColor = colorCode;
  backgroundColorText.innerText = "Backgroud Color Code : " + colorCode;
  index++;
  if (index >= colors.length) {
    index = 0;
  }
});

// const colors = [
//   "#FF5733", // vibrant orange-red
//   "#33FF57", // bright green
//   "#3357FF", // vivid blue
//   "#F1C40F", // golden yellow
//   "#9B59B6", // purple
//   "#1ABC9C", // teal
//   "#E74C3C", // red
//   "#2ECC71", // emerald green
//   "#3498DB", // sky blue
//   "#F39C12", // orange
//   "#7F8C8D", // gray
//   "#34495E", // dark slate
// ];

// const buttonClick = document.getElementById("btn-click-me");
// const colorText = document.getElementById("color-code");

// let index = 0; // keep track of current color

// buttonClick.addEventListener("click", function () {
//   const currentColor = colors[index];

//   document.body.style.backgroundColor = currentColor;
//   colorText.innerText = "Current Color: " + currentColor;

//   index++; // move to next color
//   if (index >= colors.length) {
//     index = 0; // reset to start when end is reached
//   }
// });
