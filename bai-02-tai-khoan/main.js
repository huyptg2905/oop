// Bài 2 – Tài khoản ngân hàng: tính bao gói với thuộc tính riêng tư
const MAX_TRANSACTION = 50000000;   // mỗi giao dịch tối đa 50 triệu
function formatMoney(amount) {
    return amount.toLocaleString("vi-VN") + " đ";
}
class BankAccount {
    #balance = 0;     // riêng tư: chỉ dùng được bên trong lớp
    #history = [];    // riêng tư: danh sách giao dịch
    constructor(owner) {
        this.owner = owner;   // công khai
    }
    deposit(amount) {
        if (!Number.isInteger(amount) || amount <= 0 || amount > MAX_TRANSACTION) {
            return false;
        }
        this.#balance += amount;
        this.#history.push("+ " + formatMoney(amount));
        return true;
    }
    withdraw(amount) {
        if (!Number.isInteger(amount) || amount <= 0 || amount > this.#balance) {
            return false;
        }
        this.#balance -= amount;
        this.#history.push("- " + formatMoney(amount));
        return true;
    }
    getBalance() {
        return this.#balance;
    }
    // Trả về BẢN SAO để bên ngoài không sửa được lịch sử thật
    getHistory() {
        return this.#history.concat();
    }
}
const ownerInput = document.getElementById("owner");
const amountInput = document.getElementById("amount");
const openButton = document.getElementById("btn-open");
const depositButton = document.getElementById("btn-deposit");
const withdrawButton = document.getElementById("btn-withdraw");
const historyButton = document.getElementById("btn-history");
const resultElement = document.getElementById("result");
let account = null;
function showStatus(message) {
    resultElement.textContent = message + "\nChủ tài khoản: " + account.owner +
        "\nSố dư: " + formatMoney(account.getBalance());
}
openButton.addEventListener("click", function () {
    const owner = ownerInput.value.trim();
    if (owner === "") {
        resultElement.textContent = "Vui lòng nhập tên chủ tài khoản.";
    } else {
        account = new BankAccount(owner);
        showStatus("Đã mở tài khoản mới.");
    }
});
depositButton.addEventListener("click", function () {
    if (account === null) {
        resultElement.textContent = "Hãy mở tài khoản trước.";
    } else if (account.deposit(Number(amountInput.value))) {
        showStatus("Nạp tiền thành công.");
    } else {
        showStatus("Nạp tiền thất bại: số tiền phải là số nguyên từ 1 đến " + formatMoney(MAX_TRANSACTION) + ".");
    }
});
withdrawButton.addEventListener("click", function () {
    if (account === null) {
        resultElement.textContent = "Hãy mở tài khoản trước.";
    } else if (account.withdraw(Number(amountInput.value))) {
        showStatus("Rút tiền thành công.");
    } else {
        showStatus("Rút tiền thất bại: số tiền không hợp lệ hoặc lớn hơn số dư.");
    }
});
historyButton.addEventListener("click", function () {
    if (account === null) {
        resultElement.textContent = "Hãy mở tài khoản trước.";
    } else {
        const history = account.getHistory();
        if (history.length === 0) {
            showStatus("Chưa có giao dịch nào.");
        } else {
            showStatus("Lịch sử giao dịch:\n  " + history.join("\n  "));
        }
    }
});