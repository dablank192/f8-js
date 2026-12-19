const a = "15";
const b = "4";

console.log(a + b);
/* JS print ra chuỗi "154" vì 2 biến a và b là dạng string,
nên khi in sẽ ra 2 chuỗi được nối lại
*/

const numA = Number(a);
const numB = Number(b);

console.log(`Tổng: ${numA + numB}`);
console.log(`Hiệu: ${numA - numB}`);
console.log(`Tích: ${numA * numB}`);
console.log(`Thương: ${numA / numB}`);
console.log(`Phần dư: ${numA % numB}`);

console.log(`a > b: ${numA > numB}`);
console.log(`a < b: ${numA < numB}`);
console.log(`a = b: ${numA == numB}`);
console.log(`a != b: ${numA != numB}`);