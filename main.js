let btnEl = document.querySelector(".generate");
let serialEl = document.querySelector(".serial");

btnEl.onclick= function () {
    let ch = "1234567890abcdefghigklmnopqrstuvwsyzABCDEFGIGKLMNOPQRSTUVWSYZ";
    let chcount = 10;
    let randomSerial= "";
    for (let i = 0; i < chcount; i ++) {
        randomSerial += ch[Math.floor(Math.random() * ch.length)];
    }
    serialEl.innerHTML = randomSerial;
}