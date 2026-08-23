document.getElementById('btnThongKe').onclick = function () {
    const s = document.getElementById('chuoi').value;
    
    // Số ký tự
    const soKyTu = s.length;

    // Đếm số từ
    const mangTu = s.trim().split(/\s+/).filter(tu => tu !== "");

    const soTu = mangTu.length;

    // Đếm số lần xuất hiện của từng ký tự
    const dem = {}; // Đối tượng lưu theo dạng: ký tự -> số lần

    const sHoa = s.toUpperCase();

    for (let i = 0; i < sHoa.length; i++) {
        const c = sHoa[i];
        if ((c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) {
            dem[c] = (dem[c] || 0) + 1; // Chưa có thì bắt đầu từ 0, có rồi thì cộng thêm 1
        }
    }

    // Xuất kết quả ra giao diện
    let kq = "Characters: " + soKyTu + "<br>";
    kq += "Words: " + soTu + "<br>";

    const dsKyTu = Object.keys(dem).sort();
    for (let i = 0; i < dsKyTu.length; i++) {
        const c = dsKyTu[i];
        kq += "Character '" + c + "': " + dem[c] + "<br>"
    }

    document.getElementById("kqThongKe").innerHTML = kq;
}