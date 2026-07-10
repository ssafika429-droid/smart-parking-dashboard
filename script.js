const channelID = "3424108";
const readAPI = "VMV4PVJL9QG4RELV";

async function updateDashboard() {

    try {

        const url = `https://api.thingspeak.com/channels/${channelID}/feeds/last.json?api_key=${readAPI}`;

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        let slot = [
            parseInt(data.field1),
            parseInt(data.field2),
            parseInt(data.field3),
            parseInt(data.field4)
        ];

        const kosong = parseInt(data.field5);
        const terisi = parseInt(data.field6);

        for (let i = 0; i < 4; i++) {

            const el = document.getElementById("slot" + (i + 1));

            if (slot[i] === 1) {

                el.innerHTML = "🔴 TERISI";
                el.className = "terisi";

            } else {

                el.innerHTML = "🟢 KOSONG";
                el.className = "kosong";

            }

        }

        document.getElementById("kosong").textContent = kosong;
        document.getElementById("terisi").textContent = terisi;

        const occ = (terisi / 4 * 100).toFixed(0);

        document.getElementById("occupancy").textContent = occ + "%";

        const status = document.getElementById("statusParkir");

        if (kosong === 0) {

            status.innerHTML = "🚫 PARKIR PENUH";
            status.style.color = "red";

        } else {

            status.innerHTML = "✅ SLOT TERSEDIA";
            status.style.color = "green";

        }

    } catch (err) {

        console.error(err);

    }

}

updateDashboard();

setInterval(updateDashboard, 20000);