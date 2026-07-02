interface Cart{
    id : number
    name : string
    price : number
    quantity: number

}

class CheckOut{
    private carts : Cart[] = [];
   
    //Add an item to cart
public addToCart(id: number, name: string, price: number, quantity: number) : void{
    const newCart : Cart = {id, name, price, quantity};

    this.carts.push(newCart)
    console.log (`Add an item to Cart: ${name}`)
}

//Search by Name
public sortByName(targetName: string) : Cart | null{
    this.carts.sort((a,b) => a.id - b.id);

    let left = 0
    let right = this.carts.length - 1

    while (left <= right){
        let mid = Math.floor((left + right)/2)
        let currentItem = this.carts[mid]

        if (currentItem.name == targetName){
            return currentItem;
        }

        else if (currentItem.name < targetName){
            left = mid + 1
        }
        else{
            right = mid - 1
        }
    }
    return null;
}

//Sort by Price
public sortByPrice(): void{
    this.carts.sort((a,b) => b.price - a.price)
}
  

//getting the total price in the cart
public totalPrice(): number{
    let total = 0;
  
  this.carts.forEach((item) => {
    total += item.price * item.quantity;

  });
  
  return total;
}


//remove an item from the cart 
public removeFromCart(id: number, name: string, price: number, quantity: number): void{
    const index = this.carts.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.carts.splice(index, 1);
      console.log(`Removed item with ID ${id} from the cart.`);
    } else {
      console.log(`Item with ID ${id} not found in the cart.`);
    }
}

//print the current cart into the console
public printCart(): void{
    console.log(" ----current cart list-----");
    this.carts.forEach(t=> console.log(`[ID:${t.id} - Name: ${t.name} - Price: ${formatter.format(t.price)} - Quantity: ${t.quantity}]`));
}

}


 const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',

});

//Initialize the CheckOut
const checkout = new CheckOut();
//adding to cart
checkout.addToCart(1, "fish", 10, 3);
checkout.addToCart(2, "mosquito net", 20, 5);
checkout.addToCart(3, "Zaira bag", 30, 2);
checkout.addToCart(4, "iphone17", 700, 1);
checkout.addToCart(5, "Samsung S23", 800, 1);
checkout.addToCart(6, "Macbook Pro", 2000, 1);
checkout.addToCart(7, "Bone Straight wig", 1500, 1);
checkout.addToCart(8, "Nike Airforce", 200, 1);



//checking total in cart
 console.log(`Total Price in cart: ${formatter.format(checkout.totalPrice())}`)


 //searching by name 
 const searchItem = checkout.sortByName("Zaira bag");
if (searchItem) {
  console.log(`Found item: ${searchItem.name}  Price: ${formatter.format(searchItem.price)}  Quantity: ${searchItem.quantity}`);
} else {
  console.log("Item not found in the cart.");
}

//removing an item from the cart
checkout.removeFromCart(2, "mosquito net", 20, 5);

//sorting by price
console.log("\n*****Items sorted by price (high to low)*****");
checkout.sortByPrice();
checkout.printCart()