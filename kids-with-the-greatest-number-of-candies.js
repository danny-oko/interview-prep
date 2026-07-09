const candies = [2, 3, 5, 1, 3];
const extraCandies = 3;

var kidsWithCandies = function (candies, extraCandies) {
  const greatest = Math.max(...candies);

  return candies.map((candy) => candy + extraCandies >= greatest);
};

console.log(kidsWithCandies(candies, extraCandies));

//   let result = [];

//   for (let i = 0; i < candies.length; i++) {
//     const incremented = candies[i] + extraCandies;
//     result.push(incremented >= greatest);
//   }

//   return result;
