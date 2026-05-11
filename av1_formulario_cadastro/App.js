import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function App() {

  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cep, setCep] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');

  const [mensagem, setMensagem] = useState('');

  const [usuarios, setUsuarios] = useState([]);

  const handleCep = (value) => {
    value = value.replace(/\D/g, '');
    value = value.replace(/^(\d{5})(\d)/, '$1-$2');

    setCep(value);
  };

  const cadastrar = () => {

    if (
      !nome ||
      !sobrenome ||
      !endereco ||
      !cep ||
      !cidade ||
      !estado
    ) {
      setMensagem('Preencha todos os campos');
      return;
    }

    const usuario = {
      nome,
      sobrenome,
      endereco,
      cep,
      cidade,
      estado,
    };

    setUsuarios([...usuarios, usuario]);

    setMensagem(`${nome} foi cadastrado com sucesso`);

    console.log(usuario);

    // limpa os campos

    setNome('');
    setSobrenome('');
    setEndereco('');
    setCep('');
    setCidade('');
    setEstado('');
  };

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>
        Tela de Cadastro
      </Text>

      <TextInput
        placeholder="Nome"
        placeholderTextColor="gray"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Sobrenome"
        placeholderTextColor="gray"
        style={styles.input}
        value={sobrenome}
        onChangeText={setSobrenome}
      />

      <TextInput
        placeholder="Endereço"
        placeholderTextColor="gray"
        style={styles.input}
        value={endereco}
        onChangeText={setEndereco}
      />

      <TextInput
        placeholder="CEP"
        placeholderTextColor="gray"
        style={styles.input}
        keyboardType="numeric"
        maxLength={9}
        value={cep}
        onChangeText={handleCep}
      />

      <TextInput
        placeholder="Cidade"
        placeholderTextColor="gray"
        style={styles.input}
        value={cidade}
        onChangeText={setCidade}
      />

      <TextInput
        placeholder="Estado"
        placeholderTextColor="gray"
        style={styles.input}
        value={estado}
        onChangeText={setEstado}
      />

      <View style={styles.botao}>
        <Button
          title="Cadastrar"
          onPress={cadastrar}
        />
      </View>

      <Text style={styles.mensagem}>
        {mensagem}
      </Text>

      {usuarios.map((usuario, index) => (

        <View key={index} style={styles.card}>

          <Text style={styles.cardTexto}>
            Nome: {usuario.nome}
          </Text>

          <Text style={styles.cardTexto}>
            Sobrenome: {usuario.sobrenome}
          </Text>

          <Text style={styles.cardTexto}>
            Endereço: {usuario.endereco}
          </Text>

          <Text style={styles.cardTexto}>
            CEP: {usuario.cep}
          </Text>

          <Text style={styles.cardTexto}>
            Cidade: {usuario.cidade}
          </Text>

          <Text style={styles.cardTexto}>
            Estado: {usuario.estado}
          </Text>

        </View>

      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#202020',
    paddingTop: 50,
  },

  titulo: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  input: {
    backgroundColor: 'white',
    height: 50,
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
  },

  botao: {
    marginTop: 10,
    marginHorizontal: 20,
  },

  mensagem: {
    color: 'white',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#303030',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
  },

  cardTexto: {
    color: 'white',
    fontSize: 16,
    marginBottom: 5,
  },

});