"use client"

import { useGradient } from "@/hooks/useGradient";
import { Select, SelectValue, SelectContent, SelectItem, SelectTrigger } from "./ui/select";
import { gradientArray } from "@/constants/gradient";
import { themes } from "@/lib/theme";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { Input } from "./ui/input";
import { useFontSize } from "@/hooks/useFontSize";
import { Label } from "./ui/label";
import { Switch } from "@/components/ui/switch"
import { useBackground } from "@/hooks/useBackground";
import exportAsImage from "@/utils/exportAsImage";
import copyAsImage from "@/utils/copyAsImage";
import { useCodePreview } from "@/hooks/useCodePreview";
import PopupDialog from "./PopupDialog";
import { useState } from "react";
import { Button } from "./ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { useDarkMode } from "@/hooks/useDarkMode";
import { toast } from 'sonner'

// Enhanced export utilities using existing functions with better error handling
const enhancedExportAsImage = async (element: HTMLElement) => {
    try {
        await exportAsImage(element);
        return true;
    } catch (error) {
        console.error('Export failed:', error);
        throw new Error('Failed to export image');
    }
};

const enhancedCopyAsImage = async (element: HTMLElement) => {
    try {
        await copyAsImage(element);
        return true;
    } catch (error) {
        console.error('Copy failed:', error);
        throw new Error('Failed to copy image');
    }
};

