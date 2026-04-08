
import restaurantList from "../utils/MockData";
import Card from "./RestuarantCard"
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer.js";

const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [filterRestaurants, setFilterRestaurants] = useState([]);
    const [valueText, setValuetext] = useState("")
    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(
                "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.1985755&lng=72.8771092&collection=83639&tags=layout_CCS_Biryani"
            );
            const data = await response.json();
             console.log(data);
            const restaurants = data?.data?.cards
                ?.find((item) => item?.card?.card?.gridElements?.infoWithStyle?.restaurants)
                ?.card?.card?.gridElements?.infoWithStyle?.restaurants;

            setListOfRestaurants(restaurants);
            setFilterRestaurants(restaurants);
        };
        fetchData();
    }, []);
    const handleSearch = () => {
        const filterCards = listOfRestaurants.filter((res) => {
            return res.info.name.toLowerCase().includes(valueText.toLowerCase());

        });
        setFilterRestaurants(filterCards);
    }

    return listOfRestaurants.length === 0 ? (
        <Shimmer />
    ) : (
        <div className="body-container">
            <div className="search-filter">
                <div className="search-btn">
                    <input
                        type="text"
                        placeholder="search"
                        value={valueText}
                        onChange={(e) => { setValuetext(event.target.value) }}
                    />
                    <button onClick={handleSearch}>Search</button>
                </div>
                <button className="search-btn" onClick={() => {
                    const resFilterList = listOfRestaurants.filter((res) => {
                        return res.info.avgRating > 4.3
                    });
                    setFilterRestaurants(resFilterList);
                }}>Top rated Restuarant</button>
            </div>
            <div className="card-container">
                {
                    filterRestaurants.map((restaurant) => {
                        return (<Card key={restaurant.info.id} resData={restaurant.info} />)
                    })
                }

            </div>
        </div>
    )
}

export default Body