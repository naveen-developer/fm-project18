const slider = document.getElementById("length");
const sliderValue = document.querySelector(".length-value");

slider.value = 0;

function updateSlider() {
    const percentage = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;

    slider.style.background = `linear-gradient(to right,
    #a4ffaf 0%,
    #a4ffaf ${percentage}%,
    #0f0f1a ${percentage}%,
    #0f0f1a 100%
    )`

    sliderValue.innerText = slider.value;

}
updateSlider();
slider.addEventListener('input', () => {
    updateSlider();
    checkboxEventHandler();
});

// below is the main logic

const uppercase = document.getElementById("upercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generatedPassword = document.getElementById("generated-password");

const LevelText = document.querySelector('.level-text')

const copyBtn = document.querySelector('.copy-btn');
const copyText = document.querySelector('.copy-text');
copyText.innerText = "";




const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";
const allCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`";



function randomText(length, character) {
    let result = "";
    for (let i = 0; i < length; i++) {
        //result += allCharacters[Math.floor(Math.random() * allCharacters.length)]
        result += character[Math.floor(Math.random() * character.length)]
    }
    return result;
}

//randomText(10);


const checkboxEventHandler = () => {
    let Characters = ""
    let levelCount = 0;
    if (uppercase.checked) {
        Characters += UPPERCASE;
        levelCount++;
    }
    if (lowercase.checked) {
        Characters += LOWERCASE;
        levelCount++;
    }
    if (numbers.checked) {
        Characters += NUMBERS;
        levelCount++;
    }
    if (symbols.checked) {
        Characters += SYMBOLS;
        levelCount++;
    }

    if (!Characters) {
        Characters = allCharacters;
        levelCount = 4;
    }



    const bars = document.querySelectorAll('.bars .bar');
    let Color = "";
    let strengthLevel = 0;
    if (slider.value < 5) {
        strengthLevel = 1;
    } else if (slider.value < 10) {
        strengthLevel = 2;
    } else if (slider.value < 15) {
        strengthLevel = 3;
    } else {
        strengthLevel = 4;
    }


    bars.forEach((bar) => {
        bar.style.background = Color;
        bar.style.border = '1px solid ' + Color
    });
    if (levelCount === 1) {
        Color = '#A4FFAF';
        LevelText.innerText = "LOW";
    } else if (levelCount === 2 || levelCount === 3) {
        Color = '#f8cd65';
        LevelText.innerText = "MEDIUM";
    } else {
        Color = '#F64A4A';
        LevelText.innerText = "HARD";
    }

    for (let i = 0; i < strengthLevel; i++) {

        bars[i].style.background = Color;
        bars[i].style.border = '1px solid ' + Color;
    }


    generatedPassword.value = randomText(slider.value, Characters);
    generatedPassword.style.color = '#E6E5EA';


}



uppercase.addEventListener('change', checkboxEventHandler);
lowercase.addEventListener('change', checkboxEventHandler);
numbers.addEventListener('change', checkboxEventHandler);
symbols.addEventListener('change', checkboxEventHandler);



// Make sure the button exists before adding event listener


if (copyBtn) {
    copyBtn.addEventListener('click', function () {
        let passwordText = generatedPassword.value;

        navigator.clipboard.writeText(passwordText).then(() => {
            console.log("Password copied successfully");
            copyText.innerText = "COPIED";
            setTimeout(() => {
                copyText.innerText = "";
            }, 2000);
        }).catch(err => {
            console.error("Copy failed:", err);
        });
    });
} else {
    console.error("Copy button not found!");
}








