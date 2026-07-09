const nums = [2, 1, 5, 0, 4, 6];

var increasingTriplet = function (nums) {
  const n = nums.length;
  let low = Infinity;
  let mid = Infinity;

  for (let i = 0; i < n; i++) {
    const current = nums[i];

    if (current <= low) {
      low = current;
    } else if (current <= mid) {
      mid = current;
    } else {
      return true;
    }
  }
  return false;
};

console.log(increasingTriplet(nums));
