// tsetseg tarij boloh gazriig n olno. There are 0's and 1 in a given array.
// 0 - empty
// 1 - not empty which means I can not place or plant flowers on this stop
// index (n) - wanna plant flower on this spot. Just find out is it valid spot to plant flowers

const flowerbed = [1, 0, 0, 0, 1];
const n = 1;

var canPlaceFlowers = function (flowerbed, n) {
  let i = 0;

  while (i < flowerbed.length && n !== 0) {
    if (flowerbed[i - 1] !== 1 && flowerbed[i + 1] !== 1) {
      n--;
      i++;
    }
    i++;
  }
  return n === 0;
};

console.log(canPlaceFlowers(flowerbed, n));
