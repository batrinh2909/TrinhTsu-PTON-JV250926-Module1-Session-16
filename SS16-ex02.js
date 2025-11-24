//
function minOfArray(array) {
  if (!Array.isArray(array)) {
    console.error("Dữ liệu không hợp lệ");
    return null;
  }
  if (array.length === 0) {
    console.warn("Mảng không có phần tử");
    return null;
  }

  let min = Infinity;
  for (let i = 0; i < array.length; i++) {
    if (min > array[i]) {
      min = array[i];
    }
  }
  return min;
}

const arr1 = [3, 5, 1, 8, -3, 7, 8];
let min1 = minOfArray(arr1);
console.log(`min của mảng arr1 là: ${min1}`);

const arr2 = [7, 12, 6, 9, 20, 56, 89];
let min2 = minOfArray(arr2);
console.log(`min của mảng arr2 là: ${min2}`);

const arr3 = [];
let min3 = minOfArray(arr3);
if (min3 !== null) {
  console.log(`min của mảng arr3 là: ${min3}`);
} else {
  console.log("arr3: Không tìm thấy giá trị nhỏ nhất vì mảng rỗng.");
}

const arr4 = [0, 0, 0, 0, 0, 0];
let min4 = minOfArray(arr4);
console.log(`min của mảng arr4 là: ${min4}`);
