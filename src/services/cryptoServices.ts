export interface CoinTicker {
    id: string;
    symbol: string;
    name: string;
    nameid: string;
    rank: number;
    price_usd: number;
    percent_change_24h: number;
    percent_change_1h: number;
    percent_change_7d: number;
}

export interface CoinLoreResponse {
    data: CoinTicker[];
    info: {
        coins_num: number;
        time: number;
    };
}

export const fetchCryptoTickers = async (): Promise<CoinLoreResponse> => {
    const apiUrl = import.meta.env.VITE_API_URL;
    if(!apiUrl) {
        throw new Error('API URL is not defined');
    }
    const response = await fetch(apiUrl);
    if(!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json()
}
