let json_input = document.querySelector(".json-input");
let answer = document.querySelector(".answer");
let button = document.querySelector(".btn");

button.addEventListener("click", function () {
    const data = json_input.value.trim();

    if (!data) {
        answer.innerHTML = "<span style='color:red;'>Please enter a valid JSON object.</span>";
        return;
    }

    try {
        const new_data = check_data(data);
        answer.innerHTML = new_data;
    } catch (e) {
        answer.innerHTML = "<span style='color:red;'>Invalid JSON format. Please fix and try again.</span>";
    }
});

function check_data(data) {
    const parsedData = JSON.parse(data);
    let output = "";

    for (let key in parsedData) {
        const value = parsedData[key];

        if (Array.isArray(value)) {
            if (value.every(item => typeof item === "string")) {
                output += `<strong>Key:</strong> ${key}, <strong>Type:</strong> Array of Strings<br>`;
            } else if (value.every(item => typeof item === "number")) {
                output += `<strong>Key:</strong> ${key}, <strong>Type:</strong> Array of Numbers<br>`;
            } else {
                output += `<strong>Key:</strong> ${key}, <strong>Type:</strong> Mixed Array<br>`;
            }
        } else {
            const type = typeof value;
            output += `<strong>Key:</strong> ${key}, <strong>Type:</strong> ${type.charAt(0).toUpperCase() + type.slice(1)}<br>`;
        }
    }

    return output;
}
