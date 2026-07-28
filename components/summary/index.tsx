import Link from "next/link";
import { usePathname } from "next/navigation";
import { Text } from "tamagui";
import { summary } from "../../data";

export interface SummaryBody {
    title: string
    href: string
}

const SummaryItem = ({ title, href }: SummaryBody) => {
    const isActive = usePathname() === href

    return (
        <Text
            width={'90%'}
            borderLeftWidth={10}
            borderLeftColor={isActive ? '$blue8' : '$gray5'}
            borderTopWidth={1}
            borderTopColor={'$gray1'}
            hoverStyle={{
                borderLeftColor: '$blue11'
            }}
            minH={40}
            pl={5}
            py={5}
            fontSize={14}
            color={isActive ? '$blue11' : 'black'}
            textDecorationLine="none"
            style={{
                alignItems: 'center',
                alignContent: 'center',
            }}
            asChild
        >
            <Link
                href={href}
            >
                {title}
            </Link>
        </Text>
    )
}

export function Summary() {
    return summary.map(({ href, title }, i) => (
        <SummaryItem
            title={title}
            href={href}
            key={i}
        />
    ))
}