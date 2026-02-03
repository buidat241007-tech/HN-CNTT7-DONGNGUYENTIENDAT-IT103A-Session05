const numbers = [1, 2, 3, 4, 5, 6];
console.log("numbers: ",numbers);

//Cách lấy độ dài của mảng
console.log("Độ dài của mảng: ", numbers.length);

//Cách truy xuất phần tử trong mảng
console.log("Phần từ nằm ở vị trí số 2: ",numbers[2]);

//Duyệt mảng
let total = 0
for (let i=0; i < numbers.length; i++) {
    console.log("numbers: ", numbers[i]);
    total += numbers[i];
}
console.log("Tổng các phần tử trong mảng: ", total);

const str = "Nguyễn Văn Côn"
//Chuyển đổi từ mảng thành chuỗi
const strConvertToArray =str.split(" ")
console.log("strConvertToArray", strConvertToArray);
console.log("strConvertToArray:", strConvertToArray[strConvertToArray.length-1]);

//Chuyển đổi từ chuỗi thành mảng
const paragraph = ["Hello", "I Am", "Cristiano Ronaldo"]
const strConvertToString = paragraph.join(" ")
console.log("strConvertToString: ", strConvertToString);

const fruits = ["Cam", "Xoài", "Bưởi" , "Mận"]

//Các thao tác cơ bản với mảng
//1.C - Create (Thêm phần tử vào mảng)
//1.1. Thêm phần tử vào đầu mảng
fruits.push("Đào", "Quýt", "Táo")
console.log("Mảng fruits sau khi push", fruits);
//1.2. Thêm phần tử vào cuối mảng
fruits.unshift("Cà chua")
console.log("Mảng fruits sau khi unshift", fruits);
//1.3. Thêm phần tử vào vị trí bất kỳ trong mảng
fruits.splice(1,0,"Sầu riêng")
console.log("Mảng fruits sau khi splice", fruits);

//2.R - Read (Đọc phần tử trong mảng)
for (let i=0; i < fruits.length; i++) {
    console.log("fruits: ", fruits[i]);
}

//3.U - Update (Cập nhật phần tử trong mảng)
fruits[1] = "Mít thái"
console.log("Mảng fruits sau khi update", fruits);

//4.D - Delete (Xóa phần tử trong mảng)
//4.1. Xóa phần tử ở cuối mảng
const elementDeleteEnd = fruits.pop()
console.log("Phần tử bị xóa ở cuối mảng: ", elementDeleteEnd);
console.log("Mảng fruits sau khi pop", fruits);

//4.2. Xóa phần tử ở đầu mảng
const elementDeleteStart = fruits.shift()
console.log("Phần tử bị xóa ở đầu mảng: ", elementDeleteStart);
console.log("Mảng fruits sau khi shift", fruits);

//4.3. Xóa phần tử ở vị trí bất kỳ trong mảng
const resultDeletePosition = fruits.splice(3,1)
console.log("Phần tử bị xóa ở vị trí bất kỳ trong mảng: ", resultDeletePosition);
console.log("Mảng fruits sau khi splice", fruits);

//5. Sắp xếp mảng
fruits.sort()
console.log("Mảng fruits sau khi sắp xếp: ", fruits);

//6. Tìm kiếm phần tử trong mảng
console.log("Vị trí của Mận trong mảng ở số:", fruits.indexOf("Mận"));

///Cho 2 mảng firstNumbers secondNumbers, hãy nối 2 mảng lại với nhau để tạo mảng mới
const firstNumber= ["Xin chào"];
const secondNumber= ["tôi là Côn"];
const combinedArray = firstNumber.concat(secondNumber);
console.log("Mảng sau khi nối: ", combinedArray);
//Cắt các phần tử trong mảng để trả về 1 mảng mới bắt đầu từ vị trí 0 đến 5
const slicedArray = numbers.slice(0,5);
console.log("Mảng sau khi cắt: ", slicedArray);

//Phân trang mảng
const numberDemo = [1,2,3,4,5,6,7,8,9,10]
let page=1
let limit=5
let start = (page - 1) * limit
let end = page * limit
const numberPages = numberDemo.slice(start, end)
console.log("Mảng sau khi phân trang: ", numberPages);
