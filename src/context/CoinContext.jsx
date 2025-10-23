import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext();

const CoinContextProvider = (props) => {

    const [allCoin, setAllCoin] = useState([]);
    const [currency, setCurrency] =useState({
        name:"usd",
        symbol:"$",
    })

const fetchAllCoin = async () => {
// const url = 'https://pro-api.coingecko.com/api/v3/coins/markets';
// const url = `https://pro-api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`;
const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

fetch(url)
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error("Fetch error:", err));

const options = {method: 'GET', headers: {'x-cg-pro-api-key': '<api-key>'}, body: undefined};
    
        try {
            const response = await fetch(url, options);
            if (!response.ok) throw new Error("Network response was not ok");
            const data = await response.json();
            setAllCoin(data);
          
        } catch (error) {
             console.error(error);
            }
        }

    useEffect(()=>{
        fetchAllCoin();
    },[currency])

    const contextValue = {
        allCoin,currency,setCurrency
    }

    return (
        <CoinContext.Provider value={contextValue}>
            {props.children}
        </CoinContext.Provider>
    )
}

export default CoinContextProvider