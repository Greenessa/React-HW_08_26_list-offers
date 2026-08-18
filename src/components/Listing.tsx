import type { Offer } from "../types/Offer";

function Listing({ offers }: { offers: Offer[] }) {
  return (
    <div className="product-grid">
      {offers.map((offer) => {
        let price;

        switch (offer.currency_code) {
          case "USD":
            price = `$${offer.price}`;
            break;

          case "EUR":
            price = `€${offer.price}`;
            break;

          case "GBP":
            price = `£${offer.price}`;
            break;

          default:
            price = `${offer.currency_code} ${offer.price}`;
        }

        return (
          <div className="product-card" key={offer.listing_id}>
            <img
              src={offer.image}
              alt={offer.title}
              className="product-image"
            />

            <div className="product-info">
              <h3 className="product-title">
                {offer.title}
              </h3>

              <div className="price-container">
                <div className="product-price">
                  {price}
                </div>

                <span
                  className={`stock-badge ${
                    offer.quantity <= 10
                      ? "stock-low"
                      : offer.quantity <= 20
                        ? "stock-medium"
                        : "stock-high"
                  }`}
                >
                  {offer.quantity} left
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Listing;