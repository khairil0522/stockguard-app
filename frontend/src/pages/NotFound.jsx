import { ArrowLeft, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import notFoundImage from "../assets/golden-404.png";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#080809] px-6">
            <div className="w-full max-w-lg text-center">

                <img
                    src={notFoundImage}
                    alt="404 Not Found"
                    className="mx-auto h-44 w-auto object-contain"
                />

                <p className="mt-2 text-5xl font-bold tracking-tight text-[#d9a928]">
                    404
                </p>

                <h1 className="mt-3 text-2xl font-semibold text-white">
                    Page Not Found
                </h1>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                    The page you're looking for doesn't exist or is no longer available.
                </p>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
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