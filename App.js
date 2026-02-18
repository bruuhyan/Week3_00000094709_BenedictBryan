import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TextInput, Button } from 'react-native';
import Counter from './Counter';
import Profile from './Profile';

export default function App() {
  const [count, setCount]= useState(0);
  const handleIncrement = () =>{
    setCount(count+1);
  };
  const handleDecrement = () =>{
    setCount(count-1);
  };

  const [name, setName]= useState("");
  const [finalName, setFinalName] = useState("Anonymous");
  const [finalAge, setFinalAge] = useState(0);

  const handlePassValue = () => {
  if (name.trim() === "") {
    setFinalName("Anonymous");
  } else {
    setFinalName(name);
  }

  setFinalAge(count);
};


  return (
    <View style={styles.container}>
      <Profile name={finalName} age={finalAge} />
      <Counter value={count}
        handleDecrement={handleDecrement}
        handleIncrement={handleIncrement}
      />
      <Button title="Pass Value" onPress={handlePassValue} />
      <TextInput placeholder="Input Your name here" 
      value={name} onChangeText={setName}
      style={{ borderWidth: 1, margin: 10, padding: 8}}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
