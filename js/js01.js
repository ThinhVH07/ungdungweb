// Khai báo hàm
function taoBangCuuChuong() {
    let content = ""; 
    
    // Vòng lặp ngoài chạy từ bảng 2 đến bảng 9
    for (let i = 2; i <= 9; i++) {
        content += "<div class='table-box'>"; // Mở thẻ bao bọc 1 bảng
        
        // Vòng lặp trong tạo các phép nhân
        for (let j = 2; j <= 9; j++) {
            content += i + " x " + j + " = " + (i * j) + "<br>"; 
        }
        
        content += "</div>"; // Đóng thẻ
    }
    
    // Tìm thẻ div có id là "container" và nhét toàn bộ nội dung (content) vào
    document.getElementById("container").innerHTML = content;
}