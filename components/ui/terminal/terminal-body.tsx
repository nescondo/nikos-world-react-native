import {View, Text} from 'react-native'

function TerminalBody() {
    return (
        <>
            <View className="flex-wrap bg-[#161d28] rounded-b-lg">
                <View className="p-10">
                    <Text className="text-[#39ff14]">%<Text className="text-[#00d9ff]">whoami</Text></Text>
                </View>
            </View>
        </>
    )
}

export { TerminalBody };