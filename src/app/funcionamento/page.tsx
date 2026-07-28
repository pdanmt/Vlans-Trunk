'use client'

import { YStack } from "tamagui";
import { ImageCustom } from "../../../components/image";
import { ItemHeader } from "../../../components/itemHeader";
import IEEE from '../../../assets/IEEE.jpg'
import { Paragraph } from "../../../components/paragraph";

export default function Funcionamento() {
    return (
        <YStack
            p={20}
        >
            <ItemHeader />

            <Paragraph>
                Para criar uma VLAN, é necessário utilizar um switch VLAN-aware, capaz de fazer com que um único equipamento físico funcione como vários switches independentes. Cada VLAN criada recebe um VLAN ID (VID), um identificador numérico que varia de 0 a 4095. Na prática, porém, são utilizados os IDs de 1 a 4094, pois alguns valores são reservados para funções específicas. Para identificar a qual VLAN cada quadro pertence, os switches utilizam o padrão IEEE 802.1Q, que adiciona uma etiqueta (tag) ao cabeçalho do quadro Ethernet contendo, principalmente, o VLAN ID. Essa marcação é responsável por garantir o isolamento do tráfego entre as diferentes VLANs.
            </Paragraph>

            <Paragraph>
                O padrão IEEE 802.1Q funciona adicionando dois campos ao quadro Ethernet, conforme ilustrado na figura a seguir. Esses campos armazenam as informações necessárias para que os switches identifiquem corretamente a VLAN de cada quadro e possam encaminhá-lo de acordo com a configuração da rede.
            </Paragraph>

            <ImageCustom
                src={IEEE}
                height={300}
                width={500}
            />

            <Paragraph>
                O primeiro campo é o TPID (Tag Protocol Identifier), que possui 2 bytes (16 bits) e é localizado no início da tag. Sua função é indicar que o quadro Ethernet está marcado com uma tag do padrão IEEE 802.1Q. Seu valor padrão é 0x8100; ao identificar esse valor, o switch reconhece que os 2 bytes seguintes contêm as informações de controle da VLAN.
            </Paragraph>

            <Paragraph>
                O segundo campo é o TCI (Tag Control Information), que é subdividido em três partes: PCP, CFI e VID.
            </Paragraph>

            <Paragraph>
                - O PCP (Priority Code Point) é um campo de 3 bits responsável por definir a prioridade do quadro, permitindo até oito níveis diferentes, de 0 a 7. Esse mecanismo é utilizado em políticas de Qualidade de Serviço (QoS), priorizando aplicações sensíveis à latência, como chamadas de voz e transmissões de vídeo.
            </Paragraph>

            <Paragraph>
                - O CFI (Canonical Format Indicator) é um campo de 1 bit que, atualmente, é utilizado principalmente para indicar se um quadro pode ser descartado em situações de congestionamento na rede. Originalmente, esse campo era destinado à compatibilidade com redes Token Ring, uma tecnologia de redes locais atualmente obsoleta.
            </Paragraph>

            <Paragraph>
                - O VID (VLAN Identifier) é um campo de 12 bits responsável por identificar a VLAN à qual o quadro pertence. Como possui 12 bits, permite a existência de até 4.096 identificadores diferentes. Entretanto, devido à reserva de alguns valores para finalidades específicas, normalmente são utilizados os IDs de 1 a 4094.
            </Paragraph>
        </YStack>
    );
}
