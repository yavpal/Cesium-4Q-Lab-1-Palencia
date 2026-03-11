function validateForm(){
    let customer = document.forms["checkout-form"]["customer"].value
    let item = document.forms["checkout-form"]["orderItem"].value

    if(customer.trim() == ""){
        alert("Name is required!")
        return false
    }

    if(item.trim() == ""){
        alert("Please type the item you want")
        return false
    }

    return true
}