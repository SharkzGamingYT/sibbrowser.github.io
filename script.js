<script>
// Function to download a file
function downloadFile(url){
    const a = document.createElement('a');
    a.href = url;
    a.download = url.split('/').pop(); // filename
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Function to open a URL in a new tab
function openInBrowser(url){
    window.open(url, '_blank');
}

// Attach click handlers to buttons
document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.querySelector('a[href="#"][onclick*="downloadFile"]');
    const openBtn = document.querySelector('a[href="#"]:nth-child(2)'); // second button

    if(downloadBtn){
        downloadBtn.addEventListener('click', e => {
            e.preventDefault();
            downloadFile('files/MyAppSetup.exe'); // replace with your file
        });
    }

    if(openBtn){
        openBtn.addEventListener('click', e => {
            e.preventDefault();
            openInBrowser('https://sharkzgamingyt.github.io/bubblesecuritybot.github.io'); // replace with your URL
        });
    }
});
</script>
