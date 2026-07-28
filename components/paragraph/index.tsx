import { Text } from "tamagui";

export function Paragraph({
    children
}: { children: React.ReactNode }) {
    return (
            <Text
                pt={10}
                fontSize={16}
                color={'black'}
                textAlign={'justify'}
                style={{
                    textIndent: 30,
                }}
            >
                {children}
            </Text>
    )
}