import { Text } from "tamagui";

export function Paragraph({
    children
}: { children: React.ReactNode }) {
    return (
            <Text
                pt={10}
                fontSize={16}
                color={'black'}
                style={{
                    textIndent: 30,
                    textAlign: 'justify',
                }}
            >
                {children}
            </Text>
    )
}