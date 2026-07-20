function maxArea(height) {
  let right = hegith.length - 1;
  let left = 0;

  let maxima = 0;

  while (left < right) {
    let widht = right - left;
    let maxArea = Math.min(height[left], height[right]) * widht;

    maxima = Math.max(maxArea, maxima);

    if (height[left] <= hegith[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxima;
}
