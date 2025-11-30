const validUsername = 'admin';
const validPassword = 'password';

function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginSection = document.getElementById('loginSection');
    const inputSection = document.getElementById('inputSection');

    if (isLoggedIn) {
        loginSection.style.display = 'none';
        inputSection.style.display = 'block';
        loadEditData(); 
    } else {
        loginSection.style.display = 'block';
        inputSection.style.display = 'none';
    }
}

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (username === validUsername && password === validPassword) {
        localStorage.setItem('isLoggedIn', 'true');
        document.getElementById('loginOutput').textContent = '';
        checkLoginStatus();
    } else {
        document.getElementById('loginOutput').textContent = ' Username atau password salah!';
        document.getElementById('loginOutput').className = 'message error';
    }
});

document.getElementById('logoutBtn').addEventListener('click', function() {
    localStorage.removeItem('isLoggedIn');
    checkLoginStatus();
});

function loadEditData() {
    const editIndex = localStorage.getItem('editIndex');
    if (editIndex !== null) {
        const tamuList = JSON.parse(localStorage.getItem('tamuList')) || [];
        const tamu = tamuList[editIndex];
        if (tamu) {
            document.getElementById('nama').value = tamu.nama;
            document.getElementById('kamar').value = tamu.kamar;
            document.getElementById('checkin').value = tamu.checkin;
            document.getElementById('checkout').value = tamu.checkout;
            localStorage.removeItem('editIndex');
        }
    }
}

document.getElementById('hotelForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const kamar = document.getElementById('kamar').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;

    if (!nama || !kamar || !checkin || !checkout) {
        alert('Semua field harus diisi!');
        return;
    }

    if (new Date(checkin) >= new Date(checkout)) {
        alert('Tanggal check-out harus setelah check-in!');
        return;
    }

    let tamuList = JSON.parse(localStorage.getItem('tamuList')) || [];
    const editIndex = localStorage.getItem('editIndex');
    const isEdit = editIndex !== null;
    if (!isEdit && tamuList.some(t => t.kamar == kamar)) {
        alert('Nomor kamar sudah digunakan!');
        return;
    }

    const dataTamu = { nama, kamar, checkin, checkout };

    if (isEdit) {
        tamuList[editIndex] = dataTamu;
        localStorage.removeItem('editIndex');
    } else {
        tamuList.push(dataTamu);
    }

    localStorage.setItem('tamuList', JSON.stringify(tamuList));

    const output = document.getElementById('output');
    output.textContent = ` Data tamu ${nama} ${isEdit ? 'diperbarui' : 'disimpan'}!`;
    output.className = 'message success';

    document.getElementById('hotelForm').reset();
});

window.addEventListener('load', checkLoginStatus);