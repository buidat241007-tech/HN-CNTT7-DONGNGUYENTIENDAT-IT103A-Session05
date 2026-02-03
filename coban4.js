let bookOrigin
let booksId = [];
let booksName = [];
let bookStatus = [];
function getStatus(choice) {
    if (choice === 1) return "Hỏng nhẹ";
    if (choice === 2) return "Hỏng nặng";
    if (choice === 3) return "Cần sửa gấp";
    if (choice === 4) return "Đã sửa xong";
    if (choice === 5) return "Loại bỏ";
    return "";
}
let count = parseInt(
    prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?")
);
for (let i = 0; i < count; i++) {
    let idBook, nameBook, status;
    do {
        idBook = prompt("Nhập mã sách thứ " + (i + 1) + ":");
    } while (idBook === "");
    do {
        nameBook = prompt("Nhập tên sách thứ " + (i + 1) + ":");
    } while (nameBook === "");
    do {
        status = parseInt(
            prompt(
                "Chọn tình trạng ban đầu:\n" +
                "1. Hỏng nhẹ\n" +
                "2. Hỏng nặng\n" +
                "3. Cần sửa gấp"
            )
        );
    } while (status < 1 || status > 3);

    booksId.push(idBook);
    booksName.push(nameBook);
    bookStatus.push(getStatus(status));
}
function inDanhSach() {
    console.log("Danh sách sách hiện tại:");
    if (booksId.length === 0) {
        console.log("Danh sách trống");
        return;
    }
    for (let i = 0; i < booksId.length; i++) {
        console.log(
            (i + 1) + ". Mã: " + booksId[i] +
            " | Tên: " + booksName[i] +
            " | Tình trạng: " + bookStatus[i]
        );
    }
}

inDanhSach();
while (true) {
    let choice = parseInt(
        prompt(
            "Bạn muốn làm gì?\n" +
            "1. Sửa tình trạng một cuốn sách\n" +
            "2. Loại bỏ (xóa) một cuốn sách\n" +
            "0. Kết thúc và in báo cáo"
        )
    );
    if (choice === 0) {
        break;
    }
    if (choice === 1) {
        let fixID = prompt("Nhập mã sách cần sửa:");
        let found = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === fixID) {
                found = i;
                break;
            }
        }

        if (found === -1) {
            console.log("Không tìm thấy mã sách cần sửa");
        } else {
            let newStatus;
            do {
                newStatus = parseInt(
                    prompt(
                        "Chọn tình trạng mới:\n" +
                        "1. Hỏng nhẹ\n" +
                        "2. Hỏng nặng\n" +
                        "3. Cần sửa gấp\n" +
                        "4. Đã sửa xong\n" +
                        "5. Loại bỏ"
                    )
                );
            } while (newStatus < 1 || newStatus > 5);

            bookStatus[found] = getStatus(newStatus);
            console.log("Đã cập nhật tình trạng sách");
        }
        inDanhSach();
    }
    if (choice === 2) {
        let maCanXoa = prompt("Nhập mã sách cần xóa:");
        let viTri = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === maCanXoa) {
                viTri = i;
                break;
            }
        }

        if (viTri === -1) {
            console.log("Không tìm thấy mã sách cần xóa");
        } else {
            booksId.splice(viTri, 1);
            booksName.splice(viTri, 1);
            bookStatus.splice(viTri, 1);
            console.log("Đã xóa sách khỏi danh sách");
        }
        inDanhSach();
    }
}
let countFix = 0;
let countRemoved = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") countFix++;
    if (bookStatus[i] === "Loại bỏ") countRemoved++;
}

console.log("===== BÁO CÁO CUỐI =====");
console.log("Tổng số sách còn lại: " + booksId.length);
console.log("Số sách đã sửa xong: " + countFix);
console.log("Số sách loại bỏ: " + countRemoved);
console.log("Danh sách sách còn lại:");
inDanhSach();
