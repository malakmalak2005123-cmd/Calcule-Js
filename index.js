 const display = document.getElementById("display");
 function appendtoDisplay(input){

 
    display.value += input;

 }

 function clearDisplay(){

    display.value = "";
 }


 function claculate(){

    display.value = eval(display.value);
 }

 function deleteOne() {
 
  display.value = display.value.slice(0, -1);
}
