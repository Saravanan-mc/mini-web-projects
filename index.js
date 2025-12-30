console.log("hello");



function conv() {
    let cm = Number(document.getElementById("in").value);
    let inch = cm / 2.54;
    let result = document.getElementById("result");
    result.innerHTML = inch.toFixed(3) + " Inches";
    
}
