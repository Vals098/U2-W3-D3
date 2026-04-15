const getBooks = function () {
  fetch("https://striveschool-api.herokuapp.com/books", {})
    .then((response) => {
      console.log("response", response)
      if (response.ok) {
        return response.json()
      } else {
        throw new Error("Got answer but error!", response.status)
      }
    })
    .then((data) => {
      console.log("Book array", data)
      // const library = document.getElementsByClassName('library') list
      const library = document.querySelector(".library .row")
      data.forEach((book) => {
        const card = document.createElement("div")
        card.classList.add("card", "col-6", "col-md-4", "col-lg-3")

        card.innerHTML = `
        <div class="card h-100">
      <img src="${book.img}" class="card-img-top" alt="book cover" />
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${book.title}</h5>
        <p class="card-text">${book.category}</p>
        <h4>${book.price} €</h4>
        <button class="btn btn-info mt-auto">Add to Cart</button>
        <button class="btn btn-warning mt-auto remove">Remove</button>
      </div>
    </div>`

    card.querySelector('.remove').addEventListener('click', () => {
        card.remove()
    })

    library.appendChild(card)
      })
    })
    .catch((error) => {
        console.log('ERROR', error)
    })
}

getBooks()
