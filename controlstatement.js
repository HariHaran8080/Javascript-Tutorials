// function Reverse_a_Number(n)
// {
//     n=n+"";

//     return n.split("").reverse().join("");
// }
// console.log(Reverse_a_Number(9710323850));
// let s=`more hard work need`;
// const ans=s.split("").reverse().join("");
// console.log(ans);
// Define a function named isPalindrome that takes a string parameter (str)
function isPalindrome(str) {
  // Get the length of the string and store it in the constant variable len
  const len = str.length;

  // Iterate through the first half of the string
  for (let i = 0; i < len / 2; i++) {
    // Check if the character at position i is not equal to its corresponding character from the end
    if (str[i] !== str[len - 1 - i]) {
      // If not equal, return false as it is not a palindrome
      return `not a palindrome`;
    }
  }

  // If the loop completes without returning false, the string is a palindrome, so return true
  return `is a palindrome`;
}
// Declare constant variables str1, str2, and str3 with different string values
const str1 = 'madam';
const str2 = 'nursesrun';
const str3 = 'fox';

// Call the isPalindrome function for each string and log the result to the console
console.log(isPalindrome(str1)); 
console.log(isPalindrome(str2)); 
console.log(isPalindrome(str3)); 
