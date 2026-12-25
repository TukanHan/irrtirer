const ELLIPSIS = '…';

export function truncateText(text: string, maxWidth: number, measureWidth: (text: string) => number): string {
    if (measureWidth(text) <= maxWidth) {
        return text;
    }

    let visibleText = text;

    while (visibleText.length > 0 && measureWidth(visibleText + ELLIPSIS) > maxWidth) {
        visibleText = visibleText.slice(0, -1).trimEnd();
    }

    return visibleText + ELLIPSIS;
}
