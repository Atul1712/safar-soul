import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { List } from "lucide-react";

interface TocItem {
  id: string;
  text: string;
  level: number;
  href?: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
  title?: string;
  stickyTop?: string;
  offset?: number;
  showIndicator?: boolean;
}

const TableOfContents = ({
  items,
  className = "",
  title = "Table of Contents",
  stickyTop = "top-24",
  offset = 100,
  showIndicator = true
}: TableOfContentsProps) => {
  const [activeId, setActiveId] = useState<string>("");
  const [isClient, setIsClient] = useState(false);
  const [progress, setProgress] = useState(0);

  // Handle client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Smooth scroll to element
  const handleClick = useCallback((id: string) => {
    if (!isClient) return;

    const element = document.getElementById(id);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, [isClient, offset]);

  // Intersection Observer for tracking active section
  useEffect(() => {
    if (!isClient) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);

            // Update reading progress
            const rect = entry.boundingClientRect;
            const viewHeight = window.innerHeight;
            const progressPercentage = Math.min(
              Math.max((rect.top / viewHeight) * 100, 0),
              100
            );
            setProgress(progressPercentage);
          }
        });
      },
      {
        rootMargin: "-20% 0% -35% 0%",
        threshold: [0, 0.1, 0.2, 0.5, 1],
      }
    );

    const elements: HTMLElement[] = [];

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
        elements.push(element);
      }
    });

    // Set initial active ID if no intersection detected
    if (elements.length > 0) {
      setActiveId(elements[0].id);
    }

    return () => {
      elements.forEach((element) => {
        observer.unobserve(element);
      });
    };
  }, [items, isClient]);

  // Don't render on server-side
  if (!isClient || items.length === 0) return null;

  return (
    <Card className={`sticky ${stickyTop} border border-gray-200 ${className}`}>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <List className="h-5 w-5 text-primary flex-shrink-0" />
          <h3 className="font-bold text-foreground truncate">{title}</h3>
        </div>

        {/* Progress indicator */}
        {showIndicator && activeId && (
          <div className="mb-4">
            <div className="h-1 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300 ease-out rounded-full"
                style={{ width: `${100 - progress}%` }}
                role="progressbar"
                aria-label="Reading progress"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav
          role="navigation"
          aria-label={title}
          data-testid="table-of-contents"
        >
          <ul className="space-y-2" role="list">
            {items.map((item) => {
              const isActive = activeId === item.id;
              const paddingLeft = item.level > 2 ? (item.level - 2) * 1 : 0;

              return (
                <li
                  key={item.id}
                  className={`${paddingLeft > 0 ? `ml-[${paddingLeft}rem]` : ""}`}
                  style={{ marginLeft: `${paddingLeft}rem` }}
                  role="listitem"
                >
                  <button
                    onClick={() => handleClick(item.id)}
                    className={`text-sm text-left w-full py-2 px-3 rounded-lg transition-all duration-200 group ${
                      isActive
                        ? "text-primary font-semibold bg-primary/10 border border-primary/20 shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted hover:border-gray-200 border border-transparent"
                    }`}
                    aria-current={isActive ? "true" : undefined}
                    aria-describedby={`toc-item-${item.id}`}
                  >
                    <span className="truncate block">{item.text}</span>
                    {isActive && (
                      <span
                        id={`toc-item-${item.id}`}
                        className="sr-only"
                        aria-live="polite"
                      >
                        Currently viewing: {item.text}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-xs text-muted-foreground text-center">
            {items.length} {items.length === 1 ? 'section' : 'sections'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// Add display name for debugging
TableOfContents.displayName = "TableOfContents";

export default TableOfContents;