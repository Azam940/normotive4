let arr1 = ["Jasmina", "Muhammadior", "Bek", "Yusufxon", "Asad", "John"];
let result1 = arr1.reduce((acc, val) => {
  if (val.length > 5) acc.push(val);
  return acc;
}, []);
console.log("result1 =", result1); 









let arr2 = [16, 20, 8, 2, 12, 27, 9, 13];
let result2 = arr2.reduce((acc, val) => {
  acc.max = Math.max(acc.max, val);
  acc.min = Math.min(acc.min, val);
  return acc;
}, { max: -Infinity, min: Infinity });
result2 = result2.max - result2.min;
console.log("result2 =", result2); 









let arr3 = ["seVinCh", "IbrohiM", "miRKomil", "JURABEK", "abdulaziz"];
let result3 = arr3.reduce((acc, val) => {
  let formatted = val.charAt(0).toUpperCase() + val.slice(1).toLowerCase();
  acc.push(formatted);
  return acc;
}, []).sort();
console.log("result3 =", result3); 








let arr4 = [16, 20, 8, 2, 12, 27, 9, 13];
let last4 = arr4[arr4.length - 1];
let result4 = arr4.reduce((acc, val) => {
  if (acc === null && val < last4) return val;
  return acc;
}, null) ?? 0;
console.log("result4 =", result4); 






let arr5 = [1, 2, 2, 3, 4, 4, 5];
let result5 = arr5.reduce((acc, val, _, array) => {
  if (array.indexOf(val) === array.lastIndexOf(val)) acc.push(val);
  return acc;
}, []);
console.log("result5 =", result5); 
