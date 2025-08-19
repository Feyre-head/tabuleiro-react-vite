import Quadrado from './Quadradro'
import QuadradoBranco from './QuadradoBranco';

function Tabuleiro(){
    return(
        <div className='tabuleiro'>
            <Quadrado texto=""/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="2"/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="3"/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="4"/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="5"/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="6"/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="7"/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="8"/>
            <QuadradoBranco texto=""/>
            <Quadrado texto="9"/>   
            <QuadradoBranco texto=""/>
            <Quadrado texto="9"/> 
            <QuadradoBranco texto=""/>
                
        </div>
    )
}

export default Tabuleiro;