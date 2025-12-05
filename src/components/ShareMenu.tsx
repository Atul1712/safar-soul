import { Facebook, Twitter, Linkedin, Copy, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShare } from "@/hooks/useShare";

interface ShareMenuProps {
  packageTitle?: string;
}

export const ShareMenu = ({ packageTitle = '' }: ShareMenuProps) => {
  const { showShareMenu, handleShare, toggleShareMenu } = useShare({
    text: `Check out this amazing ${packageTitle} package!`
  });

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        className="gap-2"
        onClick={toggleShareMenu}
      >
        <Share2 className="h-4 w-4" />
        Share
      </Button>
      {showShareMenu && (
        <div className="absolute right-0 top-12 bg-background border border-gray-200 rounded-lg shadow-xl p-3 z-50 w-48 animate-fade-in">
          <div className="space-y-2">
            <button
              onClick={() => handleShare('facebook')}
              className="flex items-center gap-3 w-full px-3 py-2 hover:bg-muted rounded-md transition-colors"
            >
              <Facebook className="h-4 w-4" />
              <span className="text-sm">Facebook</span>
            </button>
            <button
              onClick={() => handleShare('twitter')}
              className="flex items-center gap-3 w-full px-3 py-2 hover:bg-muted rounded-md transition-colors"
            >
              <Twitter className="h-4 w-4" />
              <span className="text-sm">Twitter</span>
            </button>
            <button
              onClick={() => handleShare('linkedin')}
              className="flex items-center gap-3 w-full px-3 py-2 hover:bg-muted rounded-md transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              <span className="text-sm">LinkedIn</span>
            </button>
            <button
              onClick={() => handleShare('copy')}
              className="flex items-center gap-3 w-full px-3 py-2 hover:bg-muted rounded-md transition-colors"
            >
              <Copy className="h-4 w-4" />
              <span className="text-sm">Copy link</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};