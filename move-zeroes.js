const nums = [0, 0, 1, 2, 3, 4, 5];
var moveZeroes = function (nums) {
  let write = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      let temp = nums[write];
      nums[write] = nums[i];
      nums[i] = temp;

      write++;
    }
  }
  return write;
};

console.log(moveZeroes(nums));
