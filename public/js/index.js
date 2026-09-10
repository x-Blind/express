    /* ADD PRODUCT */
async function addProduct(){
    let name = document.getElementById('name').value;
    let description = document.getElementById('description').value;
    let price = document.getElementById('price').value;
    let image = document.getElementById('image').value;
    let stock = document.getElementById('stock').value;
    let category = document.getElementById('category').value;
    let weight = document.getElementById('weight').value;
    let weightUnit = document.getElementById('weightUnit').value;
    /* RESPONSE */
    let response = await fetch('/admin/products', {
        method: 'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            name,description,price,image,
            stock,category,weight,weightUnit
        }),
    })
    if(response.ok){
        alert('product has been added')
        window.location.reload()
    }
    else{
        alert('something wrong')
    }
}

    /* UPDATE PRODUCT */
async function updateProduct(){
    let updateId = document.getElementById('updateId').value;
    let updateName = document.getElementById('updateName').value;
    let updateDescription = document.getElementById('updateDescription').value;
    let updatePrice = document.getElementById('updatePrice').value;
    let updateImage = document.getElementById('updateImage').value;
    let updateStock = document.getElementById('updateStock').value;
    let updateCategory = document.getElementById('updateCategory').value;
    let updateWeight = document.getElementById('updateWeight').value;
    let updateWeightUnit = document.getElementById('updateWeightUnit').value;
    /* RESPONSE */
    let response = await fetch(`/admin/products/updates/${updateId}`, {
        method: 'PUT',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({ updateName, updateDescription,updatePrice,updateImage,
            updateStock,updateCategory,updateWeight,updateWeightUnit
        })
    })
    if(response.ok) {
        alert('Product updated successfully');
        window.location.reload();
    }
    else{
        alert('Failed to update product');
    }
}

    /* DELETE PRODUCT */
async function deleteProduct(id){
    let response = await fetch(`/admin/products/${id}`, {
        method:'DELETE',
        headers: {'Content-Type':'application/json'}
    })
    
    if(response.ok){
        alert('product has been deleted')
        window.location.reload()
    }
    else{
        alert('SOMETHING WENT WRONG')
    }
}
























