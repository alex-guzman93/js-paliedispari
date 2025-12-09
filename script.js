//Palidroma
// Chiedere all’utente di inserire una parola
// Creare una funzione per capire se la parola inserita è palindroma



// analisi essercizio pomerigio con il team
// Function isPalindrome (word) {
//     console.log(word);
//     return false;
// }

// let result = isPalindrome ("ciao");
// console.log(result);
// let userWord = "buongiorno" ;
// result = isPalindrome (userWord);
// console.log( result);



// inizio esercizio

let parola = prompt ("inserisci la parola");
console.log(isPalindrome (parola));

// Funzioni

function isPalindrome (parola) {
    let result = true;
    const fineParola = parola.length -1
    for (let inizioParola = 0; inizioParola < parola.length / 2; inizioParola++) {
        if (parola[inizioParola] !== parola [ fineParola - inizioParola]){
            result = false;
            return result;
        }
         }
         return result ;
}
