let btn = document.getElementById("btn")
let card = document.getElementById("card")
let s1 = document.getElementById("s1")
let s12 = document.getElementById("s1-2")
let s2 = document.getElementById("s2")
let s22 = document.getElementById("s2-2")
let s = document.getElementById("s")

btn.addEventListener("click" , function(){
    card.style.display = 'block'
    btn.style.display = 'none'
    s1.style.display = 'block'
    s12.style.display = 'block'
    s2.style.display = 'block'
    s22.style.display = 'block'
    s.style.display = 'block'
})
