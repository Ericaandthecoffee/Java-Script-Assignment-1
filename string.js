function reverseString(st){
let reversed = "";
for (let i = st.length - 1; i>=0; i--){
    reversed += st[i];
}
return reversed;
}
console.log(reverseString('hello'));



function count(){
    let word = "tomorrow";
    return word.length;
}
console.log (count());


function capitalize(){
    let sentence = "today is monday!"
    let words = sentence.split(" ");
    for (let i= 0; i <words.length; i++){
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
   }
    return words.join(" ");
}
console.log(capitalize());
