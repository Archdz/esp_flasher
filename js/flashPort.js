import {log} from './log.js';

//Import settings HTML elements
const flashModeInput = document.getElementById("flashModeInput");
const flashFreqInput = document.getElementById("flashFreqInput");
const flashSizeInput = document.getElementById("flashSizeInput");
const eraseAllInput = document.getElementById("eraseAllInput");

//Change file input uint8 to string of chars; necessary to write in ESP board with ESPTOOL-JS
//as flashing uint8 directly is not implemented with 0.5.7
function uint8ArrayToHexString(uint8Array) {
  const dataStr = Array.from(uint8Array).map(b => String.fromCharCode(b)).join('');
  return dataStr;
}

export async function flashPort(loader,fileInputs,addressInputs) {
  log("Flashing initialized.");
  if (!loader) log("ERROR!: 'loader' is not provided");
  if (!fileInputs) log("ERROR!: 'fileInput' is not provided");

  const fileArray = [];
  //Parse "true"/"false" string as bool
  const eraseAllBoolean = eraseAllInput.value === 'true';

  //Repeat for every file provided
  for (let i = 0; i < fileInputs.length; i++) {
    const input = fileInputs[i];
    const addr = addressInputs[i];

    if (!input || !input.files[0]) continue; //Skip empty slots
    var file = input.files[0];
    var buffer = await file.arrayBuffer();
    var data = new Uint8Array(buffer); //Parse raw bin as uint8
    var stringInput = uint8ArrayToHexString(data);

    //parse hex addresses as int
    var address = typeof addr === "string" ? parseInt(addr, 16) : addr;
    log(`Address: ${address}`);

    if (isNaN(address)) throw new Error(`Invalid address for file ${file.name}`);

    fileArray.push({address: address, data: stringInput});

    log(`Prepared ${file.name} at 0x${address.toString(16)}`);
  }
    if (!fileArray.length) throw new Error("No files selected to flash.");

  //ESPTOOL-JS built in settings for ESP flashing
  const flashOptions = {
    fileArray,
    eraseAll: eraseAllBoolean,
    compress: true,
    flashMode: flashModeInput.value,
    flashFreq: flashFreqInput.value,
    flashSize: flashSizeInput.value,
    reportProgress: (fileIndex, written,total) => {
    const pct = total ? Math.round((written / total) * 100) : 0;
    const arraySize = fileArray.length;
    log(`File: ${fileIndex+1}/${arraySize} Progress: ${pct}% (${written}/${total} bytes)`);

    }
};

try {
  const startTime = Date.now();
  await loader.writeFlash(flashOptions);
  const endTime = Date.now();
  log("Flashing Complete.")
  log(`Writing complete in ${(endTime-startTime)/1000} seconds`)
  
} catch (err) {
  log("Flashing failed:", err && err.message ? err.message : err);
  throw err;
}

}