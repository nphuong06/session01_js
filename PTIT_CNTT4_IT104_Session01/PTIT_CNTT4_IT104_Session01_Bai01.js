for (let i = 0; i <= 5; i++) {
    console.log("Giá trị trong vòng lặp i =", i);
}

try {
    console.log("Giá trị ngoài vòng lặp i =", i); 
} catch (error) {
    console.log("Lỗi ngoài vòng lặp: Biến i không tồn tại ngoài block của for.");
}

console.log("Kết luận: Biến khai báo bằng let chỉ có phạm vi trong block (block scope),");
console.log("nên không thể truy cập biến i bên ngoài vòng lặp for.");
  