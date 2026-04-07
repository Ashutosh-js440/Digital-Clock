
setInterval(function () {
//------------------Digital clock skeleton----------------------

let time=new Date()
let hrs=time.getHours()
let min=time.getMinutes()
let sec=time.getSeconds()

let tag= hrs>=12? 'PM':'AM'

hrs=hrs%12 || 12                 //------>IMP returns the hours in 12 hours format
// console.log(tag)
// console.log(`${hrs}:${min}:${sec} ${tag.toLowerCase()}`)

document.getElementById("am-pm").innerHTML=tag

document.getElementsByClassName("hour")[0].innerHTML=hrs
document.getElementsByClassName("min")[0].innerHTML=min
document.getElementsByClassName("sec")[0].innerHTML=sec
},1000)

let count=0
document.getElementsByTagName("button")[0].onclick=function () {
    count++
    if(count%2==0){
       document.body.style.backgroundColor='#1b1f20'
       document.body.style.color='#ffffff'
       document.getElementsByClassName('box-container')[0].style.backgroundColor='#212121';
       let boxes = document.getElementsByClassName('box')
       for (let i = 0; i < boxes.length; i++) {
                boxes[i].style.backgroundColor = '#1b1f20'
            }
        document.getElementsByTagName('button')[0].style.backgroundColor="#1b1f20"
    }else {
        document.body.style.backgroundColor='#92b2e5'
        document.body.style.color='black'
        document.getElementsByClassName('box-container')[0].style.backgroundColor='#eb9e9e';
        let boxes = document.getElementsByClassName('box')
        for (let i = 0; i < boxes.length; i++) {
                boxes[i].style.backgroundColor = '#ffffff'
            }
        document.getElementsByTagName('button')[0].style.backgroundColor="#6b91cd"
    }
}