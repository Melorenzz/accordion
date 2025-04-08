document.querySelectorAll('.title').forEach((el) =>{
    el.addEventListener('click', (e)=>{
        close()
        el.nextElementSibling.classList.toggle('active');
        el.nextElementSibling.classList.toggle('contentActive');

    })
})

function close(){
    document.querySelectorAll('.title').forEach((el) =>{
        el.nextElementSibling.classList.remove('active');
        el.nextElementSibling.classList.remove('contentActive');
    })
}