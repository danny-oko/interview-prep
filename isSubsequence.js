// find abc from ahbgdc
// three pointer => 1,2,3 subsequence of s
// if we find 1 (a) from t(ahbgdc) then we look for b from t. if it does not found from t return false.
//  keep going until we find final value that matches with incoming subsequence of string.

// 1. s = ['a', 'b', 'c']; find length return it as 'n'
// 2. loop through t n times.
// 3. if s's ith el = t's ith el increment the pointer location
// 4. if the array got fully looped, and still haven't found the sequence of strings, return fasle
const s = "abc";
const t = "ahbgdc";

const isSubsequence = function (s, t) {
  let res = "";
  let i = 0;
  let j = 0;

  while (i < s.length && j < t.length) {
    if (s[i] === t[j]) {
      i++;
    }
    j++;
  }
  return i === s.length;
};

console.log(isSubsequence(s, t));
