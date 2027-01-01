const $ = (id) => document.getElementById(id);

async function ask() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
    $("title").textContent = "The microphone is on";
    $("message").textContent = "Click the extension icon in your toolbar, then the microphone, and say a word. You can close this tab.";
    $("ask").hidden = true;
  } catch (error) {
    if (error.name === "NotFoundError") {
      $("title").textContent = "No microphone found";
      $("message").textContent = "Connect a microphone and try again. You can still type words in the extension.";
    } else {
      $("title").textContent = "The microphone is blocked";
      $("message").textContent = "Click the icon at the left of the address bar, set Microphone to “Allow”, then try again. If it is still blocked, check that Windows or macOS lets this browser use the microphone.";
    }
    $("ask").textContent = "Try again";
  }
}

$("ask").addEventListener("click", ask);
ask();
