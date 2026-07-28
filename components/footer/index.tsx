import { Text, YStack } from "tamagui";

export function Footer() {
    return (
        <YStack
            width={'100%'}
            height={100}
            backgroundImage="linear-gradient(to top, $blue11, $blue8)"
            justify={'center'}
            pr={20}
            borderBottomLeftRadius={10}
            borderBottomRightRadius={10}
        >
            <Text
                color={'$gray1'}
                fontWeight={700}
                fontSize={11}
                ml={'auto'}
                >
                INSTITUTO FEDERAL DE EDUCAÇÃO, CIÊNCIA E TECNOLOGIA CAMPUS CAMPOS GUARUS
            </Text>
            <Text
                color={'$gray1'}
                fontSize={11}
                ml={'auto'}
                >
                Eletrônica 3A - Redes de Computadores, Tiago Nunes
            </Text>
            <Text
                color={'$gray1'}
                fontSize={11}
                ml={'auto'}
            >
                Pedro Daniel, Eike, Matheus Fernandes, Gabriel Costa, Carlos Eduardo
            </Text>
        </YStack>
    )
}