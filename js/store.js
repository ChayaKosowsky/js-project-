//הצגת כל המוצרים על המסך בהתאם לסינון 
//filter שולף את המוצרים מ 
function getAll() {
    let b= document.getElementsByTagName('body')[0]
    //תגית מוסתרת של - "המוצר נוסף בהצלחה"
    let mess=document.createElement('h1')
    mess.innerText="המוצר נוסף לסל בהצלחה"
    mess.id="mess"
    mess.style.position="fixed"
    mess.hidden=true
    b.appendChild(mess)
//הצגת המתנפחים
    let sec = document.getElementsByTagName('section')[0]
    sec.className = "product-container"
    let arrR = localStorage.getItem('filter')
    arrR = JSON.parse(arrR)
    let cat = arrR[0].category
    let title = document.createElement('p')
    title.innerText = cat
    let sec1=document.createElement('section')
    sec.appendChild(title)

    for (let i = 0; i < arrR.length; i++) {
        if (arrR[i].category != cat) {
            cat = arrR[i].category
            title = document.createElement('p')
            title.innerText = cat
            sec.appendChild(title)
        }

        let d = document.createElement('div')
        d.className = "product-card"
        let p1 = document.createElement('p')
        let pic = document.createElement('img')
        pic.className = "product-image"
        pic.src = '../pics/' + arrR[i].img + '.jpg'
        let itemS = JSON.stringify(arrR[i])
        pic.setAttribute('data-item', itemS)
        d.appendChild(pic)
        let n1 = arrR[i].name
        n1.className = "product-name"
        let p2 = document.createElement('p')
        let pr = arrR[i].price
        pr.className = "product-price"
        p1.innerText = arrR[i].name
        p2.innerText = arrR[i].price + " שח"
        d.appendChild(p1)
        d.appendChild(p2)

        sec.appendChild(d)
        let b1 = document.createElement('button')
        b1.innerText = "פרטים נוספים"
        pic.addEventListener('click', details)
        //כפתור הוספה לסל
        let b2 = document.createElement('button')
        b2.className = "add-to-cart-button"
        b2.innerText = "הוספה לסל"
        b2.addEventListener('click', add)
        b2.setAttribute('data-item', itemS)
        d.appendChild(b2)
    }
}

//שומר את הפריט אותה בחרו במחסנית, ומעביר לדף  פרטים נוספים
function details() {
    let item = event.currentTarget.getAttribute('data-item')
    let itemStr = sessionStorage.setItem('myItem', item)
    window.location = '../html/details.html'
}

//מוסיף את המוצר הבחר לסל הקניות
function add() {
    //מציג לשתי שניות - "המוצר נוסף בהצלחה"
    document.getElementById('mess').hidden=false
    setTimeout(() => dellHe(), 1500)
    let rent = event.currentTarget.getAttribute('data-item');
    let str = sessionStorage.setItem('newItem', rent)
    let newP = sessionStorage.getItem('newItem')
    newP = JSON.parse(newP)
    newP.amount+=1
    // if(newP.amount==NaN)
    // newP.amount=1;

    let arrS = sessionStorage.getItem('myShoppingList')
    if (arrS == null)
        arrS = [newP]
    else {
        arrS = JSON.parse(arrS)
        arrS.push(newP)

    }
    arrS = JSON.stringify(arrS)
    sessionStorage.setItem('myShoppingList', arrS)

}
//הסתרה של ההודעה - "נוסף לסל"
//במקרה שהמשתמש הוסיף מוצר לסל מתוך פרטים נוספים - מחזיר אוטומטי לחנות
function dellHe() {
    let mess = document.getElementById('mess')
    mess.hidden = true
    let but=document.getElementById('addB')
    if(but!=null && but.innerText=="הוסף לסל")
    window.history.back()}









