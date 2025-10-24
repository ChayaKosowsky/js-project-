//מציג על המסך פרטים נוספים למוצר הנבחר
function showDetalis() {
    let b = document.getElementsByTagName('body')[0]
    //תגית מוסתרת של "נוסף לסל" שתתגלה בעת לחיצה על הוסף לסל
    let mess = document.createElement('h1')
    mess.innerText = "המוצר נוסף לסל בהצלחה"
    mess.id = "mess"
    mess.style.position = "fixed"
    mess.hidden = true
    b.appendChild(mess)
    //
    let item = sessionStorage.getItem('myItem')
    item = JSON.parse(item)
    let d = document.createElement('div')
    b.appendChild(d);
    let titleName = document.createElement('h1')
    titleName.innerText = item.name
    d.appendChild(titleName)
    let pic = document.createElement('img')
    pic.src = '../pics/' + item.img + '.jpg'
    d.appendChild(pic)
    let p = document.createElement('p')
    d.appendChild(p)
    let price = document.createElement('h3')
    price.innerText = "מחיר:" + item.price

    let age = document.createElement('h3')
    age.innerText = "מתאים לגילאי:" + item.age
    let size = document.createElement('h3')
    size.innerText = item.size + " :מידות המתקן "
    p.appendChild(price)

    p.appendChild(age)
    p.appendChild(size)


    let bu1 = document.createElement('button')
    bu1.addEventListener('click', goBack)
    bu1.innerText = 'לחזרה לחנות'
    d.appendChild(bu1)
    let bu2 = document.createElement('button')
    let itemS = JSON.stringify(item)
    bu2.setAttribute('data-item', itemS)
    bu2.addEventListener('click', add)
    bu2.innerText = 'הוסף לסל'
    bu2.id="addB"
    d.appendChild(bu2)
}
//פונקציה חזרה לחנות (לאחר הוספה לסל, ולאחר לחיצה על חזרה לחנות)
function goBack() {
    window.history.back()
}



