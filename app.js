// let div=document.querySelector("div");
// let ul=document.querySelector("ul");
// let lis=document.querySelector("li");
// div.addEventListener("click",function (){
//     console.log("div was clicked");
// })
// ul.addEventListener("click",function (e){
//     console.log("ul was clicked");
//     e.stopPropagation();
// })
// for(li of lis){
//     li.addEventListener("click",function(){
//         console.log("li was clicked")
//     })
// }

let ul=document.querySelector("ul");
let inp=document.querySelector("input");
let btn=document.querySelector("button");
btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=inp.value;
    
    let delbutton=document.createElement("button");
    delbutton.innerText="delete";
    delbutton.classList.add("delete");

    item.appendChild(delbutton);
    ul.appendChild(item);
    inp.value="";

});
// ...existing code...
ul.addEventListener("click",function(e){
    if(e.target.nodeName=="BUTTON"){
        let litem = e.target.parentElement; // Get the parent <li>
        litem.remove();
        console.log("deleted");
    }
})
// ...existing code...
// let delbtns=document.querySelectorAll(".delete");
// for(delbtn of delbtns){
//     delbtn.addEventListener("click",function(){
//         let par=this.parentElement;
//         console.log(par);
//         par.remove();
//     })
// } 