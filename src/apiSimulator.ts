export const fetchProductCatalog = ():
 Promise<
  {
    id: number;
    name: string;
    price: number;
  }[]
> => {
  return new Promise((resolve, reject) => {
    console.log("grabbing product data");
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          {
            id: 1,
            name: "Laptop",
            price: 1200,
          },
          {
            id: 2,
            name: "Headphones",
            price: 200,
          },
        ]);
      } else {
        reject("Failed to fetch product catalog");
      }
    }, 1000);
  });
};
 fetchProductCatalog() 
 .then((products)=>{
        console.log(products);
    })
    .catch((error)=>{
        console.error(error)
    })

export const fetchProductReviews = (
  productID: number,
): Promise<
  {
    id: number;
    rating: number;
  }[]
> => {
  return new Promise((resolve, reject) => {
    console.log("grabbing product review");
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          {
            id: 1,
            rating: 4
          },
          {
            id: 2,
            rating: 5
          },
          {
            id: 3,
            rating: 4
          },
          {
            id: 4,
            rating: 5
          }
        ]);
      } else {
        reject(`Failed to fetch reviews for product ID ${productID}`);
      }
    }, 1500);
  });
};
 fetchProductReviews(1) 
 .then((reviews)=>{
        console.log(reviews);
    })
    .catch((error)=>{
        console.error(error)
    })


export const fetchSalesReport = (): Promise<{
  totalSales: number;
  unitsSold: number;
  averagePrice: number;
}> => {
  return new Promise((resolve, reject) => {
    console.log("grabbing sales report");
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve({
          totalSales: 1400,
          unitsSold: 2,
          averagePrice: 700,
        });
      } else {
        reject("Failed to fetch sales report");
      }
    }, 1000);
  });
};
 fetchSalesReport() 
 .then((salesReport)=>{
        console.log(salesReport);
    })
    .catch((error)=>{
        console.error(error)
    })
