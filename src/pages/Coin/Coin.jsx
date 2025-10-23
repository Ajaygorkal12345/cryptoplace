import React, { useContext, useEffect, useState } from 'react';
import './Coin.css';
import { useParams } from 'react-router-dom';
import { CoinContext } from '../../context/CoinContext';

const Coin = () => {
  const { coinId } = useParams();
  const [coinData, setCoinData] = useState(null);
  const { currency } = useContext(CoinContext);

  const fetchCoinData = async () => {
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`;
    const options = { method: 'GET', headers: { 'x-cg-pro-api-key': '<api-key>' } };

    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setCoinData(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCoinData();
  }, [currency, coinId]);

  if (!coinData) {
    return (
      <div>
        <div className="spinner">
          <div className="spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="coin">
        <div className="coin-name">
          <img src={coinData?.image?.large} alt={coinData?.name} />
          <p>
            <b>
              {coinData?.name} ({coinData?.symbol?.toUpperCase()})
            </b>
          </p>
        </div>
        <div className="coin-details">
          <p>Current Price: {currency.symbol} {coinData?.market_data?.current_price?.[currency.name]?.toLocaleString()}</p>
          <p>Market Cap: {currency.symbol} {coinData?.market_data?.market_cap?.[currency.name]?.toLocaleString()}</p>
          <p>24h Change: {coinData?.market_data?.price_change_percentage_24h?.toFixed(2)}%</p>
          <p>Rank: {coinData?.market_cap_rank}</p>
          <p dangerouslySetInnerHTML={{ __html: coinData?.description?.en?.split('. ')[0] + '.' }} />
        </div>
      </div>
    </div>
  );
};

export default Coin;