const signInBtn = document.getElementById("signIn");
const signUpBtn = document.getElementById("signUp");
const fistForm = document.getElementById("form1");
const secondForm = document.getElementById("form2");
const container = document.querySelector(".container");
//מעביר מהרשמה לכניסה
signInBtn.addEventListener("click", () => {
	container.classList.remove("right-panel-active");
});
//מעביר מכניסה להרשמה
signUpBtn.addEventListener("click", () => {
	container.classList.add("right-panel-active");
});

fistForm.addEventListener("submit", (e) => e.preventDefault());
secondForm.addEventListener("submit", (e) => e.preventDefault());


////////////////////////////   הקוד שלנו    ////////////////////////////////////////


//בהרשמה, הוספת הלקוח למערך הלקוחות אם אינו קיים בה 
function registion() {
	let arrIn = document.querySelectorAll('#form1 input')
	newCust = {
		firstName: arrIn[0].value,
		lastName: arrIn[1].value,
		phoneNumber: arrIn[2].value,
		email: arrIn[3].value,
		password: arrIn[4].value
	}
	let custemrsArr = localStorage.getItem('myCustemrs')
	if (custemrsArr == null)
		custemrsArr = [newCust]
	else {
		custemrsArr = JSON.parse(custemrsArr)
		let j = 0;
		for (; j < custemrsArr.length && custemrsArr[j].email != newCust.email; j++);
		sessionStorage.setItem('last', newCust.firstName)
		if (j == custemrsArr.length) {
			custemrsArr.push(newCust)
			window.location = "../html/home.html"
		}
		else {
			alert(sessionStorage.getItem('last') + 'קיים במערכת, הינך מועבר לכניסה ')
			container.classList.remove("right-panel-active");
		}
		custemrsArr = JSON.stringify(custemrsArr)
		localStorage.setItem('myCustemrs', custemrsArr)
	}
}
//בכניסה בדיקה אם המשתמש קיים אם כן ניתוב לדף הבית אחרת ניתוב לדף הרשמה
function enter() {
	let arrIn = document.querySelectorAll('#form2 input')
	let mail = arrIn[0].value
	let pass = arrIn[1].value
	let arr = localStorage.getItem('myCustemrs')
	arr = JSON.parse(arr)
	let j = 0;
	for (; j < arr.length && arr[j].email != mail; j++);
	if (j == arr.length) {
		alert('משתמש זה אינו קיים במערכת, הינך מועבר להרשמה')
		container.classList.add("right-panel-active");
	}

	else {
		if (arr[j].password == pass) {
			sessionStorage.setItem('last', arr[j].firstName)
			window.location = "../html/home.html"
		}
		else
			alert('הסיסמה אינה נכונה, נסה שנית')
	}
}

//בדיקה שכל השדות מלאים
let checkF = 0
function checkFrom(arrIn) {
	for (; checkF < arrIn.length; checkF++) {
		if (arrIn[checkF].value == "")
			return
	}
}




