let expected = document.getElementById("expected");
let actual = document.getElementById("actual");
let compare = document.getElementById("compare-btn");
let clear = document.getElementById("clear-btn");
let result = document.getElementById("result");

compare.addEventListener("click", function(){

    result.innerHTML = "";

    if (expected.value.trim() === "" && actual.value.trim() === "") {
        alert("Please enter something in both fields");
        return;
    }

    else if (expected.value.trim() === "") {
        alert("Please enter something on Expected output field");
        return;
    }

    else if (actual.value.trim() === "") {
        alert("Please enter something on Actual output field");
        return;
    }

    let expectedLn = expected.value.split("\n");
    let actualLn = actual.value.split("\n");

    let hasDifferences = false;

    if (expectedLn.length !== actualLn.length) {
        let li = document.createElement("li");
        li.textContent = `Lengths differ: ${expectedLn.length} vs ${actualLn.length}`;
        result.appendChild(li);
        hasDifferences = true;
    }

    let max = Math.max(expectedLn.length, actualLn.length);

    for (let i = 0; i < max; i++) {

        let expLine = expectedLn[i] || "";
        let actLine = actualLn[i] || "";

        if (expLine !== actLine) {

            let li = document.createElement("li");

            li.innerHTML = `
                Line ${i + 1}:<br>
                &gt; ${expLine}<br>
                &lt; ${actLine}
            `;

            result.appendChild(li);
            hasDifferences = true;
        }
    }

    if (hasDifferences) {
        result.className = "change";

        let msg = document.createElement("li");
        msg.textContent = "Texts are different";
        result.prepend(msg);
    }
    else {
        result.className = "nochange";

        let li = document.createElement("li");
        li.textContent = "No differences found";
        result.appendChild(li);
    }
});