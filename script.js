let allProducts = localStorage['temuProducts'] ? JSON.parse(localStorage['temuProducts']) : []
displayProducts()

let editIndex;

const addProduct = () => {
    // alert(0)
    let name = productName.value
    let quantity = productQuantity.value
    let price = productPrice.value

    if (name.trim() == '' || quantity == '' || price == '') {
        alert('Fill in all the inputs')
    } else {
        // console.log(name, quantity, price);
        let products = {name, quantity, price }
        // console.log(products);

        allProducts.push(products)
        localStorage.setItem('temuProducts', JSON.stringify(allProducts))
        console.log(allProducts);
        displayProducts()
        productName.value = ''
        productQuantity.value = ''
        productPrice.value = ''

    }
}

let form = document.getElementById('form')
form.addEventListener('keydown', function(event){
    if(event.key === 'Enter'){
        event.preventDefault()
        addProduct()
    }
})

function displayProducts() {
    if(localStorage['temuProducts'] != undefined){
        document.getElementById('displayProduct').innerHTML = `<tr>
                                        <th>Product Name</th>
                                        <th>Product Available</th>
                                        <th>Price</th>
                                        <th>Action</th>
                                </tr>`
        for (let i = 0; i < allProducts.length; i++) {
            table =   `<tr>
                            <td>${allProducts[i].name}</td>
                            <td>${allProducts[i].quantity}</td>
                            <td>${allProducts[i].price}</td>
                            <td> <button class='btn btn-danger me-5 fw-bold' onclick='deleteProduct(${i})'>DELETE</button>
                             <button class='btn btn-warning text-light ms-5 fw-bold' onclick='editProduct(${i})'  data-bs-toggle="modal" data-bs-target="#exampleModal">Edit</button></td>
                        </tr>`
            document.getElementById('displayProduct').innerHTML += table
       }
    } else{
        document.getElementById('displayProduct').innerHTML = `<p class='alert alert-danger text-center fw-bold'>NO PRODUCTS ADDED YET</p>`
    }
    
}

function deleteProduct(i){
    let check = confirm('Are you sure you want to delete this item?');
    if(check){
        allProducts.splice(i, 1)
        localStorage.setItem('temuProducts', JSON.stringify(allProducts))
        displayProducts()
    } else{
        displayProducts()
    }
}
function editProduct(i){
    // console.log(i);
    editIndex = i;
    document.getElementById('productName2').value =  allProducts[i].name
    document.getElementById('productQuantity2').value =  allProducts[i].quantity
    document.getElementById('productPrice2').value =  allProducts[i].price
}

function actualEdit(){
    let name = productName2.value
    let quantity = productQuantity2.value
    let price = productPrice2.value

    if (name.trim() == '' || quantity == '' || price == '') {
        alert('Fill in all the inputs')
    } else {
        // console.log(name, quantity, price);
        let products = { name, quantity, price }
        console.log(products);

        allProducts.splice(editIndex, 1, products)
        localStorage.setItem('temuProducts', JSON.stringify(allProducts))
        // console.log(allProducts);
        displayProducts()
        productName2.value = ''
        productQuantity2.value = ''
        productPrice2.value = ''
    }
}

