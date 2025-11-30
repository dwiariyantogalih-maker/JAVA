let tamuList = JSON.parse(localStorage.getItem('tamuList')) || [];

function displayTamuList(filteredList = tamuList) {
    const tamuListDiv = document.getElementById('tamuList');
    tamuListDiv.innerHTML = '';

    if (filteredList.length === 0) {
        tamuListDiv.innerHTML = '<p style="text-align: center; color: #777;">Tidak ada data tamu yang cocok.</p>';
        return;
    }

    filteredList.forEach((tamu, index) => {
        const tamuItem = document.createElement('div');
        tamuItem.className = 'tamu-item';
        tamuItem.innerHTML = `
            <strong>${tamu.nama}</strong><br>
             Kamar: ${tamu.kamar}<br>
             Check-In: ${tamu.checkin}<br>
             Check-Out: ${tamu.checkout}
            <div class="tamu-actions">
                <button class="btn-small btn-edit" onclick="editTamu(${index})"> Edit</button>
                <button class="btn-small btn-delete" onclick="deleteTamu(${index})"> Hapus</button>
            </div>
        `;
        tamuListDiv.appendChild(tamuItem);
    });
}

function deleteTamu(index) {
    if (confirm('Apakah Anda yakin ingin menghapus data tamu ini?')) {
        tamuList.splice(index, 1);
        localStorage.setItem('tamuList', JSON.stringify(tamuList));
        displayTamuList();
        alert('Data tamu berhasil dihapus!');
    }
}

function editTamu(index) {
    localStorage.setItem('editIndex', index);
    window.location.href = 'index.html'; 
}

document.getElementById('search').addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const filtered = tamuList.filter(tamu => tamu.nama.toLowerCase().includes(query));
    displayTamuList(filtered);
});

document.getElementById('exportBtn').addEventListener('click', function() {
    if (tamuList.length === 0) {
        alert('Tidak ada data untuk diekspor!');
        return;
    }

    let csv = 'Nama,Kamar,Check-In,Check-Out\n';
    tamuList.forEach(tamu => {
        csv += `${tamu.nama},${tamu.kamar},${tamu.checkin},${tamu.checkout}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'daftar_tamu.csv';
    a.click();
    URL.revokeObjectURL(url);
});

window.addEventListener('load', () => displayTamuList());