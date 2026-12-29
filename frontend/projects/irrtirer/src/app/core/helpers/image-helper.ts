export async function getImageSrcPixelArray(imgSrc: string): Promise<Uint8ClampedArray> {
    const img = await getImageObjectBySrc(imgSrc);
    return getImagePixelArray(img);
}

export async function getImageObjectBySrc(imgSrc: string): Promise<HTMLImageElement> {
    const img = new Image();
    img.src = imgSrc;
    await img.decode();

    return img;
}

function getImagePixelArray(decodedImg: HTMLImageElement): Uint8ClampedArray {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;

    canvas.width = decodedImg.width;
    canvas.height = decodedImg.height;

    context.drawImage(decodedImg, 0, 0, decodedImg.width, decodedImg.height);

    return context.getImageData(0, 0, canvas.width, canvas.height).data;
}

export function base64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
    const base64Data = base64.split(',')[1] || base64;

    const binaryString = atob(base64Data);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);

    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}
