let myLeads=[]
const inputEl=document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const deleteBtn=document.getElementById("delete-btn")
const tabBtn=document.getElementById("tab-btn")
const ulEl=document.getElementById("ul-el")
const singleDeleteButton=document.getElementById("single-delete-btn")

const leadsFromLocalStorage=JSON.parse(localStorage.getItem("myLeads"))

if(leadsFromLocalStorage){
    myLeads=leadsFromLocalStorage
    render(myLeads)
}


tabBtn.addEventListener("click",function(){
    chrome.tabs.query({active:true,currentWindow:true},function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads",JSON.stringify(myLeads))
        render(myLeads)
    })

})

function render(leads){
    let listItems=""
    for(let i=0;i<leads.length;i++){
        // listItems += "<li>" +"<a href=' "+ myLeads[i] +" ' target='_blank' rel='saved link'>"+ myLeads[i]+ "</a>" + "</li>"
        listItems += `
                <li>
                    <a target='_blank' href='${leads[i]}'  rel='saved link'>
                        ${leads[i]}
                    </a>
                </li>`
    }
    ulEl.innerHTML=listItems

    // Method -1
    // ulEl.innerHTML += "<li>" + myLeads[i] + "</li>"

    // Method-2
    // const li=document.createElement("li")
    // li.textContent=myLeads[i]
    // ulEl.append(li)
    
}

deleteBtn.addEventListener("dblclick",function(){
    // localStorage.removeItem("myLeads")
    // localStorage.clear()
    localStorage.removeItem("myLeads")
    myLeads=[]
    render(myLeads)
})

singleDeleteButton.addEventListener("click",function(){
    // localStorage.removeItem("myLeads")
    myLeads.pop()
    localStorage.setItem("myLeads",JSON.stringify(myLeads))
    render(myLeads)
})
    


inputBtn.addEventListener("click",function(){
    if(inputEl.value.trim()=="") return
    myLeads.push(inputEl.value)
    localStorage.setItem("myLeads",JSON.stringify(myLeads))
    render(myLeads)
    inputEl.value=""
})





// function renderLead(){
//     let listItem="<li>" + inputEl.value +"</li>"
//     ulEl.innerHTML+=listItem
// }

// function saveLead(){
//     console.log("Button clicked")
// }
// let myLead= `["www.awesomelead.com"]`
// myLead=JSON.parse(myLead)
// myLead.push("www.new.com")
// myLead.JSON.stringify(myLead)
// console.log(typeof myLead)

// const welcomEl=document.getElementById("welcome-el")
// function greetUser(greeting,name){
//     welcomEl.textContent=greeting+", " + name
// }
