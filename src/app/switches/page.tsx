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
                Os switches são equipamentos utilizados para conectar computadores, impressoras, servidores e outros dispositivos em uma rede. Eles encaminham os dados entre os equipamentos e podem operar em diferentes camadas, sendo classificados em camada 1, camada 2 e camada 3.
            </Paragraph>

            <Paragraph>
                Para compreender de forma simples, é possível imaginar os dispositivos de rede como diferentes níveis de evolução de um organizador de trânsito. Cada camada mais elevada do switch representa um nível maior de entendimento sobre a rede e sobre como os dados devem ser encaminhados entre os dispositivos.
            </Paragraph>

            <Paragraph>
                O switch de Camada 1 é o Hub. Ele trabalha apenas na camada física da rede e não possui inteligência para identificar os dispositivos conectados. Sua única função é receber um sinal por uma porta e repeti-lo para todas as demais, sem verificar quem é o destinatário. Dessa forma, ele não reconhece endereços MAC, não trabalha com VLANs e não realiza qualquer tipo de roteamento.
            </Paragraph>

            <Paragraph>
                O switch de Camada 2 é o tradicional. Diferentemente do Hub, ele é capaz de identificar os dispositivos por meio do endereço MAC, que corresponde ao endereço físico da placa de rede de cada equipamento. Essa capacidade permite encaminhar os quadros apenas para o destino correto, tornando a comunicação mais eficiente. Além disso, é nessa camada que as VLANs podem ser criadas, permitindo dividir uma única infraestrutura física em várias redes virtuais isoladas. Entretanto, um switch de camada 2 não realiza roteamento entre VLANs. Caso um dispositivo de uma VLAN precise se comunicar com outro pertencente a uma VLAN diferente, é necessário utilizar um roteador ou outro equipamento capaz de realizar esse encaminhamento.
            </Paragraph>

            <Paragraph>
                O switch de Camada 3 é o Switch Layer 3, também conhecido como switch roteador. Esse equipamento reúne as funções de um switch tradicional e de um roteador em um único dispositivo. Além de trabalhar com endereços MAC, ele também analisa os endereços IP dos pacotes, permitindo realizar o roteamento entre diferentes redes. Em ambientes que utilizam VLANs, o switch Layer 3 cria interfaces virtuais para cada VLAN e executa o roteamento inter-VLAN de forma nativa, eliminando a necessidade de um roteador dedicado para essa função e proporcionando maior desempenho na comunicação entre as redes.
            </Paragraph>

            <ImageCustom
                src={switches}
                height={300}
                width={500}
            />
        </YStack>
    );
}
