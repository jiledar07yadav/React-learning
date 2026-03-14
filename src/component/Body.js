
import restaurantList from "../utils/MockData";
import Card from "./RestuarantCard"
import { useState } from "react";

const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState(restaurantList);
    return (
        <div className="body-container">
            <div className="search-filter">
                <button className="search-btn" onClick={() =>{
                    const resFilterList = restaurantList.filter((res) =>{
                     return res.avgRating > 4 
                    });
                    setListOfRestaurants(resFilterList);
                }}>Top rated Restuarant</button>
            </div>
            <div className="card-container">
                {
                    listOfRestaurants.map((restaurant) => {
                        return (<Card key={restaurant.id} resData={restaurant} />)
                    })
                }

            </div>
        </div>
    )
}

export default Body