'use client'

import { Text, XStack, YStack } from "tamagui";
import { Summary } from "../../components/summary";
import { Footer } from "../../components/footer";
import { Header } from "../../components/header";

export function Layout({
  children
}: { children: React.ReactNode }) {
  return (
    <YStack
      bg={'$gray7'}
      width={'100%'}
      minH={'100vh'}
      p={100}
    >
      <YStack
        width={'80vw'}
        height={'auto'}
        bg={'$gray2'}
        m={'auto'}
        borderTopLeftRadius={10}
        borderTopRightRadius={10}
        borderBottomLeftRadius={10}
        borderBottomRightRadius={10}
      >
        <Header />

        <XStack>
          <YStack
            bg={'$gray4'}
            minH={600}
            width={'20%'}
          >
            <Text
              fontSize={18}
              color={'$blue11'}
              fontWeight={'bold'}
              mx={'auto'}
              py={10}
            >
              Sumário
            </Text>
            <Summary />
          </YStack>
          <YStack
            bg={'$gray2'}
            width={'80%'}
          >
            {children}
          </YStack>
        </XStack>

        <Footer />
      </YStack>
    </YStack>
  );
}
