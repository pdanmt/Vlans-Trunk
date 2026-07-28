'use client'

import { YStack } from "tamagui";
import { ImageCustom } from "../../../components/image";
import { ItemHeader } from "../../../components/itemHeader";
import switches from '../../../assets/switches.jpg'
import { Paragraph } from "../../../components/paragraph";

export default function Switches() {
    return (
        <YStack
            p={20}
        >
            <ItemHeader />

            <Paragraph>
                APRENDA FAZENDO. MyDidata: Topic Detail. [s.d.]. Disponível em: https://www.aprendafazendo.net/mydidata/topic_detail/KxRNSXLr59UxXxieL57g7B/swjibUQYgfWuDrQb3xgvn5/. Acesso em: 27 jul. 2026.
            </Paragraph>

            <Paragraph>
                AUVIK. Layer 3 switches vs. Layer 2 switches. [s.d.]. Disponível em: https://www-auvik-com.translate.goog/franklyit/blog/layer-3-switches-layer-2/?_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt&_x_tr_pto=sge. Acesso em: 27 jul. 2026.
            </Paragraph>

            <Paragraph>
                CBT NUGGETS. What is trunking in networking? [s.d.]. Disponível em: https://www.cbtnuggets.com/blog/technology/networking/what-is-trunking-in-networking. Acesso em: 27 jul. 2026.
            </Paragraph>

            <Paragraph>
                CONTROLE.NET. Switches Layer 3 (L3): o que é um switch camada 3? [s.d.]. Disponível em: https://www.controle.net/faq/switches-layer-3-l3-o-que-e-um-switch-camada-3. Acesso em: 27 jul. 2026.
            </Paragraph>

            <Paragraph>
                TRACE NET SOLUTIONS. Quais são as diferenças entre um hub e switch? 2024. Disponível em: https://www.tracenetsolutions.com/2024/01/30/quais-sao-as-diferencas-entre-um-hub-e-switch/. Acesso em: 27 jul. 2026.
            </Paragraph>

            <Paragraph>
                WIFEED. VLAN: o que é e como funciona? [s.d.]. Disponível em: https://www.wifeed.com.br/conteudo/vlan-o-que-e-como-funciona/. Acesso em: 27 jul. 2026.
            </Paragraph>
        </YStack>
    );
}
