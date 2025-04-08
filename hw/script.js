const accordion_title = document.querySelectorAll('.accordion_title');
accordion_title.forEach(accordion => {
    const arrow = accordion.querySelector('.arrow');
    accordion.addEventListener('click', (e) => {
        close()
        accordion.nextElementSibling.classList.toggle('active');
        arrow.classList.toggle('arrowActive');
    })
})

function close(){
    accordion_title.forEach(accordion => {
        accordion.nextElementSibling.classList.remove('active');
        document.querySelectorAll('.arrow').forEach((el) =>{
            el.classList.remove('arrowActive');
        })})
}