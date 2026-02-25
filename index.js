let hemmeligTall = Math.floor(Math.random() * 101);
let gjetninger = 0;

function sjekkTall() {

    let brukerTall = Number(document.getElementById("tall").value);

    gjetninger++;

    document.getElementById("antall").innerHTML =
    "Antall gjetninger: " + gjetninger;

    if (brukerTall === hemmeligTall) {

        alert("Du vant! Det tok deg " + gjetninger + " forsøk.");

        let fortsett = confirm("Vil du spille igjen?");

        if (fortsett) {
            location.reload();
        } else {
            window.close();
        }

    } else if (brukerTall < hemmeligTall) {

        document.getElementById("melding").innerHTML =
        "For lavt tall";

    } else {

        document.getElementById("melding").innerHTML =
        "For høyt tall";
    }
}

function tilfeldigTall() {

    let tilfeldig = Math.floor(Math.random() * 101);

    document.getElementById("tall").value = tilfeldig;
    document.getElementById("melding").innerHTML = "";
}
