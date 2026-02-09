import {View, Text } from 'react-native'
import { TerminalButtons } from './terminal-btns';
import AntDesign from '@expo/vector-icons/AntDesign';

function TerminalHeader() {
    return (
        <>
            <View className="flex-row h-10 bg-[#1f2937] rounded-t-lg">
                <View className="ml-5 justify-center">
                    <TerminalButtons></TerminalButtons>
                </View>
                <View className="ml-5 justify-center">
                    <AntDesign name="folder" size={20} color='#4DA2FF'></AntDesign>
                </View>
                <View className="ml-2 justify-center">
                    <Text className="text-[#dadadab0]">nikos-world — -zsh</Text>
                </View>
            </View>
        
        </>
    )
}

export { TerminalHeader };