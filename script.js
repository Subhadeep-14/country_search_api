let butt = document.getElementById("btn");
let search = document.getElementById("search");
let country = document.getElementById("country");
let img=document.getElementById("counimg");
let reg=document.getElementById("region");
let pop=document.getElementById("population");
let cap=document.getElementById("capital");
let are=document.getElementById("area");

let fif=document.getElementById("Fifa");
butt.addEventListener("click", function () {
  console.log(search.value);
   if(search.value==''){
      country.textContent = "Please first enter a country";
        img.src = "";
        reg.textContent = "";
        pop.textContent = "";
        cap.textContent = "";
        are.textContent = "";
        fif.textContent = "";
        return;
    }
    else
    {
      console.log("else",search.value);
  let url = `https://restcountries.com/v3.1/name/${search.value}?fullText=true`;
  fetchData();
  async function fetchData() {
    let response = await fetch(url);
    
    let data = await response.json();
    console.log("data =", data); 
      if (!response.ok) {
        country.textContent = "Country not found ";
        img.src = "";
        reg.textContent = "";
        pop.textContent = "";
        cap.textContent = "";
        are.textContent = "";
        fif.textContent = "";
        return;
    }
   

    
  
    
    country.textContent=data[0].name.common;
    img.src=data[0].flags.png;
    reg.textContent = `Region: ${data[0].region}`;
    pop.textContent = `Population: ${data[0].population}`;
    are.textContent = `Area: ${data[0].area}`;
    cap.textContent = `Capital: ${data[0].capital}`;
    
    fif.textContent=`FIFA: ${data[0].fifa}`;

  }
}
  
  
    
});
