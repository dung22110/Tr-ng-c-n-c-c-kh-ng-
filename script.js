const btnNo = document.getElementById('btn-no');

function moveButton() {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Tính toán vị trí ngẫu nhiên trên màn hình
    const randomX = Math.floor(Math.random() * (windowWidth - 120));
    const randomY = Math.floor(Math.random() * (windowHeight - 50));

    btnNo.style.position = 'fixed';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
}

function agree() {
    alert("T biết m ăn mà");
    // window.location.href = "https://messenger.com/...";
}