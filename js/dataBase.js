// DATABASE+פונקציה לשמירת כל המידע
// sessionStorage מערך המוצרים, בטעינה כל המוצרים יכנסו ל
let counter = 101
let arrRental = [
    { id: counter++, category: "מתנפחים לילדים", name: "פיל", price: 250,   age: "3-7", size: "2x2", img: "פיל" },
    { id: counter++, category: "מתנפחים לילדים", name: "קרנבל", price: 250,   age: "3-7", size: "2.5x2", img: "קרנבל" },
    { id: counter++, category: "מתנפחים לילדים", name: "ספיידרמן", price: 250,   age: "3-7", size: "1.5x2", img: "ספיידרמן" },
    { id: counter++, category: "מתנפחים לילדים", name: "ספארי", price: 250,   age: "3-7", size: "2.8x3", img: "ספארי גדול" },
    { id: counter++, category: "מתנפחים לילדים", name: "טירה גדולה", price: 250,   age: "3-7", size: "3.7x2", img: "טירה גדולה" },
    { id: counter++, category: "מתנפחים לילדים", name: "טירת דגים", price: 250,   age: "3-7", size: "2.3x3", img: "טירת דגים" },
    { id: counter++, category: "מתנפחים לילדים", name: "אתגרון", price: 250,   age: "3-7", size: "1.5x.1.5", img: "אתגרון גדול" },
    { id: counter++, category: "מתנפחים לילדים", name: "חד קרן", price: 250,   age: "3-7", size: "1.4x1.2", img: "חד קרן" },
    { id: counter++, category: "מתנפחים לילדים", name: "מריו", price: 250,   age: "3-7", size: "1.5x.1.5", img: "סופר מריו" },
    { id: counter++, category: "מתנפחים לנוער", name: "בנג'י ראן", price: 300,   age: "3-14", size: "2.3x3", img: "בנגי ראן" },
    { id: counter++, category: "מתנפחים לנוער", name: "הישרדות", price: 300,   age: "3-14", size: "2.8x2.3", img: "הישרדות" },
    { id: counter++, category: "מתנפחים לנוער", name: "קיר טיפוס", price: 300,   age: "3-14", size: "3x2", img: "קיר טיפוס" },
    { id: counter++, category: "מתנפחים לנוער", name: "קליעה למטרה", price: 300,   age: "3-14", size: "3x2", img: "קליעה למטרה ענק" },
    { id: counter++, category: "מתנפחים לנוער", name: "קרקס", price: 300,   age: "3-14", size: "1.8x2", img: "קרקס יריד" },
    { id: counter++, category: "מתנפחים לנוער", name: "כדורסל זוגי", price: 300,   age: "3-14", size: "2x2", img: "כדורסל זוגי" },
    { id: counter++, category: "מתנפחים לנוער", name: "טבעות להשחלה", price: 300,   age: "3-14", size: "2.5x2.5", img: "טבעות להשחלה" },
    { id: counter++, category: "מתנפחים לנוער", name: "גמבו ספורט", price: 300,   age: "3-14", size: "2.3x1.8", img: "גמבו ספורט" },
    { id: counter++, category: "מתנפחים לנוער", name: "מיני סלייד", price: 300,   age: "3-14", size: "1.5x1.6", img: "מיני סלייד" },
    { id: counter++, category: "מתנפחי מים", name: "טום וגרי", price: 350,   age: "5-7", size: "2x2.2", img: "מים טום וגרי" },
    { id: counter++, category: "מתנפחי מים", name: "בריכת כדורסל", price: 350,   age: "5-16", size: "1.9x2.4", img: "מים כדורגל" },
    { id: counter++, category: "מתנפחי מים", name: "מגלשת דקלים", price: 350,   age: "5-16", size: "3x2.3", img: "מים מגלשת דקלים" },
    { id: counter++, category: "מתנפחי מים", name: "מגלשת אקסטרים", price: 350,   age: "5-16", size: "2.5x2.8", img: "מים מגלשת טייפוןאקסארים" },
    { id: counter++, category: "מתנפחי מים", name: "מגלשת קצף", price: 350,   age: "5-16", size: "2x2", img: "מים מגלשת קצף" },
    { id: counter++, category: "מתנפחי מים", name: "בוב ספוג", price: 350,   age: "5-7", size: "1.7x1.9", img: "בוב ספוג" },

    { id: counter++,category: "דוכני מזון", name: "פנקייק", price: 400,   age: "", size: "", img: "1" },
    { id: counter++, category: "דוכני מזון", name: "ופל בלגי", price: 430,   age: "", size: "", img: "2" },
    { id: counter++, category: "דוכני מזון", name: "ברד", price: 380,   age: "", size: "", img: "3" },
    { id: counter++, category: "דוכני מזון", name: "פופקורן", price: 280,   age: "", size: "", img: "4" },
    { id: counter++, category: "דוכני מזון", name: "ימבמבם", price: 300,   age: "", size: "", img: "5" },
    { id: counter++, category: "דוכני מזון", name: "דונאטס", price: 400,   age: "", size: "", img: "6" },
    { id: counter++, category: "דוכני מזון", name: "אייס קפה", price: 360,   age: "", size: "", img: "7" },
    { id: counter++, category: "דוכני מזון", name: "תירס", price: 390,   age: "", size: "", img: "8" },
    { id: counter++, category: "דוכני מזון", name: "צ'יפס", price: 420,   age: "", size: "", img: "9" },

    { id: counter++, category: "שולחנות משחק", name: "פינג פונג", price: 500,   age: "", size: "", img: "פינג פונג" },
    { id: counter++, category: "שולחנות משחק", name: "פינג פונג מרובע", price: 450,   age: "", size: "", img: "פינג פונג מרובע" },
    { id: counter++, category: "שולחנות משחק", name: "סנוקר", price: 470,   age: "", size: "", img: "סנוקר" },
    { id: counter++, category: "שולחנות משחק", name: "כדורסל זוגי", price: 520,   age: "", size: "", img: "1כדורסל זוגי" },
    { id: counter++, category: "שולחנות משחק", name: "כדורגל", price: 480,   age: "", size: "", img: "כדורגל" },
    { id: counter++, category: "שולחנות משחק", name: "כדורגל ענק", price: 550,   age: "", size: "", img: "כדורגל ענק" },
    { id: counter++, category: "שולחנות משחק", name: "הוקי אויר", price: 520,   age: "", size: "", img: "הוקי אויר" },
    { id: counter++, category: "שולחנות משחק", name: "הוקי אויר משולש", price: 460,   age: "", size: "", img: "הוקי אויר משולש" },
    { id: counter++, category: "שולחנות משחק", name: "גע באור", price: 540,   age: "", size: "", img: "גע באור" }
]




    function saveArrays(){
        let am=0
    //שמירת המוצרים
    for(let i=0;i<arrRental.length;i++){       
        let newP={
            id:arrRental[i].id,
            category:arrRental[i].category,
            name:arrRental[i].name,
            price:arrRental[i].price,
            price2:arrRental[i].priseActivitor,
            age:arrRental[i].age,
            size:arrRental[i].size,
            img:arrRental[i].img,
        }       
        let arrR=localStorage.getItem('rental')
        if(arrR==null)
            arrR=[newP]
        else{
            arrR=JSON.parse(arrR)
            arrR.push(newP)
           
        }
        arrR=JSON.stringify(arrR)
        localStorage.setItem('rental',arrR)
    }
}

function load() {
    if(localStorage.getItem('rental')==null){
    saveArrays();
}
}

load()








