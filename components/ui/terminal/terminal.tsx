import { View } from 'react-native';
import { TerminalBody } from './terminal-body'
import { TerminalHeader } from './terminal-header'

function Terminal() {
    return (
        <>
            <View>
                <TerminalHeader></TerminalHeader>
                <TerminalBody></TerminalBody>
            </View>
        </>
    )
}

export { Terminal };