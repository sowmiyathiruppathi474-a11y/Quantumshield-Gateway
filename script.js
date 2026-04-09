async function sendRequest() {
    const logsDiv = document.getElementById("logs");
    logsDiv.innerHTML = "Loading...\n";

    const res = await fetch("http://localhost:5000/api/request");
    const data = await res.json();

    logsDiv.innerHTML = "";

    data.logs.forEach(log => {
        const p = document.createElement("p");
        p.innerText = "👉 " + log;
        logsDiv.appendChild(p);
    });
}