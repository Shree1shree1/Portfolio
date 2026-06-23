const roles = [
    "AI Engineer",
    "Data Scientist",
    "Generative AI Developer",
    "Agentic AI Developer",
    "Computer Vision Engineer"
];

let i = 0;
let j = 0;
let deleting = false;

const typing = document.getElementById("typing");

function animateTyping(){

    const currentRole = roles[i];

    typing.textContent =
        currentRole.substring(0,j);

    if(!deleting){

        j++;

        if(j > currentRole.length){

            deleting = true;

            setTimeout(animateTyping,1000);

            return;
        }

    }
    else{

        j--;

        if(j === 0){

            deleting = false;

            i = (i + 1) % roles.length;
        }
    }

    setTimeout(animateTyping,100);
}

animateTyping();