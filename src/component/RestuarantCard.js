



const Card = ({ resData }) => {
    const { cloudinaryImageId, name, cuisine, costForTwo, deliveryTime, avgRating } = resData;
    return (
        <div className="card">

            <img
                src={cloudinaryImageId}
                alt="food"
                className="card-img"
            />

            <div className="card-body">

                <h3 className="card-title">{name}</h3>

                <p className="card-cuisine">{cuisine.join(", ")}</p>

                <div className="card-info">

                    <span className="price">₹{costForTwo} for two</span>

                    <span className="rating">⭐ {avgRating}</span>

                </div>

                <p className="delivery">🚴 {deliveryTime} mins delivery</p>

            </div>

        </div>
    )
}

export default Card