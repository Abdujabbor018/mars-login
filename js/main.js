if(localStorage.getItem("access") == "true"){
    location.href = "./dashboard.html"
}else if(localStorage.getItem("access") == "false"){
    let pass_inp = document.querySelector(".pass")
    let id_inp = document.querySelector(".idd")
    let eye = document.querySelector(".eye")
    let submit_btn = document.querySelector(".submit-btn")
    let xato = document.querySelector(".xato")   
    
    let data = {
        ism: "Abdujabbor",
        familiya: "Mahamatsiddiqov",
        id: 111,
        parol: 222,
    }
    localStorage.setItem("data", JSON.stringify(data))
    
    eye.addEventListener("click", ()=>{
        pass_inp.type = (pass_inp.type === "password") ? "text" : "password"
    })
    

    window.addEventListener("keydown", () => {
        if(id_inp.value.length > 0 && pass_inp.value.length > 0){
            submit_btn.style.backgroundColor = "orange"
        }else{
            submit_btn.style.backgroundColor = "#ff8f72"
        }
    })
    
    submit_btn.addEventListener("click", () => {
        let data = JSON.parse(localStorage.getItem("data"))
        if(id_inp.value == data.id && pass_inp.value == data.parol){
            localStorage.setItem("access", "true")
            location.href = "./dashboard.html"
        }
        else{
            xato.style.display = "block"
        }
    })
}
