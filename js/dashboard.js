let logout = document.querySelector(".logout")

logout.addEventListener("click", ()=>{
    let sorov = confirm("Profildan chiqishni xoxlaysizmi?")
    if(sorov == true){
        location.href = "./login.html"
        localStorage.removeItem("data")
        localStorage.setItem("access", "false")
    }
})


