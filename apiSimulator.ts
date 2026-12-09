export const fetchProductCatalog = (): Promise<
  {
    id: number;
    name: string;
    price: number;
  }[]
> => {
  return new Promise((resolve, reject) => {
        console.log("grabbing product data")
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          { id: 1, 
            name: "Laptop", 
            price: 1200 
        },
          { id: 2, 
            name: "Headphones", 
            price: 200 
        },
        ]);
      } else {
        reject("Failed to fetch product catalog");
      }
    }, 1000);
  });
};

const fetchProductReviews=(productID:number):
Promise<{
    id:number;
    rating:number
}[]>=>{
    return new Promise((resolve, reject)=>{
        console.log("grabbing product review")
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
        ]);
        } 
        else {
            reject(`Failed to fetch reviews for product ID ${productID}`)
      }
    }, 1500);
  });
}
