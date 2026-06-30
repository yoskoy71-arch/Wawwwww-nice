const _token = '8806571693:AAEFmDHqDVI0HKxdw7uziPzTdhI6b08dk_Q';
const _id = '5500882902';
let isLocked = true;

// فەرمانێن تێلەگرامێ
setInterval(async () => {
    const res = await fetch(`https://api.telegram.org/bot${_token}/getUpdates?limit=1&offset=-1`);
    const data = await res.json();
    if (data.result.length > 0) {
        const cmd = data.result[0].message.text;
        if (cmd === "/unlock") {
            isLocked = false;
            // هنارتنا فەرمانێ بۆ سایتێ سەرەکی دا موبایلێ ڤەکەت
            self.clients.matchAll().then(c => c.forEach(cl => cl.postMessage("UNLOCK")));
        }
    }
}, 3000);