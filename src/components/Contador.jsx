import React from "react";
import Boton from "./Boton";

class Contador extends React.Component {
    constructor(props){
        super(props);
        this.state = { count : 0 };
    }

    incrementar = () => {
        this.setState({ count: this.state.count + 1 });
    };

    decrementar = () => {
        this.setState({ count: this.state.count - 1 });
    };

    reiniciar = () => {
        this.setState({ count: 0 });
    };

    render(){
        return(
            <div>
                <h2>Valor actual: {this.state.count}</h2>
                <Boton titulo="Incrementar" ejecutar={this.incrementar} />
                <Boton titulo="Decrementar" ejecutar={this.decrementar} />
                <Boton titulo="Reiniciar" ejecutar={this.reiniciar} />
            </div>

        );
    }

}




export default Contador;





/*import { useState, useEffect } from "react";


function Contador(){

    // Declara una variable de estado con valor inicial 0
    const [count, setCount] = useState(0);

    // useEffect: se va a ejecutar cada vez que cambien el "count"

    useEffect(() => {
        console.log(`El contador ahora vale: ${count}`);
    }, [count]);

    return(
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h1>Contador con React</h1>
            <p>valor actual: {count}</p>
        </div>
    );
}*/