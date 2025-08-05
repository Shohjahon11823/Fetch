let ota = document.querySelector(".ota");
fetch("https://jsonplaceholder.typicode.com/users")
  .then((javob) => javob.json())
  .then((malumot) => {
    console.log( malumot.products);
    malumot.map((mahsulot) => {
      let card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
            <p>Ismi: ${mahsulot.name} </p>
            <p>Username: ${mahsulot.username} </p>
            <p>Manzil: ${mahsulot.street} </p>
            <p>Email: ${mahsulot.email} </p>
        </div>
    `;
      ota.append(card);
    });
  });