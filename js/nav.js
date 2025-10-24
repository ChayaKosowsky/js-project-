

//פונקציה שמיצרת את התפריט בזמן ריצה, מקושרת בזמן טעינה לכל הדפים
function createNav() {

    //שהשם משתמש יהיה חלק מהנב 
    let b = document.getElementsByTagName('body')[0]
    let head = document.createElement('header')
    head.className = "container"
    let n = document.createElement('nav')
    n.style.position="fixed"
    let u1 = document.createElement('ul')
    let log = document.createElement('li')
    log.innerText = "log in"
    log.addEventListener('click',goLogIn)
    let u11 = document.createElement('ul')
    let i2 = document.createElement('i')
    i2.className = "fa-brands fa-pinterest-p"
    let home = document.createElement('li')
    home.innerText = "בית"
    home.addEventListener('click', goHome)
    let store = document.createElement('li')
    store.innerText = "חנות"
    store.addEventListener('click', setInFilter)
    store.addEventListener('click', goStore)
    let u12 = document.createElement('ul')
    let cart = document.createElement('li')
    cart.addEventListener('click', goMyPackage)
    cart.innerText = "סל הקניות"
    let setting = document.createElement('li')
    setting.addEventListener('click', goArticleOfTheCompany)
    setting.innerText = "הגדרות אישיות"
    //שם המשתמש יוצג בתפריט
    let last = sessionStorage.getItem('last')
    let ll = document.createElement('li')
    if (last == null)
        ll.innerText = "שלום אורח"
    else {
        ll.innerText = "שלום, " + last
    }



    b.appendChild(head)
    head.appendChild(n)
    let imggg = document.createElement('img')
    imggg.src = "../pics/לוגו נב.jpg";
    u1.appendChild(imggg)
    n.appendChild(u1)
    u1.appendChild(log)
    u1.appendChild(home)
    u1.appendChild(store)
    u1.appendChild(cart)
    u1.appendChild(setting)
    u1.appendChild(ll)
}

//קישורים לתפריט
function goLogIn() {
    window.location = "../html/register.html"
}

function goHome() {
    window.location = "../html/home.html"
}

function goStore() {
    window.location = "../html/store.html"
}

function goMyPackage() {
    window.location = "../html/shoppingCart.html"
}

function goArticleOfTheCompany() {
    window.location = "../html/privateSetting.html"
}


//filter בלחיצה על חנות כל מוצרי החנות נשמרים ב 
function setInFilter(){
    let arrR = localStorage.getItem('rental')
    arrR = JSON.parse(arrR)
    
    let arrF = localStorage.getItem('filter')

    if (arrF != null) {
        let old = localStorage.getItem('filter')
        old = JSON.parse(old)
        old.splice(0, arrF.length);
        localStorage.setItem("filter", JSON.stringify(old));
    }

    arrF = localStorage.getItem('filter')

    //שמירת המוצרים הנבחרים
    for (let i = 0; i < arrR.length; i++) {
        let newP = {
            id: arrR[i].id,
            category: arrR[i].category,
            name: arrR[i].name,
            price: arrR[i].price,
            age: arrR[i].age,
            size: arrR[i].size,
            img: arrR[i].img,

        }
        if (arrF == null)
            arrF = [newP]
        else {
            arrF = JSON.parse(arrF)
            arrF.push(newP)

        }
        arrF = JSON.stringify(arrF)
        localStorage.setItem('filter', arrF)
    }
}
