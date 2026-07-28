import { Text, XStack } from "tamagui";
import logoIff from '../../public/logoIff.png'
import Image from "next/image";

export function Header() {
    return (
        <XStack
            width={'100%'}
            height={130}
            borderTopLeftRadius={10}
            borderTopRightRadius={10}
            backgroundImage="linear-gradient(to bottom, $blue11, $blue8)"
            justify={'center'}
            position="relative"
            style={{
                alignItems: 'center'
            }}
        >
            <Image
                src={logoIff}
                height={70}
                width={220}
                alt="logo iff GUARUS"
                style={{
                    position: 'absolute',
                    left: 20,
                }}
            />
            <Text
                color={'$gray1'}
                fontWeight={'bold'}
                fontSize={20}
            >
                VLANs & TRUNK
            </Text>
        </XStack>
    )
}