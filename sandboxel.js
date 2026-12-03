// console.log(1);
// console.log(2);
// setTimeout(() => {
// 	console.log("callback function fired");
// }, 2000);
// console.log(3);
// console.log(4);

const request = new XMLHttpRequest();

(request.addEventListener("readystatechange"),
	() => {
		//console.log(request, request.readyState);
		console.log(request.responseText);
	});

request.open("get", "https://jsonplaceholder.typicode.com/todos/");
request.send();
