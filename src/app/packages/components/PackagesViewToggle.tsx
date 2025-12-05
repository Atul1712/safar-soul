import { Grid3x3, List } from "lucide-react";

interface PackagesViewToggleProps {
    viewMode: "grid" | "list";
    setViewMode: (mode: "grid" | "list") => void;
}

export const PackagesViewToggle = ({ viewMode, setViewMode }: PackagesViewToggleProps) => {
    return (
        <section className="py-8 border-b border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-foreground">
                        Featured Packages
                    </h2>
                    <div className="flex gap-2 bg-muted p-1 rounded-lg">
                        <button
                            onClick={() => setViewMode("grid")}
                            className={`p-2 rounded transition-colors ${viewMode === "grid"
                                ? "bg-background text-primary shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            <Grid3x3 className="h-5 w-5" />
                        </button>
                        <button
                            onClick={() => setViewMode("list")}
                            className={`p-2 rounded transition-colors ${viewMode === "list"
                                ? "bg-background text-primary shadow-sm"
                                : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            <List className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
