const chars = ["a", "a", "b", "b", "c", "c", "c"];

var compress = function (chars) {
  let write = 0;
  let i = 0;

  while (i < chars.length) {
    let char = chars[i];
    let count = 0;

    while (i < chars.length && chars[i] === char) {
      i++;
      count++;
    }

    chars[write] = char;
    write++;

    if (count > 1) {
      let countStr = count.toString();

      for (let j = 0; j < countStr.length; j++) {
        chars[write] = countStr[j];
        write++;
      }
    }
  }

  return write;
};

console.log("New length:", compress(chars));
console.log("Modified array:", chars.slice(0, compress(chars)));
