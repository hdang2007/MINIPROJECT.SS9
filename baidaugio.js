let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng D"];
let revenues = [ 1500, 2800, 1200, -500, 3200, -600];

const hasNegative = revenues.some(revenues => revenues < 0);
const allAbove500 = revenues.every(revenues => revenues > 500);

console.log("Có đơn hàng âm:", hasNegative);
console.log("Tất cả trên 500:", allAbove500);

const netProfits = revenues.map(revenues => revenues * 0.9);

console.log("Lợi nhuận ròng sau thuế:", netProfits);

