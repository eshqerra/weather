// const calculate = (a:number, b:number) => a+b;
// let balance = 1000;
// let deposit = 500;
// let hackerStringDeposit = '500';

// let total = calculate(balance, deposit);

// //Overtyping
// //let name: string = "Potato";
// let age: number = 40;
// let likePizza: boolean = true;


// //Use type inferencing instead
// let weather = "sunny";
// function getWeather(): string{
	
// 	return "The weather is: " + weather;
// }
// getWeather();

// let stringOrNumberUnionType: string | number | boolean;
// stringOrNumberUnionType = "bar";
// stringOrNumberUnionType = 1;
// stringOrNumberUnionType = 2.3;
// stringOrNumberUnionType = "Potato";
// stringOrNumberUnionType = true;

// const myFunc = (a:string | number, b: string | number) => {
//     console.log(a);
//     console.log(b);
// }

// let genericArray: [] = [];
// genericArray.push();
// let numberArray: (number | string)[] = [];
// numberArray.push(1);
// numberArray.push("potato");
// let peopleArray: {}[] = [];
// peopleArray.push({name: "potato", age:40});
// peopleArray.push({height: "6ft", weight: "too fat"});

// //objects
// type WeatherDetailType = {
// weather: string;
// zipcode: string;
// temp?: number;
// };

// let weatherDetail: WeatherDetailType = {
// weather: "sunny",
// zipcode: "00000",
// temp: 30
// };
// let nyWeather: WeatherDetailType = {
//     weather: "clear",
//     zipcode: "11803",
//     temp: 51,
// };

// const getWeatherDetail = (data: WeatherDetailType): WeatherDetailType => data;

// interface WeatherProps {
// weather: string;
// zipcode: string;
// temp?: number;
// }
// let californiaWeather: WeatherProps = {
// weather: "foggy",
// zipcode: "90001",
// temp: 60
// };
// const weatherComponent = (props: WeatherProps): string => props.weather;



// let dynamciVariable: any = true;
