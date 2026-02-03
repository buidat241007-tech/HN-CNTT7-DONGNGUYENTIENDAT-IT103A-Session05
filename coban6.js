let cardNew
let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let soBanDoc = parseInt(
    prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?")
);
for (let i = 0; i < soBanDoc; i++) {
    let readerCardIds, readerNames, borrowedBookCodes, overdueDays;

    while (true) {
        readerCardIds = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":");
        if (readerCardIds === "") continue;

        let find = false;
        for (let j = 0; j < readerCardIds.length; j++) {
            if (readerCardIds[j] === readerCardIds) {
                find = true;
                break;
            }
        }

        if (!find) break;
        alert("Mã thẻ đã tồn tại, vui lòng nhập lại!");
    }
    do {
        readerNames = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":");
    } while (readerNames === "");
    do {
        borrowedBookCodes = prompt(
            "Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):"
        );
    } while (borrowedBookCodes === "");
    do {
        overdueDays = parseInt(
            prompt("Nhập số ngày quá hạn:")
        );
    } while (isNaN(overdueDays) || overdueDays < 0);
    readerCardIds.push(readerCardIds);
    readerNames.push(readerNames);
    borrowedBookCodes.push(borrowedBookCodes);
    overdueDays.push(overdueDays);
}
let countLate = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        countLate++;
    }
}

console.log("Tổng số bạn đọc quá hạn từ 10 ngày trở lên: " + countLate);
console.log("Danh sách mã thẻ bạn đọc mượn cả sách bắt đầu bằng 'JS' và 'PYT':");
let result = false;

for (let i = 0; i < borrowedBookCodes.length; i++) {
    let dsSach = borrowedBookCodes[i].toUpperCase();

    let coJS = false;
    let coPYT = false;
    let temp = "";
    for (let j = 0; j <= dsSach.length; j++) {
        if (j === dsSach.length || dsSach[j] === ",") {
            if (temp.indexOf("JS") === 0) coJS = true;
            if (temp.indexOf("PYT") === 0) coPYT = true;
            temp = "";
        } else {
            temp += dsSach[j];
        }
    }

    if (coJS && coPYT) {
        console.log(readerCardIds[i]);
        result = true;
    }
}

if (!result) {
    console.log("Không có bạn đọc nào phù hợp");
}
let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[maxIndex]) {
        maxIndex = i;
    }
}

console.log(
    "Bạn đọc quá hạn nhiều ngày nhất: " + readerNames[maxIndex] +
    " (" + overdueDays[maxIndex] + " ngày)"
);

let countsLate = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        countsLate++;
    }
}

if (countsLate === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (countsLate >= 1 && countsLate <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
