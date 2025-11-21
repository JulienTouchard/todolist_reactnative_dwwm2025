import React from 'react';
import { TextInput, View } from 'react-native';
import todostyle from './InputTodoStyle';
import ContextTodo from '../../Context/ContextTodo';
const InputTodo = (props) => {
    const contextTodo = React.useContext(ContextTodo);
    
    return (
        <View style={
            {
                backgroundColor: '#ffffff8c',
                padding: 10,
                margin:5,
                marginTop:30,
                borderRadius:10,
                borderColor:'#ff00a6ff',
                borderWidth:2
            }
        }>

            <TextInput
            placeholder='Ajouter à la liste'
            onChangeText={contextTodo.setTextChamp}
            value={contextTodo.textChamp}
            style={{
                fontSize:20,
                fontWeight:'900',
            }}
            ></TextInput>
        </View>
    )
}
export default InputTodo