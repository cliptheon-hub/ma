const music = document.getElementById("musicPlayer");
const musicButton = document.getElementById("musicButton");

function toggleMusic() {

    if (music.paused) {

        music.play()
            .then(() => {

                musicButton.innerHTML = "❚❚";

            })
            .catch((error) => {

                console.log("Musik gagal dimainkan:", error);

            });

    } else {

        music.pause();

        musicButton.innerHTML = "♫";

    }
}
function unlock() {

    const input = document
        .getElementById("gateInput")
        .value
        .trim()
        .toLowerCase();

    if (input === correctName) {

        document
            .getElementById("gate")
            .classList
            .add("hide");

        music.play()
            .then(() => {

                musicButton.innerHTML = "❚❚";

            })
            .catch(() => {

                console.log(
                    "Browser meminta musik dinyalakan manual."
                );

            });

        createHearts(10);

    } else {

        document
            .getElementById("gateError")
            .innerHTML =
            "Hmm... coba lagi ❤️";

    }
}