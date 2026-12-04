let time = 3
while (time >= 1) {

let pass1 = prompt("Enter password:")
let pass2 = prompt("Re-enter Password:")

if(pass1 == pass2)
{
    alert("Matched")
    break
}
else{
    alert("Not Matched,you have "+(time-1)+"times left!")
}
time--
}
if(time == 0)
{
    document.write("Try again latter!")
}
else{
    document.write("WELCOME USER!")
}