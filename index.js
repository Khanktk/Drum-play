var drumButton = document.querySelectorAll(".drum").length;

for (let i = 0; i < drumButton; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click" , handleClick);

    function handleClick() {

        var buttonInnerHTML = this.innerHTML;
        makesound(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML);
    }

}

//the above section is for mouse and below is for keyboard

document.addEventListener("keypress", function(event) {
    makesound(event.key);
    buttonAnimation(event.key);
});

// this is thw main fuction which is called in th both section to play sound

function makesound(key){
    switch (key) {
            case "w":
                var tom1 = new Audio ('sounds/tom-1.mp3');
                tom1.play();
            case "a":
                var tom1 = new Audio ('sounds/tom-2.mp3');
                tom1.play();
            break;
            case "s":
                var tom1 = new Audio ('sounds/tom-3.mp3');
                tom1.play();
            break;
            case "d":
                var tom1 = new Audio ('sounds/tom-4.mp3');
                tom1.play();
            break;
            case "j":
                var tom1 = new Audio ('sounds/snare.mp3');
                tom1.play();
            break;
            case "k":
                var tom1 = new Audio ('sounds/crash.mp3');
                tom1.play();
            break;
            case "l":
                var tom1 = new Audio ('sounds/kick-bass.mp3');
                tom1.play();
            break;

            default:
    }
}

function buttonAnimation(currenKey) {
    var activeButton = document.querySelector("." + currenKey);
    activeButton.classList.add("pressed");

    setTimeout(function() {
        activeButton.classList.remove("pressed");
    }, 100);
}