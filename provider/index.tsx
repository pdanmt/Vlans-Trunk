'use client'

import { TamaguiProvider } from "tamagui"
import appConfig from "../tamagui.config"
import { useRootTheme } from "@tamagui/next-theme"

export function NextProvider({
    children
}: { children: React.ReactNode }) {
    const [theme] = useRootTheme()

    return (
        <TamaguiProvider config={appConfig} defaultTheme={theme}>
            {children}
        </TamaguiProvider>
    )
}