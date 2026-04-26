export type Trade = {
    id: string; // randomed id
    date: string;  // 'YYYY-MM-DD' いつの相場なのか
    pair: string;  // GBP/JPYなど
    pnl: number;   // 損益　プラスだったら勝ち　マイナスだったら負け
};

export type TradeFormState = {
    error: string | null;
    success: boolean;
}