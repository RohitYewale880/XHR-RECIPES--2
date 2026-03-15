let cl = console.log;

let recipeForm = document.getElementById('recipeForm')
let recipeContainer = document.getElementById('recipeContainer')
let spinner = document.getElementById('spinner')
let namecontrol = document.getElementById('name')
let cuisine = document.getElementById('cuisine')
let difficulty = document.getElementById('difficulty')
let calories = document.getElementById('calories')
let image = document.getElementById('image')
let ingredients = document.getElementById('ingredients')
let instructions = document.getElementById('instructions')
let btnsubmit = document.getElementById('btnsubmit')
let btnupdate = document.getElementById('btnupdate')

let base_url = `https://dummyjson.com`
let recipes_url = `${base_url}/recipes`

function togglespinner() {
    spinner.classList.toggle('d-none')
}

function snakbar(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 2500
    });
}


function fetchitem() {
    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('GET', recipes_url, true)
    xhr.send(null)
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)
            createcard(res.recipes)
            togglespinner()
        }
        else {
            cl(err)
            togglespinner()
        }
    }
}

fetchitem()

//READ
function createcard(array) {
    let result = ``
    array.forEach(ele => {
        result += `
            <div class="col-md-4 mt-4" id="${ele.id}">
                <div class="card h-100">
                    <div class="card-header">
                        <img src="${ele.image}" class="card-img-top">
                    </div>
                    <div class="card-body">
                        <h5>${ele.name}</h5>
                        <p><b>Cuisine:</b> ${ele.cuisine}</p>
                        <p><b>Difficulty:</b> ${ele.difficulty}</p>
                        <p><b>Calories:</b> ${ele.caloriesPerServing}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-warning btn-sm" onclick="onEdit(this)">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">
                            Delete
                        </button>
                        </div>
                    </div>
                </div>

            </div>
        `
    });
    recipeContainer.innerHTML = result
}

//CREATE
function onformsubmit(eve) {
    eve.preventDefault()

    let obj = {
        name: namecontrol.value,
        ingredients: [
            ingredients.value
        ],
        instructions: [
            instructions.value
        ],
        prepTimeMinutes: 20,
        cookTimeMinutes: 15,
        servings: 4,
        difficulty: difficulty.value,
        cuisine: cuisine.value,
        caloriesPerServing: calories.value,
        tags: [
            "Pizza",
            "Italian"
        ],
        userId: 166,
        image: image.value,
        rating: 4.6,
        reviewCount: 98,
        mealType: [
            "Dinner"
        ]
    }

    recipeForm.reset()

    let add_url = `${base_url}/recipes/add` //here one add params in important in the dummyjson.com

    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('POST', add_url, true)
    xhr.send(JSON.stringify(obj))
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)

            cl(res)

            let card = document.createElement('div')
            card.className = `col-md-4 mt-4`
            card.id = res.id
            card.innerHTML = `
                <div class="card h-100">
                    <div class="card-header">
                        <img src="${obj.image}" class="card-img-top">
                    </div>
                    <div class="card-body">
                        <h5>${obj.name}</h5>
                        <p><b>Cuisine:</b> ${obj.cuisine}</p>
                        <p><b>Difficulty:</b> ${obj.difficulty}</p>
                        <p><b>Calories:</b> ${obj.caloriesPerServing}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-warning btn-sm" onclick="onEdit(this)">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">
                            Delete
                        </button>
                        </div>
                    </div>
                </div>
            `

            recipeContainer.prepend(card)
            togglespinner()
            snakbar(`The reciepe ${obj.name} is Added successfully...`, 'success')
        } else {
            cl(err)
            togglespinner()
            snakbar(`Something went wrong..`, 'error')
        }
    }
}

//REMOVE
function onRemove(eve) {
    let remove_id = eve.closest('.col-md-4').id

    Swal.fire({
        title: "Are you sure do you want to delete this item..",
        showCancelButton: true,
        confirmButtonText: "Remove",
    }).then((result) => {
        if (result.isConfirmed) {
            let remove_url = `${base_url}/recipes/${remove_id}`

            togglespinner()
            let xhr = new XMLHttpRequest()
            xhr.open('DELETE', remove_url, true)
            xhr.send(null)
            xhr.onload = function(){
                if(xhr.status >= 200 && xhr.status <= 299){
                    let res = JSON.parse(xhr.response)

                    eve.closest('.col-md-4').remove()
                    togglespinner()
                    snakbar(`The item is removed successfully...`, 'success')
                }else{
                    togglespinner()
                    snakbar(`Something went wrong...`, 'error')
                }
            }
        }
    });
}

//EDIT
function onEdit(eve){
    let edit_id = eve.closest('.col-md-4').id
    localStorage.setItem('edit_id', edit_id)
    let edit_url = `${base_url}/recipes/${edit_id}`

    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('GET', edit_url, true)
    xhr.send(null)
    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            
            namecontrol.value = res.name 
            cuisine.value = res.cuisine 
            difficulty.value = res.difficulty 
            calories.value = res.caloriesPerServing 
            image.value = res.image 
            ingredients.value = res.ingredients 
            instructions.value = res.instructions 

            btnsubmit.classList.add('d-none')
            btnupdate.classList.remove('d-none')

            togglespinner()
        }else{
            togglespinner()
            snakbar(`Something went wrong..`, 'error')
        }
    }
}

//update
function onupdateitem(eve){
    let update_id = localStorage.getItem('edit_id')
    localStorage.removeItem('edit_id');

    let updated_obj = {
        name: namecontrol.value,
        ingredients: [
            ingredients.value
        ],
        instructions: [
            instructions.value
        ],
        prepTimeMinutes: 20,
        cookTimeMinutes: 15,
        servings: 4,
        difficulty: difficulty.value,
        cuisine: cuisine.value,
        caloriesPerServing: calories.value,
        tags: [
            "Pizza",
            "Italian"
        ],
        userId: 166,
        image: image.value,
        rating: 4.6,
        reviewCount: 98,
        mealType: [
            "Dinner"
        ]
    }

    let update_url = `${base_url}/recipes/${update_id}`

    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('PATCH', update_url, true)
    xhr.send(JSON.stringify(updated_obj))
    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            recipeForm.reset()

            let card = document.getElementById(update_id)
            let heder = card.querySelector('.card .card-header')
            heder.innerHTML = `
                 <img src="${updated_obj.image}" class="card-img-top">
            `
            let body = card.querySelector('.card .card-body')
            body.innerHTML = `
                        <h5>${updated_obj.name}</h5>
                        <p><b>Cuisine:</b> ${updated_obj.cuisine}</p>
                        <p><b>Difficulty:</b> ${updated_obj.difficulty}</p>
                        <p><b>Calories:</b> ${updated_obj.caloriesPerServing}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-warning btn-sm" onclick="onEdit(this)">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="onRemove(this)">
                            Delete
                        </button>
                        </div>
            `

            btnsubmit.classList.remove('d-none')
            btnupdate.classList.add('d-none')

            togglespinner()
            snakbar(`The item ${updated_obj.name} is updated successfully..`, 'success')
        }
        else{
            togglespinner()
            snakbar('something went wrong..', 'error')
        }
    }
    
}

recipeForm.addEventListener('submit', onformsubmit)
btnupdate.addEventListener('click', onupdateitem)






















