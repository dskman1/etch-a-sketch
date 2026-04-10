const container = document.createElement("div");
container.id = "container"
document.body.appendChild(container);
container.style.width = '900px';
container.style.height ='900px';
container.style.flexWrap = "wrap";
container.style.display = "flex"
container.style.border = "1px solid";
container.style.margin = "20px auto"

const btnContainer = document.createElement("div");
document.body.insertBefore(btnContainer, container)
btnContainer.style.textAlign = "center";

const btn = document.createElement("button");
btnContainer.appendChild(btn);
btn.textContent = "Change Size"

btn.addEventListener("click", ()=>{
   let input = prompt("Enter Grid Size");
    checkPrompt(input);

})


function gridSize(boxesNumber = 10){

    container.replaceChildren();

    let totalBoxes = boxesNumber * boxesNumber;
    let childSize = 900 / boxesNumber;

    for(let i = 0 ; i < totalBoxes; i++){
            let childDivs = document.createElement("div");
            container.appendChild(childDivs); 
            childDivs.className = "dynamic-divs";
            childDivs.style.width = childSize + 'px';
            childDivs.style.height = childSize +'px';
            childDivs.style.boxSizing = "border-box"
            childDivs.style.border = "1px solid"

            childDivs.addEventListener("mouseover", setColors);
        
    }
    
}

gridSize();

function checkPrompt(value){
    if(value === null){
        return;
    }else{
        value = Number(value);

        while(!Number.isInteger(value) || value <= 0 || value > 100){
            input = prompt("Enter a value between (1 and 100)");
            value = Number(input);
        }

        gridSize(value);
    }
}



function setColors(event){
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let element = event.target;
    return element.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    
};
