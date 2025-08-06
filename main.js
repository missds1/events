const btnin = document.querySelector(".increment")
const btndec = document.querySelector(".decrement")
const text = document.querySelector(".text")

let count = 0
text.innerHTML = count

const btnClick = function() {
    count++
    text.innerHTML = count
    console.log(count);
    text.style.color = "green"
}

const btnClickdec = function() {
    if (text.innerHTML <= 0) {
    alert("error")
    } else {
        count--
        text.innerHTML = count
        console.log(count);
        text.style.color = "red"
    }
}

btnin.addEventListener("click", btnClick)
btndec.addEventListener("click", btnClickdec)


const block = document.querySelector(".block")
const x = document.querySelector(".x")
const y = document.querySelector(".y")


const blockin = function(e) {
    x.innerHTML = `X: ${e.offsetX}`
    y.innerHTML = `Y: ${e.offsetY}`
}
block.addEventListener("mousemove", blockin)

const input = document.querySelector("input")

input.addEventListener("input", function(e){
    document.body.style.background = ""
    document.body.style.background = e.target.value
    if (document.body.style.background === "") {
        document.body.style.background = "white"
    }
})

console.dir(input)