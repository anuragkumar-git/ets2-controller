export default function CockpitLayout({ children }) {
    return (
        <div className="flex-1 grid grid-cols-3 gap-6 items-stretch">
            {children}
        </div>
    );
}