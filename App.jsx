import React from 'react'
import {
  SafeAreaProvider
} from 'react-native-safe-area-context';
import { ImageBackground } from 'react-native';
import InputTodo from './components/InputTodo/InputTodo';
import SubmitTodo from './components/SubmitTodo/SubmitTodo';
import ListTodo from './components/ListTodo/ListTodo';
import ContextTodo from './Context/ContextTodo'
import { PaperProvider } from 'react-native-paper';
import { MMKVLoader, useMMKVStorage } from 'react-native-mmkv-storage';
import bgimg from './assets/img/chaussettes.webp';
const storage = new MMKVLoader().initialize();

function App() {
  const [list, setList] = useMMKVStorage('list', storage, []);
  const [favorite, setFavorite] = useMMKVStorage('favorite', storage, []);
  const [textChamp, setTextChamp] = React.useState('');
  const handleSubmit = () => {
    let item;
    if (list.length > 0) {
      item = {
        id: (list[list.length - 1].id + 1),
        content: textChamp,
        active: false,
      }
    } else {
      item = {
        id: 0,
        content: textChamp,
        active: false,
      }
    }
    setList([...list, item]);
    setTextChamp('');
  }
  const toggleSwitch = (idRecu) => {
    /* const listTmp = list.map((value)=>{
      if(value.id === idRecu){
        value.active = !value.active
      }
      return value
    })
    setList(listTmp) */
    setList(list.map(value => value.id === idRecu ? { ...value, active: !value.active } : value));
  }
  const deleteEntrie = (idRecu) => {
    /* console.log(idRecu)
    let indexTmp;
    const listTmp = list.map((value, index) => {
      if (value.id === idRecu) {
        indexTmp = index;
      }
      return value;
    })
    listTmp.splice(indexTmp, 1);
    setList(listTmp);
    console.log(listTmp) */
    setList(list.map(value => value.id !== idRecu && value).filter(n => n));
  }
  const addToFavorite = (value) => {
    console.log("add : ",value)
    setFavorite([...favorite,value])
  }
  const deleteFromFavorite = (value) => {
    console.log("delete : ",value)
    setFavorite(favorite.map(item=>item!==value && value).filter(n => n))
  }
  return (
    <PaperProvider>
      <SafeAreaProvider >
        <ContextTodo.Provider value={
          {
            list: list,
            setList: setList,
            favorite:favorite,
            setFavorite:setFavorite,
            textChamp: textChamp,
            setTextChamp: setTextChamp,

            handleSubmit: handleSubmit,
            toggleSwitch: toggleSwitch,
            deleteEntrie: deleteEntrie,
            addToFavorite:addToFavorite,
            deleteFromFavorite:deleteFromFavorite
          }
        }>
          <ImageBackground source={bgimg} resizeMode="cover" style={{
            flex: 1,
            justifyContent: 'start',
            height: 750,
            position: 'absolute',
            width: '100%',
          }}>
            <InputTodo />
            <SubmitTodo />
              <ListTodo />
          </ImageBackground>
        </ContextTodo.Provider>
      </SafeAreaProvider>
    </PaperProvider>

  );
}
export default App;


