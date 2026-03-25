const pics = document.getElementById("pics");
const favorites = document.getElementById("favorites");
const actions = document.getElementById("actions");


const images = document.querySelectorAll("#pics img");


let count = 0;

images.forEach((img, index) => {

    img.title = img.alt;

    img.addEventListener("click", function () {

        favorites.appendChild(img);

 
        img.style.border = "3px solid green";

        count++;

        const li = document.createElement("li");
        li.innerText = "Moved " + img.src + " to favorites";
        actions.appendChild(li);

        alert("Image " + (index + 1) + " selected as favorite number " + count);

        if (count === images.length) {
            alert("All images have been selected!");
        }
    });

    img.addEventListener("dblclick", function () {

        pics.appendChild(img);

        img.style.border = "none";

        count--;

        const li = document.createElement("li");
        li.innerText = "Reverted " + img.src + " back to the main list";
        actions.appendChild(li);
    });
});