var palList = []; // Initialize an empty array to store palindromes
var stringOrig = ""; // Variable to hold the original user input

function pChecker() 
{
    
    stringOrig = document.getElementById("inputText").value; // Get user input
    string1 = stringOrig.toLowerCase().replace(/[\s\p{P}]+/gu, ""); // change string to lowercase and remove spaces and punctuation
    var splitString = string1.split(""); // split string into array of characters
    
    var reverseString = splitString.reverse(); // reverse the array of characters
    var joinString = reverseString.join(""); // join the reversed array back into a string

    if(string1==joinString) // check if the original string is the same as the reversed string
    {
        document.getElementById("result").innerHTML=stringOrig + " is a palindrome."; // display result
        document.getElementById("saveButton").disabled = false; // enable save button
    }
    else
    {
        document.getElementById("result").innerHTML=stringOrig + " is NOT a palindrome."; // display result
       // document.getElementById("saveButton").disabled = true; // disable save button
    }
}
function savePalindrome()
{
    palList.push(stringOrig); // add the original string to the palindrome list
    document.getElementById("saveButton").disabled = true; // disable save button after saving
    document.getElementById("result").innerHTML=stringOrig + " has been saved to the palindrome list."; // display message
    document.getElementById("viewButton").disabled = false; // enable view button)
}
function viewPalindromes()
{
    if(palList.length === 0) // check if the palindrome list is empty
    {
        document.getElementById("savedPalindromes").innerHTML="No palindromes saved."; // display message
    }
    else
    {
        document.getElementById("savedPalindromes").innerHTML=palList.join("<br>"); // display all palindromes
        document.getElementById("viewButton").disabled = true; // disable save button
    }
}