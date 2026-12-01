function myFunction1() {
  document.body.style.fontFamily = "Arial";

  document.getElementById("nickname").textContent = "Will";
  document.getElementById("favorites").textContent = "Trying new restaurants";
  document.getElementById("hometown").textContent = "Reading, Massachusetts";

  // only add the picture if it isnt on the page yet
  if (document.querySelector("img") === null) {
    const lineBreak = document.createElement("br");
    document.body.append(lineBreak);

    const picture = document.createElement("img");
    picture.src = "me.png";
    picture.alt = "Picture of me";
    picture.style.width = "150px";
    document.body.append(picture);
  }
}
