const display = document.querySelector(".display");
const numbers = document.querySelectorAll(".number");
const clearAll = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const operators = document.querySelectorAll(".operator");
const equalBtn = document.querySelector(".equal");
numbers.forEach(function(number){
  number.addEventListener("click", function(){
    display.value += number.value;
  });
});
clearAll.addEventListener("click", function(){
  display.value = "";
});
deleteBtn.addEventListener("click", function(){
  display.value = display.value.slice(0, -1);
});
operators.forEach(function(operator){
  operator.addEventListener("click", function(){
    display.value += operator.value;
  });
});
equalBtn.addEventListener("click", function(){
  try{
    display.value = eval(display.value);
  } catch(error){
    display.value = "Error";
  } 
});