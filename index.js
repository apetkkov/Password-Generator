let characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let pswdEl1 = document.getElementById("pswd-el1")
let pswdEl2 = document.getElementById("pswd-el2")

function randomPassword(){
    pswdEl1.textContent = ""
    pswdEl2.textContent = ""
    for(let i = 0; i <=14;i++){
       let randomIndex = Math.floor(Math.random() * characters.length)
       let randomIndex2 = Math.floor(Math.random() * characters.length)
       pswdEl1.textContent += characters[randomIndex]
       pswdEl2.textContent += characters[randomIndex2]
    }
}





