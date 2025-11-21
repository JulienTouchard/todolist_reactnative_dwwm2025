import { Text, View, FlatList, Switch } from 'react-native'
import { IconButton } from 'react-native-paper';
import ContextTodo from '../../Context/ContextTodo';
import { useContext, useState, } from 'react';
const Item = (props) => {
    console.log(props.article)
    return (<Text style={{ fontWeight: '500', fontSize: 22 }}>{props.article.content}</Text>)
}
const CheckBoxTodo = (props) => {
    const contextTodo = useContext(ContextTodo);
    return (
        <Switch
            trackColor={{ false: '#767577', true: '#cdcdcdff' }}
            thumbColor={props.article.active ? '#ff00a6ff' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={() => {
                contextTodo.toggleSwitch(props.article.id);
            }}
            value={props.article.active}
        />
    )
}
const NavBtn = (props) => {
    const contextTodo = useContext(ContextTodo);
    const [favState, setFavState] = useState('heart-outline');
    const favoriteManager = (content) => {
        if (contextTodo.favorite.find(content => content)) {
            console.log("not in favorite")
            contextTodo.deleteFromFavorite(content);
            setFavState('heart-outline')
        } else {
            console.log("is in favorite")
            contextTodo.addToFavorite(content);
            setFavState('heart')
        }
    }
    return (
        <View style={{ flexDirection: 'row' }}>
            <IconButton
                icon="delete"
                size={25}
                mode='outlined'
                iconColor={'#ff00a6ff'}
                style={{ borderColor: '#ff00a6ff', borderWidth: 2 }}
                onPress={() => contextTodo.deleteEntrie(props.article.id)}>
            </IconButton>
            <IconButton
                icon={favState}
                mode='outlined'
                iconColor={'#ff00a6ff'}
                style={{ borderColor: '#ff00a6ff', borderWidth: 2 }}
                size={25}
                onPress={() => favoriteManager(props.article.content)}
            ></IconButton>
        </View>
    )
}
const ListTodo = () => {
    const contextTodo = useContext(ContextTodo);
    return (
        <View style={{ flex: 1 }}>
            {
                contextTodo.list.length ?
                    <FlatList
                        style={{ height: '90%' }}
                        data={contextTodo.list}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', margin: 5, backgroundColor: '#ffffff8a' }}>
                                    <CheckBoxTodo article={item} />
                                    <Item article={item}></Item>
                                    <NavBtn article={item}></NavBtn>
                                </View>
                            )
                        }}
                        keyExtractor={item => item.id}
                    /> :
                    <Text style={{ margin: 5 }}>Votre liste est vide</Text>
            }
        </View>
    )
}
export default ListTodo