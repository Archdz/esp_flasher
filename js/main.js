import {connectPort, returnLoader} from "./connectPort.js";
import {flashPort} from "./flashPort.js";
import { setLogElement, log} from './log.js';

//Import data log HTML element
const logEl = document.getElementById('log');
//Set where to log (works globally)
setLogElement(logEl); 

const connectBtn = document.getElementById("connectBtn");
const flashBtn   = document.getElementById("flashBtn");
const helpBtn   = document.getElementById("helpBtn");
const baudrateInput = document.getElementById("baudrateInput");

//Import of HTML elements of file and address inputs (middle box)
const addressInputs = [
document.getElementById('addr1'),
document.getElementById('addr2'),
document.getElementById('addr3'),
document.getElementById('addr4')];
const fileInputs = [
document.getElementById('file1'),
document.getElementById('file2'),
document.getElementById('file3'),
document.getElementById('file4')];

//Connect button function
connectBtn.addEventListener("click", async () => {
    try {
        //Import baudrateInput value selected, change from string to int
        const baudrateInputInt = parseInt(baudrateInput.value,10);
        await connectPort(baudrateInputInt);
    } catch (err) {
        log("Connect failed:", err);
        alert("Connect error: " + (err && err.message ? err.message : err));
    }
});

//Flash button function
flashBtn.addEventListener("click", async () => {
    try {
        //Import loader made with connect button
        const loader = await returnLoader();
        //Import address values (string) from HTML elements, add "0x" to parse them as hex
        const addresses = addressInputs.map(input => "0x" + input.value || "0");
        await flashPort(loader, fileInputs, addresses);
    } catch (err) {
        log("Connect failed:", err);
        alert("Connect error: " + (err && err.message ? err.message : err));
    }
});

