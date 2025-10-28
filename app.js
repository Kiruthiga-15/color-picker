

const colorButton=document.querySelectorAll(".color-btn");
const colorBOx=document.querySelector("#colorBox");
const colorpicker=document.querySelector("#hoverColorPicker");

function loadEventListerners(){
    colorButton.forEach(function(btn){
        btn.addEventListener("click", colotBtn);
    })
    colorpicker.addEventListener("input",hoverColor);

}
loadEventListerners();
function colotBtn(e){
   const getColor=e.target.getAttribute("data-color");
   console.log(getColor)
   document.body.style.background=getColor;
   colorBOx.innerText=getColor
   colorpicker.value=getColor;
   colorpicker.style.border=`3px solid ${getColor}`;
   console.log(colorpicker)


}
function hoverColor(e){
  console.log(e.target.value);
  const getHoverColor=e.target.value;
  document.body.style.background=getHoverColor;
  colorBOx.innerText=getHoverColor;
  colorpicker.style.border = `3px solid ${getHoverColor}`;
}