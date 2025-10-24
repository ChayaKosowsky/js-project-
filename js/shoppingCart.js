let sumAll = 0;
let sum = 0

//מיצרת את סל הקניות
function shoppingCart() {
    let arrAll = sessionStorage.getItem('myShoppingList')
    arrAll = JSON.parse(arrAll)
    let b = document.getElementsByTagName('body')[0]
    let art = document.createElement('article')
    b.appendChild(art)
    for (let i = 0; i < arrAll.length; i++) {
        let d = document.createElement('div')
        d.id = arrAll[i].name
        art.appendChild(d)
        //תמונה
        let pic = document.createElement('img')
        pic.src = "../pics/" + arrAll[i].img + ".jpg"
        d.appendChild(pic)
        //  שם - כותרת
        let name = document.createElement('h3')
        name.innerText = arrAll[i].name
        d.appendChild(name)
        //מחיר
        let price = document.createElement('h3')
        price.innerText = " מחיר ליחידה: " + arrAll[i].price + " שח "
        d.appendChild(price)
        //שינוי כמות
        let inp = document.createElement('input')
        inp.type = 'number'
        inp.value = "1"
        let but = document.createElement("button")
        but.innerText = "עדכון כמות"
        //מחיקה מהסל
        let delli = document.createElement('button')
        delli.innerText = "x"
        delli.id = "delli"
        delli.style.borderRadius = 80 %
        inp.addEventListener('change', () => sumI(i, arrAll[i].price))
        inp.addEventListener('change', () => chekInp(i))
        but.addEventListener('click', () => dellP(i, arrAll[i].name, "val"))
        but.addEventListener('click', calcSumAll)
        delli.addEventListener('click', () => dellP(i, arrAll[i].name, "delli"))
        delli.addEventListener('click', calcSumAll)

        d.appendChild(inp)
        d.appendChild(but)
        d.appendChild(delli)
        let pSum = document.createElement('p')
        pSum.id = "p" + i
        d.appendChild(pSum)
        sumAll += arrAll[i].price
    }
    //סך לתשלום
    let hSumAll = document.createElement('h1')
    hSumAll.id = "sa"
    hSumAll.innerText = "סך הכל לתשלום להזמנה זו: " + sumAll + " שח"
    art.appendChild(hSumAll)
    let bPay = document.createElement('button')
    //כפתור סיום
    bPay.innerText = "לסיום הזמנה ומעבר לתשלום"
    b.appendChild(bPay)
    bPay.addEventListener('click', payment)
}

//בודק שקלט כמות הזמנה גדול או שווה ל- 0
function chekInp(i) {
    if (event.currentTarget.value < 0) {
        event.currentTarget.value=0
    }
}


//פונקציה הסרה מהסל
//x במקרה שכמות ההזמנה היא 0 המוצר נמחק מהסל וכן בלחיצה על 
function dellP(i, idName, f) {
    let inp = document.getElementsByTagName("input")[i]
    if (f == 'val') {
        if (inp.value == 0)
            f = true;
    }
    else if (f == 'delli')
        f = true
    else
        f = false
    if (f == true) {
        console.log(event.currentTarget.value);
        let list = sessionStorage.getItem('myShoppingList')
        list = JSON.parse(list)
        list.splice(i, 1);
        sessionStorage.setItem("myShoppingList", JSON.stringify(list));
        let toDell = document.getElementById(idName)
        toDell.innerHTML = ""
        let toDell1 = document.getElementById(idName)
    }
}


//פונקציית חישוב סה"כ מחיר למוצר בודד
function sumI(i, price) {
    sum = event.currentTarget.value * price
    let ps = document.getElementById('p' + i)
    ps.innerText = "סך הכל: " + sum
}

//פונקצית חישוב סה"כ לתשלום לזמנה זו
function calcSumAll() {
    sumAll = 0
    let arrAll = sessionStorage.getItem('myShoppingList')
    arrAll = JSON.parse(arrAll)
    for (let j = 0; j < arrAll.length; j++) {
        let inp = document.getElementsByTagName('input')[j]
        if(inp.value!=null)
        sumAll += arrAll[j].price * inp.value
    else
        sumAll=0;
    }
    let h1 = document.getElementById('sa')
    h1.innerText = "סך הכל לתשלום להזמנה זו: " + sumAll + " שח"
}
//בלחיצה על מעבר לתשלום בדיקה האם המשתמש נרשם למערכת 
//אם לא מעביר להרשמה
function payment() {
    if (sessionStorage.getItem('last') == null || sessionStorage.getItem('last') == 'אורח') {
        alert("לא נכנסת למערכת, הינך מועבר לכניסה")
        window.location = "../html/register.html"
    }
    else
        window.location = "../html/payment.html"
}



