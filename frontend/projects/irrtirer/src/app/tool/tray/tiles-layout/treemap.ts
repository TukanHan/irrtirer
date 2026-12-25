import { Rect } from '../../../core/models/math/rect.interface';

interface TreemapItem {
    index: number;
    area: number;
}

/**
 * Squarified treemap: splits the frame into parts proportional to the weights, each as close to a square as possible.
 * The parts are returned in the order of the weights.
 */
export function splitFrame(frame: Rect, weights: number[]): Rect[] {
    const weightsSum = weights.reduce((sum, weight) => sum + weight, 0);
    const areaPerWeight = (frame.width * frame.height) / weightsSum;
    const parts: Rect[] = [];

    let itemsLeft: TreemapItem[] = weights.map((weight, index) => ({ index, area: weight * areaPerWeight })).sort((a, b) => b.area - a.area);
    let freeSpace = frame;

    while (itemsLeft.length > 0) {
        const strip = takeStrip(itemsLeft, Math.min(freeSpace.width, freeSpace.height));

        placeStrip(strip, freeSpace).forEach((part, i) => (parts[strip[i].index] = part));
        freeSpace = cutOffStrip(strip, freeSpace);
        itemsLeft = itemsLeft.slice(strip.length);
    }

    return parts;
}

function takeStrip(items: TreemapItem[], stripLength: number): TreemapItem[] {
    let strip = [items[0]];

    for (const item of items.slice(1)) {
        const extendedStrip = [...strip, item];

        if (getWorstAspectRatio(extendedStrip, stripLength) > getWorstAspectRatio(strip, stripLength)) {
            break;
        }

        strip = extendedStrip;
    }

    return strip;
}

function getWorstAspectRatio(strip: TreemapItem[], stripLength: number): number {
    const thickness = getStripArea(strip) / stripLength;

    const aspectRatios = strip.map(({ area }) => {
        const length = area / thickness;
        return Math.max(length / thickness, thickness / length);
    });

    return Math.max(...aspectRatios);
}

function placeStrip(strip: TreemapItem[], freeSpace: Rect): Rect[] {
    const { x, y, width, height } = freeSpace;
    const isVertical = width >= height;
    const thickness = getStripArea(strip) / Math.min(width, height);
    let offset = 0;

    return strip.map(({ area }) => {
        const length = area / thickness;
        const part: Rect = isVertical
            ? { x, y: y + offset, width: thickness, height: length }
            : { x: x + offset, y, width: length, height: thickness };

        offset += length;
        return part;
    });
}

function cutOffStrip(strip: TreemapItem[], { x, y, width, height }: Rect): Rect {
    const thickness = getStripArea(strip) / Math.min(width, height);

    return width >= height ? { x: x + thickness, y, width: width - thickness, height } : { x, y: y + thickness, width, height: height - thickness };
}

function getStripArea(strip: TreemapItem[]): number {
    return strip.reduce((sum, item) => sum + item.area, 0);
}
