
import React, {Component} from "react";
import {View, Text, Button, StyleSheet} from "react-native";


class App extends Component{
  //Área do construtor e dos meritos
  constructor(props){
    super(props);
    this.state= {
      nome: "Henrique"
    };

    this.incrementar = this.incrementar.bind(this);
    this.decrementar = this.decrementar.bind(this);
  }

//area para criação de métodos
incrementar(){
  this.setState({ numero: this.state.numero +1 });
}
decrementar(){
  this.setState({ numero: this.state.numero -1 });
}
  render(){
    return(
      <View style={styles.container}>
        <Text style={styles.texto}>Meu Contador</Text>
        <View style ={styles.linhasBotoes}>
          <Button title= "-" onPress={this.decrementar}/>
          <Text style={styles.numero}>{this.state.numero}</Text>
          <Button title= "+" onPress= {this.incrementar}/>
          
      </View>
    </View>
    );
  }
}
const styles = StyleSheet.create({
  container:{
    flex: 1, 
    justifiyContent: "center",
    alignItems:"center",
  },
  texto: {
    color: "blue",
    fontsize: 50,
  },
  numero: {
    fontsize: 60,
    color: "#f23",
    marginBottom: 30,
  },
  linhasBotoes: {
    flexDirection: "row" ,
    gap: 10,

    backgroundColor: "black",

  },

});
export default App;