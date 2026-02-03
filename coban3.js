
let booksId = [];
let booksName = [];
let inventoryQuantity = [];
let typeBook = parseInt(
    prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?")
);
for (let i = 0; i < typeBook; i++) {

    let idBook;
    do {
        idBook = prompt("Nhập mã sách thứ " + (i + 1) + ":");
    } while (idBook === "");
    let nameBook;
    do {
        nameBook = prompt("Nhập tên sách thứ " + (i + 1) + ":");
    } while (nameBook === "");
    let counts;
    do {
        counts = parseInt(
            prompt("Nhập số lượng tồn kho của sách thứ " + (i + 1) + ":")
        );
    } while (isNaN(counts) || counts < 0);

    booksId.push(idBook);
    booksName.push(nameBook);
    inventoryQuantity.push(counts);
}
console.log("Tổng số loại sách đang kiểm tra: " + booksId.length);
let count = 0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
        count++;
    }
}
console.log("Số lượng sách cần ưu tiên bổ sung (≤ 5 bản): " + count);
console.log("Danh sách mã sách đã hết hàng:");
let endBook = false;

for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] === 0) {
        console.log("- " + booksId[i]);
        endBook = true;
    }
}

if (!endBook) {
    console.log("Không có sách nào đã hết hàng");
}
console.log("Danh sách chi tiết các sách cần kiểm tra:");
for (let i = 0; i < booksId.length; i++) {
    console.log(
        (i + 1) + ". " +
        "Mã sách: " + booksId[i] +
        " | Tên sách: " + booksName[i] +
        " | Tồn kho: " + inventoryQuantity[i]
    );
}
