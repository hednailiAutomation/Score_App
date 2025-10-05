let inputText = document.getElementById("js-input");
const result = document.getElementById("js-result");
const mand_msg = document.getElementById("js-mand-msg");
const message = document.getElementById("js-para");

function CalculateResult() {
  let value = inputText.value.trim();

  // inputText.classList.remove("success", "error");
  // message.classList.remove("pass", "redmp-pass", "fail");

  if (isNaN(value)) {
    mand_msg.innerHTML = "❌ Invalid input! please enter a numeric value";
    inputText.classList.add("error");
    message.classList.remove("pass", "redmp-pass", "fail");
    return;
  }

  switch (true) {
    case value >= 10 && value <= 12:
      document.body.style.backgroundImage = "URL('images/2.avif')";
      document.body.style.backgroundImage.replace();
      document.body.style.backgroundPositionY = "800px";
      document.body.style.backgroundPositionX = "-20px";
      mand_msg.innerHTML = "";
      message.innerHTML = `Your score is  ${value} ✅ You are Admitted with standard pass`;
      message.classList.add("pass");

      break;
    case value > 12 && value <= 14:
      document.body.style.backgroundImage = "URL('images/2.avif')";
      document.body.style.backgroundImage.replace();
      document.body.style.backgroundPositionY = "800px";
      document.body.style.backgroundPositionX = "-20px";
      mand_msg.innerHTML = "";
      message.innerHTML = `Your score is  ${value} 🎓 You are Admitted with honours`;
      message.classList.add("pass");
      break;
    case value > 14 && value <= 16:
      message.innerHTML = `Your score is  ${value}  🏅 You are Admitted with high honours`;
      message.classList.add("pass");
      document.body.style.backgroundImage = "URL('images/2.avif')";
      document.body.style.backgroundImage.replace();
      document.body.style.backgroundPositionY = "800px";
      document.body.style.backgroundPositionX = "-20px";
      mand_msg.innerHTML = "";
      break;
    case value > 16 && value <= 20:
      message.innerHTML = `Your score is  ${value}  🥇 You are Admitted with highest honour`;
      message.classList.add("pass");
      document.body.style.backgroundImage = "URL('images/2.avif')";
      document.body.style.backgroundImage.replace();
      document.body.style.backgroundPositionY = "800px";
      document.body.style.backgroundPositionX = "-20px";
      mand_msg.innerHTML = "";

      break;
    case value < 10 && value >= 9:
      message.innerHTML = `Your score is  ${value} You are Admitted with redemption`;
      message.classList.add("redmp-pass");
      document.body.style.backgroundImage = "URL('images/2.avif')";
      document.body.style.backgroundImage.replace();
      document.body.style.backgroundPositionY = "800px";
      document.body.style.backgroundPositionX = "-20px";
      mand_msg.innerHTML = "";
      break;
    case value > 0 && value < 9:
      message.innerHTML = `Your score is ${value} You are not Admitted!`;
      message.classList.add("fail");
      document.body.style.backgroundImage = "URL('images/9.jpg')";
      document.body.style.backgroundImage.replace();
      document.body.style.backgroundPositionY = "120px";
      document.body.style.backgroundPositionX = "-20px";
      mand_msg.innerHTML = "";
      break;

    default:
      mand_msg.innerHTML = "🚫 Wrong value! please enter a valid score";
      inputText.classList.add("error");
      message.classList.remove("pass", "redmp-pass", "fail");
      break;
  }
}

inputText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    if (inputText.value !== "") {
      event.preventDefault();
      console.log("Calculate triggered");
      CalculateResult();
      return;
    } else if (inputText.value !== "" && message.innerHTML !== "") {
      console.log("RESET triggered");
      document.body.style.backgroundImage = "URL('images/13.webp')";
      document.body.style.backgroundPositionY = "-350px";
      document.body.style.backgroundPositionX = "300px";
      message.classList.remove("pass", "redmp-pass", "fail");
      return;
    } else if (inputText.value == "") {
      console.log("MANDATORY triggered");
      mand_msg.innerHTML = "⚠️ *this is a mandatory field!";
      inputText.classList.add("error");
      return;
    }
  }
});

inputText.addEventListener("click", () => {
  if (inputText.value !== "" && message.innerHTML !== "") {
    document.body.style.backgroundImage = "URL('images/13.webp')";
    document.body.style.backgroundPositionY = "-350px";
    document.body.style.backgroundPositionX = "300px";
    message.classList.remove("pass", "redmp-pass", "fail");
    message.innerHTML = "";
    mand_msg.innerHTML = "";
    return;
  } else if (mand_msg.innerHTML !== "") {
    mand_msg.innerHTML = "";
    inputText.classList.remove("error");
    return;
  }
});

inputText;
addEventListener("dblclick", (event) => {
  if (event.key === "dblclick") {
    document.body.style.backgroundImage = "URL('images/13.webp')";
    document.body.style.backgroundPositionY = "-350px";
    document.body.style.backgroundPositionX = "300px";
    message.classList.remove("pass", "redmp-pass", "fail");
    message.innerHTML = "";
    mand_msg.innerHTML = "";
    return;
  }
});

inputText.addEventListener("change", function () {
  if (message.innerHTML !== "") {
    inputText.classList.remove("error");
    document.body.style.backgroundImage = "URL('images/13.webp')";
    document.body.style.backgroundPositionY = "-350px";
    document.body.style.backgroundPositionX = "300px";
    message.classList.remove("pass", "redmp-pass", "fail");
    message.innerHTML = "";
    mand_msg.innerHTML = "";
    return;
  }
});

result.addEventListener("click", CalculateResult);
