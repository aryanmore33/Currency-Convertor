import { useEffect, useState } from "react";

function useCurrency(currency) {
    const [currencyData, setCurrencyData] = useState(null);

    useEffect(() => {
        const fetchCurrency = async () => {
            try {
                const response = await fetch(
                    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
                );
                const res = await response.json();
                setCurrencyData(res[currency]);
                console.log("Fetched:", res[currency]);
            } catch (error) {
                console.error("Error fetching currency data:", error);
                setCurrencyData(null); // Fallback
            }
        };

        fetchCurrency();
    }, [currency]);

    return currencyData;
}

export default useCurrency;
