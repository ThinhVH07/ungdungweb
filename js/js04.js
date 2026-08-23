let mang = [];

// Xử lý nút tạo mảng
document.getElementById('btnTao').onclick = function() {
    const n = parseInt(document.getElementById('soPhanTu').value);
    
    if (isNaN(n) || n <= 0) {
        alert("Vui lòng nhập số phần từ hợp lệ!");
        return;
    }

    mang = []; // Đảm bảo không xung đột với mảng cũ

    for (let i = 0; i < n; i++) {
        mang.push(Math.floor(Math.random() * 50));
    }

    hienThi("mangGoc", "Mảng ban đầu", mang);

    document.getElementById("mangTang").innerHTML = "";
    document.getElementById("mangGiam").innerHTML = "";
}

// Xử lý nút Sắp xếp mảng
document.getElementById("btnTang").onclick = function () {
    if (!kiemTraMang()) return;

    // Copy mảng ra mảng mới
    // [...mang] tạo bản sao
    const tang = [...mang].sort(function (a, b) {return a - b; });
    
    hienThi("mangTang", "Mảng tăng dần", tang);
}

document.getElementById("btnGiam").onclick = function () {
    if (!kiemTraMang()) return;

    // Copy mảng ra mảng mới
    // [...mang] tạo bản sao
    const giam = [...mang].sort(function (a, b) {return b - a; });
    hienThi("mangGiam", "Mảng giảm dần", giam);
}

// Hàm kiểm tra mảng hợp lệ
function kiemTraMang() {
    if (mang.length === 0) {
        alert("Hãy tạo mảng trước khi sử dụng tính năng này!");
        return false;
    }
    return true;
}

// Hàm hiển thị mảng
function hienThi(idThe, nhan, m) {
    document.getElementById(idThe).innerHTML = 
    nhan + ": " + m.map(x => '<span class="so">' + x + '</span>').join(" ");
}