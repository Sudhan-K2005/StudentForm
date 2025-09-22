var namebox = document.getElementById("namebox")
var agebox = document.getElementById("agebox")
var malebox = document.getElementById("male")
var femalebox = document.getElementById("female")
var coursebox = document.getElementById("cousebox")
var emailbox = document.getElementById("emailbox")
var savebtn = document.querySelector(".btn")

var container = document.getElementById("container")

savebtn.addEventListener("click",function(event){
    event.preventDefault()
     var tr = document.createElement("tr")
     tr.setAttribute("class","student-table")
     tr.innerHTML =`<td>${namebox.value}</td> 
     <td>${agebox.value}</td>
      <td>${(malebox.value="Male")||(femalebox.value="Female")}</td> 
      <td>${coursebox.value}</td> 
      <td>${emailbox.value}</td> 
      <td><button onclick="remove(event)">Delete</button></td>`
     container.append(tr)
     container.style.display="block" 
})
function remove(event){
var deletebtn = document.createElement("td")
deletebtn.setAttribute("class","student-table")
event.target.closest("tr").remove()
}