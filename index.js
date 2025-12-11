

function getData(){
    let input=document.getElementById("input")
    showWeather(input.value)   //takes the input given in the input field
}

async function showWeather(city){     //the city takes input.value as the parameter
 const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '32181fa26amshfdf6bc01817539ep1dfbc2jsn289f1fe0282b',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    
        if(!response.ok){
            throw new Error("Something went wrong")
        }
   
	const result = await response.json(); //displays in json format i.e objects
	//console.log(result);
    getWeather(result)
} catch (error) {
	console.log(error);
}
}

function getWeather(data){
    let div=document.getElementById("main") //the main id from html
    div.innerHTML = data.main.temp; //displays temp of the given city
}