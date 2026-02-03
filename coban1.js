
let bookList = [];
let count = parseInt(prompt("Bạn muốn trả bao nhiêu cuốn sách?"));
for (let i = 0; i < count; i++) {
    let tenSach = prompt("Nhập tên cuốn sách thứ " + (i + 1) + ":");
    bookList.push(tenSach);
}
console.log("Tổng số sách đã được trả: " + bookList.length);
console.log("Danh sách sách đã trả:");
for (let i = 0; i < bookList.length; i++) {
    console.log((i + 1) + ". " + bookList[i]);
}
