// Lấy tất cả các nút
const buttons = document.querySelectorAll(".drum");

// Khi click nút
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.id;
    makeSound(key);
    buttonAnimation(key);
  });
});

// Khi bấm phím
document.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  makeSound(k);
  buttonAnimation(k);
});

// Phát âm thanh
function makeSound(key) {
  let soundUrl = "";

  switch (key) {
    case "w":
      // Tom 1
      soundUrl = "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg";
      break;
    case "a":
      // Tom 2
      soundUrl = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
      break;
    case "s":
      // Snare (Google)
      soundUrl = "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg";
      break;
    case "d":
      // Crash cymbal (Google)
      soundUrl = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
      break;
    case "j":
      // Kick bass
      soundUrl = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
      break;
    case "k":
      // Hi-hat
      soundUrl = "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg";
      break;
    case "l":
      // Clap
      soundUrl = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
      break;
    default:
      return; // Không phát nếu phím không hợp lệ
  }

  // Tạo audio và phát
  const audio = new Audio(soundUrl);
  audio.play().catch((err) =>
    console.warn("Không phát được âm thanh:", err)
  );
}

// Hiệu ứng khi nhấn nút
function buttonAnimation(currentKey) {
  const activeButton = document.getElementById(currentKey);
  if (!activeButton) return;

  activeButton.classList.add("pressed");
  setTimeout(() => activeButton.classList.remove("pressed"), 120);
}
