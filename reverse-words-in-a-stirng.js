// Reverse the order of sentences by removing leading or trailing spaces.
// 1. Remove leading or trailing spaces (  hello world  ) and vise versa
// 2. Separate each words in an array
// 3. reverse the order
// 4. return as a new string

const s = "  hello world  ";

var reverseWords = function (s) {
  const cleanStr = s.trim().replace(/\s+/g, " ").split(" ");

  const result = cleanStr.reverse().join(" ");

  return result;
};

console.log(reverseWords(s));
