import { Text, View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style = {styles.container}>

      <Text>Hello</Text>
    </View>
  );
}


const styles = StyleSheet.create({
    container : {
      flex: "center",
      alignItems : "center",
      alignContent: "center",
    }
});

// styling in react native -- > js
import { StyleSheet, Text, View } from "react-native";

export default 
function app1(){
    return (
        <View style = {StyleSheet.container}>
            <Text style = {StyleSheet.text}>Styled text</Text>
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex : 1,
        justifyContent: "center",
        alignItems : "center",
    },

    text : {
        fontSize : 20,
        color : 'Blue',
    }
});

let count = 0;

function increase(){
    count = count + 1;
    console.log("Result : "+count);
}

// state & event in js
import { useState } from "react";
import { Text, Button, View } from "react-native";

export default
function App2(){
    const [count, setCount] = useState(0);

    return (
        <View>
            <Text>Count : {count}</Text>
            <Button title="Increase"onPress={()=> setCount(count+ 1)}></Button>
        </View>
    );

};

import { useState } from "react";

const [count, setCount] = useState;

