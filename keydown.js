

document.querySelector(".resetButton").addEventListener("click", function(){
    document.querySelector(".text").textContent = '...';
})

/*
document.addEventListener('keydown', function(event){
    console.log(`key pressed: ${event.key}`);
})
*/

document.addEventListener('keydown', function(event){
    document.addEventListener('keydown', function(event){
        document.querySelector(".text").textContent = event.key;
    })
})