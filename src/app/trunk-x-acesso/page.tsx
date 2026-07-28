'use client'

import { YStack } from "tamagui";
import { ItemHeader } from "../../../components/itemHeader";
import { Paragraph } from "../../../components/paragraph";

export default function Switches() {
    return (
        <YStack
            p={20}
        >
            <ItemHeader />

            <Paragraph>
                Uma rede trunk, que funciona como uma linha de comunicação entre diferentes pontos da infraestrutura, é projetada para transportar múltiplos sinais simultaneamente. Ela permite a transmissão eficiente de dados entre diferentes redes e possibilita que várias VLANs compartilhem o mesmo enlace físico. Dentro dessa configuração, as portas trunk são responsáveis por permitir que os dados de diferentes redes virtuais sejam encaminhados através de um único caminho de comunicação.
            </Paragraph>

            <Paragraph>
                As portas de acesso são responsáveis por gerenciar o tráfego de apenas uma VLAN, sendo normalmente utilizadas para conectar dispositivos finais, como computadores e impressoras. Já as portas trunk transportam dados de várias VLANs por meio de um único enlace físico, utilizando protocolos de marcação como o IEEE 802.1Q ou o ISL. Essa diferença é fundamental para a organização, expansão e gerenciamento eficiente das redes.
            </Paragraph>

            <Paragraph>
                As portas trunk podem ser comparadas a uma rodovia com várias faixas, onde diferentes fluxos de tráfego representam diferentes VLANs compartilhando o mesmo caminho. Por outro lado, as portas de acesso funcionam como uma estrada de faixa única, destinada ao tráfego de apenas uma VLAN, proporcionando uma conexão direta entre os dispositivos dos usuários e a rede correspondente.
            </Paragraph>
        </YStack>
    );
}
