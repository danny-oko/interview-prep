function mergeAlternately(word1: string, word2: string) {
  let res = "";
  const n = word1.length;
  const m = word2.length;
  const maxLen = Math.max(n, m);

  for (let i = 0; i < maxLen; i++) {
    if (i < n) {
      res += word1[i];
    }
    if (i < m) {
      res += word2[i];
    }
  }
}
console.log(mergeAlternately("aaa", "iii"));
