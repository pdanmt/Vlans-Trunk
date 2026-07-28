'use client'

import { YStack } from "tamagui";
import { ItemHeader } from "../../components/itemHeader";
import { Paragraph } from "../../components/paragraph";
import wifis from '../../assets/wifis.png'
import { ImageCustom } from "../../components/image";

export default function Home() {
  return (
    <YStack
      p={20}
    >
      <ItemHeader />

      <Paragraph>
        VLANs são redes virtuais criadas para fazer a subdivisão de setores de uma mesma rede física, sem a necessidade da utilização de vários switches de rede para fazer essa setorização, o que economiza muitos recursos e espaço. Embora as VLANs estejam mais relacionadas à conexão com switches do que à conexão com a internet via wifi, é possível fazer uma analogia do uso de uma VLAN com a rede do IFF Guarus, que é subdividida de acordo com o uso para que são destinadas:
      </Paragraph>
      <ImageCustom
        src={wifis}
        height={450}
        width={250}
      />

      <Paragraph>
        Como é possível observar, a rede do campus é dividida em 3 outras: wIFF_academica, wIFF_visitantes e wIFF. Essa divisão pode ser feita por alguns motivos, como:
        segurança (certas informações não podem ser acessadas por alunos ou visitantes, por exemplo),
        desempenho (já que cada rede é destinada a um grupo de usuários, reduzindo o tráfego desnecessário) e
        flexibilidade (não é necessário reorganizar fisicamente o sistema).
      </Paragraph>
      <Paragraph>
        Com essa analogia, é possível entender que, se essa separação fosse feita fisicamente, seria necessário utilizar três dispositivos de conexão diferentes apenas para dividir a rede entre alunos, visitantes e servidores. Isso aumentaria significativamente os custos de implantação, o espaço físico necessário, a quantidade de equipamentos utilizados e o tráfego desnecessário causado pelo broadcast.
      </Paragraph>
      <Paragraph>
        Um conceito importante relacionado às VLANs é o broadcast, uma forma de comunicação em que um dispositivo envia informações para todos os outros dispositivos conectados à mesma rede, sem um destinatário específico. Esse mecanismo pode ser utilizado, por exemplo, durante o processo de descoberta de dispositivos na rede. Vale destacar que o broadcast é utilizado no protocolo IPv4. Já no IPv6, esse tipo de comunicação foi substituído pelo multicast, que envia dados apenas para um grupo específico de dispositivos. Tanto o IPv4 quanto o IPv6 são protocolos responsáveis pelo endereçamento dos dispositivos em uma rede.
      </Paragraph>
      <Paragraph>
        Com isso, é possível compreender como as VLANs ajudam a reduzir o excesso de tráfego gerado pelo broadcast. Como a rede é dividida em grupos independentes, as mensagens de broadcast permanecem restritas a cada VLAN, em vez de serem enviadas para todos os dispositivos da rede. Um exemplo disso ocorre no IFF Guarus, onde, todos os anos, centenas de novos alunos se conectam à rede wIFF_academica. Se existisse apenas uma única rede para servidores, alunos e visitantes, cada novo dispositivo conectado geraria broadcasts que alcançariam todos os equipamentos, aumentando desnecessariamente o tráfego. Ao separar a infraestrutura em VLANs, esse impacto fica restrito à rede correspondente, evitando que a comunicação dos alunos interfira no desempenho da rede utilizada pelos servidores, que exige maior estabilidade e disponibilidade. É importante ressaltar que esse exemplo é apenas uma analogia, pois, na prática, o conceito de VLAN está diretamente relacionado ao funcionamento dos switches, e não às redes sem fio.
      </Paragraph>
    </YStack>
  );
}
