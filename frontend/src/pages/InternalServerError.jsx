import { useEffect, useState } from "react";
import { ArrowLeft, Home, Package, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import serverErrorImage from "../assets/golden-500.png";

const ROUND_SECONDS = 20;
const TARGET_SCORE = 8;
const ITEM_COUNT = 6;

function createItems() {
    return Array.from({ length: ITEM_COUNT }, (_, index) => ({
        id: `${Date.now()}-${index}-${Math.random()}`,
        isStock: Math.random() > 0.35,
    }));
}

export default function InternalServerError() {
    const navigate = useNavigate();
    const [items, setItems] = useState(createItems);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
    const [isPlaying, setIsPlaying] = useState(true);
    const [feedback, setFeedback] = useState("Recover 8 stock items before time runs out.");
    const [feedbackType, setFeedbackType] = useState("neutral");

    useEffect(() => {
        if (!isPlaying) return undefined;

        const timer = window.setInterval(() => {
            setTimeLeft((time) => {
                if (time <= 1) {
                    window.clearInterval(timer);
                    setIsPlaying(false);
                    setFeedback("Time's up. Give it another try!");
                    setFeedbackType("error");
                    return 0;
                }
                return time - 1;
            });
        }, 1000);

        return () => window.clearInterval(timer);
    }, [isPlaying]);

    function restartGame() {
        setItems(createItems());
        setScore(0);
        setTimeLeft(ROUND_SECONDS);
        setFeedback("Recover 8 stock items before time runs out.");
        setFeedbackType("neutral");
        setIsPlaying(true);
    }

    function handleItemClick(item, index) {
        if (!isPlaying) return;

        if (!item.isStock) {
            setFeedback("That crate is damaged. Try a stock item!");
            setFeedbackType("error");
            setItems((current) => current.map((entry, position) =>
                position === index ? { ...entry, isStock: true } : entry
            ));
            return;
        }

        const nextScore = score + 1;
        setScore(nextScore);
        setItems((current) => current.map((entry, position) =>
            position === index ? { id: `${Date.now()}-${Math.random()}`, isStock: Math.random() > 0.35 } : entry
        ));

        if (nextScore >= TARGET_SCORE) {
            setIsPlaying(false);
            setFeedback("All stock recovered. Nice work!");
            setFeedbackType("success");
        } else {
            setFeedback("Stock recovered! Keep going.");
            setFeedbackType("success");
        }
    }

    const feedbackColor = feedbackType === "success"
        ? "text-emerald-400"
        : feedbackType === "error"
            ? "text-rose-400"
            : "text-slate-400";

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#080809] px-6 py-10">
            <div className="w-full max-w-lg text-center">
                <img
                    src={serverErrorImage}
                    alt="500 Internal Server Error"
                    className="mx-auto h-44 w-auto object-contain"
                />

                <p className="mt-2 text-5xl font-bold tracking-tight text-[#d9a928]">
                    500
                </p>

                <h1 className="mt-3 text-2xl font-semibold text-white">
                    Internal Server Error
                </h1>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                    Something went wrong on our side. Please try again later.
                </p>

                <section
                    aria-label="Stock recovery mini-game"
                    className="mx-auto mt-6 max-w-sm rounded-xl border border-[#292929] bg-[#0d0d0e] p-4 text-left"
                >
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-semibold text-white">Stock Recovery</p>
                            <p className="mt-0.5 text-xs text-slate-500">Tap stock crates. Avoid damaged ones.</p>
                        </div>
                        <div className="flex gap-3 text-right">
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-slate-500">Recovered</p>
                                <p className="text-sm font-semibold text-[#d9a928]">{score}/{TARGET_SCORE}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-slate-500">Time</p>
                                <p className={`text-sm font-semibold ${timeLeft <= 5 ? "text-rose-400" : "text-white"}`}>{timeLeft}s</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                        {items.map((item, index) => (
                            <button
                                key={item.id}
                                type="button"
                                disabled={!isPlaying}
                                onClick={() => handleItemClick(item, index)}
                                aria-label={`Crate ${index + 1}: ${item.isStock ? "stock" : "damaged"}`}
                                className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a928] disabled:cursor-default ${
                                    item.isStock
                                        ? "border-[#5b4618] bg-[#17140c] text-[#d9a928] hover:border-[#d9a928] hover:bg-[#211b0d]"
                                        : "border-[#292929] bg-[#111113] text-slate-500 hover:border-slate-600"
                                }`}
                            >
                                <Package size={17} aria-hidden="true" />
                                <span className="text-[10px]">{item.isStock ? "Stock" : "Damaged"}</span>
                            </button>
                        ))}
                    </div>

                    <div className="mt-3 flex min-h-8 items-center justify-between gap-3">
                        <p role="status" aria-live="polite" className={`text-xs ${feedbackColor}`}>{feedback}</p>
                        <button
                            type="button"
                            onClick={restartGame}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#292929] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-[#5b4618] hover:text-[#d9a928]"
                        >
                            <RotateCcw size={13} aria-hidden="true" />
                            Restart
                        </button>
                    </div>
                </section>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => navigate("/dashboard")}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d9a928] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5ba3c]"
                    >
                        <Home size={17} />
                        Back to Dashboard
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#292929] bg-[#111113] px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:border-[#5b4618] hover:text-[#d9a928]"
                    >
                        <ArrowLeft size={17} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}
