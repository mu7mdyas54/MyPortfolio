const toggle = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');
const topBtn = document.getElementById('topBtn');

if(localStorage.getItem('theme') === 'dark'){

    document.body.classList.add('dark-mode');

    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

toggle.addEventListener('click',()=>{

    document.body.classList.toggle('dark-mode');

    icon.classList.toggle('fa-sun');
    icon.classList.toggle('fa-moon');

    if(document.body.classList.contains('dark-mode')){
        localStorage.setItem('theme','dark');
    }else{
        localStorage.setItem('theme','light');
    }

});

window.onscroll = ()=>{

    if(scrollY >= 300){
        topBtn.style.display = 'block';
    }else{
        topBtn.style.display = 'none';
    }

};

topBtn.onclick = ()=>{

    window.scrollTo({
        top:0,
        behavior:'smooth'
    });

};