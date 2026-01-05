const height = document.querySelector("#height")
const weight = document.querySelector("#weight")
const submit = document.querySelector("#submit")
const result = document.querySelector("#result")

submit.addEventListener("click", function(){
    
   const h = parseInt(height.value)
   const w = parseInt(weight.value)


    
   const bim = Math.round((w /(h*h))*10000)

    result.innerHTML = `result is : ${bim}`
  

})