export default function Dock() {
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [cloudLink] = useState<string>("")
    const [isCopied, setIsCopied] = useState(false)
    const [isExporting, setIsExporting] = useState(false)
    const [isCopying, setIsCopying] = useState(false)
    
    const { gradient, setGradient } = useGradient();
    const { setTheme } = useTheme();
    const { setLanguage } = useLanguage();
    const { fontSize, setFontSize } = useFontSize();
    const { isBackgroundHidden, setIsBackgroundHidden } = useBackground();
    const { getPreviewRef } = useCodePreview();
    const { isDarkMode, toggleDarkMode } = useDarkMode();

    const handleExportImage = async () => {
        const node = getPreviewRef();
        if (!node) {
            toast.error("No preview available to export");
            return;
        }

        setIsExporting(true);
        
        try {
            await enhancedExportAsImage(node);
            toast.success("Image exported successfully!");
        } catch (error) {
            console.error("Export failed:", error);
            toast.error("Failed to export image. Please try again.");
        } finally {
            setIsExporting(false);
        }
    };

    const handleCopyImage = async () => {
        const node = getPreviewRef();
        if (!node) {
            toast.error("No preview available to copy");
            return;
        }

        setIsCopying(true);
        
        try {
            await enhancedCopyAsImage(node);
            setIsCopied(true);
            toast.success("Image copied to clipboard!");
            setTimeout(() => setIsCopied(false), 1500);
        } catch (error) {
            console.error("Copy failed:", error);
            toast.error("Failed to copy image. Your browser might not support this feature.");
        } finally {
            setIsCopying(false);
        }
    };

    return (
        <section className="fixed bottom-0 w-full max-sm:overflow-x-auto flex justify-center z-40">
            <div className="flex justify-center w-fit min-w-[40vw] max-sm:min-w-full max-sm:w-full max-sm:justify-start">
                <div className="flex items-center h-20 px-10 rounded-t-xl bg-white/10 dark:bg-gray-900/50 text-black bg-opacity-10 backdrop-blur-lg border border-white/20 dark:border-gray-700/50 dark:shadow-none dark:text-white shadow-lg">
                    <PopupDialog
                        setIsCopied={setIsCopied}
                        isCopied={isCopied}
                        cloudLink={cloudLink}
                        isDialogOpen={isDialogOpen}
                        setIsDialogOpen={setIsDialogOpen}
                    />
                    <div className="flex items-center gap-12 max-sm:gap-6">
                        <div className="space-y-1">
                            <Label className="text-xs font-medium" htmlFor="gradient">Gradient</Label>
                            <Select
                                onValueChange={(value: string) => {
                                    setGradient(value);
                                }}
                            >
                                <SelectTrigger className="border-gray-400 dark:border-gray-600 hover:border-purple-400 transition-colors space-x-2 w-16 h-6 flex items-center justify-center">
                                    <div className="w-4 h-4 rounded-full border border-white/20" style={{ background: gradient }}></div>
                                </SelectTrigger>
                                <SelectContent className="!w-48">
                                    {
                                        gradientArray.map((item: { name: string; gradient: string; }, index: number) => (
                                            <SelectItem
                                                key={index}
                                                value={item.gradient}
                                                className="flex items-center gap-2 whitespace-nowrap relative"
                                            >
                                                <div className="min-w-[20px] h-5 rounded-full shrink-0 border border-white/20" style={{ background: item.gradient }}>
                                                    <span className="absolute ml-7 text-xs inline-block">{item.name}</span>
                                                </div>
                                            </SelectItem>
                                        ))
                                    }
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1">
                            <Label className="text-xs font-medium" htmlFor="theme">Theme</Label>
                            <Select
                                onValueChange={(value: string) => {
                                    setTheme(themes[value]);
                                }}
                            >
                                <SelectTrigger className="w-28 h-6 text-xs text-center border-gray-400 dark:border-gray-600 hover:border-purple-400 transition-colors">
                                    <SelectValue placeholder="ColdarkDark" className="text-center" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.keys(themes).map((themeName) => (
                                        <SelectItem key={themeName} value={themeName}>
                                            {themeName}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1">
                            <Label className="text-xs font-medium" htmlFor="language">Language</Label>
                            <Select
                                onValueChange={(value: string) => {
                                    setLanguage(value);
                                }}
                            >
                                <SelectTrigger className="w-[100px] h-6 text-xs border-gray-400 dark:border-gray-600 hover:border-purple-400 transition-colors">
                                    <SelectValue placeholder="JavaScript" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="javascript">JavaScript</SelectItem>
                                    <SelectItem value="typescript">TypeScript</SelectItem>
                                    <SelectItem value="python">Python</SelectItem>
                                    <SelectItem value="html">HTML</SelectItem>
                                    <SelectItem value="css">CSS</SelectItem>
                                    <SelectItem value="java">Java</SelectItem>
                                    <SelectItem value="rust">Rust</SelectItem>
                                    <SelectItem value="go">Go</SelectItem>
                                    <SelectItem value="cpp">C++</SelectItem>
                                    <SelectItem value="bash">Bash</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1">
                            <Label className="text-xs font-medium" htmlFor="fontSize">Font Size</Label>
                            <Input
                                type="number"
                                value={fontSize}
                                onChange={(e) =>
                                    setFontSize(parseInt(e.target.value, 10) || 16)
                                }
                                className="w-16 text-center h-6 font-xs border-gray-400 dark:border-gray-600 hover:border-purple-400 transition-colors"
                                min="8"
                                max="32"
                            />
                        </div>
                        <div className="space-y-1 flex flex-col mb-[-5px]">
                            <Label className="text-xs font-medium">Export</Label>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button 
                                        variant="outline" 
                                        className="px-3 py-1 text-xs h-6 bg-transparent border-gray-400 dark:border-gray-600 hover:border-purple-400 hover:bg-purple-500/10 transition-colors"
                                        disabled={isExporting || isCopying}
                                    >
                                        {isExporting || isCopying ? "..." : "Export"}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem 
                                        onClick={handleExportImage}
                                        disabled={isExporting}
                                        className="cursor-pointer"
                                    >
                                        {isExporting ? "Exporting..." : "Download Image"}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem 
                                        onClick={handleCopyImage}
                                        disabled={isCopying}
                                        className="cursor-pointer"
                                    >
                                        {isCopying ? "Copying..." : "Copy to Clipboard"}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                        <div className="space-y-1 flex flex-col">
                            <Label className="text-xs font-medium" htmlFor="removeBg">Remove BG</Label>
                            <Switch 
                                id="removeBg"
                                checked={isBackgroundHidden} 
                                onCheckedChange={setIsBackgroundHidden} 
                                className="dark:data-[state=checked]:bg-purple-500 data-[state=checked]:bg-purple-500" 
                            />
                        </div>
                        <div className="space-y-1 flex flex-col">
                            <Label className="text-xs font-medium" htmlFor="darkMode">Dark Mode</Label>
                            <Switch 
                                id="darkMode"
                                checked={isDarkMode} 
                                onCheckedChange={toggleDarkMode} 
                                className="data-[state=checked]:bg-purple-500 data-[state=unchecked]:bg-gray-400" 
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}