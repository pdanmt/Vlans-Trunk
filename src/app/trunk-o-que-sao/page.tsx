'use client'

import { YStack } from "tamagui";
import { ItemHeader } from "../../../components/itemHeader";
import { Paragraph } from "../../../components/paragraph";
import { ImageCustom } from "../../../components/image";
import trunk1 from '../../../assets/trunk1.gif'

export default function Switches() {
    return (
        <YStack
            p={20}
        >
            <ItemHeader />

            <Paragraph>
                O Trunk de Rede é uma tecnologia utilizada em redes de computadores para permitir que diferentes redes virtuais sejam transportadas por uma única conexão física entre equipamentos de rede, principalmente entre switches. Ele funciona como um canal de comunicação capaz de carregar informações de vários segmentos da rede ao mesmo tempo, mantendo a separação e organização dos dados.
                Em uma rede comum, cada segmento poderia precisar de uma conexão própria para se comunicar com outros equipamentos. O uso do trunk evita essa necessidade, permitindo que diferentes redes compartilhem o mesmo link de comunicação. Dessa forma, a infraestrutura fica mais organizada, reduzindo a quantidade de cabos necessários e facilitando futuras expansões da rede.
            </Paragraph>

            <ImageCustom
                src={trunk1}
                width={400}
                height={300}
            />
        </YStack>
    );
}
