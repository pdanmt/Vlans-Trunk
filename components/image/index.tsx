import Image, { StaticImageData } from "next/image";

interface ImageCustomProps {
    src: StaticImageData
    width: number
    height: number
}

export function ImageCustom({
    src,
    height,
    width
}: ImageCustomProps) {
    return (
        <Image
            src={src}
            alt=""
            height={height}
            width={width}
            style={{
                alignSelf: 'center',
                padding: '10px 0 10px 0',
            }}
        />
    )
}