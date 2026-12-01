let num = 0;
let count = document.getElementById("count")
let inc = document.getElementById("inc")
inc.addEventListener("click", incFunc)

function incFunc(){
    num = num + 1;
    count.innerHTML= `${num}`;
}

let dec = document.getElementById("dec")
dec.addEventListener("click", decFunc)
function decFunc(){
    if (num == 0){
        alert("Count is already 0")
    } else {
        num = num - 1;
        count.innerHTML = `${num}`;
    }
}

let reset = document.getElementById("reset")
reset.addEventListener("click", resetFunc)
function resetFunc(){
    num = 0;
    count.innerHTML = `${num}`;
}
