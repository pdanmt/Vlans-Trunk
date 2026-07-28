'use client'

import { YStack } from "tamagui";
import { ImageCustom } from "../../../components/image";
import { ItemHeader } from "../../../components/itemHeader";
import { Paragraph } from "../../../components/paragraph";
import configTrunk1 from '../../../assets/config-trunk1.png'

export default function Funcionamento() {
    return (
        <YStack
            p={20}
        >
            <ItemHeader />

            <YStack mx={'auto'} my={30}>
                <iframe width="560" height="315" src="https://www.youtube.com/embed/01Q_nonAg_Y?si=94bnp8eXx09vPjI_" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
            </YStack>

            <Paragraph>
                A estrutura possui uma área para alunos e uma área para professores, tendo um switch para a sala dos professores, um switch para a sala de informática, que além dos alunos, possui um professor, um switch principal que liga o servidor DHCP dos alunos e o servidor DHCP dos professores, por fim, possui um switch que é o ponto de ligação entre os outros 3 switches.
            </Paragraph>
            <Paragraph>
                As portas 1, 2 e 3 do switch da sala dos professores são conectadas com os PCs dos professores. a porta 24 do switch da sala dos professores conecta com a porta 24 do switch do primeiro andar. a porta 1 do switch do primeiro andar conecta com a porta 24 do switch principal. a porta 1 do switch principal é conectada com o servidor dos professores, enquanto a porta 2 com o servidor dos alunos. a porta 23 do switch do primeiro andar é conectada com a porta 24 do switch da sala de informática. as portas 1, 2 e 3 do switch da sala de informática são conectadas com os 3 PCs dos alunos, enquanto a porta 10 se conecta com o PC do professor.
            </Paragraph>
            <Paragraph>
                O IP do servidor dos professores é 192.168.20.1. o IP do servidor dos alunos é 192.168.10.1. No switch principal, do primeiro andar e da sala dos professores são criadas as vlan10 e vlan20, sendo a 10 para os alunos e a 20 para os professores. enquanto no switch da sala dos professores, por receber ligação apenas dos PCs dos professores, só terá a vlan20.
            </Paragraph>
            <Paragraph>
                A porta 1 do switch principal terá acesso na vlan20, enquanto a porta 2 desse mesmo switch terá acesso na vlan10. a porta 24 do switch principal estará a Trunk, que é uma porta planejada para carregar várias vlans ao mesmo tempo, permite que os dados das vlans sejam transmitidos pelo canal central switch principal-switch do primeiro andar. a porta 24 do switch do primeiro andar e a porta 24 da sala dos professores também são Trunk, sendo que as portas 1, 2 e 3 do switch da sala dos professores terão acesso a vlan20, que é a vlan dos PCs dos professores. a porta 23 do switch do primeiro andar e a porta e a porta 24 do switch da sala de informática estará a Trunk. as portas 1, 2 e 3 terão acesso a vlan10, enquanto a porta 10 terá acesso a vlan20, pois a porta 10 é o PC do professor.
            </Paragraph>
            <Paragraph>
                O DHCP dos 3 PCs dos professores da sala dos professores condizem com o IP DHCP do servidor dos professores, assim como do PC do professor na sala de informática que condiz com o IP pré-estabelecido. o DHCP dos 3 PCs dos alunos condizem com o IP do servidor dos alunos.
            </Paragraph>
            <ImageCustom
                src={configTrunk1}
                height={450}
                width={700}
            />
        </YStack>
    );
}
