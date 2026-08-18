import offers from "./data/etsy.json";
import Listing from "./components/Listing";
import type { Offer } from "./types/Offer";
import "./App.css";

function App() {
  const offersNew: Offer[] = offers
    .filter((offer) => offer.state === "active")
    .map((offer) => {
      const title = offer.title ?? "";

      return {
        listing_id: offer.listing_id,
        url: offer.url ?? "",
        image: offer.MainImage?.url_570xN ?? "",
        title: title.length > 50 ? title.slice(0, 50) + "..." : title,
        currency_code: offer.currency_code ?? "",
        price: offer.price ?? "",
        quantity: offer.quantity ?? 0,
      };
    });

  return (
    <div className="container">
      <Listing offers={offersNew} />
    </div>
  );
}

export default App;