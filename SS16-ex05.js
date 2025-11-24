function isPalindrome(str) {
  if (str === null) return false;
  let reversedStr = str.split("").reverse().join("");

  return str === reversedStr;
}

let inputString = prompt(
  "Mời bạn nhập vào một chuỗi bất kỳ để kiểm tra đối xứng:"
);

if (isPalindrome(inputString)) {
  alert(`Chuỗi "${inputString}" LÀ chuỗi đối xứng!`);
} else {
  alert(`Chuỗi "${inputString}" KHÔNG PHẢI là chuỗi đối xứng!`);
}
