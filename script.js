let sizes = document.querySelectorAll('.sizes button');

sizes.forEach((btn) =>{
    btn.addEventListener('click' , ()=>{
        sizes.forEach((button) =>{
            button.classList.remove('active')
        })
        btn.classList.add('active');
    })
})