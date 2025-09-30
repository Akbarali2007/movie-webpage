


function changeBg(bg, title) {
    const banner = document.getElementById("banner");
    const contents = document.getElementById("content");
    banner.style.background = `url("./img/${bg}")`;
    banner.style.backgroundSize = 'cover';
    banner.style.backgroundPosition = 'center';

    contents.forEach(content => {
        content.classList.remove('active');
        if (content.classList.contains(title)) {
            content.classList.add('active');
        }
    });
    
}
  

 