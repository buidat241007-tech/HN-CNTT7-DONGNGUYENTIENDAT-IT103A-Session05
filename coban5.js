let bookClude
let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let soLoaiSach = parseInt(
    prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?")
);
for (let i = 0; i < soLoaiSach; i++) {
    let bookID, bookName, typeBook, inventoryQuantity;
    while (true) {
        bookID = prompt("Nhập mã sách thứ " + (i + 1) + ":");
        if (bookID === "") continue;

        let find = false;
        for (let j = 0; j < booksId.length; j++) {
            if (booksId[j] === bookID) {
                find = true;
                break;
            }
        }

        if (!find) break;
        alert("Mã sách đã tồn tại, vui lòng nhập mã khác!");
    }
    do {
        bookName = prompt("Nhập tên sách thứ " + (i + 1) + ":");
    } while (bookName === "");
    do {
        typeBook = prompt(
            "Nhập các thể loại của sách thứ " + (i + 1) +
            " (các thể loại cách nhau bởi dấu phẩy):"
        );
    } while (typeBook === "");
    do {
        inventoryQuantity = parseInt(
            prompt("Nhập số lượng tồn kho của sách thứ " + (i + 1) + ":")
        );
    } while (isNaN(inventoryQuantity) || inventoryQuantity < 0);
    booksId.push(bookID);
    booksName.push(bookName);
    booksCategory.push(typeBook);
    inventoryQuantity.push(inventoryQuantity);
}

let counts = 0;

for (let i = 0; i < booksCategory.length; i++) {
    let categoryLower = booksCategory[i].toLowerCase();
    if (categoryLower.indexOf("lập trình") !== -1) {
        counts++;
    }
}

console.log("Tổng số sách thuộc thể loại 'Lập trình': " + counts);
console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");

let result = false;

for (let i = 0; i < booksCategory.length; i++) {
    let cat = booksCategory[i].toLowerCase();

    if (cat.indexOf("javascript") !== -1 && cat.indexOf("web") !== -1) {
        console.log(booksId[i]);
        result = true;
    }
}

if (!result) {
    console.log("Không có sách phù hợp");
}
let minIndex = 0;

for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
    "Mã sách: " + booksId[minIndex] +
    ", Tên sách: " + booksName[minIndex] +
    ", Tồn kho: " + inventoryQuantity[minIndex]
);
