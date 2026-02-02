document.addEventListener('DOMContentLoaded', function() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    const successMessage = document.getElementById('successMessage');

    if (!fileInputs.length || !successMessage) {
        console.log('Элементы не найдены на странице');
        return;
    }

    let uploadedFiles = [];

    fileInputs.forEach(fileInput => {
        fileInput.addEventListener('change', function() {
            // Проверяем, есть ли выбранные файлы
            if (this.files && this.files.length > 0) {
                this.parentElement.classList.add('active')
                handleFiles(this.files);
            }
        });
    });

    function handleFiles(files) {
        for (let i = 0; i < files.length; i++) {
            uploadedFiles.push(files[i]);
            console.log(`Загружен файл: ${files[i].name}, размер: ${files[i].size} байт`);
        }

        showSuccessMessage(files.length);
    }

    function showSuccessMessage(fileCount) {
        successMessage.textContent = `Успешно загружено `;
        successMessage.style.display = 'block';

        setTimeout(function() {
            successMessage.style.display = 'none';
        }, 3000);
    }

});