//Xây dựng menu cho phép người dùng nhập lại nhiều lần
let choice;
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
do{
    choice = +prompt(`
--- THƯ VIỆN KHOA HỌC ---
    1. Xem danh sách
    2. Nhập sách mới
    3. Mượn sách (Xóa)
    4. Sửa tên sách
    5. Sắp xếp kệ
    0. Thoát
        `,
    )
    switch (choice) {
        case 1:
            for(let i=0; i< books.length; i++) {
                console.log(`${i+1}. ${books[i]}`);
            }
            break;
        case 2:
            //Lấy ra tên sách người dùng cần thêm
            const newBookName = prompt("Nhập tên sách bạn muốn thêm: ");
            //Thêm sách mới vào cuối mảng
            books.push(newBookName);
            console.log(`Bạn đã thêm sách "${newBookName}" vào thư viện`);
            break;
        case 3:
            //Nhập tên sách cần mượn
            const bookToBorrow = prompt("Nhập tên sách bạn muốn mượn: ");
            //Tìm kiếm sách (indexOf())
            const index = books.indexOf(bookToBorrow);
            //Kiểm tra điều kiện
            if(index !== -1){
                //Xóa sách khỏi mảng (splice)
                books.splice(index, 1);
                alert(`Bạn đã mượn sách "${bookToBorrow}" thành công`);
            }else{
                alert(`Không tìm thấy sách "${bookToBorrow}" trong thư viện`);
            }

            //Nếu thấy sẽ xóa sách khỏi mảng

            //Nếu không thấy sẽ thông báo không tìm thấy sách
            break;
        case 4:
            //Nhập tên sách cần cập nhật 
            const bookToUpdate = prompt("Nhập tên sách bạn muốn cập nhật: ");
            //Tìm vị trí sách cần cập nhật trong mảng
            const bookIndexToSearch = books.indexOf(bookToUpdate)
            //Kiểm tra điều kiện 
            if(bookIndexToSearch !== -1){
                const newBookUpdate = prompt("Nhập tên sách mới: ");
                //Tiến hành gán lại giá trị dựa vào index
                books[bookIndexToSearch] = newBookUpdate;
                alert(`Bạn đã cập nhật sách "${bookToUpdate}" thành "${newBookUpdate}"`);
            }else{
                alert(`Không tìm thấy sách "${bookToUpdate}" trong thư viện`);
            }
            break;
        case 5:
            books.sort();
            alert("Kệ sách đã được sắp xếp!");
            console.log("Sách sau khi sắp xếp là: ", books);  
            break;
        case 0:
            alert("Thoát chương trình. Hẹn gặp lại!")
            break;
        default:
            alert("Lựa chọn không hợp lệ. Vui lòng chọn lại!");
            break;
    }
}while(choice !== 0);