import { useEffect, useState } from "react"
import axios from "axios";

export function Flipkart() {
    const [product, setProduct] = useState({
        title: null,
        price: 0,
        image: null,
        rating: {
            rate: 0,
            ratings: 0,
            reviews: 0
        },
        offers: []
    });

    function LoadProduct(){
        axios.get("product.json")
        .then(
            (response)=>{
                setProduct(response.data)
            }
        )
    }
    useEffect(() => {
        LoadProduct();
    }, []);

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-3">
                    <img src={product.image} alt={product.title} width="100%" />
                </div>
                <div className="col-9">
                    <div className="fs-5">{product.title}</div>

                    <div className="mt-2 d-flex align-items-center gap-2">
                        <span className="badge bg-success">
                            {product.rating.rate}&nbsp;
                            <i className="bi bi-star-fill" />
                        </span>
                        <span className="fw-bold text-secondary">
                            {product.rating.ratings.toLocaleString("en-IN")} ratings
                            &amp; {product.rating.reviews.toLocaleString("en-IN")} reviews
                        </span>
                    </div>

                    <div className="my-2 fs-1 fw-bold">
                        {product.price.toLocaleString("en-IN", {
                            style: "currency",
                            currency: "INR",
                            minimumFractionDigits: 0
                        })}
                    </div>

                    <div className="mt-4">
                        <h6>Available Offers</h6>
                        <ul className="list-unstyled">
                            {product.offers.map(offer => (
                                <li key={offer} className="my-3 d-flex align-items-start gap-2">
                                    <i className="bi bi-tag-fill text-success mt-1" />
                                    <span className="text-secondary">{offer}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}