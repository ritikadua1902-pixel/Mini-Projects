let cart=JSON.parse(localStorage.getItem("myCart"))||[]
let arr=[
    {
        productId:"101",
        productItem:"Samosa",
        price:"10"
    },
    {
        productId:"102",
        productItem:"Burger",
        price:"50"
    },
    {
        productId:"103",
        productItem:"Pizza",
        price:"150"
    }
]
const tbody=document.getElementById("tbody")
const addToCartButton=document.querySelector("button")
const productFilter=document.getElementById("productFilter")
const productPrice=document.getElementById("productPrice")
const productQty=document.getElementById("productQuantity")
const totalItems=document.getElementById("totalitems")
const subTotal=document.getElementById("subtotal")
const gst=document.getElementById("gst")
const grandTotal=document.getElementById("grandtotal")
const invoiceButton=document.getElementById("invoicebutton")
const invoiceDetails=document.getElementById("invoicedetails")

function getData(val){
    const product=arr.filter((data)=>data.productId==val)
    if(product.length<=0){
        window.alert("Invalid Product Id...")
        return;
    }
    else{
        productFilter.value=product[0].productItem
        productPrice.value=product[0].price
        productQty.focus()

    }
}
function renderData(){
    cart.forEach(item=>{
        const tr=tbody.insertRow()
        tr.setAttribute("data-id",item.Id)

        let descriptionTd=tr.insertCell(0)
        descriptionTd.textContent=item.ProductName

        let priceTd=tr.insertCell(1)
        priceTd.textContent=item.ProductPrice

        let quantityTd=tr.insertCell(2)
        quantityTd.textContent=item.Quantity

        let totalTd=tr.insertCell(3)
        totalTd.textContent=item.total

        let actionTd=tr.insertCell(4)
        actionTd.innerHTML=`<button class="deleteBtn" aria-lable="Delete">&#10060</button>`

    })
}

function totalCalculate(){

    let st=0.0
    let tax=0.0
    totalItems.textContent=cart.length
    cart.forEach(item=>st+=parseFloat(item.total))
    tax=0.18*st

    subTotal.textContent=st.toFixed(2)
    gst.textContent=tax.toFixed(2)

    grandTotal.textContent=(st+tax).toFixed(2)
}
document.addEventListener("DOMContentLoaded",()=>{
    renderData()
    totalCalculate()
    productFilter.focus()
})
function saveCartToLocalStorage(){
    localStorage.setItem("myCart",JSON.stringify(cart))
}
function addData(desc,price,qty){

    const tr=tbody.insertRow()
    let uniqueId=Date.now().toString()
    tr.setAttribute("data-id",uniqueId)
    let descriptionTd=tr.insertCell(0)
    descriptionTd.textContent=productFilter.value

    let priceTd=tr.insertCell(1)
    priceTd.textContent=productPrice.value

    let quantityTd=tr.insertCell(2)
    quantityTd.textContent=productQuantity.value

    let totalTd=tr.insertCell(3)
    totalTd.textContent=(price*qty).toFixed(2)

    let actionTd=tr.insertCell(4)
    actionTd.innerHTML=`<button class="deleteBtn" aria-lable="Delete">&#10060</button>`
    const item={
        Id:uniqueId,
        ProductName:desc,
        ProductPrice:price,
        Quantity:qty,
        total:(price*qty).toFixed(2)
    }

    cart.push(item)
    saveCartToLocalStorage()
    totalCalculate()
    tr.append(descriptionTd,priceTd,quantityTd,totalTd,actionTd)

    tbody.appendChild(tr)
}

function generateInvoice(){
    if(cart.length==0){
        alert("Cart is Empty...")
        return ;
    }
    const Invoice=Date.now()
    const date=new Date()

    let subTotalAmount=0;
    cart.forEach((item)=>{
        subTotalAmount+=parseFloat(item.total)
    })

    let gstAmount=subTotalAmount*0.18
    let grandTotalAmount=subTotalAmount+gstAmount

    let invoice={
        Invoice:Invoice,
        dateTime:date,
        item:cart,
        subTotal:subTotalAmount.toFixed(2),
        gstAmount:gstAmount.toFixed(2),
        grandTotal:grandTotalAmount.toFixed(2)
    }
    
    let invoices=JSON.parse(localStorage.getItem("invoices"))||[]

    if(!Array.isArray(invoices)){
    invoices = [];
}
    invoices.push(invoice)
    localStorage.setItem("invoices",JSON.stringify(invoices))

    invoiceDetails.innerHTML=`
    <h2>Invoice</h2>
    <p>Invoice Number :${Invoice}</p>
    <p>Date and Time: ${date}</p>
    <table>
        <th>Product Name</th>
        <th>Price</th>
        <th>Quantity</th>
        <th>Total</th>

        ${
            cart.map((item)=>{
                return `
                <tr>
                    <td>${item.ProductName}</td>
                    <td>${item.ProductPrice}</td>
                    <td>${item.Quantity}</td>
                    <td>${item.total}</td>
                </tr>
                
                `
            }).join("")
        }
    </table>

    <h3>Sub Total Amount: ${subTotalAmount}</h3>
    <h3>GST Amount: ${gstAmount.toFixed(2)}</h3>
    <h3>Grand Total Amount: ${grandTotalAmount.toFixed(2)}</h3>
    `
}

productFilter.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"&&e.target.value!==""){
        getData(e.target.value)
    }
})

addToCartButton.addEventListener("click",()=>{
    if(productFilter.value==""||productPrice.value==""||productQuantity.value==""){
        alert("Please fill all the fields...")
        return ;
    }

    addData(productFilter.value,productPrice.value,productQty.value)

    productFilter.value=""
    productPrice.value=""
    productQuantity.value=""

    productFilter.focus()
})

tbody.addEventListener("click",(e)=>{
    const button=e.target.closest(".deleteBtn")
    if(button){
        const row=button.closest("tr")
        const rowId=row.getAttribute("data-id")
        cart=cart.filter(data=>data.Id!==rowId)
        saveCartToLocalStorage()
        totalCalculate()
        row.remove()
    }
})

invoiceButton.addEventListener("click",generateInvoice)