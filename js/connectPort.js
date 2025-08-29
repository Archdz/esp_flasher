//ESPTOOL-JS Import, essential for anything to work
import {ESPLoader, Transport} from "https://cdn.jsdelivr.net/npm/esptool-js@0.5.7/bundle.js";
import {log} from './log.js';

const flashBtn   = document.getElementById("flashBtn");

let transport = null;
let loader = null;
let port = null;

export async function connectPort(baudrateInput) {
    try {
    //Prompts user to pick COM port
    port = await navigator.serial.requestPort();
    log('Port opened.');
    } catch (err) {
    log('Failed to open port: ' + err.message);
    }

    //Prepared connection information for the ESP
    transport = new Transport(port);
    loader = new ESPLoader({ transport, baudrate: Number(baudrateInput)});
    //Syncs connection with board
    await loader.main();

    //Gets vendor information from chip, not necessary
    const chipInfo = await transport.getInfo();
    log("Connected to chip:", chipInfo);
    log("Connected and initialized!");

    //Turns on flash button
    flashBtn.disabled = false;
}

export async function returnLoader() {
    return loader;
}
  
  