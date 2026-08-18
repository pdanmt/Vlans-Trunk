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
                Este é o esquema ANTES da configuração do Switch com as VLANs, como pode ser visto, computadores de setores diferentes estão conversando, por exemplo: o Laptop0, que pertence ao setor educacional, está conversando com o PC10, do setor da biblioteca:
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
                Para isso, é preciso fazer a configuração seguindo os seguintes passos (antes deve-se ter a estrutura básica de computadores e switch, vista nas aulas anteriores):
            </Paragraph>

            <Paragraph>
                <strong>1.</strong> Switch&gt;: ao pressionar ENTER, inicia o acesso ao programa de configuração do switch.
            </Paragraph>

            <Paragraph>
                <strong>2.</strong> Switch&gt;ENA: comando utilizado para sair do modo usuário e acessar o modo administrador do equipamento.
            </Paragraph>

            <Paragraph>
                <strong>3.</strong> Switch#CONF T: acessa o modo de configuração global, que funciona como um painel de controle para configurar os dispositivos Cisco.
            </Paragraph>

            <Paragraph>
                <strong>4.</strong> Switch(config)#VLAN ...(número): cria uma nova VLAN utilizando o número informado como identificador.
            </Paragraph>

            <Paragraph>
                <strong>5.</strong> Switch(config-vlan)#NAME ...: atribui um nome para a VLAN criada, facilitando sua identificação e gerenciamento.
            </Paragraph>

            <Paragraph>
                <strong>6.</strong> Switch(config-vlan)#END: encerra o modo de configuração da VLAN e retorna ao modo privilegiado.
            </Paragraph>

            <Paragraph>
                <i>OBS.:</i> Repetir os passos 1 - 6 para cada VLAN que se deseja criar.
            </Paragraph>

            <Paragraph>
                <strong>7.</strong> Switch#SHOW VLAN BRIEF: exibe um resumo da configuração das VLANs existentes no Switch, mostrando quais portas estão associadas a cada uma delas.
            </Paragraph>

            <Paragraph>
                <strong>8.</strong> Switch#CONF T: acessa o modo de configuração global, que funciona como um painel de controle para configurar os dispositivos Cisco.
            </Paragraph>

            <Paragraph>
                <strong>9.</strong> Switch(config)#INT F0/...(número da porta): acessa a interface (porta) que será configurada para adicionar uma VLAN.
            </Paragraph>

            <Paragraph>
                <strong>10.</strong> Switch(config-if)#SW + tecla Tab: atalho utilizado para completar o comando Switchport, facilitando a configuração da interface.
            </Paragraph>

            <Paragraph>
                <strong>11.</strong> Switch(config-if)#SWitchport ACC + tecla Tab: atalho utilizado para completar o comando Switchport access, responsável por configurar uma porta de acesso.
            </Paragraph>

            <Paragraph>
                <strong>12.</strong> Switch(config-if)#SWitchport ACCess VLAN (número da VLAN): associa a porta selecionada a uma VLAN específica, permitindo que os dispositivos conectados a essa porta façam parte da rede virtual configurada.
            </Paragraph>

            <Paragraph>
                <strong>13.</strong> Switch(config-if)#EXIT ou CTRL + Z: sai do modo de configuração atual e retorna para um nível anterior de configuração.
            </Paragraph>

            <Paragraph>
                <i>OBS.:</i> Repetir os passos 8 - 13 para cada interface utilizada no switch.
            </Paragraph>

            <Paragraph>
                <strong>14.</strong> Switch#WR: salva as alterações realizadas na configuração do Switch, garantindo que elas sejam mantidas após reinicializações do equipamento.
            </Paragraph>

            <Paragraph>
                Após a configuração do Switch para resolver o problema de isolar os departamentos, verifica-se que as portas de departamentos (setores) diferentes não se comunicam mais, por exemplo: a comunicação do Laptop0 com o PC10 falhou, já que agora suas portas pertencem a VLANs diferentes.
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
