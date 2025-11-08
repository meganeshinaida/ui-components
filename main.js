const elements = document.getElementsByClassName("item");
console.log(elements);

elements[1].style.flex = "2";
for (let i = 0; i < elements.length - 1; i++) {
  console.log(elements[i]);
  addEventListener("mouseover", () => {
    if (elements[i].matches(":hover")) {
      console.log("hovered");
      elements[i].style.flex = "2";
    } else {
      elements[i].style.flex = "1";
    }
  });
}
