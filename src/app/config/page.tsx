'use client'

import { YStack } from "tamagui";
import { ImageCustom } from "../../../components/image";
import { ItemHeader } from "../../../components/itemHeader";
import { Paragraph } from "../../../components/paragraph";
import config1 from '../../../assets/config1.jpeg'
import config2 from '../../../assets/config2.jpeg'
import config3 from '../../../assets/config3.jpeg'
import config4 from '../../../assets/config4.jpeg'

export default function Funcionamento() {
    return (
        <YStack
            p={20}
        >
            <ItemHeader />

            <Paragraph>
                Este é o esquema ANTES da configuração do switch com as VLANs, como pode ser visto, computadores de setores diferentes estão conversando, por exemplo: o Laptop0, que pertence ao setor educacional, está conversando com o PC10, do setor da biblioteca:
            </Paragraph>
            <ImageCustom
                src={config1}
                height={450}
                width={700}
            />

            <Paragraph>
                Como é possível ver nessa imagem, observa-se que todas os computadores pertencem a mesma VLAN (1), logo, eles conseguem conversar:
            </Paragraph>
            <ImageCustom
                src={config2}
                height={450}
                width={700}
            />

            <Paragraph>
                Porém, se o objetivo do sistema for isolar departamentos, como esse do exemplo, deve-se segmentar o switch em subdivisões e isso implicará nas portas dos computadores. Portanto, da porta 1 à 8 é o setor administrativo, enquanto da porta 9 à 16 é o setor educacional e da porta 17 á 24 é o setor da biblioteca.
            </Paragraph>

            <Paragraph>
                Para isso, é preciso fazer a configuração...
            </Paragraph>

            <Paragraph>
                Após a configuração do switch para resolver o problema de isolar os departamentos, verifica-se que as portas de departamentos (setores) diferentes não se comunicam mais, por exemplo: a comunicação do Laptop0 com o PC10 falhou, já que agora suas portas pertencem a VLANs diferentes.
            </Paragraph>
            <ImageCustom
                src={config3}
                height={450}
                width={700}
            />

            <Paragraph>
                Enquanto isso, os computadores de mesma VLAN conseguem se comunicar normalmente, como está na imagem a seguir:
            </Paragraph>
            <ImageCustom
                src={config4}
                height={450}
                width={700}
            />
        </YStack>
    );
}
