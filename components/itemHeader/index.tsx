import { Text } from "tamagui";
import { summary } from "../../data";
import { usePathname } from "next/navigation";

export function ItemHeader() {
    const pathname = usePathname()
    
    const title = summary.find(({ href }) => href === pathname)?.title

    return (
        <Text
            mx={'auto'}
            py={10}
            fontSize={16}
            color={'black'}
            fontWeight={700}
        >
            {title}
        </Text>
    )
}