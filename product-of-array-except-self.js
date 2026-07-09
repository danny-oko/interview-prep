const nums = [1, 2, 3, 4];

var productExceptSelf = function (nums) {
  const n = nums.length;
  let res = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }

  console.log("first loop ends:", res);

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }

  return res;
};

console.log(productExceptSelf(nums));
// productExceptSelf(nums);
