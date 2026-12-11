class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NetworkError";
  }
}

class DataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DataError";
  }
}
export const fetchProductCatalog = (): Promise<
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
        // resolve([
        const products = [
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
        ];
        if (products.some((product) => !product.name || !product.price)) {
          reject(new DataError("Missing product information"));
        } else {
          resolve(products);
        }
      } else {
        reject(new NetworkError("Failed to fetch product catalog"));
      }
    }, 1000);
  });
};
fetchProductCatalog()
  .then((products) => {
    console.log(products);
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("API calls have been attempted");
  });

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
        // resolve([
        const reviews = [
          {
            id: 1,
            rating: 4,
          },
          {
            id: 2,
            rating: 5,
          },
          {
            id: 3,
            rating: 4,
          },
          {
            id: 4,
            rating: 5,
          },
        ];
        if (reviews.some((review) => !review.rating)) {
          reject(new DataError("Missing rating"));
        } else {
          resolve(reviews);
        }
      } else {
        reject(
          new NetworkError(
            `Failed to fetch reviews for product ID ${productID}`,
          ),
        );
      }
    }, 1500);
  });
};
fetchProductReviews(1)
  .then((reviews) => {
    console.log(reviews);
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("API calls have been attempted");
  });

export const fetchSalesReport = (): Promise<{
  totalSales: number;
  unitsSold: number;
  averagePrice: number;
}> => {
  return new Promise((resolve, reject) => {
    console.log("grabbing sales report");
    setTimeout(() => {
      if (Math.random() < 0.8) {
        // resolve({
        const report = {
          totalSales: 6000,
          unitsSold: 12,
          averagePrice: 500,
        };
        if (
          report.totalSales === undefined ||
          report.unitsSold === undefined ||
          report.averagePrice === undefined
        ) {
          reject(new DataError("Missing sales information"));
        } else {
          resolve(report);
        }
      } else {
        reject(new NetworkError("Failed to fetch sales information"));
      }
    }, 1000);
  });
};
fetchSalesReport()
  .then((salesReport) => {
    console.log(salesReport);
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("API calls have been attempted");
  });
