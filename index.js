function addProduct() {
    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;  
    const quantity = document.getElementById('PQuantity').value; 
    const imageInput = document.getElementById('pImage');
    const productList = document.getElementById('productList');
  
    
    if (!name || !price || !quantity) {
      alert("Please fill all fields");
      return;
    }
  
    
    const imageURL = URL.createObjectURL(imageInput.files[0]);
  
    
    const productCard = document.createElement("div");
    productCard.classList.add("card");
  
    productCard.innerHTML = `
      <img id="imgId" src="${imageURL}" alt="${name}">
      <div class="selectProduct">
       
          <h4>Product: ${name}</h4>
          <p>LKR: ${price}</p>
          <p>Stock: ${quantity}</p>
       
        <button class="btnCadd">Add to Cart</button>
      </div>`;
  
   
    productList.appendChild(productCard);
  
    
    document.getElementById('pName').value = "";
    document.getElementById('pPrice').value = "";
    document.getElementById('PQuantity').value = "";
    document.getElementById('pImage').value = "";
  }