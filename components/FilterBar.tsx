type Props = {
    view: "table" | "card";
    setView: (v: "table" | "card") => void;
    search: string;
    setSearch: (v: string) => void;
    sort: string;
    setSort: (v: string) => void;
};

export default function FilterBar({
    view,
    setView,
    search,
    setSearch,
    sort,
    setSort,
}: Props) {
    return (
        <div className="border rounded-lg p-4 bg-white shadow-sm space-y-4">

            {/* Tabs */}
            <div className="flex gap-6 border-b pb-2">
                <button
                    className={view === "table" ? "font-semibold border-b-2 border-blue-500" : ""}
                    onClick={() => setView("table")}
                >
                    Table View
                </button>

                <button
                    className={view === "card" ? "font-semibold border-b-2 border-blue-500" : ""}
                    onClick={() => setView("card")}
                >
                    Card View
                </button>
            </div>

            {/* Search + Sort */}
            <div className="flex flex-col md:flex-row gap-4 md:items-center">

                <input
                    type="text"
                    placeholder="Search"
                    className="border rounded px-3 py-2 w-full"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Sort by:</span>

                    <select
                        className="border rounded px-3 py-2"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="name">Name</option>
                        <option value="age">Age</option>
                    </select>
                </div>
            </div>

            {/* Active Filters */}
            <div className="flex gap-2 flex-wrap">
                {search && (
                    <span className="px-3 py-1 bg-gray-200 rounded text-sm">
                        Search: {search}
                    </span>
                )}

                {sort && (
                    <span className="px-3 py-1 bg-gray-200 rounded text-sm">
                        Sort: {sort}
                    </span>
                )}
            </div>
        </div>
    );
}