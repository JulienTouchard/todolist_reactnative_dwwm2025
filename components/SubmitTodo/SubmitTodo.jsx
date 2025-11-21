import { useContext } from 'react'
import { TextInput, View } from 'react-native'
import { Button } from 'react-native-paper';
import ContextTodo from '../../Context/ContextTodo'
const SubmitTodo = (props) => {
    const contextTodo = useContext(ContextTodo);
    return (
        <View style={{ margin: 5, borderRadius: 10 }}>
            <Button
                mode='elevated'
                buttonColor='#ff00a6ff'
                textColor='#ffffffff'
                labelStyle= {{fontSize:28,fontWeight:'900'}}
                onPress={contextTodo.textChamp !== "" ? contextTodo.handleSubmit : {}}
                title="Valider">Valider</Button>
        </View>
    )
}
export default SubmitTodo