// Map buttons to sounds
const sounds = {
  tom1: "drums/tom1.m4a",
  tom2: "drums/tom2.m4a",
  tom3: "drums/tom3.m4a",
  bass: "drums/bass.m4a",
  snare: "drums/snare.m4a",
  hihat: "drums/hi-hat.m4a",
  crash: "drums/crash.m4a",
  ride: "drums/ride.m4a"
};

// Play sound when button is clicked
document.querySelectorAll(".drum-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const sound = new Audio(sounds[btn.id]);
    sound.play();
  });
});

// Keyboard control
document.addEventListener("keydown", (e) => {
  const keyMap = {
    u: "tom1",
    i: "tom2",
    o: "tom3",
    s: "snare",
    a: "hihat",
    k: "crash",
    l: "ride",
    " ": "bass" // Spacebar for bass
  };
  const key = e.key.toLowerCase();
  const drum = keyMap[key];
  if (drum && sounds[drum]) {
    const sound = new Audio(sounds[drum]);
    sound.play();
    const btn = document.getElementById(drum);
    if (btn) {
      btn.classList.add("active");
      setTimeout(() => btn.classList.remove("active"), 150);
    }
  }
});
