import { createContext, useCallback, useState } from "react";
import type { Trade } from "../type";
type TradeContextValue = {
    trades: Trade[];
    addTrade: (trade: Trade) => void;
    removeTrade: (id: string) => void;
}

export const TradeContext = createContext<TradeContextValue | null>(null);

export const TradeProvider = ({ children }: { children: React.ReactNode }) => {
    const [trades, setTrades] = useState<Trade[]>([]);

    const addTrade = useCallback((trade: Trade) => {
        setTrades((prevTrades) => [...prevTrades, trade]);
    }, []);

    const removeTrade = useCallback((id: string) => {
        setTrades((prevTrades) => prevTrades.filter((trade) => trade.id !== id));
    }, []);

    return (
        <TradeContext.Provider value={{ trades, addTrade, removeTrade }}>
            {children}
        </TradeContext.Provider>
    )
}
