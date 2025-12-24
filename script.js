const upload = document.getElementById('upload');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let originalImage = null;

upload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            originalImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
        }
        img.src = event.target.result;
    }
    reader.readAsDataURL(file);
});

function applyFilter(filter) {
    if (!originalImage) return;
    const imageData = ctx.createImageData(originalImage);
    for (let i = 0; i < originalImage.data.length; i += 4) {
        let r = originalImage.data[i];
        let g = originalImage.data[i+1];
        let b = originalImage.data[i+2];

        switch(filter) {
            case 'grayscale':
                let gray = 0.3*r + 0.59*g + 0.11*b;
                imageData.data[i] = imageData.data[i+1] = imageData.data[i+2] = gray;
                break;
            case 'invert':
                imageData.data[i] = 255 - r;
                imageData.data[i+1] = 255 - g;
                imageData.data[i+2] = 255 - b;
                break;
            case 'sepia':
                imageData.data[i] = 0.393*r + 0.769*g + 0.189*b;
                imageData.data[i+1] = 0.349*r + 0.686*g + 0.168*b;
                imageData.data[i+2] = 0.272*r + 0.534*g + 0.131*b;
                break;
        }
        imageData.data[i+3] = originalImage.data[i+3]; // alpha
    }
    ctx.putImageData(imageData, 0, 0);
}

function resetImage() {
    if (originalImage) ctx.putImageData(originalImage, 0, 0);
}

function downloadImage() {
    const link = document.createElement('a');
    link.download = 'edited_photo.png';
    link.href = canvas.toDataURL();
    link.click();
}
