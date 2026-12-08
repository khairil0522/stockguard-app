export default function Panel({ className = "", children }) {
    return (
        <section
            className={`rounded-2xl border border-white/[0.09] bg-[#111214] shadow-[0_12px_36px_rgba(0,0,0,0.16)] ${className}`}
        >
            {children}
        </section>
    );
}
