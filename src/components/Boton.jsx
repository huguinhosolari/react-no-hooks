import React from "react";

class Boton extends React.Component {
    render() {

        return(
            <button onClick={this.props.ejecutar} style={{margin: "5px"}}>
                {this.props.titulo}
            </button>
        );

    }
}

export default Boton;