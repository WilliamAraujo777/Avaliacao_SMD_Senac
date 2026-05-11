import {Button, StyleSheet, Text, TextInput, View} from 'react-native';
import {useState} from "react";
const App = () => {
  const [resultado, setResultado] = useState(0);
  const [operador1, setOperador1] = useState('');
  const [operador2, setOperador2] = useState('');

  const calcular = (operacao) => {
    const n1 = parseFloat(operador1);
    const n2 = parseFloat(operador2);

    switch (operacao) {
      case '+':
        setResultado(n1 + n2);
        break;

      case '-':
        setResultado(n1 - n2);
        break;

      case '*':
        setResultado(n1 * n2);
        break;

      case '/':
        setResultado(n1 / n2);
        break;
    }
  }

  return (
    <View style={Estilos.container}>

      <Text>Digite o operador 1:</Text>

      <TextInput
        style={Estilos.textInput}
        keyboardType='numeric'
        onChangeText={setOperador1}
      />
      

      <Text>Digite o operador 2:</Text>

      <TextInput
        style={Estilos.textInput}
        keyboardType='numeric'
        onChangeText={setOperador2}
      />

      <View style={{ margin: 5 }}><Button title="Somar" onPress={() => calcular('+')} /></View>
      <View style={{ margin: 5 }}><Button title="Subtrair" onPress={() => calcular('-')} /></View>
      <View style={{ margin: 5 }}><Button title="Multiplicar" onPress={() => calcular('*')} /></View>
      <View style={{ margin: 5 }}><Button title="Dividir" onPress={() => calcular('/')} /></View>

      <Text style={Estilos.textResultado}>
        Resultado: {resultado}
      </Text>

    </View>
  );
}

const Estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput:{
    margin: 5,
    borderWidth: 1,
    borderColor: '#000',
    width: 200
  },
  textResultado: {
    fontSize: 20,
    margin: 5,
    color: "blue"
  }
  
});

export default App;