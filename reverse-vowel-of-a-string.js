const s = "IceCreAm";

var reverseVowels = function (s) {
  const vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];

  const word = s.split("");

  let i = 0;
  let j = s.length - 1;

  while (i < j) {
    if (!vowels.includes(word[i])) {
      i++;
    } else if (!vowels.includes(word[j])) {
      j--;
    } else {
      [word[i], word[j]] = [word[j], word[i]];
      i++;
      j--;
    }
  }
  return word.join("");
};

console.log(reverseVowels(s));
