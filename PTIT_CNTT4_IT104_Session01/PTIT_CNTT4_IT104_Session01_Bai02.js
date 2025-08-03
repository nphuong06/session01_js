const a = 5;
console.log("Giá trị ban đầu của a:", a);

const arr = [1, 2, 3];
console.log("Mảng ban đầu:", arr);

try {
    a = 10; 
} catch (error) {
    console.log("Lỗi khi gán lại giá trị cho a:", error.message);
}

arr.push(4);
console.log("Mảng sau khi thêm phần tử:", arr);

console.log("Kết luận:");
console.log("- Biến 'a' là kiểu nguyên, khi khai báo bằng const thì không thể gán lại giá trị mới => lỗi.");
console.log("- Biến 'arr' là mảng, const đảm bảo không thể thay đổi 'tham chiếu', nhưng giá trị bên trong (phần tử) vẫn có thể thay đổi.");
