 import {CDN_URL} from "../utils/constants.js";
// import {LOGO_URL} from "../utils/constants"



const Card = ({ resData }) => {
    const { cloudinaryImageId, name, cuisines, costForTwo, sla, avgRating } = resData;
    return (
        <div className="card">
          
            <img
                src={CDN_URL + cloudinaryImageId}
                alt={name}
                className="card-img"
            />
            <div className="card-body">
                <h3 className="card-title">{name}</h3>
                <p className="card-cuisine">{cuisines?.join(", ")}</p>
                <div className="card-info">
                    <span className="price">{costForTwo} for two</span>
                    <span className="rating">⭐ {avgRating}</span>

                </div>

                <p className="delivery">🚴 {sla?.deliveryTime} mins delivery</p>

            </div>

        </div>
    )
}

export default Card