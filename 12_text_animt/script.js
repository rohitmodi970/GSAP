function breaktheText(){
    var h1 = document.querySelector("h1")
    // console.log(h1)

    var h1Text = h1.textContent//by this we will get the text in h1

    //now we want break down the the text content by character by character

    var splittedText = h1Text.split("")
    // console.log(splittedText)

    var clutter = ""
    splittedText.forEach(function(value){
    // console.log(value)
    clutter +=`<span>${value}</span>`
})
// console.log(clutter)

h1.innerHTML = clutter
}
breaktheText()

//it will not work bcoz span is inline element so we have to make it --> h1 span{
//     display: inline-block;
// }
gsap.from("h1 span",{
    y:50,
    opacity:0,
    duration:0.8,
    delay:0.5,
    stagger:-0.15,
    // stagger:0.15,
})