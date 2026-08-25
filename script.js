let calculated = false;
const display = document.querySelector(".display");
const numbers = document.querySelectorAll(".number");
const clearAll = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const operators = document.querySelectorAll(".operator");
const equalBtn = document.querySelector(".equal");
numbers.forEach(function(number){
  number.addEventListener("click", function(){
    if (calculated){
      display.value = "";
      calculated = false;
    }
    if (number.value === "."){
      if (display.value.includes(".")) {
        return;
      }
    }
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
    if (display.value === ""){
      return;
    }
    const lastChar = display.value.charAt(display.value.length-1);
    if (lastChar === "+" ||
        lastChar === "-" ||
        lastChar === "*" ||
        lastChar === "/"){
      return;
    }
    display.value += operator.value;
  });
});
equalBtn.addEventListener("click", function(){

  if (display.value === ""){
      return;
  }

  const lastChar = display.value.charAt(display.value.length - 1);

  if (
      lastChar === "+" ||
      lastChar === "-" ||
      lastChar === "*" ||
      lastChar === "/"
  ){
      return;
  }

  try{
      display.value = eval(display.value);
      calculated = true;
  }catch(error){
      display.value = "Error";
  }

});