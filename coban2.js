
let bookGive = [];
let count = parseInt(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));
for (let i = 0; i < count; i++) {
    let lateBook = prompt("Nhập tên cuốn sách bị trả muộn thứ " + (i + 1) + ":");
    bookGive.push(lateBook);
}
console.log("Tổng số sách bị trả muộn: " + bookGive.length);
console.log("Danh sách sách bị trả muộn:");
for (let i = 0; i < bookGive.length; i++) {
    console.log((i + 1) + ". " + bookGive[i]);
}
let counts = 0;
for (let i = 0; i < bookGive.length; i++) {
    if (bookGive[i].length > 20) {
        counts++;
    }
}
console.log("Số lượng sách có tên dài hơn 20 ký tự: " + counts);