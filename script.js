let btn1 = document.querySelector("#btn1");

btn1.onclick = (e) => {
    console.log(e);
    console.log(e.type);
    console.log(e.target);
    console.log(e.clientX, e.clientY);


}

// div.onmouseover = (e) => {
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX, e.clientY);
//     console.log("Hover the mouse on div");
// }

// Event Listeners
let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    console.log("button was clicked - handler1")
});

btn.addEventListener("click", () => {
    console.log("button was clicked - handler2")
});

btn.addEventListener("click", () => {
    console.log("button was clicked - handler3")
});

const handler4 = () => {
    console.log("button was clicked - handler4")
};

btn.addEventListener("click", handler4);

btn.removeEventListener("click", () => {
    console.log("button was clicked - handler4")
});

btn.removeEventListener("click", handler4);