import { View } from "react-native";

function TerminalButtons() {
    return (
        <>
            <View className="flex flex-row gap-2 justify-start">
                <View className="w-3 h-3 rounded-full bg-[#FF605C]"></View>
                <View className="w-3 h-3 rounded-full bg-[#FFBD44]"></View>
                <View className="w-3 h-3 rounded-full bg-[#00CA4E]"></View>
            </View>
        </>
    )
}

export { TerminalButtons };